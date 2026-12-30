/* Quick stand-ins for three slow helpers of three.js, used when a sign is cut into dust (signs-light.js, signs-dark.js). The results are the same to the last digit;
   the originals keep every corner under a text key and read every number through an object, which held a phone for half a second at the brain. */
import * as THREE from 'three';

const BASE = 200003, HALF = 100001;   // three whole numbers of -100000..100000 in one exact number
const key = (x, y, z) => ((x + HALF) * BASE + y + HALF) * BASE + z + HALF;

const Q = (1 + Math.sqrt(5)) / 2, A = [-1, Q, 0, 1, Q, 0, -1, -Q, 0, 1, -Q, 0, 0, -1, Q, 0, 1, Q, 0, -1, -Q, 0, 1, -Q, Q, 0, -1, Q, 0, 1, -Q, 0, -1, -Q, 0, 1], X = [0, 11, 5, 0, 5, 1, 0, 1, 7, 0, 7, 10, 0, 10, 11, 1, 5, 9, 5, 11, 4, 11, 10, 2, 10, 7, 6, 7, 1, 8, 3, 9, 4, 3, 4, 2, 3, 2, 6, 3, 6, 8, 3, 8, 9, 4, 9, 5, 2, 4, 11, 6, 2, 10, 8, 6, 7, 9, 8, 1];
/* the places of new IcosahedronGeometry(1, cols - 1), three numbers a corner */
export function* ball(cols) {
  const out = new Float32Array(X.length * cols * cols * 3), at = (i, t, k) => { const a = A[X[i] * 3 + k], c = A[X[i + 2 - i % 3] * 3 + k]; return a + (c - a) * t; }; let o = 0;
  const put = v => { const q = 1 / (Math.sqrt(v[0] * v[0] + v[1] * v[1] + v[2] * v[2]) || 1); out[o++] = v[0] * q; out[o++] = v[1] * q; out[o++] = v[2] * q; };
  for (let f = 0; f < X.length; f += 3) {
    const v = [];
    for (let i = 0; i <= cols; i++) { const rows = cols - i, L = v[i] = []; for (let j = 0; j <= rows; j++) L.push([0, 1, 2].map(k => { const a = at(f, i / cols, k), b = at(f + 1, i / cols, k); return rows ? a + (b - a) * (j / rows) : a; })); }
    for (let i = 0; i < cols; i++) for (let j = 0; j < 2 * (cols - i) - 1; j++) { const k = j >> 1; put(v[i][k + 1]); if (j % 2) { put(v[i + 1][k + 1]); put(v[i + 1][k]); } else { put(v[i + 1][k]); put(v[i][k]); } }
    if (f % 6 === 3) yield;
  }
  return out;
}

/* mergeVertices(geometry, 1e-5) of such a ball */
export function* weld(P) {
  const n = P.length / 3, seen = new Map(), out = new Float32Array(P.length), I = new Uint32Array(n), f = v => ~~(v * 1e5 + .5); let k = 0;
  for (let i = 0; i < n; i++) {
    const a = i * 3, h = key(f(P[a]), f(P[a + 1]), f(P[a + 2])); let q = seen.get(h);
    if (q === undefined) { q = k++; seen.set(h, q); out[q * 3] = P[a]; out[q * 3 + 1] = P[a + 1]; out[q * 3 + 2] = P[a + 2]; }
    I[i] = q; if (i % 15000 === 14999) yield;
  }
  const r = new THREE.BufferGeometry(); r.setAttribute('position', new THREE.BufferAttribute(out.slice(0, k * 3), 3)); r.setIndex(new THREE.BufferAttribute(I, 1)); return r;
}

/* new EdgesGeometry(g, angle): the sharp edges, six numbers each */
export function edges(g, angle) {
  const P = g.attributes.position.array, X = g.index && g.index.array, n = X ? X.length : P.length / 3, dot = Math.cos(THREE.MathUtils.DEG2RAD * angle), round = v => Math.round(v * 1e4);
  const ids = new Map(), C = new Uint32Array(P.length / 3), out = [], open = new Map(), E = [];   // E: corner, corner, normal of the first side; an edge that has met its other side is emptied
  for (let i = 0; i < C.length; i++) { const a = i * 3, h = key(round(P[a]), round(P[a + 1]), round(P[a + 2])); let q = ids.get(h); if (q === undefined) ids.set(h, q = ids.size); C[i] = q; }
  const V = ids.size, add = (a, b) => out.push(P[a * 3], P[a * 3 + 1], P[a * 3 + 2], P[b * 3], P[b * 3 + 1], P[b * 3 + 2]), T = [0, 0, 0];
  for (let i = 0; i < n; i += 3) {
    T[0] = X ? X[i] : i; T[1] = X ? X[i + 1] : i + 1; T[2] = X ? X[i + 2] : i + 2;
    const a = T[0] * 3, b = T[1] * 3, c = T[2] * 3, ca = C[T[0]], cb = C[T[1]], cc = C[T[2]]; if (ca === cb || cb === cc || cc === ca) continue;
    const ux = P[c] - P[b], uy = P[c + 1] - P[b + 1], uz = P[c + 2] - P[b + 2], vx = P[a] - P[b], vy = P[a + 1] - P[b + 1], vz = P[a + 2] - P[b + 2];
    let nx = uy * vz - uz * vy, ny = uz * vx - ux * vz, nz = ux * vy - uy * vx; const q = nx * nx + ny * ny + nz * nz, l = q > 0 ? 1 / Math.sqrt(q) : 0; nx *= l; ny *= l; nz *= l;
    for (let j = 0; j < 3; j++) {
      const s = T[j], e = T[(j + 1) % 3], cs = C[s], ce = C[e], back = open.get(ce * V + cs), o = back === undefined ? null : E[back];
      if (o) { if (nx * o[2] + ny * o[3] + nz * o[4] <= dot) add(s, e); E[back] = null; }
      else { const h = cs * V + ce; if (!open.has(h)) { open.set(h, E.length); E.push([s, e, nx, ny, nz]); } }
    }
  }
  for (const o of E) if (o) add(o[0], o[1]);
  return new Float32Array(out);
}

/* new MeshSurfaceSampler(mesh).build() for a geometry without index. weight: the name of an attribute; tone: sample() also gives that attribute at the place. area: the whole surface */
export class Sampler {
  constructor(g, weight, tone) {
    const P = this.P = g.attributes.position.array, W = weight && g.attributes[weight].array, n = P.length / 9, D = this.D = new Float32Array(n), F = new Float32Array(n); this.N = g.attributes.normal && g.attributes.normal.array; this.L = tone ? g.attributes[tone].array : null; let all = 0, sum = 0;
    for (let i = 0, a = 0; i < n; i++, a += 9) {
      const ux = P[a + 6] - P[a + 3], uy = P[a + 7] - P[a + 4], uz = P[a + 8] - P[a + 5], vx = P[a] - P[a + 3], vy = P[a + 1] - P[a + 4], vz = P[a + 2] - P[a + 5], x = uy * vz - uz * vy, y = uz * vx - ux * vz, z = ux * vy - uy * vx, s = Math.sqrt(x * x + y * y + z * z) * .5;
      all += s; F[i] = W ? (W[i * 3] + W[i * 3 + 1] + W[i * 3 + 2]) * s : s; sum += F[i]; D[i] = sum;
    }
    this.area = all;
  }
  sample(v, n, color) {
    const D = this.D, P = this.P, N = this.N, L = this.L, x = Math.random() * D[D.length - 1]; let a = 0, b = D.length - 1; while (a < b) { const m = (a + b) >> 1; if (D[m] > x) b = m; else a = m + 1; }
    let u = Math.random(), w = Math.random(); if (u + w > 1) { u = 1 - u; w = 1 - w; } const q = 1 - (u + w), i = a * 9;
    v.set(P[i] * u + P[i + 3] * w + P[i + 6] * q, P[i + 1] * u + P[i + 4] * w + P[i + 7] * q, P[i + 2] * u + P[i + 5] * w + P[i + 8] * q);
    if (N) n.set(N[i] * u + N[i + 3] * w + N[i + 6] * q, N[i + 1] * u + N[i + 4] * w + N[i + 7] * q, N[i + 2] * u + N[i + 5] * w + N[i + 8] * q).normalize();
    else { const ux = P[i + 6] - P[i + 3], uy = P[i + 7] - P[i + 4], uz = P[i + 8] - P[i + 5], vx = P[i] - P[i + 3], vy = P[i + 1] - P[i + 4], vz = P[i + 2] - P[i + 5]; n.set(uy * vz - uz * vy, uz * vx - ux * vz, ux * vy - uy * vx).normalize(); }
    if (color) color.r = L[a * 3] * u + L[a * 3 + 1] * w + L[a * 3 + 2] * q;
  }
}
