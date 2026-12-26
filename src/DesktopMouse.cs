using System;
using System.Drawing;
using System.Runtime.InteropServices;
using System.Windows.Forms;

using Accessibility;

namespace ClaudeIsland
{
    // Chuột trên nền desktop. Lớp icon của Windows nằm trên cửa sổ nền và nhận hết chuột, nên phải tự nghe:
    // Windows gửi cho mình một bản sao tin chuột (raw input), không đụng tới đường đi của chuột nên không thể làm chuột bị khựng.
    // Chỉ báo khi con trỏ đang ở trên desktop thật, không bị cửa sổ nào che; cú bấm trúng icon là của Windows, không báo.
    class DesktopMouse : NativeWindow, IDisposable
    {
        [StructLayout(LayoutKind.Sequential)]
        struct RAWINPUTDEVICE { public ushort Page, Usage; public uint Flags; public IntPtr Target; }
        [StructLayout(LayoutKind.Sequential)]
        struct POINT { public int X, Y; }

        [DllImport("user32.dll")] static extern bool RegisterRawInputDevices(RAWINPUTDEVICE[] d, uint n, uint size);
        [DllImport("user32.dll")] static extern uint GetRawInputData(IntPtr h, uint cmd, byte[] data, ref uint size, uint header);
        [DllImport("user32.dll")] static extern bool GetCursorPos(out POINT p);
        [DllImport("oleacc.dll")] static extern int AccessibleObjectFromPoint(POINT p, out IAccessible acc, [MarshalAs(UnmanagedType.Struct)] out object child);

        const int WM_INPUT = 0xFF, ROLE_ICON = 34;       // 34 = một mục trong danh sách, ở đây là một icon
        const uint RID_INPUT = 0x10000003, RIDEV_INPUTSINK = 0x100, RIDEV_REMOVE = 1;
        const int LEFT_DOWN = 1, LEFT_UP = 2, SLOP = 5;
        static readonly uint Header = (uint)(8 + 2 * IntPtr.Size);

        readonly Timer timer = new Timer();              // gom các lần nhích chuột: chuột chơi game gửi tới 1000 tin mỗi giây
        readonly byte[] data = new byte[128];
        bool on, moved, over, pressed;
        POINT down;

        public Action<Point> OnMove, OnClick;
        public Action OnLeave;

        public DesktopMouse()
        {
            CreateHandle(new CreateParams { Parent = (IntPtr)(-3) }); // cửa sổ chỉ để nhận tin, không hiện
            timer.Interval = 30;
            timer.Tick += delegate { Step(); };
        }

        // chỉ nghe khi cảnh đang chạy; lúc nghỉ thì Windows không gửi gì cho mình
        public void Listen(bool want)
        {
            if (want == on) return;
            var d = new RAWINPUTDEVICE { Page = 1, Usage = 2, Flags = want ? RIDEV_INPUTSINK : RIDEV_REMOVE, Target = want ? Handle : IntPtr.Zero };
            if (!RegisterRawInputDevices(new[] { d }, 1, (uint)Marshal.SizeOf(typeof(RAWINPUTDEVICE)))) return;
            on = want;
            moved = over = pressed = false;
            timer.Stop();
        }

        public void Dispose()
        {
            Listen(false);
            timer.Dispose();
            DestroyHandle();
        }

        protected override void WndProc(ref Message m)
        {
            if (m.Msg == WM_INPUT && on) Input(m.LParam);
            base.WndProc(ref m);
        }

        void Input(IntPtr h)
        {
            uint size = (uint)data.Length;
            if (GetRawInputData(h, RID_INPUT, data, ref size, Header) == uint.MaxValue) return;
            int buttons = BitConverter.ToUInt16(data, (int)Header + 4);
            if ((buttons & LEFT_DOWN) != 0)
            {
                GetCursorPos(out down);
                pressed = DesktopLayer.Shows(down.X, down.Y) && !OnIcon(down);
            }
            if ((buttons & LEFT_UP) != 0 && pressed)
            {
                POINT p;
                GetCursorPos(out p);
                pressed = false;
                // kéo là đang khoanh chọn icon, không phải bấm
                if (Math.Abs(p.X - down.X) <= SLOP && Math.Abs(p.Y - down.Y) <= SLOP && DesktopLayer.Shows(p.X, p.Y)) OnClick(new Point(p.X, p.Y));
            }
            moved = true;
            if (!timer.Enabled) timer.Start();
        }

        void Step()
        {
            if (!moved) { timer.Stop(); return; }
            moved = false;
            POINT p;
            GetCursorPos(out p);
            if (DesktopLayer.Shows(p.X, p.Y)) { over = true; OnMove(new Point(p.X, p.Y)); }
            else if (over) { over = false; OnLeave(); }
        }

        static bool OnIcon(POINT p)
        {
            try
            {
                IAccessible acc; object child;
                if (AccessibleObjectFromPoint(p, out acc, out child) != 0 || acc == null) return false;
                object role = acc.get_accRole(child);
                return role is int && (int)role == ROLE_ICON;
            }
            catch { return false; }
        }
    }
}
