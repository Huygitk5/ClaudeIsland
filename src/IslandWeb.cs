using System;
using System.IO;
using System.Threading.Tasks;
using System.Windows.Forms;

using Microsoft.Web.WebView2.Core;
using Microsoft.Web.WebView2.WinForms;

namespace ClaudeIsland
{
    // Dựng một WebView2 chạy trang 3D trong thư mục web\ cạnh file .exe, dùng chung cho cửa sổ đảo và nền desktop.
    static class IslandWeb
    {
        const string HostName = "island.example";        // tên miền ảo, trỏ vào thư mục web\ trên máy
        const string Site = "https://" + HostName + "/";
        public const string Home = Site + "index.html", Desktop = Home + "?desktop=1";
        static readonly object gate = new object();
        static bool loaderSet;

        public static bool IsIsland(string uri) { return uri != null && uri.StartsWith(Site, StringComparison.OrdinalIgnoreCase); }

        // folder: nơi trình duyệt giữ dữ liệu; mỗi thư mục là một tiến trình trình duyệt riêng
        // chưa tải trang nào: bên gọi giữ lại WebView2 trước rồi mới Navigate, để không lỡ tin đầu tiên của trang
        public static async Task<WebView2> Create(Control parent, string folder, EventHandler<CoreWebView2WebMessageReceivedEventArgs> onMessage, Action onCrash)
        {
            string dir = Path.GetDirectoryName(Application.ExecutablePath);
            string pages = Path.Combine(dir, "web");
            if (!File.Exists(Path.Combine(pages, "index.html"))) throw new Exception("Thiếu thư mục web\\ cạnh ClaudeIsland.exe. Hãy chạy lại build.cmd.");

            lock (gate) if (!loaderSet)
            {
                string arch = !Environment.Is64BitProcess ? "win-x86"
                    : Environment.GetEnvironmentVariable("PROCESSOR_ARCHITECTURE") == "ARM64" ? "win-arm64" : "win-x64";
                CoreWebView2Environment.SetLoaderDllFolderPath(Path.Combine(dir, "runtimes", arch, "native"));   // chỉ được gọi một lần
                loaderSet = true;
            }

            string data = Path.Combine(Environment.GetFolderPath(Environment.SpecialFolder.LocalApplicationData), "ClaudeIsland", folder);
            var env = await CoreWebView2Environment.CreateAsync(null, data, null);
            var w = new WebView2();
            bool ok = false;
            try
            {
                w.DefaultBackgroundColor = parent.BackColor;
                w.Dock = DockStyle.Fill;
                parent.Controls.Add(w);                  // nằm dưới cùng: bên gọi tự đưa lên khi muốn cho thấy
                await w.EnsureCoreWebView2Async(env);
                Setup(w.CoreWebView2, pages, onMessage, onCrash);
                ok = true;
                return w;
            }
            finally
            {
                if (!ok) { parent.Controls.Remove(w); w.Dispose(); }
            }
        }

        static void Setup(CoreWebView2 core, string pages, EventHandler<CoreWebView2WebMessageReceivedEventArgs> onMessage, Action onCrash)
        {
            core.Settings.AreDefaultContextMenusEnabled = false;
            core.Settings.AreDevToolsEnabled = false;
            core.Settings.UserAgent += " " + Program.Agent; // Nominatim (OpenStreetMap) yêu cầu app tự xưng tên
            core.Settings.IsStatusBarEnabled = false;
            core.Settings.IsZoomControlEnabled = false;
            core.Settings.AreBrowserAcceleratorKeysEnabled = false;
            core.SetVirtualHostNameToFolderMapping(HostName, pages, CoreWebView2HostResourceAccessKind.Deny);
            core.NavigationStarting += (s, e) => { if (!IsIsland(e.Uri)) e.Cancel = true; };
            core.NewWindowRequested += (s, e) => { e.Handled = true; };
            // chỉ cho phép hỏi vị trí, và chỉ từ trang đảo; mọi quyền khác (micro, camera, clipboard…) đều từ chối
            core.PermissionRequested += (s, e) =>
            {
                bool ok = e.PermissionKind == CoreWebView2PermissionKind.Geolocation && IsIsland(e.Uri);
                e.State = ok ? CoreWebView2PermissionState.Allow : CoreWebView2PermissionState.Deny;
            };
            core.WebMessageReceived += onMessage;
            core.ProcessFailed += (s, e) =>
            {
                onCrash();
                if (e.ProcessFailedKind == CoreWebView2ProcessFailedKind.RenderProcessExited) try { core.Reload(); } catch { }
            };
        }

        public static string Explain(Exception e)
        {
            return e is WebView2RuntimeNotFoundException
                ? "Máy chưa có Microsoft Edge WebView2 Runtime.\nTải bản Evergreen tại developer.microsoft.com/microsoft-edge/webview2 rồi mở lại app."
                : "Không mở được đảo.\n" + e.Message;
        }
    }
}
