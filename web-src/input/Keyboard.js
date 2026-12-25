// Phím tắt.
const ARROWS = { arrowleft: [-1, 0], arrowright: [1, 0], arrowup: [0, -1], arrowdown: [0, 1] };
// phím -> thao tác trên món đang chọn hoặc đang cầm (xem Editor.act, Editor.tune)
const ITEM_KEYS = {
  r: 'rl',
  q: 'rl',
  e: 'rr',
  delete: 'del',
  backspace: 'del',
  '+': 'big',
  '=': 'big',
  '-': 'small',
  d: 'dup',
  v: 'look',
  pageup: 'up',
  pagedown: 'dn',
};

function isTyping(el) {
  if (el.tagName === 'TEXTAREA' || el.tagName === 'SELECT') return true;
  return el.tagName === 'INPUT' && !/checkbox|range|button/.test(el.type);
}

export function createKeys(app) {
  const { api, hud, isle, view } = app;
  const { cam, ctl } = view;

  // phím mũi tên: dịch món đang chọn, hoặc dời góc nhìn; tính theo hướng đang nhìn
  function arrow([dx, dz], fast) {
    const moving = isle.on && isle.sel;
    const a = Math.atan2(cam.position.x - ctl.target.x, cam.position.z - ctl.target.z);
    const k = moving ? (fast ? 0.5 : 0.1) : fast ? 2.4 : 0.9;
    const x = (dx * Math.cos(a) + dz * Math.sin(a)) * k;
    const z = (dz * Math.cos(a) - dx * Math.sin(a)) * k;
    if (moving) {
      isle.nudge(x, z);
      return;
    }
    for (const p of [ctl.target, cam.position]) {
      p.x += x;
      p.z += z;
    }
  }

  addEventListener('keydown', e => {
    const k = e.key.toLowerCase();
    const typing = isTyping(e.target);
    app.idle = 0;
    if (k === 'f11') {
      e.preventDefault();
      if (!e.repeat) api.full();
      return;
    }
    if (k === 'escape') {
      if (typing) e.target.blur();
      else if (!hud.esc() && api.isFull && api.hosted) api.full();
      return;
    }
    if (typing) return;
    if ((e.ctrlKey || e.metaKey) && (k === 'z' || k === 'y')) {
      e.preventDefault();
      if (isle.on) hud.dock.undo(k === 'y' || e.shiftKey ? 'redo' : 'undo');
      return;
    }
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    if (ARROWS[k] && e.target.type !== 'range') {
      e.preventDefault();
      arrow(ARROWS[k], e.shiftKey);
    } else if (isle.on && (isle.sel || isle.tool) && ITEM_KEYS[k]) {
      e.preventDefault();
      if (isle.sel) isle.act(ITEM_KEYS[k]);
      else isle.tune(ITEM_KEYS[k]);
    } else if (isle.on && isle.terrain && (k === '[' || k === ']')) hud.dock.size(k === ']' ? 1.2 : 1 / 1.2);
    else if (k === 'home') {
      e.preventDefault();
      api.home();
    } else if (k === 'h') isle.on ? hud.dock.fold() : hud.toggle();
    else if (k === 'b') isle.on ? hud.dock.close() : hud.dock.open();
  });
}
