/* What moves inside the signs of the light look, and only where the motion has a meaning: figures rise and fall, needles swing, gears turn, the heart beats (owner, 2026-12-26). Both looks move the same way.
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
const spin = (x, z, f) => (M, t) => around(M, x, 0, z, B.makeRotationY(f(t))), hinge = spin;   // about an upright line: a coin, a door on its hinge
const turnOf = (t, i, n, period) => { const u = frac(t / period - i / n) * n / 1.6; return u < 1 ? Math.sin(u * PI) ** 2 : 0; };   // 0..1..0 when the turn of the i-th of n comes
const drop = (t, late, h) => { const u = frac(t / 5 - late); return h * (u < .14 ? 1 - soft(u / .14) : u < .72 ? 0 : soft((u - .72) / .16)); };
const goods = i => { const x = [-.9, -.42, .06][i % 3], y = i < 3 ? -.12 : -.68; return (M, t) => { const u = frac(t / 7 + .75), k = Math.max(.001, soft((u - .04 - i * .07) / .08) * (1 - soft((u - .9) / .07))); around(M, x, y, .7, B.makeScale(k, k, k)); M.elements[14] -= .45 * (1 - k); }; };   // at the start all of them stand there
const blink = t => { const u = frac(t / 3.4); return 1 - .92 * Math.exp(-(((u - .5) / .035) ** 2)); };
const look = t => Math.tanh(2.2 * Math.sin(t * .92)) / .976;   // to one side, a short stay, to the other side
const signed = t => { const u = frac(t / 4.4); return u < .6 ? soft(u / .6) : u < .88 ? 1 : 1 - soft((u - .88) / .12); };
const line = new THREE.CatmullRomCurve3([[-1.7, -1], [-1, -1.72], [0, -1.6], [.9, -1.2], [1.7, -1.7]].map(([x, y]) => new THREE.Vector3(x, y, 0)));
// the blades of the three cabinets: the board, its light and, in some, the red line
const BLADES = ((bar, k, L) => { [1, 20, 38].forEach(a => { k = a; for (let i = 0; i < 8; i++) { const n = bar.includes(k + 2) ? 3 : 2; L.push(range(k, k + n - 1)); k += n; } }); return L; })([5, 16, 28, 40, 51], 0, []);

// the endless loop of CI/CD: the same line as in the drawing, the arrows run along it
const loop = new THREE.CatmullRomCurve3(Array.from({ length: 80 }, (_, i) => { const t = i / 80 * 2 * PI, d = 1 + Math.sin(t) ** 2; return new THREE.Vector3(1.85 * Math.cos(t) / d, 1.95 * Math.sin(t) * Math.cos(t) / d, .22 * Math.sin(t)); }), true);
const onLoop = u => { const p = loop.getPointAt(frac(u)), d = loop.getTangentAt(frac(u)); return new THREE.Matrix4().makeTranslation(p.x, p.y, p.z).multiply(new THREE.Matrix4().makeRotationZ(Math.atan2(d.y, d.x))); };
const runs = u0 => { const back = onLoop(u0).invert(); return (M, t) => M.copy(onLoop(u0 + t * .045)).multiply(back); };

// a board that stands turned: its needle swings in its own plane
const board = new THREE.Matrix4().makeTranslation(-1.38, 0, .3).multiply(new THREE.Matrix4().makeRotationY(.5)), boardBack = board.clone().invert(), C = new THREE.Matrix4();
const chart = t => wave(t, .45, 1.05, 1.1) - .05 * Math.sin(t * 2.9);

/* kinds that share a drawing with another kind: name of the kind -> the drawing. Two names, because the word under a sign belongs to its name */
export const SAME = { saas: 'bulut', moliya: 'hisob', logistika: 'yuk', vazifa: 'royxat', ishyoli: 'jarayon', dublyaj: 'karnay', xatlar: 'xabar', avtomark: 'jarayon', bilim: 'baza', oqish: 'hujjat', ovoz: 'tolqin', bashorat: 'ustun', yaratish: 'kontent', ozserver: 'server', katta: 'qatlam', jonli: 'spido', taxmin: 'maqsad', risk: 'spido', moslik: 'audit', kuzatuv: 'monitorlar', bazaish: 'baza', kochirish: 'almashuv', yollash: 'kadr' };
const PIPES = [.95, 0, -.95].map(y => new THREE.CatmullRomCurve3([[-1.26, y], [-.75, y], [-.2, y * .3], [.42, 0]].map(([a, b]) => new THREE.Vector3(a, b, 0))));
const float = (M, t) => M.makeTranslation(0, .05 * Math.sin(t * 1.4), 0), LOAD = [[-1.33, .32], [-.77, .32], [-.21, .32], [.35, .32], [-1.05, .79], [-.49, .79], [.07, .79], [-.49, 1.26]];   // the middles of the containers
export const MOTION = {
  // data runs from its sources into the store; the points of the study; the key turns; a specialist joins the team; the lid opens; the gears turn
  quvur: PIPES.map((c, i) => [[18 + i], (M, t) => { const u = frac(t / 3 + i / 3), p = c.getPointAt(u), k = Math.max(.02, Math.min(1, u / .1, (1 - u) / .1)); return around(M, -1.26, c.points[0].y, 0, B.makeScale(k, k, k)).premultiply(A.makeTranslation(p.x + 1.26, p.y - c.points[0].y, p.z)); }]),
  nuqtalar: [...[0, 1, 2, 3].map(g => [range(2, 13).filter(k => (k - 2) % 4 === g), move(t => [0, .07 * Math.sin(t * 1.5 + g * 1.6), .1 * Math.sin(t * 1.1 + g)])]), [[14, 15], size(1.4, 1.2, .06, beat)]],
  kalit: [[[11], (M, t) => around(M, 0, -.86, .5, B.makeRotationX(1.1 * soft(wave(t, 0, 1, 1.3))))]],
  ekip: [[[4, 5], move(t => { const k = 1 - soft(wave(t, 0, 1.5, .9, 2)); return [0, 0, .75 * k]; })]],
  guruh: [0, 1, 2, 3, 4].map(i => [[i * 2, i * 2 + 1], move(t => [0, .16 * turnOf(t, i, 5, 5), 0])]),
  quti: [[[2, 3], move(t => [0, .3 * soft(wave(t, 0, 1, 1.2)), 0])], [[4, 5], size(0, 1.22, 0, beat)]],
  rahbar: [[[2], turn(1.12, .72, t => t * .6)], [[3], turn(1.36, -.32, t => -t * .9)]],
  // the days of the attendance table come forward in turn; the whale floats, its containers come onto its back one by one, the wheel turns
  shifts: range(0, 4).map(i => [range(6 + i * 3, 8 + i * 3), move(t => [0, 0, .28 * turnOf(t, i, 5, 5)])]),
  konteyner: [[[0, 1, 2], float], ...LOAD.map(([x, y], i) => [[3 + i], (M, t) => { const u = frac(t / 8 + .7), k = Math.max(.001, soft((u - .03 - i * .045) / .06) * (1 - soft((u - .94) / .05))); around(M, x, y, 0, B.makeScale(k, k, k)); M.elements[13] += .05 * Math.sin(t * 1.4) - .2 * (1 - k) + (k < .14 ? 99 : 0); }]), [[11], (M, t) => { around(M, 1.1, -.72, 0, B.makeRotationZ(.9 * Math.sin(t * .8))); M.elements[13] += .05 * Math.sin(t * 1.4); }]],
  dastur: [4, 5, 6].map((k, i) => [[k], move(t => [0, 0, .3 * turnOf(t, i, 4, 4)])]),
  uchd: [[[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13], spin(0, 0, t => .5 * Math.sin(t * .8))]],
  harakat: [[[12], move(t => [0, .85 * Math.abs(Math.sin(t * 2)), 0])], ...[0, 1, 2, 3, 4].map(i => [[1 + i * 2, 2 + i * 2], move(t => [0, .1 * turnOf(t, i, 6, 3), 0])])],
  oyin: [[[3], size(.92, .42, .3, t => 1 - .3 * turnOf(t, 0, 4, 3.2))], [[4], size(1.14, .2, .3, t => 1 - .3 * turnOf(t, 1, 4, 3.2))], [[5], size(.92, -.02, .3, t => 1 - .3 * turnOf(t, 2, 4, 3.2))], [[6], size(.7, .2, .3, t => 1 - .3 * turnOf(t, 3, 4, 3.2))], [[7], move(t => [.07 * Math.sin(t * 1.6), .07 * Math.cos(t * 1.6), 0])], [[8], move(t => [.07 * Math.sin(t * 1.3 + 2), .05 * Math.cos(t * 1.9), 0])]],
  // a thing that opens on its hinge, a thing that comes forward when its turn comes (turnOf), a thing that falls into its place (drop)
  miya: [[[14, 15], size(.12, 0, 0, beat)], [[11, 12, 13], (M, t) => around(M, -.1, .9, -.06, B.makeRotationY(.12 * Math.sin(t * .8)))]],
  veb: [[[0], spin(0, 0, t => t * .35)], [[2, 3], move(t => [0, .13 * Math.sin(t * 1.3), .06 * Math.sin(t * .9)])], [[4, 5], move(t => [0, -.13 * Math.sin(t * 1.3 + .5), 0])]],
  tarmoq: [[[2, 3, 4], size(0, 0, 0, t => wave(t, .86, 1.04, 1.5))]],
  suhbat: [...[6, 7, 8].map((k, i) => [[k], move(t => [0, .2 * turnOf(t, i, 6, 1.5), 0])]), [[9, 10], size(1.05, -1, .5, beat)]],
  monitorlar: [...[[0, 1, 2], [3, 4, 5], [6, 7, 8], [15, 16, 17], [24, 25, 26], [21, 22, 23], [18, 19, 20], [9, 10, 11]].map((L, i) => [L, move(t => [0, 0, .42 * turnOf(t, i, 8, 6.4)])]), [[13, 14], size(0, 0, .06, beat)]],
  royxat: [4, 7, 10].map((k, i) => [[k], size(-.61, .79 - i * .54, .2, t => { const u = frac(t / 5.2); return Math.max(.02, soft((u - .08 - i * .2) / .07) * (1 - soft((u - .92) / .06))); })]),
  kub: [[[0, 1], size(0, 0, .1, beat)], ...[[2, 5], [6, 10], [11, 14], [15, 18], [19, 24], [25, 27]].map(([a, b], i) => [range(a, b), move(t => { const k = .2 * turnOf(t, i, 6, 4.8), r = i * PI / 3; return [Math.cos(r) * k, Math.sin(r) * k, k]; })])],
  mijoz: [[range(31, 35), move(t => { const k = soft(wave(t, 0, 1, .95)); return [-.5 + 1.14 * k, .1 * Math.sin(k * PI), .1]; })]],
  qatlam: [[[4, 10, 16], move(t => [0, .16 * turnOf(t, 0, 4, 3.6), 0])], [[5, 6, 11, 12, 17, 18], move(t => [0, .16 * turnOf(t, 1, 4, 3.6), 0])], ...[7, 13, 19].map((k, i) => [[k], grow(.41, t => wave(t, .4, 1.15, 1.3, i * 1.6))]), [[8, 9, 14, 15, 20, 21], move(t => [0, .16 * turnOf(t, 3, 4, 3.6), 0])]],
  ombor: [[[14, 19], move(t => [0, 0, -.34 + .85 * soft(wave(t, 0, 1, 1.1))])]],
  dokon: [[[1], hinge(.41, .48, t => -1.15 * soft(wave(t, 0, 1, 1)))], [[4], turn(0, 1.45, t => .05 * Math.sin(t * 1.7))], [[6, 10, 14], move(t => [0, .045 * Math.sin(t * 2.4), 0])], [[8, 12, 16], move(t => [0, -.045 * Math.sin(t * 2.4), 0])], ...[[18, 19], [20, 21], [22], [23, 24], [25, 26], [27, 28]].map((L, i) => [L, goods(i)])],   // the goods come out into the window one by one
  yuk: [[[0, 1, 2], move(t => [0, .035 * Math.sin(t * 5.2), 0])], [[10], move(t => [0, .2 * Math.abs(Math.sin(t * 1.9)), 0])], ...[11, 12, 13].map((k, i) => [[k], move(t => [.3 - .6 * frac(t * .9 + i * .33), 0, 0])])],
  savat: [7, 8, 9].map((k, i) => [[k], move(t => [0, drop(t, i * .09, 1), 0])]),
  tolov: [[[8, 10], spin(1.15, .5, t => .9 * Math.sin(t * 1.4))], [[9], move(t => [0, .22 * Math.abs(Math.sin(t * 1.9)), 0])]],
  telefon: [[[3], move(t => [0, 0, .3 * turnOf(t, 0, 6, 5.4)])], ...[4, 5, 6, 7].map((k, i) => [[k], move(t => [0, 0, .34 * turnOf(t, i + 1, 6, 5.4)])]), [[8], size(0, -1.02, .13, t => 1 - .14 * turnOf(t, 5, 6, 5.4))]],
  taqvim: [[[17], move(t => [0, 0, .3 * press(t)])], [[24, 25], size(1.05, -1, .48, beat)]],
  hujjat: [[range(7, 12), move(t => [(signed(t) - 1) * 1.2, .09 * Math.sin(t * 8) * (signed(t) < 1 ? 1 : 0), 0])], [[6], (M, t) => around(M, -.92, 0, 0, B.makeScale(Math.max(.02, signed(t)), 1, 1))]],
  hisob: [...range(0, 8).map(i => [i < 3 ? [4 + i, 13 + i] : [4 + i], move(t => [0, 0, .24 * turnOf(t, i * 5 % 9, 9, 5)])]), [[16, 17], spin(1, .5, t => .9 * Math.sin(t * 1.4))]],
  kadr: [[[9, 10, 11], move(t => [-.55 + .55 * Math.cos(t * .8), .55 + .55 * Math.sin(t * .8 - PI / 2), 0])]],
  pazl: [[[0], move(t => [-.3 * press(t), 0, 0])], [[2], move(t => [.3 * press(t), 0, 0])], [range(3, 9), size(-.56, 0, 0, t => 1.12 - .3 * press(t))], [range(10, 16), size(.56, 0, 0, t => 1.12 - .3 * press(t))]],
  koz: [[[0], (M, t) => around(M, 0, 0, 0, B.makeScale(1, blink(t), 1))], [[1, 2, 3], (M, t) => around(M, 0, 0, 0, B.makeScale(1, blink(t), 1)).multiply(A.makeTranslation(.05 + .17 * look(t), 0, -.1)).multiply(B.makeRotationY(.42 + .44 * look(t))).multiply(A.makeRotationX(-.14 * Math.sin(t * .7))).multiply(A.makeTranslation(0, 0, .1))], [range(4, 8), move(t => [0, -.5 * (1 - blink(t)), 0])]],   // the eyeball turns as one, nothing stays behind it; .42 takes back the turn of the whole drawing, so it looks to both sides alike
  // screens and drawing
  ekran: [[range(0, 3), move(t => [0, 0, wave(t, .12, -.18, .9)])], [[10, 12, 13], move(t => [0, 0, wave(t, -.12, .18, .9)])], [[11], move(t => [0, 0, wave(t, -.12, .18, .9) - .1 * press(t)])], [[14], move(t => { const k = 1 - press(t); return [.45 * k, -.3 * k, wave(t, -.12, .18, .9) + .1 * k]; })]],
  pero: [[[0, 1, 2, 3], move(t => { const p = line.getPointAt(wave(t, .2, .88, .8)); return [p.x, p.y + 1.6, 0]; })]],
  // houses
  uy: [[[8], hinge(-.63, .78, t => -1.15 * soft(wave(t, 0, 1, .95)))]],
  ichki: [[range(17, 20), turn(-1.14, -.74, t => .1 * Math.sin(t * 1.5))], [range(21, 25), turn(-1.14, -.74, t => .1 * Math.sin(t * 1.5 + 1.1))], [[11], size(1.32, .55, -.9, t => wave(t, .9, 1.12, 1.6))], [[12], turn(.1, .75, t => .05 * Math.sin(t * 1.2))]],
  landshaft: [[[2, 3], -1, -.9], [[4, 5], .95, -.9], [[6, 7], -1.5, -.9], [[8], -.1, -.8], [[9], .42, -.8]].map(([L, x, y], i) => [L, turn(x, y, t => .07 * Math.sin(t * 1.3 + i * .8))]).concat([[[22], size(1.42, -.39, .02, t => wave(t, .8, 1.35, 1.8))], [[24], size(-.72, -.39, 1.2, t => wave(t, .8, 1.35, 1.8, 1))]]),
  kecha: [[[16], move(t => [.12 * Math.sin(t * .6), .12 * Math.sin(t * .8), 0])], [[11, 12], size(-1.4, .18, 1.1, t => wave(t, .8, 1.03, 1.5))], [[14, 15], size(1.4, .18, 1.1, t => wave(t, .8, 1.03, 1.5, 1.2))]],
  // integration
  almashuv: [...[[0, 1], [2, 3], [4, 5]].map((L, i) => [L, move(t => [.2 * turnOf(t, i, 7, 4.2), 0, 0])]), ...[[10, 11], [8, 9], [6, 7]].map((L, i) => [L, move(t => [-.2 * turnOf(t, i + 3.5, 7, 4.2), 0, 0])]), [[12, 13], turn(0, 0, t => -.14 * Math.sin(t * 1.5))], [[14, 15], turn(0, 0, t => -.14 * Math.sin(t * 1.5))]],
  vilka: [[range(0, 4), move(t => [wave(t, .1, -.24, 1.4), 0, 0])], [range(5, 8), move(t => [wave(t, 0, .16, 1.4), 0, 0])]],
  // data
  halqa: [[[0], move(t => [.2 * wave(t, 0, 1, 1.2), .42 * wave(t, 0, 1, 1.2), 0])], [[1], move(t => [-.14 * wave(t, 0, 1, 1.2, -1), .01, 0])]],
  tolqin: [...[[1, 2], [3, 4], [5, 6]].map((L, i) => [L, move(t => [0, .13 * Math.sin(t * 1.7 + i * 2), 0])]), [[7], size(.75, -.07, -.15, t => wave(t, .7, 1.15, 1.7))]],
  baza: [[[0, 1, 2], spin(0, 0, t => .5 * Math.sin(t * .9))], [[3, 4, 5], spin(0, 0, t => -.6 * Math.sin(t * .9))], [[6, 7, 8], (M, t) => M.makeTranslation(0, wave(t, 0, .2, .9), 0).multiply(B.makeRotationY(.5 * Math.sin(t * .9)))]],
  tahlil: [...[[-.5, 1.75, .2], [.3, 1.95, -.3], [.62, 1.7, .3], [-.1, 1.7, -.1]].map(([x, y, z], i) => [[9 + i], (M, t) => { const u = frac(t / 3.4 + i * .25), k = Math.max(.05, Math.min(1, u / .08, (1 - u) / .08)); return around(M, x, y, z, B.makeScale(k, k, k)).premultiply(A.makeTranslation(-x * u, -(y + 1.05) * u ** 1.4, -z * u)); }]), [[13], size(0, -1.22, 0, beat)]],
  // security
  himoya: [[[2], move(t => [0, .95 * Math.sin(t * 1.1), 0])], [[1], size(0, .04, .3, t => wave(t, .93, 1.07, 2.2))]],
  gumbaz: [[-1.1, .62, .82], [.78, .86, .73], [-.04, 1.1, .53], [1.77, .06, -.18], [-1.85, -.12, -.11]].map(([x, y, z], i) => { const d = Math.hypot(x, y + .8, z); return [[6 + i * 2, 7 + i * 2], move(t => { const k = .3 * Math.abs(Math.sin(t * 1.5 + i * 1.25)) / d; return [x * k, (y + .8) * k, z * k]; })]; }),
  antifraud: [[[7], move(t => [0, .3 * press(t), 0])]],
  // servers: the blades come forward one after another
  server: Array.from({ length: 11 }, (_, g) => [BLADES.flatMap((L, k) => k % 11 === g ? L : []), move(t => [0, 0, .3 * turnOf(t, g * 4 % 11, 11, 5.5)])]),
  serverlar: [[range(7, 13), move(t => [wave(t, -.42, .22, 1.1), 0, 0])], [[21, 22], move(t => [0, .1 * Math.sin(t * 1.6), 0])]],
  // consulting
  lampa: [[[6, 8, 10, 12], size(0, .62, 0, t => wave(t, .9, 1.14, 2.4))], [[7, 9, 11, 13], size(0, .62, 0, t => wave(t, .9, 1.14, 2.4, PI))], [[1], size(0, -.6, 0, t => wave(t, .94, 1.06, 2.4))]],
  bino: [[0, 1, 2], [3, 4, 5], [11, 12, 13], [19, 20, 21], [7], [9], [15], [17], [23], [25]].map((L, i) => [L, move(t => [0, 0, .34 * turnOf(t, i ? i < 4 ? 1.6 : 3.2 + i * .12 : 0, 5, 3.6)])]),
  strategiya: [[range(16, 21), move(t => { const k = press(t / 1.5); return [-.7 * k, .35 * Math.sin(k * PI), 0]; })], [[22, 23], move(t => { const k = press(t / 1.5 + 1.3); return [0, .15 * Math.sin(k * PI), .7 * k]; })]],
  jamoa: [[5, 9, 13, 17, 21].map((k, i) => [range(k, k + 3), -.52 + i * .34]), [25, 28, 31, 34].map((k, i) => [[...range(k, k + 2), ...range(k + 12, k + 14)], -1.02 + i * .34])].flat().map(([L, y], i) => [L, grow(y, t => 1 - .85 * turnOf(t, i * 4 % 9, 9, 6.3))]).concat([[[4], hinge(-.18, .52, t => -1.1 * soft(wave(t, 0, 1, 1)))]]),
  // DevOps
  puls: [[[5], (M, t) => M.copy(board).multiply(around(C, 0, .1, 0, B.makeRotationZ(needle(t)))).multiply(boardBack)], [[8], grow(-.42, chart)], [[13], move(t => [0, (chart(t) - 1) * .92, 0])], ...bars(14, 4, -.62)],
  pulsDark: [[[4], (M, t) => around(M, 0, .25, 0, B.makeScale(1, .45 + .6 * (beat(t) - 1) / .09, 1))]],   // the dark look has another drawing here: a screen with a heart line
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
  const list = id === 'oqim' ? bars(n - 11, 11, -1.5) : MOTION[SAME[id] || id]; if (!list) return null;
  const part = new Uint8Array(n); list.forEach(([L], g) => L.forEach(k => { part[k < 0 ? n + k : k] = g + 1; })); return { part, moves: list.map(a => a[1]) };
}
