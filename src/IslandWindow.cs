using System;
using System.Collections.Generic;
using System.Diagnostics;
using System.Drawing;
using System.IO;
using System.Runtime.InteropServices;
using System.Text;
using System.Threading;
using System.Web.Script.Serialization;
using System.Windows.Forms;

using Microsoft.Web.WebView2.Core;
using Microsoft.Web.WebView2.WinForms;

namespace ClaudeIsland
{
    // ------------------------------------------------------------------ cửa sổ hòn đảo
    // Cửa sổ không viền, bên trong là WebView2 chạy trang 3D trong thư mục web\ cạnh file .exe.
    // Trang chỉ nói chuyện với app qua các lệnh JSON ở OnMessage; không có quyền đọc file hay token.
    class IslandWindow : Form
    {
        const string HostName = "island.example";        // tên miền ảo, trỏ vào thư mục web\ trên máy
        const string Home = "https://" + HostName + "/index.html";
        const string ShowEventName = "Local\\ClaudeIsland_Show";
        public const int MaxStateBytes = 6000000;

        readonly Config cfg;
        WebView2 web;
        Label status;
        bool starting, ready;
        bool wasMinimized, full;
        bool? sentFocus;                                 // trang đang tưởng đảo có được chọn hay không
        EventWaitHandle showEvent;
        RegisteredWaitHandle showWait;
        DateTime deactivatedAt = DateTime.MinValue;

        public bool Quitting;
        public Action OnReady;
        public Action<string, Dictionary<string, object>> OnCommand;   // các lệnh không thuộc về cửa sổ

        [StructLayout(LayoutKind.Sequential)]
        struct RECT { public int Left, Top, Right, Bottom; }

        [DllImport("user32.dll")] static extern bool ReleaseCapture();
        [DllImport("user32.dll")] static extern IntPtr SendMessage(IntPtr h, int msg, IntPtr w, IntPtr l);
        [DllImport("user32.dll")] static extern bool IsZoomed(IntPtr h);
        [DllImport("user32.dll")] static extern int GetSystemMetrics(int i);
        [DllImport("user32.dll")] static extern bool SetForegroundWindow(IntPtr h);
        [DllImport("user32.dll")] static extern IntPtr GetForegroundWindow();
        [DllImport("user32.dll")] static extern short GetAsyncKeyState(int vk);
        [DllImport("user32.dll")] static extern bool SetWindowPos(IntPtr h, IntPtr after, int x, int y, int w, int hgt, uint flags);
        [DllImport("dwmapi.dll")] static extern int DwmSetWindowAttribute(IntPtr h, int attr, ref int v, int size);

        public IslandWindow(Config c)
        {
            cfg = c;
            Text = "Claude Island";
            BackColor = Color.FromArgb(22, 51, 111);
            FormBorderStyle = FormBorderStyle.None;
            StartPosition = FormStartPosition.Manual;
            MinimumSize = new Size(560, 380);
            TopMost = cfg.IslandTopMost;
            Icon = LoadIcon(SystemInformation.IconSize);

            status = new Label();
            status.Dock = DockStyle.Fill;
            status.TextAlign = ContentAlignment.MiddleCenter;
            status.ForeColor = Color.White;
            status.Font = new Font("Segoe UI", 11f);
            status.Text = "Đang dựng đảo…";
            Controls.Add(status);

            showEvent = new EventWaitHandle(false, EventResetMode.AutoReset, ShowEventName);
            showWait = ThreadPool.RegisterWaitForSingleObject(showEvent, (s, t) =>
            {
                try { BeginInvoke((Action)Open); } catch { }
            }, null, Timeout.Infinite, false);
        }

        // icon nhúng trong .exe, đủ cỡ cho thanh tiêu đề, taskbar và Alt+Tab
        public static Icon LoadIcon(Size size)
        {
            try
            {
                using (var s = typeof(IslandWindow).Assembly.GetManifestResourceStream("app.ico"))
                    if (s != null) return new Icon(s, size);
            }
            catch { }
            try { return Icon.ExtractAssociatedIcon(Application.ExecutablePath); } catch { return null; }
        }

        // bấm mở app lần nữa khi đang chạy sẵn
        public static void AskRunningInstanceToShow()
        {
            try
            {
                EventWaitHandle e;
                if (EventWaitHandle.TryOpenExisting(ShowEventName, out e)) { e.Set(); e.Dispose(); }
            }
            catch { }
        }

        public bool Showing { get { return Visible && WindowState != FormWindowState.Minimized; } }

        // cú bấm vào icon khay làm cửa sổ mất tiêu điểm trước khi mình nhận được sự kiện
        public bool WasActive { get { return ContainsFocus || (DateTime.Now - deactivatedAt).TotalMilliseconds < 500; } }

        // ------------------------------------------------------------ khung cửa sổ
        protected override CreateParams CreateParams
        {
            get
            {
                var p = base.CreateParams;
                p.Style |= 0x00040000 | 0x00020000 | 0x00010000 | 0x00080000; // THICKFRAME | MINIMIZEBOX | MAXIMIZEBOX | SYSMENU: có bóng đổ, snap, thu nhỏ
                return p;
            }
        }

        protected override void OnHandleCreated(EventArgs e)
        {
            base.OnHandleCreated(e);
            try { int round = 2; DwmSetWindowAttribute(Handle, 33, ref round, 4); } catch { } // Windows 11: bo góc
            SetWindowPos(Handle, IntPtr.Zero, 0, 0, 0, 0, 0x0001 | 0x0002 | 0x0004 | 0x0010 | 0x0020); // tính lại khung ngay từ đầu
        }

        protected override void WndProc(ref Message m)
        {
            if (m.Msg == 0x007E && full) BeginInvoke((Action)FitScreen); // WM_DISPLAYCHANGE: đổi độ phân giải hay rút màn hình phụ
            if (m.Msg == 0x0083 && m.WParam != IntPtr.Zero) // WM_NCCALCSIZE: bỏ viền, toàn bộ là nội dung
            {
                if (IsZoomed(Handle))
                {
                    var r = (RECT)Marshal.PtrToStructure(m.LParam, typeof(RECT));
                    int pad = GetSystemMetrics(92); // SM_CXPADDEDBORDER
                    int x = GetSystemMetrics(32) + pad, y = GetSystemMetrics(33) + pad;
                    r.Left += x; r.Right -= x; r.Top += y; r.Bottom -= y;
                    Marshal.StructureToPtr(r, m.LParam, false);
                }
                m.Result = IntPtr.Zero;
                return;
            }
            base.WndProc(ref m);
        }

        void Place()
        {
            var b = new Rectangle(cfg.IslandX, cfg.IslandY, cfg.IslandW, cfg.IslandH);
            bool seen = false;
            if (b.Width >= MinimumSize.Width && b.Height >= MinimumSize.Height)
                foreach (var s in Screen.AllScreens)
                {
                    var i = Rectangle.Intersect(s.WorkingArea, b);
                    if (i.Width >= 120 && i.Height >= 80) seen = true;
                }
            if (!seen)
            {
                var a = Screen.PrimaryScreen.WorkingArea;
                int w = Math.Min(a.Width - 40, (int)(a.Width * 0.62)), h = Math.Min(a.Height - 40, w * 9 / 16);
                b = new Rectangle(a.Left + (a.Width - w) / 2, a.Top + (a.Height - h) / 2, w, h);
            }
            Bounds = b;
        }

        // Toàn màn hình: cửa sổ phủ đúng một màn hình. Vị trí và cỡ cũ nằm trong cfg nên thoát ra là về như trước.
        void SetFull(bool on)
        {
            if (on == full) return;
            if (on) Remember();
            full = on;
            cfg.IslandFull = on;
            try { int round = on ? 1 : 2; DwmSetWindowAttribute(Handle, 33, ref round, 4); } catch { }
            if (on)
            {
                var s = Screen.FromHandle(Handle);
                WindowState = FormWindowState.Normal;
                Bounds = s.Bounds;
            }
            else
            {
                Place();
                if (cfg.IslandMaximized) WindowState = FormWindowState.Maximized;
            }
            cfg.Save();
            PostFull();
        }

        void FitScreen()
        {
            if (full && WindowState == FormWindowState.Normal) Bounds = Screen.FromHandle(Handle).Bounds;
        }

        void PostFull() { Post("{\"type\":\"full\",\"value\":" + (full ? "true" : "false") + "}"); }

        void Remember()
        {
            if (!Visible || full) return;
            cfg.IslandMaximized = WindowState == FormWindowState.Maximized;
            var b = WindowState == FormWindowState.Normal ? Bounds : RestoreBounds;
            if (b.Width >= MinimumSize.Width && b.Height >= MinimumSize.Height)
            {
                cfg.IslandX = b.X; cfg.IslandY = b.Y; cfg.IslandW = b.Width; cfg.IslandH = b.Height;
            }
            cfg.Save();
        }

        // chưa mở cửa sổ nhưng vẫn nhận được lời gọi khi người dùng bấm mở app lần nữa
        public void Prepare() { if (!IsHandleCreated) CreateHandle(); }

        public void Open()
        {
            if (IsDisposed) return;
            if (!Visible)
            {
                bool wasFull = cfg.IslandFull;
                full = false;
                WindowState = FormWindowState.Normal;
                Place();
                Show();
                if (cfg.IslandMaximized) WindowState = FormWindowState.Maximized;
                if (wasFull) SetFull(true);
            }
            if (WindowState == FormWindowState.Minimized) WindowState = cfg.IslandMaximized && !full ? FormWindowState.Maximized : FormWindowState.Normal;
            FitScreen();
            Activate();
            SetForegroundWindow(Handle);
            StartWeb();
            PostVisible(true);
        }

        public void HideIsland()
        {
            Remember();
            PostVisible(false);  // trang ngừng vẽ, không tốn GPU
            Hide();
        }

        protected override void OnFormClosing(FormClosingEventArgs e)
        {
            Remember();
            // chương trình khác gửi lệnh đóng cũng chỉ ẩn đi: hủy cửa sổ mà icon khay còn thì không mở lại được nữa
            if (!Quitting && e.CloseReason != CloseReason.WindowsShutDown && e.CloseReason != CloseReason.ApplicationExitCall) { e.Cancel = true; HideIsland(); }
            base.OnFormClosing(e);
        }

        protected override void Dispose(bool disposing)
        {
            if (disposing)
            {
                if (showWait != null) showWait.Unregister(null);
                if (showEvent != null) showEvent.Dispose();
            }
            base.Dispose(disposing);
        }

        protected override void OnResize(EventArgs e)
        {
            base.OnResize(e);
            bool min = WindowState == FormWindowState.Minimized;
            if (min != wasMinimized) { wasMinimized = min; PostVisible(!min); }
        }

        protected override void OnActivated(EventArgs e) { base.OnActivated(e); PostFocus(true); }
        protected override void OnDeactivate(EventArgs e)
        {
            base.OnDeactivate(e);
            deactivatedAt = DateTime.Now;
            PostFocus(false);
        }

        void PostFocus(bool on)
        {
            if (sentFocus == on) return;
            if (Post("{\"type\":\"focus\",\"value\":" + (on ? "true" : "false") + "}")) sentFocus = on;
        }

        // Windows có thể mở đảo mà không cho lên trước, khi đó không có sự kiện nào báo: hỏi thẳng cửa sổ đang được chọn
        public void SyncFocus() { if (Showing) PostFocus(GetForegroundWindow() == Handle); }

        // ------------------------------------------------------------ WebView2
        async void StartWeb()
        {
            if (starting || web != null) return;
            starting = true;
            try
            {
                string dir = Path.GetDirectoryName(Application.ExecutablePath);
                string pages = Path.Combine(dir, "web");
                if (!File.Exists(Path.Combine(pages, "index.html"))) throw new Exception("Thiếu thư mục web\\ cạnh ClaudeIsland.exe. Hãy chạy lại build.cmd.");

                string arch = !Environment.Is64BitProcess ? "win-x86"
                    : Environment.GetEnvironmentVariable("PROCESSOR_ARCHITECTURE") == "ARM64" ? "win-arm64" : "win-x64";
                CoreWebView2Environment.SetLoaderDllFolderPath(Path.Combine(dir, "runtimes", arch, "native"));

                string data = Path.Combine(Environment.GetFolderPath(Environment.SpecialFolder.LocalApplicationData), "ClaudeIsland", "WebView2");
                var env = await CoreWebView2Environment.CreateAsync(null, data, null);
                var w = new WebView2();
                w.DefaultBackgroundColor = BackColor;
                w.Dock = DockStyle.Fill;
                Controls.Add(w);
                w.BringToFront();
                await w.EnsureCoreWebView2Async(env);
                web = w;

                var core = w.CoreWebView2;
                core.Settings.AreDefaultContextMenusEnabled = false;
                core.Settings.AreDevToolsEnabled = false;
                core.Settings.UserAgent += " " + Program.Agent; // Nominatim (OpenStreetMap) yêu cầu app tự xưng tên
                core.Settings.IsStatusBarEnabled = false;
                core.Settings.IsZoomControlEnabled = false;
                core.Settings.AreBrowserAcceleratorKeysEnabled = false;
                core.SetVirtualHostNameToFolderMapping(HostName, pages, CoreWebView2HostResourceAccessKind.Deny);
                core.NavigationStarting += (s, e) => { if (!e.Uri.StartsWith("https://" + HostName + "/", StringComparison.OrdinalIgnoreCase)) e.Cancel = true; };
                core.NewWindowRequested += (s, e) => { e.Handled = true; };
                // chỉ cho phép hỏi vị trí, và chỉ từ trang đảo; mọi quyền khác (micro, camera, clipboard…) đều từ chối
                core.PermissionRequested += (s, e) =>
                {
                    bool ok = e.PermissionKind == CoreWebView2PermissionKind.Geolocation
                        && e.Uri.StartsWith("https://" + HostName + "/", StringComparison.OrdinalIgnoreCase);
                    e.State = ok ? CoreWebView2PermissionState.Allow : CoreWebView2PermissionState.Deny;
                };
                core.WebMessageReceived += OnMessage;
                core.ProcessFailed += (s, e) =>
                {
                    ready = false;
                    if (e.ProcessFailedKind == CoreWebView2ProcessFailedKind.RenderProcessExited) try { core.Reload(); } catch { }
                };
                core.Navigate(Home);
            }
            catch (WebView2RuntimeNotFoundException)
            {
                Fail("Máy chưa có Microsoft Edge WebView2 Runtime.\nTải bản Evergreen tại developer.microsoft.com/microsoft-edge/webview2 rồi mở lại app.");
            }
            catch (Exception ex) { Fail("Không mở được đảo.\n" + ex.Message); }
            finally { starting = false; }
        }

        void Fail(string msg)
        {
            foreach (Control c in Controls) if (c is WebView2) { Controls.Remove(c); c.Dispose(); break; }
            web = null;
            status.Text = msg + "\n\nBấm vào đây để ẩn cửa sổ. Icon khay vẫn hoạt động.";
            status.Click -= HideClick;
            status.Click += HideClick;
        }

        void HideClick(object s, EventArgs e) { HideIsland(); }

        // ------------------------------------------------------------ trang <-> app
        public bool Post(string json)
        {
            if (!ready || web == null || web.CoreWebView2 == null) return false;
            try { web.CoreWebView2.PostWebMessageAsString(json); return true; } catch { return false; }
        }

        void PostVisible(bool on) { Post("{\"type\":\"visible\",\"value\":" + (on ? "true" : "false") + "}"); }

        static string StateFile { get { return Path.Combine(Config.Dir, "island.json"); } }

        public void PostBoot(string theme)
        {
            string state = ReadState(StateFile) ?? ReadState(StateFile + ".bak");   // file chính hỏng thì lấy bản liền trước
            var d = new Dictionary<string, object>();
            d["type"] = "boot"; d["state"] = state; d["theme"] = theme;
            Post(Json().Serialize(d));
            PostFull();
            sentFocus = null; SyncFocus();
        }

        // mặc định của .NET chỉ cho khoảng 2 MB, đảo nhiều đất và đồ có thể dài hơn
        public static JavaScriptSerializer Json() { var j = new JavaScriptSerializer(); j.MaxJsonLength = MaxStateBytes * 2 + 1000000; return j; }

        static string ReadState(string file)
        {
            try
            {
                if (!File.Exists(file)) return null;
                string s = File.ReadAllText(file, Encoding.UTF8);
                return Json().DeserializeObject(s) is Dictionary<string, object> ? s : null;
            }
            catch { return null; }
        }

        static void SaveState(string data)
        {
            if (string.IsNullOrEmpty(data) || data.Length > MaxStateBytes) return;
            try
            {
                Directory.CreateDirectory(Config.Dir);
                string tmp = StateFile + ".tmp";
                File.WriteAllText(tmp, data, new UTF8Encoding(false));
                if (File.Exists(StateFile)) File.Replace(tmp, StateFile, StateFile + ".bak"); else File.Move(tmp, StateFile);
            }
            catch { }
        }

        public static object Val(Dictionary<string, object> d, string k) { object v; return d.TryGetValue(k, out v) ? v : null; }

        void OnMessage(object sender, CoreWebView2WebMessageReceivedEventArgs e)
        {
            if (!e.Source.StartsWith("https://" + HostName + "/", StringComparison.OrdinalIgnoreCase)) return;
            Dictionary<string, object> d;
            try { d = Json().DeserializeObject(e.TryGetWebMessageAsString()) as Dictionary<string, object>; }
            catch { return; }
            if (d == null) return;
            bool on = Val(d, "value") is bool && (bool)Val(d, "value");
            string dir = Val(d, "dir") as string, data = Val(d, "data") as string;
            // xử lý sau khi sự kiện của WebView2 kết thúc: kéo/đổi cỡ cửa sổ chạy vòng lặp riêng của Windows
            switch (Val(d, "cmd") as string)
            {
                case "ready": ready = true; if (OnReady != null) OnReady(); break;
                case "save": SaveState(data); break;
                case "drag": BeginInvoke((Action)(() => { if (!full) NcDown(2); })); break;
                case "resize": BeginInvoke((Action)(() => { int h = HitOf(dir); if (h != 0 && !full && WindowState == FormWindowState.Normal) NcDown(h); })); break;
                case "full": BeginInvoke((Action)(() => SetFull(!full))); break;
                case "max": BeginInvoke((Action)(() => { if (full) { SetFull(false); return; } WindowState = WindowState == FormWindowState.Maximized ? FormWindowState.Normal : FormWindowState.Maximized; Remember(); })); break;
                case "min": BeginInvoke((Action)(() => { Remember(); WindowState = FormWindowState.Minimized; })); break;
                case "close": BeginInvoke((Action)HideIsland); break;
                case "topmost": TopMost = on; cfg.IslandTopMost = on; cfg.Save(); break;
                case "locsettings": BeginInvoke((Action)(() => { try { Process.Start("ms-settings:privacy-location"); } catch { } })); break;
                default: { string cmd = Val(d, "cmd") as string; BeginInvoke((Action)(() => { if (OnCommand != null && cmd != null) OnCommand(cmd, d); })); break; }
            }
        }

        static int HitOf(string dir)
        {
            switch (dir)
            {
                case "w": return 10; case "e": return 11; case "n": return 12; case "nw": return 13;
                case "ne": return 14; case "s": return 15; case "sw": return 16; case "se": return 17;
            }
            return 0;
        }

        void NcDown(int hit)
        {
            // chuột đang do tiến trình WebView2 giữ nên phải hỏi trạng thái thật của phím chuột (trái hoặc phải, phòng khi đảo nút)
            if (GetAsyncKeyState(1) >= 0 && GetAsyncKeyState(2) >= 0) return; // đã thả chuột
            ReleaseCapture();
            SendMessage(Handle, 0x00A1, (IntPtr)hit, IntPtr.Zero); // WM_NCLBUTTONDOWN: để Windows tự kéo, có snap
            Remember();
        }
    }
}
