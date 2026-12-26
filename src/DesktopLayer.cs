using System;
using System.Drawing;
using System.Runtime.InteropServices;
using System.Text;

namespace ClaudeIsland
{
    // Các việc với desktop của Windows: đặt một cửa sổ ra sau lớp icon, và xem desktop có đang bị che không.
    // Windows không có cách chính thức để làm hình nền động. Ở Windows 11 từ bản 24H2, Progman giữ cả lớp icon
    // (SHELLDLL_DefView) lẫn hình nền (WorkerW), nên cửa sổ của mình phải là con của Progman và nằm giữa hai lớp đó.
    static class DesktopLayer
    {
        [StructLayout(LayoutKind.Sequential)]
        struct RECT { public int Left, Top, Right, Bottom; }
        [StructLayout(LayoutKind.Sequential)]
        struct POINT { public int X, Y; }

        [DllImport("user32.dll", CharSet = CharSet.Unicode)] static extern IntPtr FindWindow(string cls, string name);
        [DllImport("user32.dll", CharSet = CharSet.Unicode)] static extern IntPtr FindWindowEx(IntPtr parent, IntPtr after, string cls, string name);
        [DllImport("user32.dll", CharSet = CharSet.Unicode)] static extern int GetClassName(IntPtr h, StringBuilder s, int n);
        [DllImport("user32.dll")] static extern IntPtr SetParent(IntPtr h, IntPtr parent);
        [DllImport("user32.dll")] static extern IntPtr GetParent(IntPtr h);
        [DllImport("user32.dll")] static extern IntPtr GetWindow(IntPtr h, uint cmd);
        [DllImport("user32.dll")] static extern int GetWindowLong(IntPtr h, int i);
        [DllImport("user32.dll")] static extern int SetWindowLong(IntPtr h, int i, int v);
        [DllImport("user32.dll")] static extern bool SetLayeredWindowAttributes(IntPtr h, uint key, byte alpha, uint flags);
        [DllImport("user32.dll")] static extern bool SetWindowPos(IntPtr h, IntPtr after, int x, int y, int w, int hgt, uint flags);
        [DllImport("user32.dll")] static extern bool GetWindowRect(IntPtr h, out RECT r);
        [DllImport("user32.dll")] static extern IntPtr WindowFromPoint(POINT p);
        [DllImport("user32.dll")] static extern IntPtr GetAncestor(IntPtr h, uint flags);
        [DllImport("user32.dll")] static extern IntPtr GetForegroundWindow();
        [DllImport("user32.dll")] static extern IntPtr SendMessageTimeout(IntPtr h, uint msg, IntPtr w, IntPtr l, uint flags, uint ms, out IntPtr result);

        [DllImport("user32.dll")] static extern int GetSystemMetrics(int i);

        const int GWL_STYLE = -16, GWL_EXSTYLE = -20;
        const int WS_CHILD = 0x40000000, WS_POPUP = unchecked((int)0x80000000);
        const int WS_EX_LAYERED = 0x80000, WS_EX_NOACTIVATE = 0x08000000, WS_EX_NOREDIRECTIONBITMAP = 0x200000;
        const uint SWP_NOSIZE = 1, SWP_NOMOVE = 2, SWP_NOACTIVATE = 0x10, SWP_FRAMECHANGED = 0x20, SWP_SHOWWINDOW = 0x40;
        const uint GW_HWNDPREV = 3, GA_ROOT = 2;

        static string ClassOf(IntPtr h)
        {
            var s = new StringBuilder(64);
            GetClassName(h, s, 64);
            return s.ToString();
        }

        static IntPtr Progman { get { return FindWindow("Progman", null); } }
        static IntPtr Icons(IntPtr progman) { return progman == IntPtr.Zero ? IntPtr.Zero : FindWindowEx(progman, IntPtr.Zero, "SHELLDLL_DefView", null); }

        // desktop kiểu cũ (trước 24H2) xếp lớp khác hẳn, chưa làm
        public static bool Supported { get { return (GetWindowLong(Progman, GWL_EXSTYLE) & WS_EX_NOREDIRECTIONBITMAP) != 0; } }
        // Explorer đang khởi động lại thì chưa có Progman; kiểu cũ thì lớp icon có thể nằm chỗ khác
        public static bool Present { get { return Progman != IntPtr.Zero && (!Supported || Icons(Progman) != IntPtr.Zero); } }

        // Kích thước thật của màn hình chính. Không dùng Screen của .NET: nó nhớ số đã quy đổi theo kiểu DPI của luồng khác
        public static Rectangle Primary { get { return new Rectangle(0, 0, GetSystemMetrics(0), GetSystemMetrics(1)); } }

        // gắn xong vẫn còn trong suốt: có hình rồi mới gọi Alpha cho hiện ra, để không thấy một mảng màu trống
        public static bool Attach(IntPtr h, Rectangle screen)
        {
            IntPtr pm = Progman, unused;
            if (FindWindowEx(pm, IntPtr.Zero, "WorkerW", null) == IntPtr.Zero)
                SendMessageTimeout(pm, 0x052C, (IntPtr)0xD, (IntPtr)1, 0, 1000, out unused); // xin Windows tách hình nền ra một lớp riêng
            SetWindowLong(h, GWL_STYLE, (GetWindowLong(h, GWL_STYLE) & ~WS_POPUP) | WS_CHILD);
            SetWindowLong(h, GWL_EXSTYLE, GetWindowLong(h, GWL_EXSTYLE) | WS_EX_LAYERED | WS_EX_NOACTIVATE);
            Alpha(h, 0);
            SetParent(h, pm);
            return Fit(h, screen);
        }

        public static void Alpha(IntPtr h, int alpha) { SetLayeredWindowAttributes(h, 0, (byte)alpha, 2); }

        // tại điểm này đang thấy desktop, không bị cửa sổ hay taskbar che
        public static bool Shows(int x, int y)
        {
            IntPtr pm = Progman;
            return pm != IntPtr.Zero && GetAncestor(WindowFromPoint(new POINT { X = x, Y = y }), GA_ROOT) == pm;
        }

        // giữ đúng chỗ: ngay dưới lớp icon, trên hình nền, phủ kín màn hình. Đúng sẵn rồi thì không làm gì
        public static bool Fit(IntPtr h, Rectangle screen)
        {
            IntPtr pm = Progman, icons = Icons(pm);
            if (icons == IntPtr.Zero || GetParent(h) != pm) return false;
            RECT r, p;
            GetWindowRect(h, out r);
            if (GetWindow(h, GW_HWNDPREV) == icons && Rectangle.FromLTRB(r.Left, r.Top, r.Right, r.Bottom) == screen) return true;
            GetWindowRect(pm, out p);
            bool ok = SetWindowPos(h, icons, screen.X - p.Left, screen.Y - p.Top, screen.Width, screen.Height, SWP_NOACTIVATE | SWP_FRAMECHANGED | SWP_SHOWWINDOW);
            IntPtr back = FindWindowEx(pm, IntPtr.Zero, "WorkerW", null);
            if (back != IntPtr.Zero) SetWindowPos(back, (IntPtr)1, 0, 0, 0, 0, SWP_NOSIZE | SWP_NOMOVE | SWP_NOACTIVATE);
            return ok;
        }

        public static bool Attached(IntPtr h) { IntPtr pm = Progman; return pm != IntPtr.Zero && GetParent(h) == pm; }
        public static void Detach(IntPtr h) { SetParent(h, IntPtr.Zero); }

        // đang bấm vào desktop, không ở trong app nào
        public static bool Focused
        {
            get { string c = ClassOf(GetForegroundWindow()); return c == "Progman" || c == "WorkerW"; }
        }

        // Còn thấy được một mảng desktop trên màn hình này không: hỏi Windows xem tại từng điểm đang là cửa sổ nào.
        // Cách này tự bỏ qua các lớp phủ trong suốt kín màn hình của driver hay phần mềm quay màn hình.
        public static bool Seen(Rectangle area)
        {
            const int COLS = 24, ROWS = 14;
            IntPtr pm = Progman;
            int free = 0;
            for (int i = 0; i < COLS; i++)
                for (int j = 0; j < ROWS; j++)
                {
                    var at = new POINT { X = area.X + (2 * i + 1) * area.Width / (2 * COLS), Y = area.Y + (2 * j + 1) * area.Height / (2 * ROWS) };
                    if (GetAncestor(WindowFromPoint(at), GA_ROOT) == pm && ++free > COLS * ROWS / 50) return true; // dưới 2% coi như bị che kín
                }
            return false;
        }
    }
}
