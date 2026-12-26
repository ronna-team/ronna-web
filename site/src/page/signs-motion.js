/* What moves inside the signs of the light look, and only where the motion has a meaning: figures rise and fall, needles swing, gears turn, the heart beats (owner, 2026-12-26). The dark look is left alone.
   MOTION[sign] = [[numbers of the parts in the drawing, (matrix, seconds) => changes the matrix], ...]; at most 11 groups in one sign. */
import * as THREE from 'three';

const PI = Math.PI, A = new THREE.Matrix4(), frac = x => x - Math.floor(x), soft = u => { u = Math.max(0, Math.min(1, u)); return u * u * (3 - 2 * u); };
const wave = (t, a, b, speed = 1.3, late = 0) => a + (b - a) * (.5 - .5 * Math.cos(t * speed + late));   // from a to b and back
const around = (M, x, y, z, B) => M.makeTranslation(x, y, z).multiply(B).multiply(A.makeTranslation(-x, -y, -z));
const B = new THREE.Matrix4();
const turn = (x, y, f) => (M, t) => around(M, x, y, 0, B.makeRotationZ(f(t)));
const grow = (y, f) => (M, t) => around(M, 0, y, 0, B.makeScale(1, f(t), 1));   // stands on its floor y
const size = (x, y, z, f) => (M, t) => { const k = f(t); return around(M, x, y, z, B.makeScale(k, k, k)); };
const move = f => (M, t) => M.makeTranslation(...f(t));
const bars = (from, count, y, low = .35) => Array.from({ length: Math.min(count, 4) }, (_, i) => [Array.from({ length: count }, (_, k) => from + k).filter(k => (k - from) % 4 === i), grow(y, t => wave(t, low, 1, 1.15 + i * .22, i * 1.7 + 1))]);
const beat = t => { const u = frac(t / 1.15); return 1 + .09 * Math.exp(-(((u - .12) / .055) ** 2)) + .055 * Math.exp(-(((u - .34) / .07) ** 2)); };
const needle = t => .7 + .95 * Math.sin(t * .95) + .2 * Math.sin(t * 2.7);
const press = t => { const u = frac(t / 2.6); return u < .55 ? soft(u / .55) : 1 - soft((u - .55) / .45); };
const waves = (x, y) => i => size(x, y, 0, t => wave(t, .86, 1.12, 4.2, -i * 1.1));
const range = (a, b) => Array.from({ length: b - a + 1 }, (_, i) => a + i);

// the endless loop of CI/CD: the same line as in the drawing, the arrows run along it
const loop = new THREE.CatmullRomCurve3(Array.from({ length: 80 }, (_, i) => { const t = i / 80 * 2 * PI, d = 1 + Math.sin(t) ** 2; return new THREE.Vector3(1.85 * Math.cos(t) / d, 1.95 * Math.sin(t) * Math.cos(t) / d, .22 * Math.sin(t)); }), true);
const onLoop = u => { const p = loop.getPointAt(frac(u)), d = loop.getTangentAt(frac(u)); return new THREE.Matrix4().makeTranslation(p.x, p.y, p.z).multiply(new THREE.Matrix4().makeRotationZ(Math.atan2(d.y, d.x))); };
const runs = u0 => { const back = onLoop(u0).invert(); return (M, t) => M.copy(onLoop(u0 + t * .045)).multiply(back); };

// a board that stands turned: its needle swings in its own plane
const board = new THREE.Matrix4().makeTranslation(-1.38, 0, .3).multiply(new THREE.Matrix4().makeRotationY(.5)), boardBack = board.clone().invert(), C = new THREE.Matrix4();
const chart = t => wave(t, .45, 1.05, 1.1) - .05 * Math.sin(t * 2.9);

export const MOTION = {
  // DevOps
  puls: [[[5], (M, t) => M.copy(board).multiply(around(C, 0, .1, 0, B.makeRotationZ(needle(t)))).multiply(boardBack)], [[8], grow(-.42, chart)], [[13], move(t => [0, (chart(t) - 1) * .92, 0])], ...bars(14, 4, -.62)],
  cheksiz: [.06, .32, .56, .82].map((u, i) => [[2 + i], runs(u)]),
  bulut: [[5, 0], [11, 1.1], [16, 2.2]].map(([k, late]) => [[k], move(t => [0, wave(t, -.26, .1, 2.2, -late), 0])]),
  // data
  ustun: [...bars(0, 5, -1, .5), [[5], grow(-1, t => wave(t, .7, .98, 1.1))]],
  savol: [...bars(1, 4, -.32, .45), [[5], grow(-.32, t => wave(t, .78, 1, 1.1))]],
  // AI
  jarayon: [[[0], turn(-.72, .42, t => t * .5)], [[1], turn(.72, .92, t => -t * .7)], [[2], turn(.62, -.72, t => -t * .636)]],
  zavod: [[[9], turn(.95, -.59, t => -t * .8)]],
  yurak: [[[0], size(0, .1, 0, beat)]],
  nihol: [[[1, 2], turn(0, .3, t => .07 * Math.sin(t * 1.3))], [[3, 4], turn(0, -.2, t => -.07 * Math.sin(t * 1.3 + .8))], [range(9, 16), turn(-1.15, 1.15, t => t * .35)]],
  operator: [...[0, 1, 2].map(i => [[5 + i], waves(.62, .82)(i)]), ...bars(8, 6, -.98)],
  // oqim: the counts under the picture, see motionOf below
  // web, design
  raketa: [[[-2], grow(-.94, t => .85 + .15 * Math.sin(t * 17) + .12 * Math.sin(t * 7.3))], [[-1], grow(-.94, t => .8 + .25 * Math.sin(t * 21 + 1))]],
  kursor: [[[0], move(t => [.16 * press(t), -.14 * press(t), .12 * press(t)])]],
  mobildiz: [[[-4], move(t => [.2 * press(t), -.2 * press(t), .25 * press(t)])]],
  webdiz: [[[12], move(t => [.3 * press(t), -.24 * press(t), .25 * press(t)])]],
  aylana: [[[0, 1, 2, 3], turn(0, 0, t => -t * .7)]],
  // marketing
  smm: [[[5], size(-1.12, 1.18, .2, beat)]],
  instagram: [[[5], size(1.42, -1.12, .5, beat)]],
  facebook: [[[3, 4], turn(1.5, .7, t => .16 * Math.sin(t * 2.2))]],
  youtube: [[[3], (M, t) => around(M, -1.5, 0, 0, B.makeScale(wave(t, .15, 1.85, .55), 1, 1))], [[4], move(t => [(wave(t, .15, 1.85, .55) - 1) * 1.5, 0, 0])]],
  telegram: [[[2, 3, 4, 5], move(t => [.1 * Math.sin(t * 1.4), .08 * Math.sin(t * 1.4 + .3), 0])]],
  tiktok: bars(2, 3, -1.38),
  seo: [[[-2], grow(-1.36, t => wave(t, .45, 1, 1.2))], [[-1], move(t => [0, (wave(t, .45, 1, 1.2) - 1) * 1.66, 0])]],
  joylashuv: [[[6, 7], move(t => [0, .16 * Math.abs(Math.sin(t * 1.9)), 0])]],
  qidiruv: [[[2], move(t => [.12 * press(t), -.12 * press(t), 0])]],
  karnay: [0, 1, 2].map(i => [[5 + i], waves(-.55, .1)(i)]),
  kontent: [[[3, 4, 5], turn(-1.35 + .05, .72, t => { const u = frac(t / 2.8); return u < .7 ? .13 * soft(u / .7) : .13 * (1 - soft((u - .7) / .09)); })]],
  maqsad: [[[4, 5, 6, 7], move(t => { const u = frac(t / 3), k = .42 * (u < .72 ? soft(u / .72) : 1 - soft((u - .72) / .08)); return [k, k * .77, k * .93]; })]],
  // integration, security, support, consulting
  xabar: [[[0, 1, 2, 3], move(t => [.12 * Math.sin(t * 1.3), .09 * Math.sin(t * 1.3 + .4), 0])]],
  barmoq: [[[12], move(t => [0, 1.2 * Math.sin(t * 1.5), 0])]],
  qongiz: [[range(2, 13), (M, t) => { const a = .5 * Math.sin(t * .9); return around(M, -.2, .2, 0, B.makeRotationZ(a)).multiply(A.makeTranslation(.12 * Math.sin(t * 1.7), .14 * Math.sin(t * 1.1), 0)); }]],
  yangilash: [[[0, 1, 2, 3], turn(0, 0, t => -t * .7)]],
  spido: [[[13], turn(0, -.45, needle)]],
  gayka: [[[0], turn(.62, .82, t => .1 * Math.sin(t * 1.6))], [[1], turn(.95, -.95, t => t * .7)]],
  garnitura: [[[5], size(0, -.34, 0, t => wave(t, .85, 1.1, 4.2))], [[6], size(0, -.34, 0, t => wave(t, .85, 1.1, 4.2, -1.1))]],
  audit: [[[8, 9, 10], move(t => [-.55 + .55 * Math.cos(t * .8), .42 + .42 * Math.sin(t * 1.6 - PI / 2), 0])]],
  zina: [[[6], move(t => [0, -.6 + .6 * soft(wave(t, 0, 1.6, .8)), 0])]],
  qalpoq: [[[3, 4], (M, t) => around(M, 0, .64, 0, B.makeRotationY(.13 * Math.sin(t * 1.8)))]]
};
export const GROUPS = 12;

/* the groups of a drawing with n parts: which group each part is in (0 = stands still) and how the groups move */
export function motionOf(id, n) {
  const list = id === 'oqim' ? bars(n - 11, 11, -1.5) : MOTION[id]; if (!list) return null;
  const part = new Uint8Array(n); list.forEach(([L], g) => L.forEach(k => { part[k < 0 ? n + k : k] = g + 1; })); return { part, moves: list.map(a => a[1]) };
}
