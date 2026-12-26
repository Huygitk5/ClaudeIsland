using System;
using System.Runtime.InteropServices;
using System.Threading;
using System.Windows.Forms;

namespace ClaudeIsland
{
    // Chạy nền desktop trên một luồng riêng.
    // Cửa sổ nền là con của Explorer nên Windows ghép hàng đợi chuột, phím của luồng tạo ra nó với Explorer: để riêng thì
    // cửa sổ đảo bận việc gì cũng không làm khựng desktop và ngược lại. Vì cùng lý do, nền dùng một tiến trình trình duyệt riêng.
    class DesktopThread
    {
        // Explorer tính tọa độ theo từng màn hình (per-monitor v2). Gắn cửa sổ khác kiểu vào đó thì Windows đổi kiểu của cả app
        // và cửa sổ đảo không nhận được chuột nữa, nên luồng này phải dùng cùng kiểu với Explorer.
        [DllImport("user32.dll")] static extern IntPtr SetThreadDpiAwarenessContext(IntPtr context);

        readonly IslandWindow island;
        readonly Action<Action> toUi;                    // đưa một việc về luồng giao diện chính
        Thread thread;
        Control door;                                    // cửa vào luồng nền
        DesktopIsland desk;
        string usage, host, history;

        public Action OnReady;
        public Action<string> OnProblem, OnCommand;

        public DesktopThread(IslandWindow island, Action<Action> toUi) { this.island = island; this.toUi = toUi; }

        public void Start(bool fresh)
        {
            if (thread != null) return;
            using (var up = new ManualResetEvent(false))
            {
                thread = new Thread(() => Run(fresh, up));
                thread.SetApartmentState(ApartmentState.STA);
                thread.IsBackground = true;
                thread.Name = "nền desktop";
                thread.Start();
                up.WaitOne();
            }
            Usage(usage); Host(host); History(history);
        }

        void Run(bool fresh, ManualResetEvent up)
        {
            try { SetThreadDpiAwarenessContext((IntPtr)(-4)); } catch (EntryPointNotFoundException) { }
            SynchronizationContext.SetSynchronizationContext(new WindowsFormsSynchronizationContext());
            using (var c = new Control())
            using (var d = new DesktopIsland(island, toUi))
            {
                c.CreateControl();
                GC.KeepAlive(c.Handle);
                d.OnReady = () => toUi(() => { if (OnReady != null) OnReady(); });
                d.OnProblem = m => toUi(() => { if (OnProblem != null) OnProblem(m); });
                d.OnCommand = cmd => toUi(() => { if (OnCommand != null) OnCommand(cmd); });
                door = c; desk = d;
                up.Set();
                d.Start(fresh);
                Application.Run();
            }
        }

        public void Stop()
        {
            if (thread == null) return;
            var t = thread;
            thread = null;
            Post(() => Application.ExitThread());
            t.Join(3000);
        }

        void Post(Action a) { try { door.BeginInvoke(a); } catch { } }

        public void Usage(string json) { usage = json; if (thread != null) Post(() => desk.Usage(json)); }
        public void History(string json) { history = json; if (thread != null) Post(() => desk.History(json)); }
        public void Host(string json) { host = json; if (thread != null) Post(() => desk.Host(json)); }
    }
}
