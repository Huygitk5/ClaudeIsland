using System;
using System.Collections.Generic;
using System.Globalization;
using System.IO;
using System.Text;

namespace ClaudeIsland
{
    // Lịch sử mức dùng để vẽ biểu đồ, chỉ nằm trên máy: %APPDATA%\ClaudeIsland\history.csv
    // Mỗi dòng: phút Unix, % phiên, % tuần, phút đặt lại phiên, phút đặt lại tuần. -1 = không có số.
    class History
    {
        const int KeepDays = 35, SendDays = 8;
        const int BeatMinutes = 25;     // số không đổi thì vẫn ghi đều để biết app đang chạy

        readonly List<double[]> rows = new List<double[]>();
        static string FilePath { get { return Path.Combine(Config.Dir, "history.csv"); } }
        static double Minutes(DateTime local) { return Math.Floor((local.ToUniversalTime() - new DateTime(1970, 1, 1, 0, 0, 0, DateTimeKind.Utc)).TotalMinutes); }
        static string Line(double[] r) { return string.Join(",", Array.ConvertAll(r, v => v.ToString("0.#", CultureInfo.InvariantCulture))); }

        public History()
        {
            try
            {
                if (!File.Exists(FilePath)) return;
                double now = Minutes(DateTime.Now), min = now - KeepDays * 1440;
                int read = 0;
                foreach (string s in File.ReadAllLines(FilePath, Encoding.UTF8))
                {
                    read++;
                    string[] p = s.Split(',');
                    if (p.Length != 5) continue;
                    var r = new double[5];
                    bool ok = true;
                    for (int i = 0; i < 5; i++) ok &= double.TryParse(p[i], NumberStyles.Float, CultureInfo.InvariantCulture, out r[i]);
                    // đồng hồ máy bị chỉnh lùi: bỏ các dòng ở tương lai để thời gian luôn tăng dần
                    if (ok && r[0] >= min && r[0] <= now && (rows.Count == 0 || r[0] > rows[rows.Count - 1][0])) rows.Add(r);
                }
                if (read - rows.Count > 200) File.WriteAllLines(FilePath, rows.ConvertAll(Line).ToArray(), new UTF8Encoding(false));
            }
            catch { }
        }

        public void Add(FetchResult f, DateTime at)
        {
            var r = new double[] { Minutes(at), Pct(f.FiveHour, at), Pct(f.Week, at), Reset(f.FiveHour), Reset(f.Week) };
            if (r[1] < 0 && r[2] < 0) return;
            if (rows.Count > 0)
            {
                var l = rows[rows.Count - 1];
                if (r[0] <= l[0]) return;
                if (r[0] - l[0] < BeatMinutes && r[1] == l[1] && r[2] == l[2] && Math.Abs(r[3] - l[3]) < 5 && Math.Abs(r[4] - l[4]) < 5) return;
            }
            rows.Add(r);
            try { Directory.CreateDirectory(Config.Dir); File.AppendAllText(FilePath, Line(r) + Environment.NewLine, new UTF8Encoding(false)); } catch { }
        }

        static double Pct(UsageWindow w, DateTime at)
        {
            if (w == null || !w.Percent.HasValue || (w.ResetsAt.HasValue && at >= w.ResetsAt.Value)) return -1;
            return Math.Round(Math.Max(0, Math.Min(100, w.Percent.Value)), 1);
        }
        static double Reset(UsageWindow w) { return w != null && w.ResetsAt.HasValue ? Minutes(w.ResetsAt.Value) : 0; }

        // cho trang: thời gian đổi ra mili giây
        public List<double[]> Recent()
        {
            double min = Minutes(DateTime.Now) - SendDays * 1440;
            return rows.FindAll(r => r[0] >= min).ConvertAll(r => new[] { r[0] * 60000, r[1], r[2], r[3] * 60000, r[4] * 60000 });
        }
    }
}
