// Chuột trên nền desktop. Cửa sổ nền nằm dưới lớp icon nên trình duyệt không nhận được chuột;
// app Windows báo vị trí (tính theo phần của màn hình, 0 tới 1) và cú bấm qua tin 'pointer', ở đây dựng lại thành tương tác.
import { on } from '../Host.js';
import { clamp } from '../Util.js';

const STAY = 700; // rời khỏi một món thì nhãn còn ở lại chừng này
const TALK = ['status', 'five', 'week']; // bấm robot thì nó lần lượt nói

export function createDesktopPointer(app) {
  const { view, spots, world } = app;
  const robot = world.robot.userData;
  let hot = null; // nút đang rê tới
  let graph = null; // biểu đồ đang rê tới
  let spot = null; // món trên đảo đang rê tới, hoặc vừa rời
  let leftAt = 0; // lúc rời khỏi món đó, 0 = còn đang ở trên
  let said = 0;

  function setHot(b) {
    if (b === hot) return;
    if (hot) hot.classList.remove('hot');
    if (b) b.classList.add('hot');
    hot = b;
  }
  function setGraph(g, e) {
    if (graph && graph !== g) graph.dispatchEvent(new PointerEvent('pointerleave'));
    graph = g;
    if (e && g) e.target.dispatchEvent(new PointerEvent('pointermove', { bubbles: true, clientX: e.x, clientY: e.y }));
  }
  function setSpot(id) {
    if (id) {
      if (id !== spot) said = 0;
      spot = id;
      leftAt = 0;
    } else if (spot && !leftAt) leftAt = performance.now();
    robot.greet(id === 'robot');
  }
  function leave() {
    setHot(null);
    setGraph(null);
    setSpot(null);
    robot.look(null);
  }

  on('pointer', m => {
    if (m.off) return leave();
    app.idle = 0;
    const x = m.x * innerWidth;
    const y = m.y * innerHeight;
    const under = document.elementFromPoint(x, y);
    const target = under && under.closest('#desk') ? under : null;
    setHot(target && target.closest('button'));
    setGraph(target && target.closest('.cv svg'), { target, x, y });
    setSpot(target ? null : spots.pick({ clientX: x, clientY: y }));
    const [rx, ry] = view.toScreen(spots.robotHead);
    robot.look([clamp(((x - rx) / innerWidth) * 2.6, -0.95, 0.95), clamp(((y - ry) / innerHeight) * 1.4, -0.45, 0.4)]);
    if (!m.click) return;
    if (target) {
      if (hot) hot.click();
    } else if (spot && !leftAt) {
      if (spot === 'robot') {
        said++;
        robot.hop();
      }
      app.hud.labels.ping(spot);
    } else app.hud.desk.open('');
  });
  on('visible', m => m.value || leave());

  return {
    // nhãn của món đang rê tới; những lúc khác nền không có nhãn nào
    labels() {
      if (spot && leftAt && performance.now() - leftAt > STAY) spot = null;
      if (!spot) return [];
      const L = spots.labels().filter(l => l.id === spot);
      if (spot === 'robot' && L[0] && said) L[0].m = TALK[(Math.max(0, TALK.indexOf(L[0].m)) + said) % TALK.length];
      return L;
    },
  };
}
