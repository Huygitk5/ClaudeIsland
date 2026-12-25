// Mẫu đảo dựng sẵn: chọn một mẫu rồi xây tiếp. Mỗi mẫu sửa địa hình rồi trả về danh sách món.
// Chỗ dành riêng (hải đăng, hồ, thác, bến tàu) được giữ ở mọi mẫu; Con tàu chạy phía x > 15, z < 7 nên chừa trống.
import { rng } from '../Util.js';
import { H, fixedAt, slope, wet } from '../world/Terrain.js';
import { ITEMS } from '../items/ItemCatalog.js';
import { starter } from '../items/StarterIsland.js';

const PI = Math.PI,
  GRASS = 1,
  SAND = 2,
  ROCK = 3,
  DIRT = 4,
  SNOW = 5,
  FARM = 6,
  PAVE = 7,
  GOLD = 8,
  BLOOM = 9;
const free = (x, z) => fixedAt(x, z) > 0.9 && slope(x, z) < 0.75 && H(x, z) > 0.75;

function kit(land, seed) {
  const L = [],
    r = rng(seed);
  const hits = (k, x, z, c = 1) =>
    L.some(p => {
      const E = ITEMS[p.k];
      return !E.line && !E.flat && !E.lift && Math.hypot(p.x - x, p.z - z) < (E.r * p.c + ITEMS[k].r * c) * 0.8;
    });
  const T = {
    L,
    r,
    land,
    add(k, x, z, rot = 0, v = 0, c = 1, o = {}) {
      L.push({ k, x: +x.toFixed(2), z: +z.toFixed(2), r: +rot.toFixed(2), v: v % ITEMS[k].v, c, ...o });
      return T;
    },
    // đắp một khoảnh đất phẳng cao h, rìa thoai thoải
    ext(x, z, rad, h = 1.25) {
      land.brush('flat', x, z, rad, 1, 1, h);
      return T;
    },
    soft(x, z, rad, n = 2) {
      for (let i = 0; i < n; i++) land.brush('smooth', x, z, rad, 1, 0.4);
      return T;
    },
    paint(p, x, z, rad) {
      land.brush(p, x, z, rad);
      return T;
    },
    all(p) {
      land.brush(p, 0, 0, 40);
      return T;
    },
    trail(p, pts, w = 0.7) {
      for (let i = 1; i < pts.length; i++) {
        const [a, b] = pts[i - 1],
          [c, d] = pts[i],
          n = Math.ceil(Math.hypot(c - a, d - b) / (w * 0.6));
        for (let q = 0; q <= n; q++) land.brush(p, a + ((c - a) * q) / n, b + ((d - b) * q) / n, w);
      }
      return T;
    },
    // hàng rào, đường: đặt nối nhau từ điểm này tới điểm kia
    line(k, pts, v = 0) {
      const s = ITEMS[k].line;
      for (let i = 1; i < pts.length; i++) {
        const [a, b] = pts[i - 1],
          [c, d] = pts[i],
          l = Math.hypot(c - a, d - b),
          n = Math.max(1, Math.round(l / s)),
          rot = Math.atan2(-(d - b), c - a);
        for (let q = 0; q < n; q++) {
          const x = a + ((c - a) * (q + 0.5)) / n,
            z = b + ((d - b) * (q + 0.5)) / n;
          if (fixedAt(x, z) > 0.5) T.add(k, x, z, rot, v);
        }
      }
      return T;
    },
    // rải ngẫu nhiên n món trong khung, tránh các món đã có và đường đi
    strew(ks, n, [x0, z0, x1, z1], o = {}) {
      for (let g = 0, m = 0; g < n * 40 && m < n; g++) {
        const k = ks[(r() * ks.length) | 0],
          D = ITEMS[k],
          x = x0 + r() * (x1 - x0),
          z = z0 + r() * (z1 - z0),
          c = +((o.c || 0.85) + r() * (o.dc ?? 0.35)).toFixed(2),
          sea = wet(x, z) !== null;
        if (
          o.sea
            ? !(H(x, z) < (o.deep ?? -0.5)) || fixedAt(x, z) < 0.9 || (x > 14.5 && z < 7)
            : sea || fixedAt(x, z) < 0.85 || slope(x, z) > 0.8 || H(x, z) < (o.min ?? 0.5)
        )
          continue;
        if (
          hits(k, x, z, c) ||
          (o.avoid || []).some(([a, b, q]) => Math.hypot(a - x, b - z) < q) ||
          L.some(p => (ITEMS[p.k].flat || ITEMS[p.k].line) && Math.hypot(p.x - x, p.z - z) < 0.75 + D.r * c * 0.6)
        )
          continue;
        T.add(k, x, z, r() * 6.28, (r() * 4) | 0, c);
        m++;
      }
      return T;
    },
  };
  return T;
}

const WEST = [-13.5, -6.5, -2.8, 6.5],
  EAST = [10.8, -0.4, 13.6, 5.5],
  ALL = [-14, -8, 14, 8];

export const TEMPLATES = [
  {
    id: 'StarterIsland',
    n: 'Đảo ban đầu',
    d: 'Ngôi nhà mái ngói, cối xay gió và rừng thông',
    f: () => starter(H, free),
  },
  {
    id: 'EmptyMeadow',
    n: 'Đồng cỏ trống',
    d: 'Đất rộng, bằng phẳng, tự xây từ đầu',
    f(T) {
      T.ext(-9, 1, 10).ext(-4, 9, 8).ext(-13, 8, 8).soft(-9, 5, 14, 2).all(GRASS);
      return T.L;
    },
  },
  {
    id: 'VietnameseVillage',
    n: 'Làng quê Việt',
    d: 'Nhà ngói, cây đa, đồng lúa, trâu và ao sen',
    f(T) {
      T.ext(-9, 0, 8, 1.2).ext(-8, 9, 8.5, 1.1).ext(-2, 6, 5, 1.1).soft(-8, 5, 13).all(GRASS);
      T.land.brush('lake', -4.2, 10.2, 1.9, 0.3, 0.02, 0.9);
      T.trail(DIRT, [
        [-13, 3.2],
        [-8, 3],
        [-3, 2.7],
        [2.6, 2.4],
        [5.4, 4.8],
      ])
        .trail(DIRT, [
          [-8, 3],
          [-8.4, 8],
          [-8, 14],
        ])
        .trail(
          DIRT,
          [
            [-3, 2.7],
            [-2.6, 7],
          ],
          0.5,
        );
      T.add('viet', -10.6, 0.2, 0.1)
        .add('viet', -5.6, -0.2, -0.12, 2)
        .add('hut', -12.6, 5.2, 0.7)
        .add('viet', 1, 4.7, -0.2, 1, 0.85)
        .add('onepillar', -4.2, 10.2, 0)
        .add('banyan', -5.5, 5.5, 0, 0, 1.1)
        .add('well', -3.1, 4.6)
        .add('stall', -7, 4.9, 0.2, 2)
        .add('neu', -8, 0.9, 0);
      for (const [x, z, v] of [
        [-11.2, 8.6, 0],
        [-11.2, 10.6, 1],
        [-13.6, 9.6, 0],
        [-11, 12.7, 1],
      ])
        T.add('rice', x, z, 0, v);
      T.add('buffalo', -9.2, 11.6, 0.8)
        .add('buffalo', -13.9, 11.9, 2, 1)
        .add('farmer', -9.4, 9.4, 0.5)
        .add('farmer', -12.6, 7.4, -0.6, 1)
        .add('aodai', -6.3, 2.3, 0.4)
        .add('kid', -4.3, 4, 0, 2)
        .add('aodai', -1, 2.1, -0.4, 1)
        .add('cyclo', -9.5, 2.9, 0.05, 1)
        .add('moto', -1.6, 3.6, 0.2);
      for (const [x, z] of [
        [-13.3, -0.8],
        [-8.1, -1.8],
        [-3.2, -1.2],
        [-13.4, 2],
        [3.2, 5],
      ])
        T.add('cau', x, z);
      for (const [x, z] of [
        [-13.2, -2.6],
        [-11.2, -3],
        [-9.4, -3.6],
        [-6, -3.4],
        [-14, 6.6],
      ])
        T.add('bamboo', x, z, x, 1, 1.1);
      for (const [x, z] of [
        [-7.8, -0.2],
        [-12.9, -0.1],
        [-3.4, 0.6],
      ])
        T.add('banana', x, z, x);
      for (let i = 0; i < 5; i++) {
        const a = i * 1.257;
        T.add('lotus', -4.2 + Math.cos(a) * 1.35, 10.2 + Math.sin(a) * 1.35, a, i);
      }
      T.add('duck', -5.3, 11.3, 1)
        .add('duck', -3.2, 9, 2, 1)
        .add('hay', -7.2, 7)
        .add('hay', -6.4, 7.9, 1)
        .add('chicken', -6.9, 1.4)
        .add('chicken', -7.5, 1.7, 2, 1)
        .add('dog', -11.6, 2.4, 1)
        .add('basket', -15.9, 13.4)
        .add('basket', 0.4, 11.2, 1)
        .add('fishrack', -2, 8.2, 0.3)
        .add('phuong', 1.7, 2.4 + 0.9, 0, 0, 0.8)
        .add('mai', -9.1, 1.7, 0, 0, 0.7)
        .add('redlan', -3.9, 1.5)
        .add('redlan', -7.3, 1.7)
        .add('laundry', -10.7, -2.1, 0.1)
        .add('redlan', 4, 3.1);
      T.strew(['tree', 'bush', 'banana', 'flowers'], 22, ALL)
        .strew(['lantern'], 3, EAST)
        .strew(['cau', 'bush'], 6, [-14, 7, -1, 15]);
      return T.L;
    },
  },
  {
    id: 'SnowVillage',
    n: 'Làng tuyết',
    d: 'Nhà gỗ, cây thông Noel, tuần lộc và người tuyết',
    f(T) {
      T.ext(-9, 1, 8, 1.3)
        .ext(-10, 9, 7, 1.2)
        .soft(-9, 5, 12)
        .all(SNOW)
        .trail(
          ROCK,
          [
            [-12.5, 3],
            [-7, 3.1],
            [-1, 2.8],
            [3, 2.3],
            [5.6, 4.8],
          ],
          0.6,
        );
      T.add('xmas', -7.4, 1.2, 0, 0, 1.35)
        .add('cabin', -11, 0.3, 0.3)
        .add('cabin', -4.4, 0.1, -0.25, 1)
        .add('cottage', -10.8, 6.6, 0.35, 1)
        .add('ginger', -5.6, 5.6, -0.4)
        .add('igloo', -13, 11, 0.5)
        .add('igloo', -10.4, 12.2, -0.2, 0, 0.8)
        .add('cabin', 1.8, 4.5, -0.3, 2, 0.9);
      T.add('sleigh', -8, 4.2, 0.2)
        .add('reindeer', -6.4, 3.9, 1.77)
        .add('reindeer', -6.2, 4.7, 1.77)
        .add('santa', -8.6, 2.9, 0.3)
        .add('snowman', -3, 4.2, 0.2)
        .add('snowman', -12.8, 3.9, 0.7, 1)
        .add('gifts', -7.9, 2.3)
        .add('gifts', -6.7, 2.2, 1, 1)
        .add('gifts', -4.5, 2.3, 0, 2)
        .add('penguin', -11.7, 10.4, 0.4)
        .add('penguin', -11.2, 10.9, 0.1)
        .add('penguin', -8.6, 11.4, -0.4)
        .add('fire', -7.9, 8.9)
        .add('logs', -9.3, 8.7, 0.6)
        .add('kid', -2.2, 3.6, -0.8, 0)
        .add('bear', -13.4, 7.4, 1, 1);
      for (const [x, z] of [
        [-9.3, 3.9],
        [-5.4, 2.4],
        [-1.2, 1.9],
        [3.9, 3.2],
        [-9.2, 5.2],
      ])
        T.add('candy', x, z, 0, x < -6 ? 1 : 0);
      for (const [x, z] of [
        [-9, -0.6],
        [-5.8, -1.5],
        [-2.4, 1.3],
        [0.2, 3.7],
      ])
        T.add('lamp2', x, z);
      T.add('lampstring', -2.7, 5.4, 0.2, 1);
      T.strew(['snowpine'], 34, ALL, { c: 0.8, dc: 0.5 })
        .strew(['snowpine', 'rock'], 12, [-16, 7, -5, 15], { c: 0.8 })
        .strew(['iceberg'], 6, [-24, 9, 0, 19], { sea: true, deep: -1, c: 0.9, dc: 0.8 })
        .add('seal', -14.9, 13.6, 1, 0, 1)
        .add('seal', -7.6, 14.2, 0, 1);
      return T.L;
    },
  },
  {
    id: 'BeachResort',
    n: 'Khu nghỉ dưỡng biển',
    d: 'Bungalow trên nước, dừa, hồ bơi và du thuyền',
    f(T) {
      T.ext(-9, 1, 7.5, 1.1).ext(-6, 8, 8, 0.75).soft(-7, 5, 12, 3);
      T.paint(SAND, -7, 9, 7.5)
        .paint(SAND, -13, 3, 4)
        .paint(GRASS, -8, -1, 5)
        .trail(
          PAVE,
          [
            [-10, 2.6],
            [-5, 2.8],
            [0, 2.4],
            [5, 3.4],
          ],
          0.6,
        );
      T.add('villa', -8.3, -0.4, 0.05, 0)
        .add('pool', -8, 4.4, 0)
        .add('stilt', -12.4, 0.4, 0.4, 1)
        .add('minilight', -3.6, 1.1, 0, 1)
        .add('cafe', 1.6, 4.4, -0.2, 0, 0.95)
        .add('ball', -3.4, 7.8)
        .add('cafeset', -0.8, 4.2, 0, 2)
        .add('cafeset', -3.4, 4.7, 0, 1);
      T.line('boardwalk', [
        [-12.6, 8.4],
        [-17.5, 8.4],
      ]);
      for (const [x, z, a] of [
        [-19.3, 6.6, 1.57],
        [-19.3, 10.4, 1.57],
        [-16.4, 5.4, 0.3],
        [-16.4, 11.7, 0.2],
      ])
        T.add('bungalow', x, z, a);
      T.line('plank', [
        [-17.6, 8.4],
        [-20.6, 8.4],
      ]);
      for (const [x, z, v] of [
        [-10.6, 7.6, 0],
        [-8.2, 8.8, 1],
        [-5.8, 7.6, 2],
        [-3.6, 9.4, 3],
        [-9.6, 11.2, 2],
        [-6.4, 11.4, 0],
        [-1.4, 7.7, 1],
      ])
        T.add('umbrella', x, z, 0.1 * v, v);
      T.add('hammock', -11.7, 5.4, 0.3, 1)
        .add('kid', -7.2, 10, 0.3, 2)
        .add('kid', -5, 9.3, -0.3, 1)
        .add('guitar', -2.6, 8.5, 0.1)
        .add('sandbox', -4.6, 11.4)
        .add('crab', -8.6, 12.7, 0.4)
        .add('crab', -2.9, 11.3, 1)
        .add('star', -7.6, 13.3)
        .add('star', -4.7, 13, 0, 2)
        .add('turtle', -10.9, 12.7, 0.6)
        .add('grill', -0.2, 5.3, 0, 1)
        .add('chef', 0.3, 5.9, 0, 1)
        .add('flamingo', -11.8, 11.2, 1)
        .add('flamingo', -12.3, 11.8, 2);
      T.add('yacht', -11, 17.8, 0.3)
        .add('kayak', -4, 16.4, -0.4, 0)
        .add('kayak', -1.6, 14.8, 0.5, 2)
        .add('sail', 1.8, 17.9, 0.7, 1)
        .add('dolphin', -7.2, 17.6, 0.8)
        .add('dolphin', -5.6, 18.5, 0.9)
        .add('gull', -14, 14.6, 0.4)
        .add('kite', -2.4, 10.4, 0.2, 1)
        .add('torch', -11.2, 9.4)
        .add('torch', -7, 10.4)
        .add('torch', -4.7, 8.5)
        .add('torch', -2.2, 6.1);
      for (const [x, z] of [
        [-11.9, 6.2],
        [-9.5, 6.4],
        [-11.4, 9.8],
        [-7.3, 7],
        [-4.4, 6.8],
        [-0.6, 6.6],
        [-5.6, 3.5],
        [-10.8, 3.3],
        [3, 3.4],
        [-1.9, 5.7],
      ])
        T.add('palm', x, z, x * 2, 0, 1 + ((x * 7) % 3) * 0.05);
      T.strew(['palm', 'hydrangea', 'fern', 'bush'], 26, ALL).strew(['flowers', 'fern'], 8, WEST);
      return T.L;
    },
  },
  {
    id: 'JapaneseGarden',
    n: 'Vườn Nhật',
    d: 'Hoa anh đào, cổng đỏ, chùa tháp và hồ cá koi',
    f(T) {
      T.ext(-9, 1, 8, 1.25)
        .ext(-8, 9, 7, 1.1)
        .soft(-9, 5, 12)
        .all(GRASS)
        .paint(BLOOM, -12, 6, 3)
        .paint(BLOOM, -3, 5, 2.4);
      T.land.brush('lake', -8.2, 8.4, 2.4, 0.35, 0.02, 0.95);
      T.trail(
        PAVE,
        [
          [-13, 2.6],
          [-8, 2.9],
          [-3, 2.8],
          [2, 2.3],
          [5.6, 4.7],
        ],
        0.55,
      ).trail(
        PAVE,
        [
          [-8, 2.9],
          [-8.2, 5.2],
        ],
        0.5,
      );
      T.add('pagoda', -11.2, -0.2, 0.1, 0, 1.15)
        .add('viet', -5.7, -0.4, 0, 1, 0.9)
        .add('onepillar', -8.2, 8.4, 0)
        .add('torii', -8.1, 4.3, 0)
        .add('torii', -8.05, 3.5, 0, 0, 0.85)
        .add('torii', -2.2, 2.7, 1.5, 0, 0.8)
        .add('torii', -18, 9, 0.5, 0, 1.3)
        .add('zen', -3.4, 5.4, 0)
        .add('zen', -12.4, 4.6, 1.2)
        .add('gazebo', 1.6, 4.4, 0.2, 2)
        .add('stonebridge', -6.2, 11.6, -0.6, 0, 0.8);
      for (let i = 0; i < 4; i++) {
        const a = i * 1.57 + 0.6;
        T.add('koi', -8.2 + Math.cos(a) * 1.65, 8.4 + Math.sin(a) * 1.65, a, i);
      }
      T.add('lily', -9.7, 9.6).add('lily', -6.7, 7.3, 1, 1).add('swan', -6.6, 9.3, 1);
      for (const [x, z] of [
        [-10, 3.7],
        [-6.2, 3.8],
        [-3.6, 3.7],
        [-11.6, 7.4],
        [-4.9, 8.2],
        [0.2, 3.3],
        [-9.6, 1.6],
        [-6.4, 1.7],
      ])
        T.add('stonelamp', x, z);
      for (const [x, z] of [
        [-13, 1.2],
        [-8.4, 0.4],
        [-3, 0.6],
        [-13.2, 7.6],
        [-11.4, 10.8],
        [-5, 5.8],
        [-3.6, 9.4],
        [3.3, 3.8],
        [-9.6, 12.4],
        [-0.4, 5.3],
        [-7, -2.7],
      ])
        T.add('blossom', x, z, x * 3, 0, 1.05);
      for (const [x, z] of [
        [-12.6, -3],
        [-10, -3.2],
        [-4, -2.4],
      ])
        T.add('bamboo', x, z, x, 0, 1.1);
      for (const [x, z] of [
        [-4.6, 4.2],
        [-11.2, 5.5],
        [0.4, 4.6],
      ])
        T.add('bonsai', x, z, x);
      T.add('panda', -10.8, -2.1, 0.4)
        .add('lionstone', -12.4, 1.8, 0)
        .add('lionstone', -10, 1.9, 0)
        .add('skylan', -14, 10)
        .add('skylan', -4.6, 12.6, 0, 1)
        .add('skylan', -11, 13.6, 0, 2);
      T.strew(['maple', 'blossom', 'topiary', 'bush'], 20, ALL).strew(['blossom', 'fern'], 8, [-14, 8, -2, 15]);
      return T.L;
    },
  },
  {
    id: 'Farm',
    n: 'Nông trại',
    d: 'Nhà kho đỏ, ruộng ngô, bò cừu và máy cày',
    f(T) {
      T.ext(-9, 1, 8.5, 1.25)
        .ext(-8, 10, 8.5, 1.15)
        .ext(0, 6, 4, 1.1)
        .soft(-8, 5, 13)
        .all(GRASS)
        .paint(GOLD, -12, 11, 3)
        .trail(
          DIRT,
          [
            [-13, 3.4],
            [-7, 3.5],
            [-1, 2.8],
            [3, 2.4],
            [5.6, 4.8],
          ],
          0.75,
        )
        .trail(
          DIRT,
          [
            [-7, 3.5],
            [-7, 14],
          ],
          0.7,
        );
      T.add('barn', -10.6, 0.3, 0.1, 0, 1.15)
        .add('silo', -12.9, -0.4)
        .add('silo', -13.4, 1.3, 0, 1, 0.9)
        .add('stable', -6.2, 0.2, -0.05, 0)
        .add('windmill', -2.9, 0.2, 0.2, 0, 0.8)
        .add('cottage', 1.4, 4.9, -0.2, 0, 0.8)
        .add('coop', -3.3, 4.9, -0.3)
        .add('watertower', -8.4, -1.4, 0, 0, 0.9)
        .add('greenhouse', -4.2, 7.6, 0.1)
        .add('tractor', -8.6, 4.2, 0.2)
        .add('truck', -4.6, 3.2, -0.05, 3);
      T.add('corn', -10.4, 6.6, 0)
        .add('corn', -10.4, 8.4, 0)
        .add('wheat', -10.5, 10.5, 0)
        .add('wheat', -10.5, 12.4, 0)
        .add('cabbage', -13.4, 6.6, 0)
        .add('melon', -13.4, 8.6)
        .add('pumpkin', -4.4, 10.1)
        .add('sunflower', -13.2, 10.6, 0, 0, 1.2)
        .add('sunflower', -13.3, 11.8, 1, 0, 1.2)
        .add('scarecrow', -12, 7.6, 0.3)
        .add('beehive', -1.4, 7.7)
        .add('beehive', -0.5, 8, 0.4);
      T.line('fence', [
        [-6, 11.2],
        [-2.8, 11.2],
        [-2.8, 14],
        [-6, 14],
        [-6, 11.2],
      ]);
      for (const [k, x, z] of [
        ['cow', -5, 12.6],
        ['cow', -3.6, 13.3],
        ['sheep', -3.1, 12.4],
        ['sheep', -4.5, 13.5],
        ['goat', -5.4, 13.5],
      ])
        T.add(k, x, z, x * 2, ((x * -3) | 0) % 4, 1);
      T.add('horse', -7.7, 1.9, 0.8)
        .add('horse', -5, 1.7, -0.6, 1)
        .add('pig', -12, 3)
        .add('pig', -11.4, 2.5, 2)
        .add('chicken', -3, 6)
        .add('chicken', -2.4, 5.7, 1, 1)
        .add('chicken', -3.9, 6.1, 2)
        .add('dog', -0.6, 3.6, 0.4)
        .add('farmer', -8.9, 5.4, 0.4)
        .add('farmer', -8.3, 10.2, 1.4, 2)
        .add('hay', -9, 2.4, 0.4)
        .add('hay', -8.5, 1.9, 1)
        .add('hay', -12.4, 13.4, 0.5)
        .add('hay', -7.9, 12.9, 1)
        .add('barrow', -5.9, 5.4, 0.5, 1)
        .add('cart', -5.8, 8.2, 1.4, 3)
        .add('laundry', 0.2, 6.9, 0.1)
        .add('mail', -0.2, 4.1);
      T.strew(['apple', 'tree', 'bush', 'flowers'], 30, ALL).strew(['tree', 'bush'], 8, [-15, 6, 0, 16]);
      return T.L;
    },
  },
  {
    id: 'MedievalKingdom',
    n: 'Vương quốc trung cổ',
    d: 'Lâu đài, tường thành, hiệp sĩ và tháp phù thủy',
    f(T) {
      T.ext(-9, 2, 9, 1.4)
        .ext(-8, 9, 8.5, 1.3)
        .soft(-9, 6, 12, 1)
        .ext(-9, 0.2, 4.4, 2.1)
        .all(GRASS)
        .trail(
          PAVE,
          [
            [-9, 3.4],
            [-8.4, 7],
            [-8, 13.2],
          ],
          0.75,
        )
        .trail(
          PAVE,
          [
            [-8.4, 6.2],
            [-3, 3.4],
            [2.4, 2.4],
            [5.6, 4.8],
          ],
          0.6,
        )
        .paint(PAVE, -9, 1.2, 3.2);
      T.add('castle', -9, 0.1, 0, 0, 1.35);
      T.line('rampart', [
        [-14.2, 11.8],
        [-9.3, 11.8],
      ])
        .line('rampart', [
          [-6.7, 11.8],
          [-1.6, 11.8],
        ])
        .line('rampart', [
          [-14.2, 5.6],
          [-14.2, 11.8],
        ])
        .line('rampart', [
          [-1.6, 7.8],
          [-1.6, 11.8],
        ]);
      T.add('rampgate', -8, 11.8, 0, 0, 1.1);
      for (const [x, z] of [
        [-14.2, 11.8],
        [-1.6, 11.8],
        [-14.2, 5.2],
        [-1.6, 7.4],
      ])
        T.add('watch', x, z, 0, 1, 1, { y: 0.3 });
      T.add('wizard', -3.6, 0.2, 0, 0, 0.95)
        .add('church', -11.9, 7.6, 0.25, 1, 0.85)
        .add('stall', -5.9, 6.4, -0.3, 0)
        .add('stall', -5, 8.6, -0.5, 1)
        .add('tent', -3.8, 9.9, -0.4, 0)
        .add('tent', -10.8, 10.2, 0.4, 1)
        .add('stable', 1.7, 4.8, -0.2, 1, 0.85)
        .add('well', -8.2 + 1.9, 9.9)
        .add('fountain', -9.4, 9, 0, 0, 0.8);
      T.add('knight', -8.9, 12.7, 0)
        .add('knight', -7.1, 12.7, 0, 1)
        .add('knight', -9.9, 3.7, 0.1)
        .add('knight', -7.6, 3.7, -0.1, 1)
        .add('princess', -8.7, 4.6, 0)
        .add('wizardman', -4.3, 2.1, 0.3)
        .add('horse', -6.9, 7.7, 1.2, 1)
        .add('dragon', -2.9, 13.6, 0.5, 0, 1.25)
        .add('cannon', -11.4, 12.9, -1.57)
        .add('cannon', -4.6, 12.9, -1.57)
        .add('target', -12.9, 9.9, 0.8)
        .add('statue', -11, 4.6, 0.3)
        .add('chest', -10.4, 1.9 + 1, 0.4)
        .add('torch', -9.7, 11)
        .add('torch', -6.3, 11)
        .add('torch', -10, 5.4)
        .add('torch', -7, 5.2)
        .add('flag', -11.8, 3, 0, 0)
        .add('flag', -6.3, 3.1, 0, 1)
        .add('barrel', -4.6, 6.9)
        .add('barrel', -4.2, 7.2, 1)
        .add('crates', -6.7, 5.5)
        .add('eagle', -13, 2.6);
      T.strew(['tree', 'pine', 'cypress', 'bush'], 36, ALL, { avoid: [[-9, 1, 4.6]] }).strew(
        ['pine', 'rock'],
        8,
        [-15, 12.4, 0, 17],
      );
      return T.L;
    },
  },
  {
    id: 'SmallTown',
    n: 'Phố nhỏ',
    d: 'Đường nhựa, chung cư, cửa hàng và xe cộ',
    f(T) {
      T.ext(-9, 1, 9, 1.2).ext(-8, 9, 9, 1.2).ext(-1, 5.5, 4.5, 1.2).soft(-8, 5, 13, 1).ext(-8.5, 5, 9, 1.2).all(GRASS);
      T.line('asphalt', [
        [-15, 4],
        [-8.9, 4],
      ])
        .line('asphalt', [
          [-7.1, 4],
          [1.9, 4],
        ])
        .line('asphalt', [
          [-8, 4.9],
          [-8, 10.1],
        ])
        .line('asphalt', [
          [-8, 11.9],
          [-8, 14.9],
        ])
        .line('asphalt', [
          [-14, 11],
          [-8.9, 11],
        ])
        .line('asphalt', [
          [-7.1, 11],
          [-2, 11],
        ]);
      T.add('junction', -8, 4).add('junction', -8, 11);
      T.add('cross', -9.6, 4, 0, 0, 1, { y: 0.02 }).add('cross', -6.4, 4, 0, 0, 1, { y: 0.02 });
      T.add('flats', -12.9, 1.2, 0, 0)
        .add('sky', -10.4, 1.1, 0, 0, 0.95)
        .add('flats', -5.5, 0.9, 0, 1, 0.95)
        .add('tubehouse', -8.3, 1.4, 0, 1)
        .add('tubehouse', -7.1, 1.4, 0, 0)
        .add('school', -12.2, 7.4, 0, 0, 0.95)
        .add('shop', -5.4, 7.2, 0, 1)
        .add('cafe', -2.9, 7.1, 0, 0)
        .add('clinic', -5, 13.7, 0)
        .add('tubehouse', -12.9, 13.9, 0, 2)
        .add('tubehouse', -11.6, 13.9, 0, 3)
        .add('shop', -10.2, 13.8 + 0.3, 0, 0, 0.75)
        .add('church', -2.9, 0.8, 0, 0, 0.8);
      for (const [k, x, z, r, v] of [
        ['car', -13, 3.6, PI, 0],
        ['taxi', -11, 4.4, 0, 0],
        ['bus', -4.4, 3.6, PI, 0],
        ['car', -2, 4.4, 0, 1],
        ['police', -5.4, 11.4, 0, 0],
        ['truck', -11.6, 10.6, PI, 1],
        ['car', -7.6, 7.6, PI / 2, 3],
        ['firetruck', -8.4, 13.4, -PI / 2, 0],
      ])
        T.add(k, x, z, r, v);
      T.add('moto', 0.2, 3.6, PI, 1)
        .add('cyclo', -8.4, 8.8, -PI / 2, 0)
        .add('foodtruck', -1.1, 9.5, 0.2, 1)
        .add('busstop', -10.6, 5.6, PI, 0);
      for (const [x, z] of [
        [-14.4, 5.4],
        [-11.8, 5.4],
        [-5.2, 5.4],
        [-1.6, 5.4],
        [-9.4, 7.6],
        [-9.4, 9.4],
        [-6.6, 9.4],
        [-13.4, 12.4],
        [-3, 12.4],
      ])
        T.add('lamp2', x, z);
      T.add('signal', -9.3, 5.3, 0, 0)
        .add('signal', -6.7, 2.7, PI, 2)
        .add('signal', -9.3, 12.3, 0, 2)
        .add('phone', -4, 5.6, 0)
        .add('vending', -4.2, 7.9, 0, 1)
        .add('bin', -3.5, 5.6)
        .add('billboard', 1.4, 5.8, -0.2, 0)
        .add('cafeset', -2.2, 8.7, 0, 0, 0.8)
        .add('bench', -10.9, 9.5, 0)
        .add('fountain', -4.6, 9.3, 0, 0, 0.8)
        .add('bike', -6.6, 6, 0.3)
        .add('kid', -12.6, 9.2, 0.2)
        .add('kid', -11.8, 9.4, -0.3, 1)
        .add('goal', -14.2, 9.4, 1.57)
        .add('plane', -3, 15.5, 0.5, 1)
        .add('cat', -3.2, 9.9)
        .add('dog', -6.1, 12.6, 1);
      T.strew(['tree', 'ginkgo', 'topiary', 'bush'], 28, ALL).strew(
        ['tree', 'ginkgo', 'banglang'],
        10,
        [-15, 5, 0, 16],
      );
      return T.L;
    },
  },
  {
    id: 'AmusementPark',
    n: 'Công viên giải trí',
    d: 'Vòng quay, ngựa gỗ, rạp xiếc và khinh khí cầu',
    f(T) {
      T.ext(-9, 1, 8.5, 1.2)
        .ext(-8, 9, 8.5, 1.2)
        .ext(0, 5.5, 4, 1.15)
        .soft(-8, 5, 13, 1)
        .all(GRASS)
        .paint(PAVE, -8, 6.4, 3.2)
        .trail(
          PAVE,
          [
            [-8, 6.4],
            [-3, 3.6],
            [2.6, 2.5],
            [5.6, 4.8],
          ],
          0.7,
        )
        .trail(
          PAVE,
          [
            [-8, 6.4],
            [-8, 14],
          ],
          0.75,
        )
        .trail(
          PAVE,
          [
            [-13, 4.6],
            [-8, 6.4],
          ],
          0.6,
        );
      T.add('ferris', -10.6, 0.4, 0.1, 1, 1.25)
        .add('carousel', -8, 6.4, 0, 0, 1.05)
        .add('circus', -12.6, 9.6, 0.4, 0)
        .add('bouncy', -4.4, 8.2, -0.4, 0)
        .add('stage', -4.2, 12.4, -0.25, 0)
        .add('slide', -12.6, 5.4, 0.3, 1)
        .add('trampoline', -5, 5, 0, 0)
        .add('seesaw', -10.9, 5.9, 0.4)
        .add('sandbox', -10.4, 12.4)
        .add('swing', -11.6, 13.8, 0.2, 1)
        .add('pool', 1.5, 5, -0.15, 0, 0.8);
      T.add('foodtruck', -5.6, 0.8, -0.1, 2)
        .add('stall', -3.4, 1.2, -0.1, 0)
        .add('stall', -7.6, 1.6, 0, 1)
        .add('heartarch', -8, 14, 0, 0, 1.05)
        .add('balloon', -14.4, 13.6, 0, 0, 1.1, { y: 2.5 })
        .add('balloon', -2, 15.6, 0, 1, 1, { y: 3.4 })
        .add('balloon', -17.6, 5, 0, 2, 1, { y: 4 })
        .add('lampstring', -8.2, 3.2, 0, 1)
        .add('lampstring', -5.6, 6.9, -0.7, 1)
        .add('fwbox', -14.6, 7.2)
        .add('fwbox', -1.3, 9.6)
        .add('train', -6.4, 10.4, 0.1, 1, 0.8)
        .add('wagon', -8.1 + 0.1, 10.55, 0.1, 3, 0.8);
      for (const [k, x, z, v] of [
        ['kid', -6.2, 4.4, 0],
        ['kid', -10, 4.2, 1],
        ['kid', -3.4, 6.6, 2],
        ['kid', -9.6, 9, 3],
        ['guitar', -4.4, 12.4, 1],
        ['chef', -4.9, 2.4, 0],
        ['princess', -6.6, 8.6, 0],
        ['minibot', -9.8, 7.9, 1],
      ])
        T.add(k, x, z, 0.1, v, 1, k === 'guitar' ? { y: 0.45 } : {});
      T.add('lionking', -13.4, 7.2, 0.9).add('elephant', -13.8, 12.2 + 0.4, 0.9, 1, 0.8);
      for (const [x, z] of [
        [-10.6, 7.8],
        [-5.6, 9.7],
        [-6.8, 12.6],
        [-9.2, 12.6],
        [-2.6, 4.4],
        [-1, 2],
      ])
        T.add('lamp2', x, z);
      for (const [x, z] of [
        [-9.4, 14.6],
        [-6.6, 14.6],
        [-12.5, 3.2],
      ])
        T.add('ringbed', x, z, 0, 1, 0.8);
      T.strew(['tree', 'blossom', 'topiary', 'flowers'], 28, ALL).strew(
        ['tree', 'topiary', 'hydrangea'],
        10,
        [-15, 7, 0, 16],
      );
      return T.L;
    },
  },
  {
    id: 'MagicForest',
    n: 'Rừng phép thuật',
    d: 'Nấm khổng lồ, pha lê, rồng và tháp phù thủy',
    f(T) {
      T.ext(-9, 1, 8, 1.4)
        .ext(-8, 9, 7.5, 1.1)
        .soft(-9, 5, 12)
        .all(BLOOM)
        .ext(-11.5, 0.2, 3.2, 3)
        .ext(-5.5, 11.4, 2.4, 2);
      T.land.brush('lake', -8.6, 7.2, 1.9, 0.3, 0.02, 0.95);
      T.trail(
        DIRT,
        [
          [-13, 4.6],
          [-9, 4],
          [-3, 3],
          [2.6, 2.4],
          [5.6, 4.8],
        ],
        0.5,
      );
      T.add('wizard', -11.5, 0.1, 0.2, 0, 1.2)
        .add('treehouse', -5.8, 0.4, 0.2, 0, 1.15)
        .add('mush', -8.4, 1.2, 0, 0, 1.5)
        .add('mush', -3.4, 4.8, 0, 2, 1.3)
        .add('mush', -13, 7.2, 0, 1, 1.6)
        .add('mush', -11.6, 9.8, 0, 3, 1.1)
        .add('mush', -2.7, 0.9, 0, 1, 0.9)
        .add('mush', 1.2, 4.9, 0, 0, 1.4)
        .add('mush', 2.7, 3.7, 0, 2, 0.8)
        .add('stones', -9.6, 12.2, 0, 0, 0.9)
        .add('dragon', -5.5, 11.4, 0.3, 2, 1.4)
        .add('gazebo', -4.6, 7.6, 0, 1, 0.9);
      for (const [x, z, v, c] of [
        [-10.9, 5.6, 0, 1.2],
        [-6.4, 5.4, 1, 1],
        [-13.7, 2.7, 2, 1.1],
        [-3.6, 9.9, 0, 1.2],
        [-7.4, 9.9, 3, 1],
        [-0.6, 3.8, 1, 1],
        [3.6, 4.5, 2, 0.8],
        [-12.9, 11.6, 1, 1.3],
        [-9.6, 12.2, 0, 1.1],
        [-9, 2.9, 2, 0.7],
      ])
        T.add('crystal', x, z, x, v, c);
      T.add('wizardman', -9.6, 3.2, 0.3)
        .add('wizardman', -10.6, 11.1, 0.4, 1)
        .add('princess', -4.6, 7.6, 0, 3)
        .add('gnome', -7.4, 2.5, 0.3)
        .add('gnome', -6.9, 2.7, 0, 1)
        .add('gnome', -2.4, 4.1, 0.2, 2)
        .add('ghost', -12.4, 5.9, 0.4)
        .add('ghost', -1.6, 1.9, 0.2)
        .add('owl', -7, 3.8, 0.3)
        .add('frog', -10.4, 7.8, 1)
        .add('frog', -6.9, 6.7, 2, 1)
        .add('lily', -8.2, 7.6, 0, 2)
        .add('lily', -9.4, 6.6, 1, 1)
        .add('swan', -8.4, 6.4, 1)
        .add('butterfly', -5.4, 4)
        .add('butterfly', -11.4, 7.6, 1, 1)
        .add('butterfly', -0.4, 5.2, 2, 2)
        .add('deer', -4, 6.2, 0.8)
        .add('fox', -12.2, 3.6, 1)
        .add('chest', -6.6, 12.6, 0.6)
        .add('ufo', -16, 12, 0, 1);
      T.strew(['tree', 'banglang', 'fern', 'mush', 'bush'], 40, ALL, { c: 0.8, dc: 0.5 }).strew(
        ['banglang', 'fern', 'tree', 'flowers'],
        14,
        [-15, 6, -1, 15],
      );
      return T.L;
    },
  },
  {
    id: 'DinosaurIsland',
    n: 'Đảo khủng long',
    d: 'Núi lửa, khủng long, dừa và lều thám hiểm',
    f(T) {
      T.ext(-9, 1, 8.5, 1.3)
        .ext(-8, 9.5, 8, 1.1)
        .soft(-9, 5, 13)
        .all(GRASS)
        .paint(ROCK, -11, -0.4, 3.6)
        .paint(SAND, -7, 14, 4)
        .trail(
          DIRT,
          [
            [-12.5, 6],
            [-7, 5],
            [-2, 3.2],
            [2.6, 2.4],
            [5.6, 4.8],
          ],
          0.7,
        );
      T.land.brush('lake', -12, 9.4, 1.8, 0.3, 0.02, 0.9);
      T.add('volcano', -10.8, -0.6, 0, 0, 1.45)
        .add('dino', -7.2, 2.6, 0.5, 0, 2)
        .add('dino', -2.8, 8.2, -0.5, 1, 1.6)
        .add('longneck', -9.6, 11.9, 0.9, 0, 1.6)
        .add('longneck', -13.2, 5.4, 0.5, 1, 1.2)
        .add('dino', 2, 4.9, -0.6, 2, 1.2)
        .add('longneck', -4.4, 0.6, 0.4, 2, 1.05)
        .add('fossil', -6, 12.6, 0.3)
        .add('cave', -2.9, 1.3 - 0.2, 0.1, 0, 0.8)
        .add('geyser', -8.2, 5.4 + 0.9, 0, 0, 0.9)
        .add('totem', -11.6, 13.2, 0.4)
        .add('totem', -10.4, 13.8, 0.2, 0, 0.8)
        .add('wreck', -1.2, 13.4, 0.4);
      T.add('tent', -4.9, 5.4 + 0.4, -0.3, 2)
        .add('fire', -5.4, 7.3)
        .add('logs', -6.6, 7.2, 0.8)
        .add('telescope', -4.4, 7)
        .add('car', -7.4, 4.9, 0.1, 2)
        .add('heli', -3.6, 11, 0.6, 2)
        .add('fisher', -5.9, 6.3, 0.4, 1)
        .add('farmer', -6.4, 6.4, -0.2, 2)
        .add('crates', -3.8, 5.2)
        .add('turtle', -9, 14.7, 0.5)
        .add('eagle', -14, 3)
        .add('eagle', -5, 10, 1)
        .add('whale', -14, 17.6, 0.6)
        .add('shark', 1.8, 17.2, 1.2);
      for (const [x, z] of [
        [-13.8, 3.2],
        [-13.8, 11.3],
        [-3.4, 12.7],
        [3.6, 3.7],
        [-0.6, 5.2],
      ])
        T.add('palm', x, z, x * 3, 0, 1.15);
      T.strew(['fern', 'fern', 'palm', 'banana', 'rock'], 24, ALL, { c: 0.8, dc: 0.4 }).strew(
        ['fern', 'fern', 'rock'],
        14,
        [-15, 5, 0, 16],
        { c: 0.9, dc: 0.5 },
      );
      return T.L;
    },
  },
];
export const build = (land, id) => {
  const t = TEMPLATES.find(t => t.id === id) || TEMPLATES[0];
  land.reset();
  return t.f(kit(land, 1000 + TEMPLATES.indexOf(t) * 77));
};
