// Mở trang đảo bằng Chrome hoặc Edge chạy ẩn, giả lập phần app Windows, rồi chạy một kịch bản trong tests/browser.
//   node tests/Chrome.mjs <kịch bản> <rộng>x<cao> <cổng>
// Đặt SHOTS=<thư mục> để giữ ảnh chụp, CHROME=<đường dẫn> để chọn trình duyệt.
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import http from 'node:http';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const [, , name, size, portText] = process.argv;
const [W, H] = size.split('x').map(Number);
const port = +portText;
const here = path.dirname(fileURLToPath(import.meta.url));
const web = process.env.WEB || path.join(here, '..', 'web');
// kịch bản có thể tự đưa ra đảo đã lưu (state), mã chạy trước trang (before) và phần đuôi địa chỉ (query)
const scene = await import(pathToFileURL(path.join(here, 'browser', name + '.mjs')));
const shots = process.env.SHOTS;
const sleep = ms => new Promise(r => setTimeout(r, ms));

const { ProgramFiles, 'ProgramFiles(x86)': x86, LOCALAPPDATA } = process.env;
const chrome = [
  process.env.CHROME,
  ...[ProgramFiles, x86, LOCALAPPDATA].filter(Boolean).map(d => path.join(d, 'Google/Chrome/Application/chrome.exe')),
  ...[ProgramFiles, x86].filter(Boolean).map(d => path.join(d, 'Microsoft/Edge/Application/msedge.exe')),
].find(p => p && fs.existsSync(p));
if (!chrome) {
  console.log('FAIL không tìm thấy Chrome hoặc Edge, hãy đặt biến CHROME');
  process.exit(1);
}

const TYPES = { '.html': 'text/html', '.css': 'text/css', '.js': 'text/javascript', '.jpg': 'image/jpeg' };
const server = http.createServer((req, res) => {
  const url = decodeURIComponent(req.url.split('?')[0]);
  fs.readFile(path.join(web, url === '/' ? 'index.html' : url), (err, body) => {
    res.writeHead(err ? 404 : 200, {
      'content-type': TYPES[path.extname(url)] || (url === '/' ? 'text/html' : 'application/octet-stream'),
    });
    res.end(err ? undefined : body);
  });
});
server.listen(port, '127.0.0.1');

const profile = fs.mkdtempSync(path.join(os.tmpdir(), 'claude-island-test-'));
const browser = spawn(
  chrome,
  [
    '--headless=new',
    `--remote-debugging-port=${port + 1}`,
    `--user-data-dir=${profile}`,
    `--window-size=${W},${H}`,
    '--no-first-run',
    '--use-angle=d3d11',
    '--enable-unsafe-swiftshader',
    'about:blank',
  ],
  { stdio: 'ignore' },
);

async function finish(code) {
  const gone = new Promise(r => browser.once('exit', r));
  browser.kill();
  await Promise.race([gone, sleep(3000)]);
  server.close();
  try {
    fs.rmSync(profile, { recursive: true, force: true, maxRetries: 10, retryDelay: 200 });
  } catch {
    /* trình duyệt còn giữ file, Windows sẽ tự dọn thư mục tạm */
  }
  process.exit(code);
}
setTimeout(() => {
  console.log('FAIL quá 85 giây');
  finish(2);
}, 85000);

const FIRST_STATE = {
  v: 2,
  set: {
    auto: false,
    city: { name: 'Hà Nội', lat: 21.03, lon: 105.85 },
    mt: { light: 'five', lake: 'week', robot: 'status' },
    demoWx: 'clear',
  },
};
// chạy trong trang trước mã của đảo: đóng vai app Windows, ghi lại mọi lệnh trang gửi đi vào __sent
const FAKE_APP = `
window.__manual = 1;
window.__sent = [];
(() => {
  const listeners = [];
  const post = m => listeners.forEach(f => f({ data: JSON.stringify(m) }));
  window.__post = post;
  window.__host = { type: 'host', autostart: true, topmost: false, source: 'auto', minutes: 10, tokenRefresh: true, notify: true, hasKey: true, status: ['Nguồn: Claude Code', 'Lần cuối: 14:05', 'Lần tới: 14:15'] };
  const first = ${JSON.stringify(scene.state || FIRST_STATE)};
  const webview = {
    addEventListener: (t, f) => listeners.push(f),
    postMessage(s) {
      const m = JSON.parse(s);
      window.__sent.push(m);
      if (m.cmd === 'ready') setTimeout(() => post({ type: 'boot', state: JSON.stringify(first), theme: null }), 10);
    },
  };
  Object.defineProperty(window, 'chrome', { value: { webview } });
})();`;

try {
  let target;
  for (let i = 0; i < 100 && !target; i++) {
    try {
      target = (await (await fetch(`http://127.0.0.1:${port + 1}/json`)).json()).find(x => x.type === 'page');
    } catch {
      /* trình duyệt chưa mở xong */
    }
    if (!target) await sleep(200);
  }
  const ws = new WebSocket(target.webSocketDebuggerUrl);
  await new Promise(r => (ws.onopen = r));
  let id = 0;
  const waiting = new Map();
  const errors = [];
  ws.onmessage = e => {
    const m = JSON.parse(e.data);
    if (m.id) {
      waiting.get(m.id)(m);
      waiting.delete(m.id);
    } else if (m.method === 'Runtime.exceptionThrown') {
      const d = m.params.exceptionDetails;
      errors.push(d.exception?.description || d.text);
    } else if (m.method === 'Runtime.consoleAPICalled' && m.params.type === 'error') {
      errors.push(JSON.stringify(m.params.args.map(a => a.value || a.description)));
    }
  };
  const cdp = (method, params = {}) =>
    new Promise(r => {
      waiting.set(++id, r);
      ws.send(JSON.stringify({ id, method, params }));
    });
  const ev = async code => {
    const r = await cdp('Runtime.evaluate', {
      expression: `(async()=>{${code}})()`,
      awaitPromise: true,
      returnByValue: true,
    });
    if (r.result.exceptionDetails) throw new Error(r.result.exceptionDetails.exception?.description);
    return r.result.result.value;
  };
  // __manual làm trang không tự chạy vòng vẽ: kịch bản tự đẩy từng khung hình
  const run = (n = 40) =>
    ev(
      `const f=window.__isle.frame;f(.016);await new Promise(r=>setTimeout(r,350));for(let i=0;i<${n};i++)f(.05);await new Promise(r=>setTimeout(r,250));f(.001);`,
    );

  await cdp('Runtime.enable');
  await cdp('Page.enable');
  await cdp('Emulation.setDeviceMetricsOverride', { width: W, height: H, deviceScaleFactor: 1, mobile: false });
  await cdp('Page.addScriptToEvaluateOnNewDocument', { source: FAKE_APP + (scene.before || '') });
  await cdp('Page.navigate', { url: `http://127.0.0.1:${port}/${scene.query || ''}` });
  for (let i = 0; i < 150 && !(await ev('return !!window.__isle')); i++) await sleep(200);
  await ev(
    `window.__post(window.__host);window.__post({type:'usage',five:{left:62,resetAt:Date.now()+9e6},week:{left:68,resetAt:Date.now()+2e8},running:true,okAt:Date.now(),source:'Claude Code'});`,
  );
  await run();

  const page = {
    W,
    H,
    ev,
    cdp,
    run,
    sleep,
    async shot(label) {
      if (!shots) return;
      const r = await cdp('Page.captureScreenshot', { format: 'jpeg', quality: 82 });
      fs.mkdirSync(shots, { recursive: true });
      fs.writeFileSync(path.join(shots, `${name}-${size}-${label}.jpg`), Buffer.from(r.result.data, 'base64'));
    },
    async click(x, y, button = 'left') {
      for (const type of ['mousePressed', 'mouseReleased']) {
        await cdp('Input.dispatchMouseEvent', {
          type,
          x,
          y,
          button,
          buttons: type === 'mousePressed' ? 1 : 0,
          clickCount: 1,
        });
      }
    },
    key: k => ev(`dispatchEvent(new KeyboardEvent('keydown',{key:${JSON.stringify(k)},bubbles:true}));`),
  };
  await scene.default(page);
  if (errors.length) {
    console.log('FAIL trang báo lỗi:', errors);
    process.exitCode = 1;
  }
} catch (e) {
  console.log('FAIL', e.stack || e);
  process.exitCode = 1;
}
finish(process.exitCode || 0);
