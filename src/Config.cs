using System;
using System.IO;
using System.Security.Cryptography;
using System.Text;
using System.Web.Script.Serialization;

namespace ClaudeIsland
{
    // Cấu hình lưu ở %APPDATA%\ClaudeIsland\config.json
    public class Config
    {
        public string Source { get; set; }              // auto | claudecode | web
        public int RefreshMinutes { get; set; }
        public bool AllowTokenRefresh { get; set; }
        public string SessionKeyProtected { get; set; } // mã hóa DPAPI theo tài khoản Windows
        public bool Notify { get; set; }                // báo khi dùng tới 75% và 90%

        public bool Desktop { get; set; }               // làm nền desktop trên màn hình chính

        public bool IslandTopMost { get; set; }
        public bool IslandMaximized { get; set; }
        public bool IslandFull { get; set; }            // toàn màn hình, che cả taskbar
        public int IslandX { get; set; }
        public int IslandY { get; set; }
        public int IslandW { get; set; }                // 0 = chưa từng mở: tự đặt giữa màn hình
        public int IslandH { get; set; }

        public Config()
        {
            Source = "auto";
            RefreshMinutes = 10;
            AllowTokenRefresh = true;
            SessionKeyProtected = "";
            Notify = true;
        }

        public static string Dir { get { return Path.Combine(Environment.GetFolderPath(Environment.SpecialFolder.ApplicationData), "ClaudeIsland"); } }
        static string FilePath { get { return Path.Combine(Dir, "config.json"); } }

        public static Config Load()
        {
            try
            {
                if (File.Exists(FilePath))
                {
                    var c = new JavaScriptSerializer().Deserialize<Config>(File.ReadAllText(FilePath, Encoding.UTF8));
                    if (c != null)
                    {
                        if (c.Source != "claudecode" && c.Source != "web") c.Source = "auto";
                        if (c.RefreshMinutes < 5) c.RefreshMinutes = 5;
                        if (c.RefreshMinutes > 60) c.RefreshMinutes = 60;
                        if (c.SessionKeyProtected == null) c.SessionKeyProtected = "";
                        return c;
                    }
                }
            }
            catch { }
            return new Config();
        }

        public void Save()
        {
            try
            {
                Directory.CreateDirectory(Dir);
                File.WriteAllText(FilePath, new JavaScriptSerializer().Serialize(this), Encoding.UTF8);
            }
            catch { }
        }

        public bool HasSessionKey { get { return !string.IsNullOrEmpty(SessionKeyProtected); } }

        public string GetSessionKey()
        {
            if (!HasSessionKey) return null;
            try { return Encoding.UTF8.GetString(ProtectedData.Unprotect(Convert.FromBase64String(SessionKeyProtected), null, DataProtectionScope.CurrentUser)); }
            catch { return null; }
        }

        public void SetSessionKey(string key)
        {
            SessionKeyProtected = string.IsNullOrEmpty(key) ? "" : Convert.ToBase64String(ProtectedData.Protect(Encoding.UTF8.GetBytes(key), null, DataProtectionScope.CurrentUser));
        }
    }
}
