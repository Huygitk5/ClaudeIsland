using System;
using System.Globalization;

namespace ClaudeIsland
{
    // Chủ đề trang trí theo ngày. Âm lịch lấy từ lịch có sẵn của Windows.
    static class Season
    {
        static bool Lunar(DateTime d, out int month, out int day, out bool leap)
        {
            month = day = 0; leap = false;
            try
            {
                var c = new ChineseLunisolarCalendar();
                int y = c.GetYear(d), m = c.GetMonth(d), lm = c.GetLeapMonth(y);
                leap = lm > 0 && m == lm;
                if (lm > 0 && m >= lm) m -= 1;
                month = m; day = c.GetDayOfMonth(d);
                return true;
            }
            catch { return false; }
        }

        public static string Key(DateTime d)
        {
            int lm, ld; bool leap;
            if (Lunar(d, out lm, out ld, out leap) && !leap)
            {
                if ((lm == 12 && ld >= 23) || (lm == 1 && ld <= 7)) return "tet";
                if (lm == 8 && ld >= 10 && ld <= 15) return "trungthu";
            }
            if ((d.Month == 12 && d.Day == 31) || (d.Month == 1 && d.Day <= 2)) return "newyear";
            if (d.Month == 12 && d.Day >= 20 && d.Day <= 26) return "noel";
            return "none";
        }
    }
}
