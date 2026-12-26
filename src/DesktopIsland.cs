using System;
using System.Collections.Generic;
using System.Drawing;
using System.Drawing.Drawing2D;
using System.Drawing.Imaging;
using System.Globalization;
using System.IO;
using System.Threading.Tasks;
using System.Windows.Forms;
using Microsoft.Win32;

using Microsoft.Web.WebView2.Core;
using Microsoft.Web.WebView2.WinForms;

namespace ClaudeIsland
{
    // Đảo làm nền desktop trên màn hình chính, để ngắm và xem số liệu: trang này không ghi gì vào đảo đã lưu.
    // Desktop đang thấy được   -> cảnh 3D chạy thật
    // Vừa bị che               -> chụp một tấm ảnh đặt lên trên rồi ngừng vẽ
    // Bị che lâu               -> gỡ hẳn trang 3D, chỉ còn tấm ảnh
    // Vừa sửa đảo xong trong app -> dựng lại theo đảo mới
    // Mọi hàm ở đây chạy trên luồng riêng của DesktopThread; với cửa sổ đảo thì chỉ đọc trạng thái, còn việc gì phải làm thì gửi qua toUi.
    class DesktopIsland : IDisposable
    {
        const int UnloadSeconds = 180, PauseSeconds = 2;

        readonly IslandWindow island;
        readonly Action<Action> toUi;
        readonly Timer timer = new Timer();
        readonly DesktopMouse mouse = new DesktopMouse();
        DesktopWindow win;
        WebView2 web;
        bool hasStill;                                   // có tấm ảnh dùng được để che lúc đang dựng cảnh
        bool on, starting, busy, ready, painted, paused, wantStill;
        volatile bool locked;
        bool? sentFocus;
        int run;                                         // đổi số mỗi lần gỡ trang: việc đang chờ của trang cũ tự bỏ
        DateTime unseenAt = DateTime.MinValue, retryAt = DateTime.MinValue;
        string usage, host, history, sentUsage, sentHost, sentHistory;
        string shown;                                    // đảo đang bày trên nền, xem Look
        DateTime checkedAt = DateTime.MinValue;          // giờ của file đảo ở lần so gần nhất

        public Action OnReady;
        public Action<string> OnProblem, OnCommand;

        public DesktopIsland(IslandWindow island, Action<Action> toUi)
        {
            this.island = island;
            this.toUi = toUi;
            timer.Interval = 500;
            timer.Tick += delegate { Tick(); };
            mouse.OnMove = p => Pointer(p, "");
            mouse.OnClick = p => Pointer(p, ",\"click\":true");
            mouse.OnLeave = () => Post("{\"type\":\"pointer\",\"off\":true}");
            SystemEvents.SessionSwitch += OnSession;
        }

        static string StillFile { get { return Path.Combine(Environment.GetFolderPath(Environment.SpecialFolder.LocalApplicationData), "ClaudeIsland", "desktop.png"); } }

        // fresh: vừa bật, cần chụp ảnh mới dù cửa sổ đảo đang mở; ảnh cũ có thể từ lâu lắm rồi nên không dùng
        public void Start(bool fresh)
        {
            on = true;
            hasStill = !fresh && File.Exists(StillFile);
            wantStill = !hasStill;
            retryAt = DateTime.MinValue;
            timer.Start();                               // nhịp đầu tiên sau nửa giây, khi app đã dựng xong
        }

        public void Stop()
        {
            on = false;
            timer.Stop();
            Unload();
            CloseWindow();
        }

        public void Dispose()
        {
            SystemEvents.SessionSwitch -= OnSession;
            Stop();
            mouse.Dispose();
            timer.Dispose();
        }

        void OnSession(object s, SessionSwitchEventArgs e)
        {
            if (e.Reason == SessionSwitchReason.SessionLock) locked = true;
            if (e.Reason == SessionSwitchReason.SessionUnlock) locked = false;
        }

        public void Usage(string json) { usage = json; Feed(); }
        public void Host(string json) { host = json; Feed(); }
        public void History(string json) { history = json; Feed(); }
        void Feed()
        {
            if (usage != sentUsage && Post(usage)) sentUsage = usage;
            if (host != sentHost && Post(host)) sentHost = host;
            if (history != sentHistory && Post(history)) sentHistory = history;
        }

        bool Post(string json)
        {
            if (json == null || !ready || web == null) return false;
            try { web.CoreWebView2.PostWebMessageAsString(json); return true; } catch { return false; }
        }
        bool Post(string type, bool value) { return Post("{\"type\":\"" + type + "\",\"value\":" + (value ? "true" : "false") + "}"); }

        // vị trí tính theo phần của màn hình, để trang không phải biết tỉ lệ phóng của Windows
        void Pointer(Point p, string more)
        {
            if (!painted || paused || win == null) return;
            var s = DesktopLayer.Primary;
            if (!s.Contains(p)) { Post("{\"type\":\"pointer\",\"off\":true}"); return; }
            Post(string.Format(CultureInfo.InvariantCulture, "{{\"type\":\"pointer\",\"x\":{0:0.#####},\"y\":{1:0.#####}{2}}}", (double)p.X / s.Width, (double)p.Y / s.Height, more));
        }

        // ------------------------------------------------------------ nhịp chính
        void Tick()
        {
            if (!on || busy || !Place()) return;
            mouse.Listen(painted && !paused);

            bool open = island.Showing;
            if (!open && island.HasWeb) toUi(island.Unload);
            bool want = !locked && (wantStill || DesktopLayer.Seen(DesktopLayer.Primary));
            if (want)
            {
                unseenAt = DateTime.MinValue;
                if (web == null) { if (!starting && DateTime.Now >= retryAt) Load(); }
                else if (paused) Resume();
                else if (painted)
                {
                    bool focus = DesktopLayer.Focused;
                    if (sentFocus != focus && Post("focus", focus)) sentFocus = focus;
                    if (wantStill) Snap();               // đã có hình: chụp lại một tấm, cảnh vẫn chạy tiếp
                    else if (!open && Changed()) Rebuild();
                }
                return;
            }
            if (web == null) return;
            if (unseenAt == DateTime.MinValue) unseenAt = DateTime.Now;
            double unseen = (DateTime.Now - unseenAt).TotalSeconds;
            if (!paused) { if (painted && unseen >= PauseSeconds) Pause(); }
            else if (unseen >= UnloadSeconds) Unload();
        }

        // phần của file đảo làm nền trông khác đi: bỏ các bản đã lưu và giờ định vị
        static string Look()
        {
            try
            {
                var d = IslandWindow.Json().DeserializeObject(File.ReadAllText(IslandWindow.StateFile)) as Dictionary<string, object>;
                d.Remove("saves");
                var set = IslandWindow.Val(d, "set") as Dictionary<string, object>;
                var city = set == null ? null : IslandWindow.Val(set, "city") as Dictionary<string, object>;
                if (city != null) city.Remove("at");
                return IslandWindow.Json().Serialize(d);
            }
            catch { return null; }
        }

        bool Changed()
        {
            var at = File.GetLastWriteTimeUtc(IslandWindow.StateFile);
            if (at == checkedAt) return false;
            checkedAt = at;
            string now = Look();
            return now != null && now != shown;
        }

        async void Rebuild()
        {
            int mine = run;
            busy = true;
            await Capture();
            busy = false;
            if (mine != run || web == null || win == null) return;
            if (hasStill) win.ShowStill(true);
            ready = painted = false; sentFocus = null;
            try { web.CoreWebView2.Reload(); } catch { Unload(); }
        }

        // Cửa sổ nền còn nằm đúng chỗ không; Explorer khởi động lại là nó mất theo, phải dựng cái mới
        bool Place()
        {
            var screen = DesktopLayer.Primary;
            if (win != null && (!win.IsHandleCreated || !DesktopLayer.Attached(win.Handle))) { Unload(); CloseWindow(); }
            if (!DesktopLayer.Present) return false;
            if (win != null) return DesktopLayer.Fit(win.Handle, screen);
            if (!DesktopLayer.Supported) { Problem("Cách này cần Windows 11 bản 24H2 trở lên."); return false; }
            win = new DesktopWindow(StillFile, screen);
            win.Show();
            if (DesktopLayer.Attach(win.Handle, screen))
            {
                if (hasStill) { win.ShowStill(true); win.Appear(); }
                return true;
            }
            CloseWindow();
            Problem("Windows không cho đặt đảo ra sau icon.");
            return false;
        }

        void Problem(string text)
        {
            Stop();
            if (OnProblem != null) OnProblem(text);
        }

        void CloseWindow()
        {
            if (win == null) return;
            var w = win;
            win = null;
            try { if (w.IsHandleCreated) { w.Hide(); DesktopLayer.Detach(w.Handle); } } catch { }
            try { w.Dispose(); } catch { }
        }

        // ------------------------------------------------------------ trang 3D
        async void Load()
        {
            int mine = ++run;
            starting = true;
            try
            {
                var home = win;
                var w = await IslandWeb.Create(home, "WebView2Desktop", OnMessage, () => { if (mine == run) Crashed(); });
                if (mine != run || win != home) { home.Controls.Remove(w); w.Dispose(); return; }
                web = w;
                if (hasStill) win.ShowStill(true);       // ảnh nằm trên cho tới khi cảnh vẽ xong
                else web.BringToFront();                 // chưa có ảnh: cửa sổ còn trong suốt, vẫn thấy hình nền cũ
                web.CoreWebView2.Navigate(IslandWeb.Desktop);
            }
            catch (Exception e)
            {
                if (mine != run) return;
                retryAt = DateTime.Now.AddMinutes(1);
                if (wantStill) Problem(IslandWeb.Explain(e));
            }
            finally { if (mine == run) starting = false; }
        }

        void Crashed()
        {
            ready = painted = false;
            sentFocus = null;
            if (win != null && hasStill) win.ShowStill(true);
        }

        void Unload()
        {
            run++;
            starting = ready = painted = paused = false;
            sentFocus = null; sentUsage = sentHost = sentHistory = null;
            unseenAt = DateTime.MinValue;
            if (web == null) return;
            var w = web;
            web = null;
            try { mouse.Listen(false); if (win != null) { if (on && hasStill) win.ShowStill(true); win.Controls.Remove(w); } w.Dispose(); } catch { }
        }

        void OnMessage(object sender, CoreWebView2WebMessageReceivedEventArgs e)
        {
            if (web == null || sender != web.CoreWebView2 || !IslandWeb.IsIsland(e.Source)) return;
            string cmd = null;
            try
            {
                var d = IslandWindow.Json().DeserializeObject(e.TryGetWebMessageAsString()) as Dictionary<string, object>;
                if (d != null) cmd = IslandWindow.Val(d, "cmd") as string;
            }
            catch { }
            // chỉ nhận mấy lệnh này: nền desktop không được lưu hay đổi gì
            if (cmd == "ready")
            {
                ready = true; sentUsage = sentHost = sentHistory = null;
                checkedAt = File.GetLastWriteTimeUtc(IslandWindow.StateFile);
                shown = Look();
                Post(IslandWindow.BootMessage(Season.Key(DateTime.Now)));
                if (OnReady != null) OnReady();
                Feed();
            }
            else if (cmd == "painted")
            {
                bool first = !painted;
                painted = true;
                if (!paused && win != null) { win.ShowStill(false); win.Appear(); }
                if (first) Tidy(run);
            }
            else if ((cmd == "refresh" || cmd == "open") && OnCommand != null) OnCommand(cmd);
        }

        // dựng đảo xong còn nhiều dữ liệu tạm: bảo trình duyệt dọn một lần
        async void Tidy(int mine)
        {
            await Task.Delay(3000);
            if (mine != run || web == null) return;
            try { web.CoreWebView2.MemoryUsageTargetLevel = CoreWebView2MemoryUsageTargetLevel.Low; } catch { return; }
            await Task.Delay(1500);
            if (mine != run || web == null) return;
            try { web.CoreWebView2.MemoryUsageTargetLevel = CoreWebView2MemoryUsageTargetLevel.Normal; } catch { }
        }

        async void Snap()
        {
            busy = true;
            await Capture();
            busy = wantStill = false;
        }

        async void Pause()
        {
            int mine = run;
            busy = true;
            await Capture();
            busy = wantStill = false;
            if (mine != run || web == null || win == null) return;
            if (hasStill) win.ShowStill(true);
            mouse.Listen(false);
            paused = true; sentFocus = null;
            Post("visible", false);
        }

        async Task Capture()
        {
            int mine = run;
            try
            {
                string tmp = StillFile + ".tmp";
                using (var f = File.Create(tmp)) await web.CoreWebView2.CapturePreviewAsync(CoreWebView2CapturePreviewImageFormat.Png, f);
                if (mine == run) { File.Copy(tmp, StillFile, true); hasStill = true; }
                File.Delete(tmp);
            }
            catch { }                                    // không chụp được thì dùng ảnh cũ
        }

        void Resume()
        {
            paused = false;
            Post("visible", true);                       // trang báo "painted" khi đã vẽ lại, lúc đó mới cất ảnh
        }
    }

    // Cửa sổ nằm sau icon: trang 3D ở dưới, tấm ảnh chụp ở trên
    class DesktopWindow : Form
    {
        readonly Still still;
        readonly Timer fade = new Timer();
        int alpha;

        public DesktopWindow(string file, Rectangle screen)
        {
            Text = "Claude Island Desktop";
            FormBorderStyle = FormBorderStyle.None;
            AutoScaleMode = AutoScaleMode.None;
            StartPosition = FormStartPosition.Manual;
            ShowInTaskbar = false;
            BackColor = Color.FromArgb(22, 51, 111);
            // Ở ngoài màn hình cho tới khi gắn xong. Cố ý thấp hơn 1 điểm: gắn vào desktop rồi mà không đổi kích thước
            // thì Windows không cấp lại vùng vẽ, ảnh tĩnh sẽ không hiện.
            Bounds = new Rectangle(-32000, -32000, screen.Width, screen.Height - 1);
            still = new Still(file) { Dock = DockStyle.Fill, BackColor = BackColor, Visible = false };
            fade.Interval = 15;
            fade.Tick += delegate { Fade(); };
            Controls.Add(still);
        }

        protected override bool ShowWithoutActivation { get { return true; } }

        public void ShowStill(bool on)
        {
            if (!on || still.Visible) { still.Visible = on; return; }
            still.Prepare();                             // giải mã xong mới hiện, trong lúc đó cảnh cũ vẫn còn đó
            still.Visible = true;
            still.BringToFront();
            still.Update();
            still.Release();
        }

        // hiện dần lên trên hình nền của Windows, chỉ một lần sau khi đã có hình
        public void Appear() { if (alpha == 0 && !fade.Enabled) fade.Start(); }
        void Fade()
        {
            alpha = Math.Min(255, alpha + 17);
            DesktopLayer.Alpha(Handle, alpha);
            if (alpha == 255) fade.Stop();
        }

        protected override void Dispose(bool disposing)
        {
            if (disposing) fade.Dispose();
            base.Dispose(disposing);
        }

        // Đọc file mỗi lần vẽ thay vì giữ ảnh: ảnh kín màn hình tốn hơn chục MB mà rất hiếm khi phải vẽ lại.
        // Giải mã mất vài trăm mili giây nên làm xong ngoài màn hình rồi mới chép ra một lần; vẽ thẳng ra thì thấy ảnh quét từ trên xuống.
        class Still : Control
        {
            readonly string file;
            Bitmap ready;                                // có sẵn trong lúc ShowStill đang chạy
            public Still(string file)
            {
                this.file = file;
                SetStyle(ControlStyles.AllPaintingInWmPaint | ControlStyles.UserPaint | ControlStyles.ResizeRedraw | ControlStyles.Opaque, true);
            }

            public void Prepare() { Release(); ready = Decode(); Invalidate(); }
            public void Release() { if (ready != null) { ready.Dispose(); ready = null; } }

            Bitmap Decode()
            {
                if (Width <= 0 || Height <= 0) return null;
                var b = new Bitmap(Width, Height, PixelFormat.Format32bppRgb);
                using (var g = Graphics.FromImage(b))
                {
                    g.Clear(BackColor);
                    try
                    {
                        using (var f = new FileStream(file, FileMode.Open, FileAccess.Read, FileShare.ReadWrite | FileShare.Delete))
                        using (var img = Image.FromStream(f, false, false))
                        {
                            int dw = img.Width - Width, dh = img.Height - Height;
                            g.CompositingMode = CompositingMode.SourceCopy;
                            // trình duyệt làm tròn lên nên ảnh chụp thường dư 1 điểm: cắt đi, vì co lại cả tấm chậm gấp chục lần
                            if (dw >= 0 && dh >= 0 && dw <= 4 && dh <= 4) g.DrawImage(img, new Rectangle(0, 0, img.Width, img.Height));
                            else
                            {
                                float k = Math.Max((float)Width / img.Width, (float)Height / img.Height); // phủ kín, giữ tỉ lệ
                                g.DrawImage(img, (Width - img.Width * k) / 2, (Height - img.Height * k) / 2, img.Width * k, img.Height * k);
                            }
                        }
                    }
                    catch { }                            // ảnh hỏng thì để màu nền
                }
                return b;
            }

            protected override void OnPaint(PaintEventArgs e)
            {
                var b = ready ?? Decode();
                if (b == null) return;
                e.Graphics.CompositingMode = CompositingMode.SourceCopy;
                e.Graphics.DrawImage(b, new Rectangle(0, 0, b.Width, b.Height));
                if (b != ready) b.Dispose();
            }
        }
    }
}
