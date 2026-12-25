// Claude Island: hòn đảo 3D trên desktop theo giờ, thời tiết thật và mức dùng Claude.
// Viết bằng C# 5 để build được bằng csc.exe có sẵn trong Windows (xem build.cmd).

using System;
using System.Net;
using System.Reflection;
using System.Runtime.InteropServices;
using System.Threading;
using System.Windows.Forms;

namespace ClaudeIsland
{
    static class Program
    {
        [DllImport("user32.dll")]
        static extern bool SetProcessDPIAware();

        public const string TrayArg = "--tray";   // Windows tự mở lúc đăng nhập: chỉ nằm ở khay
        public static readonly string Agent = "ClaudeIsland/" + Assembly.GetExecutingAssembly().GetName().Version.ToString(2);

        [STAThread]
        static void Main(string[] args)
        {
            bool created, quiet = Array.IndexOf(args, TrayArg) >= 0;
            using (var mutex = new Mutex(true, "Local\\ClaudeIsland_SingleInstance", out created))
            {
                if (!created) { if (!quiet) IslandWindow.AskRunningInstanceToShow(); return; } // đang chạy sẵn: chỉ gọi đảo hiện lên
                try { SetProcessDPIAware(); } catch { }
                ServicePointManager.SecurityProtocol |= SecurityProtocolType.Tls12;
                Application.EnableVisualStyles();
                Application.SetCompatibleTextRenderingDefault(false);
                Application.Run(new App(quiet));
                GC.KeepAlive(mutex);
            }
        }
    }
}
