using System;
using System.Collections.Generic;
using System.Diagnostics;
using System.Drawing;
using System.IO;
using System.Text;
using System.Threading.Tasks;
using System.Web.Script.Serialization;
using System.Windows.Forms;
using Microsoft.Win32;

namespace ClaudeIsland
{
    // Icon khay + bộ lấy số liệu. Mọi giao diện nằm trong cửa sổ đảo.
    class App : ApplicationContext
    {
        const string RunKey = @"Software\Microsoft\Windows\CurrentVersion\Run", RunName = "ClaudeIsland";
        const string UsageUrl = "https://claude.ai/settings/usage";
        const int ActiveSeconds = 40;            // Claude Code ghi log trong 40 giây gần nhất = đang chạy

        readonly Config cfg = Config.Load();
        readonly Control ui = new Control();     // để đưa việc về luồng giao diện
        readonly NotifyIcon tray = new NotifyIcon();
        readonly ToolStripMenuItem autoItem = new ToolStripMenuItem("Khởi động cùng Windows");
        readonly ActivityWatcher activity = new ActivityWatcher();
        readonly History history = new History();
        readonly System.Windows.Forms.Timer timer = new System.Windows.Forms.Timer();
        readonly IslandWindow island;
        readonly DesktopThread desktop;
        readonly ToolStripMenuItem deskItem = new ToolStripMenuItem("Làm nền desktop");

        FetchResult last;                        // lần lấy thành công gần nhất
        DateTime lastOkAt, lastCallAt = DateTime.MinValue, nextFetch = DateTime.MinValue, rateUntil = DateTime.MinValue;
        string lastError, orgId, note, sentUsage, sentHost;
        DateTime noteUntil;
        int backoffMin;                          // giãn cách khi bị giới hạn: 10, 20, 40, 60 phút
        bool fetching, wantSettings;
        Icon baseIcon, levelIcon;                // icon khay gốc và bản có vạch mức dùng
        double shownLevel = -1;
        readonly HashSet<string> warned = new HashSet<string>(), resetSeen = new HashSet<string>();

        public App(bool quiet)
        {
            ui.CreateControl();
            LoadCache();

            var menu = new ContextMenuStrip();
            var open = new ToolStripMenuItem("Mở đảo", null, delegate { ShowIsland(); });
            open.Font = new Font(open.Font, FontStyle.Bold);
            menu.Items.Add(open);
            menu.Items.Add("Làm mới số liệu", null, delegate { Fetch(true); });
            menu.Items.Add("Cài đặt", null, delegate { OpenSettings(); });
            menu.Items.Add(new ToolStripSeparator());
            autoItem.Click += delegate { SetAutostart(!IsAutostart()); PushHost(); };
            deskItem.Click += delegate { SetDesktop(!cfg.Desktop); PushHost(); };
            menu.Items.Add(deskItem);
            menu.Items.Add(autoItem);
            menu.Items.Add("Thoát", null, delegate { Quit(); });
            menu.Opening += delegate { autoItem.Checked = IsAutostart(); deskItem.Checked = cfg.Desktop; };

            baseIcon = IslandWindow.LoadIcon(SystemInformation.SmallIconSize) ?? SystemIcons.Application;
            tray.Icon = baseIcon;
            tray.Text = "Claude Island";
            tray.ContextMenuStrip = menu;
            tray.MouseUp += (s, e) => { if (e.Button == MouseButtons.Left) ToggleIsland(); };
            tray.Visible = true;

            island = new IslandWindow(cfg);
            island.OnReady = () =>
            {
                sentUsage = sentHost = null;
                island.PostBoot(Season.Key(DateTime.Now));
                PushHost(); PushUsage(); PushHistory();
                if (wantSettings) { wantSettings = false; island.Post("{\"type\":\"open\",\"what\":\"set\"}"); }
            };
            island.OnCommand = Command;
            desktop = new DesktopThread(island, a => { try { ui.BeginInvoke(a); } catch { } });
            desktop.OnReady = () => { PushHost(); PushUsage(); PushHistory(); };
            desktop.OnCommand = cmd => { if (cmd == "open") ShowIsland(); else if (cmd == "refresh") Fetch(true); };
            desktop.OnProblem = m =>
            {
                SetDesktop(false); PushHost();
                tray.ShowBalloonTip(8000, "Chưa làm nền desktop được", m, ToolTipIcon.Warning);
            };
            if (cfg.Desktop) desktop.Start(false);
            if (quiet) island.Prepare(); else ShowIsland();
            if (IsAutostart()) SetAutostart(true); // app dời chỗ hoặc bản cũ chưa có --tray: ghi lại cho đúng

            timer.Interval = 2000;
            timer.Tick += delegate { Tick(); };
            timer.Start();
            SystemEvents.PowerModeChanged += OnPower;

            if (last != null && DateTime.Now < lastOkAt.AddMinutes(cfg.RefreshMinutes)) nextFetch = lastOkAt.AddMinutes(cfg.RefreshMinutes);
            if (nextFetch < rateUntil) nextFetch = rateUntil;
            Tick();
        }

        // ------------------------------------------------------------ cửa sổ
        void ShowIsland() { island.Open(); PushUsage(); }
        void ToggleIsland() { if (island.Showing && island.WasActive) island.HideIsland(); else ShowIsland(); }
        void OpenSettings()
        {
            ShowIsland();
            if (!island.Post("{\"type\":\"open\",\"what\":\"set\"}")) wantSettings = true; // trang chưa tải xong
        }

        void SetDesktop(bool on)
        {
            if (on == cfg.Desktop) return;
            cfg.Desktop = on; cfg.Save();
            if (on) desktop.Start(true); else desktop.Stop();
        }

        void Quit()
        {
            timer.Stop();
            desktop.Stop();
            SystemEvents.PowerModeChanged -= OnPower;
            tray.Visible = false;
            tray.Dispose();
            activity.Dispose();
            island.Quitting = true;
            island.Close();
            ExitThread();
        }

        void Command(string cmd, Dictionary<string, object> d)
        {
            object v = IslandWindow.Val(d, "value");
            bool on = v is bool && (bool)v;
            switch (cmd)
            {
                case "refresh": Fetch(true); break;
                case "autostart": SetAutostart(on); break;
                case "desktop":
                    SetDesktop(on);
                    if (cfg.Desktop) Toast("Đang đưa đảo ra nền desktop, sau các icon trên màn hình chính");
                    break;
                case "notify": cfg.Notify = on; cfg.Save(); break;
                case "tokenrefresh": cfg.AllowTokenRefresh = on; cfg.Save(); break;
                case "minutes":
                    int m;
                    if (int.TryParse(Convert.ToString(v), out m) && m >= 5 && m <= 60)
                    {
                        cfg.RefreshMinutes = m; cfg.Save();
                        if (last != null && DateTime.Now >= rateUntil) nextFetch = lastOkAt.AddMinutes(m);
                    }
                    break;
                case "source":
                    string s = v as string;
                    if (s == "auto" || s == "claudecode" || s == "web") { cfg.Source = s; cfg.Save(); lastCallAt = DateTime.MinValue; Fetch(false); }
                    break;
                case "sessionkey": AskSessionKey(); break;
                case "clearkey": cfg.SetSessionKey(null); cfg.Save(); orgId = null; Fetch(false); break;
                case "usagepage": Start(UsageUrl); break;
                case "export": Export(IslandWindow.Val(d, "data") as string); return;
                case "import": Import(); return;
                case "locsettings": Start("ms-settings:privacy-location"); break;
                case "quit": Quit(); return;
            }
            PushHost();
        }

        // ------------------------------------------------------------ xuất, nhập đảo
        const string IslandFilter = "Đảo Claude Island (*.island.json)|*.island.json|Tất cả|*.*";

        void Toast(string text) { island.Post(IslandWindow.Json().Serialize(new Dictionary<string, object> { { "type", "toast" }, { "text", text } })); }

        void Export(string data)
        {
            if (string.IsNullOrEmpty(data)) return;
            using (var f = new SaveFileDialog())
            {
                f.Title = "Xuất đảo ra file"; f.Filter = IslandFilter; f.FileName = "dao-" + DateTime.Now.ToString("yyyy-MM-dd") + ".island.json";
                if (f.ShowDialog(island) != DialogResult.OK) return;
                try { File.WriteAllText(f.FileName, data, new UTF8Encoding(false)); Toast("Đã xuất đảo ra " + Path.GetFileName(f.FileName)); }
                catch (Exception e) { Toast("Không ghi được file: " + e.Message); }
            }
        }

        void Import()
        {
            using (var f = new OpenFileDialog())
            {
                f.Title = "Nhập đảo từ file"; f.Filter = IslandFilter;
                if (f.ShowDialog(island) != DialogResult.OK) return;
                try
                {
                    if (new FileInfo(f.FileName).Length > IslandWindow.MaxStateBytes) { Toast("File quá lớn, không phải đảo của Claude Island"); return; }
                    var d = new Dictionary<string, object>();
                    d["type"] = "import"; d["data"] = File.ReadAllText(f.FileName, Encoding.UTF8);   // trang tự kiểm tra nội dung
                    island.Post(IslandWindow.Json().Serialize(d));
                }
                catch (Exception e) { Toast("Không đọc được file: " + e.Message); }
            }
        }

        static void Start(string what) { try { Process.Start(what); } catch { } }

        void AskSessionKey()
        {
            using (var f = new Form())
            {
                f.Text = "Claude Island: sessionKey";
                f.FormBorderStyle = FormBorderStyle.FixedDialog;
                f.StartPosition = FormStartPosition.CenterParent;
                f.MinimizeBox = f.MaximizeBox = f.ShowInTaskbar = false;
                f.AutoScaleMode = AutoScaleMode.Dpi;
                f.Font = new Font("Segoe UI", 9f);
                f.ClientSize = new Size(480, 176);
                var l = new Label();
                l.Text = "Dán giá trị cookie sessionKey của claude.ai (bắt đầu bằng sk-ant-sid).\n\nCách lấy: mở claude.ai trên trình duyệt, bấm F12, vào Application, Cookies, https://claude.ai, dòng sessionKey.\n\nKhóa được mã hóa và chỉ lưu trên máy này. Hãy coi nó như mật khẩu.";
                l.SetBounds(12, 10, 456, 96);
                var t = new TextBox();
                t.UseSystemPasswordChar = true;
                t.SetBounds(12, 108, 456, 24);
                var ok = new Button(); ok.Text = "Lưu"; ok.DialogResult = DialogResult.OK; ok.SetBounds(292, 140, 85, 28);
                var no = new Button(); no.Text = "Hủy"; no.DialogResult = DialogResult.Cancel; no.SetBounds(383, 140, 85, 28);
                f.Controls.AddRange(new Control[] { l, t, ok, no });
                f.AcceptButton = ok; f.CancelButton = no;
                if (f.ShowDialog(island) != DialogResult.OK || t.Text.Trim().Length == 0) return;
                cfg.SetSessionKey(t.Text.Trim());
                cfg.Save();
                orgId = null;
                lastCallAt = DateTime.MinValue;
                Fetch(false);
            }
        }

        // ------------------------------------------------------------ gửi số liệu cho đảo
        static long Ms(DateTime local) { return (long)(local.ToUniversalTime() - new DateTime(1970, 1, 1, 0, 0, 0, DateTimeKind.Utc)).TotalMilliseconds; }

        static object Dto(UsageWindow w)
        {
            // qua giờ đặt lại mà chưa có số mới: không hiện số của chu kỳ trước
            if (w == null || !w.Percent.HasValue || (w.ResetsAt.HasValue && DateTime.Now >= w.ResetsAt.Value)) return null;
            var d = new Dictionary<string, object>();
            d["left"] = Math.Round(Math.Max(0, Math.Min(100, 100 - w.Percent.Value)), 1);
            d["resetAt"] = w.ResetsAt.HasValue ? Ms(w.ResetsAt.Value) : 0L;
            return d;
        }

        static string First(string s) { return s == null ? null : s.Split(new[] { " | " }, StringSplitOptions.None)[0]; }

        void PushUsage()
        {
            if (noteUntil < DateTime.Now) note = null;
            var d = new Dictionary<string, object>();
            d["type"] = "usage";
            d["five"] = last != null ? Dto(last.FiveHour) : null;
            d["week"] = last != null ? Dto(last.Week) : null;
            d["running"] = activity.ActiveWithin(ActiveSeconds);
            d["okAt"] = last != null ? Ms(lastOkAt) : 0L;
            d["source"] = last != null ? last.Source : null;
            d["error"] = First(lastError);
            d["note"] = note;
            string j = new JavaScriptSerializer().Serialize(d);
            if (j != sentUsage && island.Post(j)) sentUsage = j;
            desktop.Usage(j);

            string tip = "Claude Island";
            if (last != null)
            {
                if (Dto(last.FiveHour) != null) tip += "\nPhiên 5 giờ: đã dùng " + Math.Round(last.FiveHour.Percent.Value) + "%";
                if (Dto(last.Week) != null) tip += "\nTuần: đã dùng " + Math.Round(last.Week.Percent.Value) + "%";
            }
            if (tray.Text != tip) tray.Text = tip;
            ShowLevel();
        }

        void PushHistory()
        {
            var d = new Dictionary<string, object>();
            d["type"] = "history"; d["rows"] = history.Recent();
            string j = IslandWindow.Json().Serialize(d);
            island.Post(j);
            desktop.History(j);
        }

        // vạch dưới icon khay: lấy phiên hoặc tuần, cái nào đã dùng nhiều hơn
        void ShowLevel()
        {
            double used = -1;
            if (last != null) foreach (var w in new[] { last.FiveHour, last.Week }) if (Dto(w) != null) used = Math.Max(used, Math.Round(w.Percent.Value));
            if (used == shownLevel) return;
            shownLevel = used;
            var old = levelIcon;
            try { levelIcon = used < 0 ? null : TrayIcon.Make(baseIcon, used); } catch { levelIcon = null; }
            tray.Icon = levelIcon ?? baseIcon;
            if (old != null) old.Dispose();
        }

        void PushHost()
        {
            var d = new Dictionary<string, object>();
            d["type"] = "host";
            d["autostart"] = IsAutostart();
            d["topmost"] = cfg.IslandTopMost;
            d["desktop"] = cfg.Desktop;
            d["source"] = cfg.Source;
            d["minutes"] = cfg.RefreshMinutes;
            d["tokenRefresh"] = cfg.AllowTokenRefresh;
            d["notify"] = cfg.Notify;
            d["hasKey"] = cfg.HasSessionKey;
            d["battery"] = SystemInformation.PowerStatus.PowerLineStatus == PowerLineStatus.Offline;
            d["status"] = Status();
            string j = new JavaScriptSerializer().Serialize(d);
            if (j != sentHost && island.Post(j)) sentHost = j;
            desktop.Host(j);
        }

        // các dòng tình trạng cho bảng cài đặt; không chứa token hay khóa
        List<string> Status()
        {
            var l = new List<string>();
            if (last != null) l.Add("Lấy số gần nhất lúc " + lastOkAt.ToString("HH:mm dd/MM") + " qua " + last.Source);
            if (DateTime.Now < rateUntil) l.Add("Anthropic đang giới hạn tần suất, sẽ thử lại lúc " + rateUntil.ToString("HH:mm"));
            if (lastError != null) l.AddRange(lastError.Split(new[] { " | " }, StringSplitOptions.None));
            var cc = UsageClient.ReadClaudeCodeCreds();
            if (cc == null) l.Add("Không thấy đăng nhập Claude Code trên máy này");
            else if (cc.ExpiresAtMs > 0)
            {
                var e = new DateTime(1970, 1, 1, 0, 0, 0, DateTimeKind.Utc).AddMilliseconds(cc.ExpiresAtMs).ToLocalTime();
                l.Add("Đăng nhập Claude Code: " + (cc.Expired ? "token hết hạn lúc " : "còn hạn tới ") + e.ToString("HH:mm dd/MM"));
            }
            return l;
        }

        // ------------------------------------------------------------ lấy số liệu
        void Tick()
        {
            if (last != null && DateTime.Now >= rateUntil)
                foreach (var w in new[] { last.FiveHour, last.Week }) // vừa qua giờ đặt lại: lấy số mới một lần
                    if (w != null && w.ResetsAt.HasValue && DateTime.Now > w.ResetsAt.Value.AddSeconds(60) && lastOkAt < w.ResetsAt.Value
                        && resetSeen.Add(w.Key + "|" + w.ResetsAt.Value.ToString("o"))) nextFetch = DateTime.Now;
            if (!fetching && DateTime.Now >= nextFetch) Fetch(false);
            PushUsage();
            island.SyncFocus();
        }

        void Say(string s) { note = s; noteUntil = DateTime.Now.AddSeconds(8); PushUsage(); }

        void Fetch(bool user)
        {
            if (fetching) return;
            if (DateTime.Now < rateUntil) { if (user) Say("Đang tạm hoãn tới " + rateUntil.ToString("HH:mm") + " để Anthropic không chặn thêm"); return; }
            if (user && (DateTime.Now - lastCallAt).TotalSeconds < 60) { Say("Vừa cập nhật xong, thử lại sau khoảng 1 phút"); return; }
            fetching = true;
            lastCallAt = DateTime.Now;
            string source = cfg.Source, key = cfg.GetSessionKey(), org = orgId;
            bool refresh = cfg.AllowTokenRefresh;
            Task.Factory.StartNew(() =>
            {
                FetchResult r;
                try { r = UsageClient.Fetch(source, key, org, refresh); }
                catch (Exception e) { r = new FetchResult(); r.Ok = false; r.Error = e.Message; }
                try { ui.BeginInvoke((Action)(() => Done(r))); } catch { }
            });
        }

        void Done(FetchResult r)
        {
            fetching = false;
            if (r.Ok)
            {
                last = r; lastOkAt = DateTime.Now; lastError = null; backoffMin = 0; rateUntil = DateTime.MinValue;
                if (r.OrgId != null) orgId = r.OrgId;
                nextFetch = DateTime.Now.AddMinutes(cfg.RefreshMinutes);
                Warn(r.FiveHour, "phiên 5 giờ"); Warn(r.Week, "tuần");
                SaveCache();
                history.Add(r, lastOkAt); PushHistory();
            }
            else if (r.RateLimited)
            {
                backoffMin = backoffMin == 0 ? 10 : Math.Min(60, backoffMin * 2);
                rateUntil = nextFetch = DateTime.Now.AddSeconds(Math.Max(backoffMin * 60, r.RetryAfterSec));
                lastError = last == null ? r.Error : null; // đang có số cũ thì vẫn hiện số cũ
                SaveCache();
            }
            else
            {
                lastError = r.Error;
                if (r.Error != null && r.Error.Contains("sessionKey")) orgId = null;
                nextFetch = DateTime.Now.AddMinutes(5);
            }
            PushUsage(); PushHost();
        }

        // báo một lần khi tới 75% và 90% trong mỗi chu kỳ
        void Warn(UsageWindow w, string name)
        {
            if (!cfg.Notify || w == null || !w.Percent.HasValue || w.Percent.Value < 75) return;
            string lv = w.Percent.Value >= 90 ? "90" : "75";
            if (!warned.Add(w.Key + lv + (w.ResetsAt.HasValue ? w.ResetsAt.Value.ToString("yyyyMMddHH") : ""))) return;
            string m = "Đã dùng " + Math.Round(w.Percent.Value) + "% quota " + name + ".";
            if (w.ResetsAt.HasValue) m += " Đặt lại lúc " + w.ResetsAt.Value.ToString("HH:mm dd/MM") + ".";
            tray.ShowBalloonTip(8000, lv == "90" ? "Claude sắp chạm giới hạn" : "Claude: mức dùng đang cao", m, ToolTipIcon.Warning);
        }

        void OnPower(object s, PowerModeChangedEventArgs e)
        {
            if (e.Mode == PowerModes.StatusChange) try { ui.BeginInvoke((Action)PushHost); } catch { } // cắm hoặc rút sạc
            if (e.Mode == PowerModes.Resume) try { ui.BeginInvoke((Action)(() => { var t = DateTime.Now.AddSeconds(20); nextFetch = t > rateUntil ? t : rateUntil; })); } catch { }
        }

        // ------------------------------------------------------------ nhớ số gần nhất để mở lại app không phải gọi ngay
        static string CacheFile { get { return Path.Combine(Config.Dir, "cache.json"); } }

        void SaveCache()
        {
            try
            {
                var c = new CacheDto();
                c.Windows = new List<WinDto>();
                if (last != null)
                {
                    c.Source = last.Source; c.OkAtTicks = lastOkAt.Ticks;
                    foreach (var w in new[] { last.FiveHour, last.Week })
                        if (w != null) c.Windows.Add(new WinDto { Key = w.Key, Pct = w.Percent, ResetTicks = w.ResetsAt.HasValue ? w.ResetsAt.Value.Ticks : 0 });
                }
                c.RateUntilTicks = rateUntil > DateTime.Now ? rateUntil.Ticks : 0;
                c.BackoffMin = backoffMin;
                Directory.CreateDirectory(Config.Dir);
                File.WriteAllText(CacheFile, new JavaScriptSerializer().Serialize(c), Encoding.UTF8);
            }
            catch { }
        }

        void LoadCache()
        {
            try
            {
                if (!File.Exists(CacheFile)) return;
                var c = new JavaScriptSerializer().Deserialize<CacheDto>(File.ReadAllText(CacheFile, Encoding.UTF8));
                if (c == null) return;
                var ru = new DateTime(Math.Max(0, c.RateUntilTicks));
                if (ru > DateTime.Now && ru < DateTime.Now.AddHours(2)) { rateUntil = ru; backoffMin = c.BackoffMin; }
                var at = new DateTime(Math.Max(0, c.OkAtTicks));
                if (c.Windows == null || at > DateTime.Now || DateTime.Now - at > TimeSpan.FromDays(8)) return;
                var r = new FetchResult(); r.Ok = true; r.Source = c.Source ?? "";
                foreach (var d in c.Windows)
                {
                    var w = new UsageWindow(); w.Key = d.Key; w.Percent = d.Pct;
                    if (d.ResetTicks > 0) w.ResetsAt = new DateTime(d.ResetTicks);
                    if (d.Key == "five_hour") r.FiveHour = w; else if (d.Key == "seven_day") r.Week = w;
                }
                if (r.FiveHour == null && r.Week == null) return;
                last = r; lastOkAt = at;
            }
            catch { }
        }

        // ------------------------------------------------------------ khởi động cùng Windows
        static bool IsAutostart()
        {
            try { using (var k = Registry.CurrentUser.OpenSubKey(RunKey, false)) return k != null && k.GetValue(RunName) != null; }
            catch { return false; }
        }

        static void SetAutostart(bool on)
        {
            try
            {
                using (var k = Registry.CurrentUser.CreateSubKey(RunKey))
                    if (on) k.SetValue(RunName, "\"" + Application.ExecutablePath + "\" " + Program.TrayArg);
                    else if (k.GetValue(RunName) != null) k.DeleteValue(RunName);
            }
            catch { }
        }
    }
}
