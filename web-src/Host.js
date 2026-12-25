// Cầu nối với app Windows (WebView2). Mở bằng trình duyệt thường thì chạy bằng số liệu mẫu.
const wv = window.chrome && window.chrome.webview;
export const hosted = !!wv;
const L = {};
export const on = (t, f) => (L[t] ||= []).push(f);
const emit = m => (L[m.type] || []).forEach(f => f(m));
export const send = (cmd, o = {}) => wv && wv.postMessage(JSON.stringify({ cmd, ...o }));
if (wv)
  wv.addEventListener('message', e => {
    try {
      emit(typeof e.data === 'string' ? JSON.parse(e.data) : e.data);
    } catch (x) {
      console.error(x);
    }
  });

const KEY = 'claude-island';
let blind = false; // app không trả lời lúc mở: không ghi đè đảo đã lưu
export function save(state) {
  if (blind) return;
  const s = JSON.stringify(state);
  if (wv) send('save', { data: s });
  else
    try {
      localStorage.setItem(KEY, s);
    } catch {
      /* xem thử: không lưu được thì thôi */
    }
}
// trả về {state, theme}
export function boot() {
  return new Promise(res => {
    if (!wv) {
      let s = null;
      try {
        s = JSON.parse(localStorage.getItem(KEY));
      } catch {
        /* bỏ qua */
      }
      return res({ state: s, theme: null });
    }
    let done = false;
    const fin = m => {
      if (!done) {
        done = true;
        res(m);
      }
    };
    on('boot', m => {
      let s = null;
      try {
        s = m.state ? JSON.parse(m.state) : null;
      } catch {
        /* file hỏng: bắt đầu lại */
      }
      fin({ state: s, theme: m.theme });
    });
    send('ready');
    setTimeout(() => {
      if (!done) blind = true;
      fin({ state: null, theme: null });
    }, 15000);
  });
}
