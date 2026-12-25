using System;
using System.Drawing;
using System.Drawing.Drawing2D;
using System.Runtime.InteropServices;

namespace ClaudeIsland
{
    // Icon khay kèm vạch mức dùng ở cạnh dưới: xanh, vàng khi còn từ 25%, đỏ khi còn từ 10% trở xuống.
    static class TrayIcon
    {
        [DllImport("user32.dll")] static extern bool DestroyIcon(IntPtr h);

        public static Color Hue(double used) { return used >= 90 ? Color.FromArgb(255, 84, 66) : used >= 75 ? Color.FromArgb(255, 184, 46) : Color.FromArgb(64, 226, 152); }

        // used < 0: chưa có số, giữ icon gốc
        public static Icon Make(Icon app, double used)
        {
            int w = app.Width, h = app.Height, bar = Math.Max(4, (int)Math.Round(h * 0.26));
            using (var bmp = new Bitmap(w, h))
            {
                using (var g = Graphics.FromImage(bmp))
                {
                    g.InterpolationMode = InterpolationMode.HighQualityBicubic;
                    if (used < 0) g.DrawIcon(app, new Rectangle(0, 0, w, h));
                    else
                    {
                        g.DrawIcon(app, new Rectangle(0, 0, w, h));
                        int y = h - bar, line = Math.Max(1, h / 16);
                        using (var b = new SolidBrush(Color.FromArgb(20, 28, 58))) g.FillRectangle(b, 0, y - line, w, bar + line);
                        using (var b = new SolidBrush(Color.FromArgb(96, 112, 158))) g.FillRectangle(b, line, y, w - 2 * line, bar - line);
                        int fill = Math.Max(used > 0 ? 2 : 0, (int)Math.Round((w - 2 * line) * Math.Min(100, used) / 100));
                        using (var b = new SolidBrush(Hue(used))) g.FillRectangle(b, line, y, fill, bar - line);
                    }
                }
                IntPtr p = bmp.GetHicon();
                try { using (var t = Icon.FromHandle(p)) return (Icon)t.Clone(); }
                finally { DestroyIcon(p); }
            }
        }
    }
}
