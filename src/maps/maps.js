// Карты: одна и та же геометрия используется и физикой, и отрисовкой.
export const SURF = {
  asphalt: { mu: 1.0, roll: 0.012, off: 0, name: 'асфальт' }, concrete: { mu: 0.95, roll: 0.013, off: 0, name: 'бетон' },
  slick: { mu: 0.1, roll: 0.01, off: 0, name: 'скользкая полоса' }, dirt: { mu: 0.72, roll: 0.03, off: 1, name: 'грунт' },
  grass: { mu: 0.6, roll: 0.045, off: 1, name: 'трава' }, mud: { mu: 0.42, roll: 0.09, off: 1, name: 'грязь' }, rock: { mu: 0.85, roll: 0.03, off: 1, name: 'камни' },
};
const inRamp = (r, x, z) => {
  const c = Math.cos(r.yaw), s = Math.sin(r.yaw), dx = x - r.x, dz = z - r.z, u = dx * c - dz * s, t = dx * s + dz * c;
  if (t < 0 || t > r.l + r.back || Math.abs(u) > r.w / 2) return 0;
  return Math.max(0, Math.min(r.h * t / r.l, (r.l + r.back - t) * r.h / r.back, (r.w / 2 - Math.abs(u)) * r.h / r.side));
};
const inBumps = (b, x, z) => { const u = x - b.x, t = z - b.z; if (Math.abs(u) > b.w / 2 || t < 0 || t > b.l) return 0; const e = Math.min(1, (b.w / 2 - Math.abs(u)) / 0.3); return e * b.h * 0.5 * (1 - Math.cos(t / b.step * Math.PI * 2)); };
const box = (x, z, sx, sy, sz, yaw = 0, kind = 'barrier', color = null, y = 0) => ({ x, y: y + sy / 2, z, hx: sx / 2, hy: sy / 2, hz: sz / 2, yaw, kind, color });
const cyl = (x, z, r, h, kind = 'pole', y = 0) => ({ x, z, r, y0: y, h, kind });
function finish(m) {
  m.normal = m.normal || ((x, z, o) => { const e = 0.12, h = m.height(x, z), a = m.height(x + e, z) - h, b = m.height(x, z + e) - h; const l = 1 / Math.hypot(a / e, 1, b / e); o[0] = -a / e * l; o[1] = l; o[2] = -b / e * l; return o; });
  for (const b of m.boxes) { b.c = Math.cos(b.yaw); b.s = Math.sin(b.yaw); b.rad = Math.hypot(b.hx, b.hz); }
  return m;
}
function perimeter(boxes, hx, hz, kind) { const seg = 12; for (let x = -hx + seg / 2; x < hx; x += seg) for (const s of [-1, 1]) boxes.push({ ...box(x, s * hz, seg, 1.1, 0.7, 0, kind), skip: 'x' }); for (let z = -hz + seg / 2; z < hz; z += seg) for (const s of [-1, 1]) boxes.push({ ...box(s * hx, z, 0.7, 1.1, seg, 0, kind), skip: 'z' }); }

export function polygon() {
  const boxes = [], cyls = [], cones = [], hx = 300, hz = 300;
  perimeter(boxes, hx, hz, 'barrier');
  // Краш-зона: стена поперёк двух полос, столб на своей полосе
  boxes.push(box(-120, 150, 16, 3.2, 2.4, 0, 'crashwall'), box(-150, 150, 14, 3.2, 2.4, 0, 'crashwall'));
  cyls.push(cyl(-95, 150, 0.17, 5, 'testpole'));
  for (let i = 0; i < 7; i++) cyls.push(cyl(60 + i * 14, 60, 0.14, 4.5, 'pole'));
  for (let i = 0; i < 6; i++) boxes.push(box(66 + i * 15, 120, 5, 0.95, 0.65, (i % 2 ? 1 : -1) * 0.35, 'barrier'));
  boxes.push(box(150, -40, 9, 2.6, 9, Math.PI / 4, 'crashwall'));
  for (let i = 0; i < 10; i++) cones.push([20, 30 + i * 13]);
  for (let i = 0; i < 24; i++) { const a = i / 24 * Math.PI * 2; cones.push([Math.sin(a) * 12, -90 + Math.cos(a) * 12]); }
  for (let i = 0; i < 6; i++) for (let l = 0; l <= i % 3; l++) boxes.push(box(170 + (i % 3) * 22, 205 + Math.floor(i / 3) * 26, 2.44, 2.6, 12.2, i * 0.5, 'container', ['#b5432e', '#2f6f8f', '#c9932b'][(i + l) % 3], l * 2.6));
  const ramps = [
    { x: -230, z: -180, yaw: 0, w: 14, l: 46, h: 8, back: 2.2, side: 1.6 }, { x: 240, z: 40, yaw: 0, w: 10, l: 24, h: 3.4, back: 24, side: 1.2 },
    { x: 80, z: -130, yaw: 0, w: 7, l: 12, h: 1.5, back: 1.2, side: 0.5 }, { x: 100, z: -130, yaw: 0, w: 7, l: 14, h: 2.6, back: 1.6, side: 0.6 },
    { x: 80, z: -76, yaw: Math.PI, w: 9, l: 18, h: 1.5, back: 1.0, side: 0.6 }, { x: 122, z: -130, yaw: 0, w: 3.2, l: 9, h: 1.1, back: 1.0, side: 0.4 },
  ];
  const bumps = [{ x: 160, z: -140, w: 8, l: 48, h: 0.13, step: 3 }, { x: 174, z: -140, w: 8, l: 48, h: 0.26, step: 6 }];
  const slick = { x0: -158, x1: -142, z0: 20, z1: 148.8 }, pad = { x: -120, z: -120, r: 26 };
  return finish({
    id: 'polygon', name: 'Полигон', desc: '600 × 600 м асфальта: стены, столбы, трамплины и круг для дрифта', hx, hz, boxes, cyls, cones, ramps, bumps, slick, pad, spheres: [], spawn: { x: 0, z: -20, yaw: 0 },
    parked: [{ car: 'lumen', color: '#8a949c', x: -40, z: 70, yaw: 1.57 }, { car: 'nova', color: '#f2c21a', x: -52, z: 78, yaw: 0.5 }, { car: 'bison', color: '#a63a24', x: -30, z: 86, yaw: 2.4 }],
    labels: [['СТЕНЫ', -120, 60, 10], ['БОЛЬШОЙ ПРЫЖОК', -230, -196, 7], ['ДРИФТ', 0, -90, 9], ['ТРАМПЛИНЫ', 95, -142, 7], ['СЛАЛОМ', 20, 18, 6], ['СТОЛБЫ', 102, 48, 7], ['СКОЛЬЗКО', -120, -86, 7], ['НЕРОВНОСТИ', 167, -148, 5]],
    height(x, z) { let h = 0; for (const r of ramps) { const q = inRamp(r, x, z); if (q > h) h = q; } for (const b of bumps) { const q = inBumps(b, x, z); if (q > h) h = q; } return h; },
    surface(x, z) { if (x > slick.x0 && x < slick.x1 && z > slick.z0 && z < slick.z1) return SURF.slick; if ((x - pad.x) ** 2 + (z - pad.z) ** 2 < pad.r ** 2) return SURF.slick; return SURF.asphalt; },
    // Используется только автотестами
    crash(type, v) { const d = Math.min(118, Math.max(24, v * 2.1)); const lane = { front: -120, rear: -120, side: -150, pole: -95 }[type]; const wall = 148.8, yaw = { front: 0, rear: Math.PI, side: Math.PI / 2, pole: 0 }[type]; return { x: lane, z: wall - d - 2.5, yaw, vx: 0, vz: v }; },
  });
}

const hash = (x, y) => { let h = (x * 374761393 + y * 668265263) | 0; h = Math.imul(h ^ (h >>> 13), 1274126177); return ((h ^ (h >>> 16)) >>> 0) / 4294967295; };
const noise = (x, y) => { const i = Math.floor(x), j = Math.floor(y), f = x - i, g = y - j, u = f * f * (3 - 2 * f), v = g * g * (3 - 2 * g); return (hash(i, j) * (1 - u) + hash(i + 1, j) * u) * (1 - v) + (hash(i, j + 1) * (1 - u) + hash(i + 1, j + 1) * u) * v; };
const smooth = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
const mix = (a, b, t) => a + (b - a) * t;
const TYPES = [SURF.dirt, SURF.grass, SURF.mud, SURF.rock, SURF.asphalt];
// Сплайн через опорные точки [x, y, z]
export function spline(P, closed, step = 3) {
  const n = P.length, out = []; const at = (i) => P[closed ? (i + n) % n : Math.min(n - 1, Math.max(0, i))];
  for (let i = 0; i < (closed ? n : n - 1); i++) { const a = at(i - 1), b = at(i), c = at(i + 1), d = at(i + 2), m = Math.max(2, Math.round(Math.hypot(c[0] - b[0], c[2] - b[2]) / step)); for (let k = 0; k < m; k++) { const t = k / m, q = (j) => 0.5 * (2 * b[j] + (c[j] - a[j]) * t + (2 * a[j] - 5 * b[j] + 4 * c[j] - d[j]) * t * t + (3 * b[j] - a[j] - 3 * c[j] + d[j]) * t * t * t); out.push([q(0), q(1), q(2)]); } }
  if (!closed) out.push([...P[n - 1]]); return out;
}
// Ландшафт: сетка высот; физика и рендер читают одни и те же треугольники
function terrain(S, cell, base, roads, patches) {
  const N = Math.round(S * 2 / cell) + 1, H = new Float32Array(N * N), T = new Uint8Array(N * N), D = new Float32Array(N * N).fill(1e3), RH = new Float32Array(N * N), RT = new Uint8Array(N * N);
  for (const r of roads) { const R = r.w / 2 + r.fall, pts = r.pts, m = pts.length; for (let k = 0; k < (r.closed ? m : m - 1); k++) { const a = pts[k], b = pts[(k + 1) % m], ex = b[0] - a[0], ez = b[2] - a[2], L2 = ex * ex + ez * ez + 1e-6; const i0 = Math.max(0, Math.floor((Math.min(a[0], b[0]) - R + S) / cell)), i1 = Math.min(N - 1, Math.ceil((Math.max(a[0], b[0]) + R + S) / cell)), j0 = Math.max(0, Math.floor((Math.min(a[2], b[2]) - R + S) / cell)), j1 = Math.min(N - 1, Math.ceil((Math.max(a[2], b[2]) + R + S) / cell)); for (let j = j0; j <= j1; j++) for (let i = i0; i <= i1; i++) { const x = i * cell - S, z = j * cell - S, t = Math.min(1, Math.max(0, ((x - a[0]) * ex + (z - a[2]) * ez) / L2)), d = Math.hypot(x - a[0] - ex * t, z - a[2] - ez * t) - r.w / 2, q = i + j * N; if (d < D[q]) { D[q] = d; RH[q] = a[1] + (b[1] - a[1]) * t; RT[q] = r.type; } } } r.fall_ = r.fall; }
  const fall = roads[0].fall;
  for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) { const x = i * cell - S, z = j * cell - S, q = i + j * N, o = base(x, z); let h = o[0], t = o[1]; if (D[q] < fall) { h = mix(RH[q], h, smooth(1.5, fall, D[q])); if (D[q] < 0.6) t = RT[q]; } for (const p of patches) if (x >= p.x0 && x <= p.x0 + p.w && z >= p.z0 && z <= p.z0 + p.l) { h = p.y - 1; t = p.type; } H[q] = h; T[q] = t; }
  const tri = (x, z) => { const u = Math.min(N - 1.001, Math.max(0, (x + S) / cell)), v = Math.min(N - 1.001, Math.max(0, (z + S) / cell)), i = Math.floor(u), j = Math.floor(v), f = u - i, g = v - j, q = i + j * N; return f + g <= 1 ? H[q] + (H[q + 1] - H[q]) * f + (H[q + N] - H[q]) * g : H[q + N + 1] + (H[q + N] - H[q + N + 1]) * (1 - f) + (H[q + 1] - H[q + N + 1]) * (1 - g); };
  const inP = (p, x, z) => x > p.x0 && x < p.x0 + p.w && z > p.z0 && z < p.z0 + p.l;
  return { N, H, T, S, cell, types: TYPES, D, roadD: (x, z) => D[Math.round((x + S) / cell) + N * Math.round((z + S) / cell)] ?? 1e3,
    height: (x, z) => { for (const p of patches) if (inP(p, x, z)) return p.y + p.fn(x - p.x0, z - p.z0); return tri(x, z); },
    surface: (x, z) => { for (const p of patches) if (inP(p, x, z)) return TYPES[p.type]; const i = Math.min(N - 1, Math.max(0, Math.round((x + S) / cell))), j = Math.min(N - 1, Math.max(0, Math.round((z + S) / cell))); return TYPES[T[i + j * N]]; } };
}
const edgeWalls = (boxes, e, height, kind) => { for (let t = -e + 4; t < e; t += 8) for (const s of [-1, 1]) boxes.push({ ...box(t, s * e, 8, 3.4, 0.6, 0, kind, null, height(t, s * e) - 1.6), skip: 'x' }, { ...box(s * e, t, 0.6, 3.4, 8, 0, kind, null, height(s * e, t) - 1.6), skip: 'z' }); };
function scatter(n, S, seed, ok, put) { let c = 0; for (let i = 0; i < n * 8 && c < n; i++) { const x = (hash(i, seed) - 0.5) * 2 * S, z = (hash(i, seed + 7) - 0.5) * 2 * S; if (ok(x, z)) { put(x, z, i); c++; } } }

export function mountain() {
  const S = 300, TOP = 120, RIM = 22;
  const back = (z) => TOP * (1 - smooth(-30, -222, z) * 1) ;
  const lin = (z) => TOP * Math.min(1, Math.max(0, 1 - (-28 - z) / 190));
  // Серпантин: от подножия к вершине
  const rows = [-218, -184, -150, -116, -82, -50], P = [[60, 0.5, 205], [150, 0.5, 190], [225, 0.5, 130], [238, 0.5, 0], [225, 0.5, -130], [160, 1, -218]];
  rows.forEach((z, i) => { const d = i % 2 ? 1 : -1, h0 = lin(rows[Math.max(0, i - 1)] * 0.5 + z * 0.5), h1 = lin(((rows[i + 1] ?? -34) + z) * 0.5); if (i === 0) { P.push([60, 4, z], [-50, 9, z], [-84, h1, z + 6]); } else P.push([d * -84, h0, z - 6], [0, (h0 + h1) / 2, z], [d * 84, h1, z + 6]); });
  P.push([72, TOP - 1, -24], [46, TOP, -10], [16, TOP, -8]);
  const road = spline(P, false);
  const base = (x, z) => {
    const n1 = noise(x / 30 + 5, z / 30 + 11), n2 = noise(x / 9 + 50, z / 9), ax = Math.abs(x); let front;
    const d = z - RIM - (n1 - 0.5) * 5, valley = 1.6 * n1 + 0.4 * n2; let t = 1;
    const sheer = d < 0 ? TOP : d < 8 ? TOP - 96 * d / 8 : Math.max(valley, 24 - (d - 8) * 0.8);          // отвесная стена
    const s = Math.max(0, d), k = Math.floor(s / 19), f = s - k * 19, ledge = Math.max(valley, TOP - 24 * (k + Math.min(1, Math.max(0, (f - 13) / 6)))) + (d > 0 && n2 > 0.6 ? (n2 - 0.6) * 4 : 0); // уступы
    const slope = Math.max(valley, TOP - Math.max(0, d) * 0.78 + (d > 0 ? (n2 - 0.5) * 2.6 : 0));             // длинный склон
    const a = smooth(-46, -34, x), b = smooth(34, 46, x); front = slope * (1 - a) + sheer * a * (1 - b) + ledge * b;
    let h = z > -28 ? front : Math.max(valley, lin(z) + (n2 - 0.5) * 2); const side = smooth(108, 205, ax); h = mix(h, valley, side);
    if (z > -28 && d < 0 && ax < 108) h = TOP + (n2 - 0.5) * 0.15;
    if (h > valley + 6 && !(z < -28 && ax < 100) && !(d < 0 && ax < 104)) t = x < -40 && ax < 108 ? 1 : 3; if (d < 0 && z > -28 && ax < 108) t = 0;
    if (z > 150 && Math.abs(x) < 55 && z < 235) { h = 0.5; t = 0; }
    return [h, t];
  };
  const g = terrain(S, 2, base, [{ pts: road, w: 9, fall: 13, type: 0 }], []);
  const boxes = [], spheres = [], cyls = []; edgeWalls(boxes, S - 5, g.height, 'fence');
  const flat = (x, z) => Math.abs(g.height(x + 1.5, z) - g.height(x - 1.5, z)) < 2 && Math.abs(g.height(x, z + 1.5) - g.height(x, z - 1.5)) < 2;
  scatter(170, S - 14, 5, (x, z) => g.roadD(x, z) > 5 && g.height(x, z) < 100 && flat(x, z) && !(Math.abs(x) < 110 && z > -30 && z < 240), (x, z, i) => cyls.push(cyl(x, z, 0.22 + hash(i, 4) * 0.14, 6 + hash(i, 8) * 5, 'tree', g.height(x, z) - 0.4)));
  scatter(46, S - 14, 91, (x, z) => g.roadD(x, z) > 6 && g.height(x, z) < 110 && !(Math.abs(x) < 55 && z > 0), (x, z, i) => { const r = 0.8 + hash(i, 2) * 1.8; spheres.push({ x, y: g.height(x, z) + r * 0.2, z, r }); });
  return finish({ id: 'mountain', name: 'Гора', desc: 'Вершина 120 м: обрыв, уступы и склон, чтобы сбросить машину', hx: S - 5, hz: S - 5, boxes, spheres, cyls, cones: [[-34, 12], [34, 12], [-34, 2], [34, 2]], ramps: [], bumps: [], grid: g, patches: [], labels: [], roads: [], parked: [{ car: 'nova', color: '#f2c21a', x: -20, z: -16, yaw: 0.2 }, { car: 'lumen', color: '#8a949c', x: 6, z: 190, yaw: 1.4 }], spawn: { x: 0, z: -14, yaw: 0 }, height: g.height, surface: g.surface });
}

export function route() {
  const S = 340, P = []; const K = 18; const R = (a) => 225 + 46 * Math.sin(a * 3 + 0.6) + 26 * Math.sin(a * 5 + 2);
  const hill = (x, z) => 26 * noise(x / 95 + 9, z / 95 + 3) + 7 * noise(x / 34 + 40, z / 34);
  for (let i = 0; i < K; i++) { const a = i / K * Math.PI * 2, r = R(a), x = Math.sin(a) * r, z = Math.cos(a) * r; P.push([x, hill(x, z) * 0.85 + 2, z]); }
  const loop = spline(P, true), s0 = loop[0], C = 10;
  const link = spline([[loop[0][0], loop[0][1], loop[0][2]], [s0[0] * 0.6, (s0[1] + C) / 2, s0[2] * 0.6 - 4], [0, C, 78], [0, C, 34]], false);
  const patches = [
    { x0: -34, z0: -34, w: 16, l: 60, y: C, type: 2, fn: (u, t) => { const e = smooth(0, 2, u) * smooth(0, 2, 16 - u) * smooth(0, 4, t) * smooth(0, 4, 60 - t); let h = 0; for (const c of [4.2, 5.95, 10, 11.75]) { const d = Math.abs(u - c); if (d < 0.5) h -= 0.26 * (0.5 + 0.5 * Math.cos(d / 0.5 * Math.PI)); } return e * (h + 0.10 * noise(u * 1.5, t * 0.7) + 0.09 * Math.sin(t * 1.2)); } },
    { x0: 18, z0: -30, w: 20, l: 44, y: C, type: 3, fn: (u, t) => { const e = smooth(0, 2.5, u) * smooth(0, 2.5, 20 - u) * smooth(0, 4, t) * smooth(0, 4, 44 - t); return e * (0.75 * Math.pow(noise(u * 0.9 + 3, t * 0.9), 2) + 0.22 * noise(u * 2.6, t * 2.6)); } }];
  const base = (x, z) => {
    const r = Math.hypot(x, z), f = 1 - smooth(62, 105, r); let h = hill(x, z) + 1.0 * noise(x / 9, z / 9 + 77), t = 1; h = mix(h, C, f); if (r < 56) t = 0;
    if (x > -26 && x < 26 && z < -44 && z > -140) { const lane = x < -9 ? 0 : x < 9 ? 1 : 2, sl = [0.27, 0.46, 0.68][lane], u = -44 - z, up = Math.min(11, u * sl), dn = Math.min(11, (z + 140) * 0.42), e = smooth(0, 3, 26 - Math.abs(x)); h = mix(h, C + Math.min(up, dn), e); t = 0; } // подъёмы 15°, 25°, 34°
    const m = Math.hypot(x + 74, z - 20); if (m < 26) { h = mix(h, C - 1.4, 1 - smooth(8, 26, m)); if (m < 19) t = 2; }
    h += smooth(S - 26, S, Math.max(Math.abs(x), Math.abs(z))) * 7; return [h, t];
  };
  const g = terrain(S, 2, base, [{ pts: loop, closed: true, w: 10, fall: 12, type: 0 }, { pts: link, w: 7, fall: 12, type: 0 }], patches);
  const boxes = [], spheres = [], cyls = []; edgeWalls(boxes, S - 6, g.height, 'fence');
  const free = (x, z) => g.roadD(x, z) > 5 && Math.hypot(x, z) > 62 && !(Math.abs(x) < 32 && z < -36 && z > -148) && Math.hypot(x + 74, z - 20) > 28;
  scatter(230, S - 16, 25, free, (x, z, i) => cyls.push(cyl(x, z, 0.2 + hash(i, 4) * 0.14, 6 + hash(i, 8) * 5, 'tree', g.height(x, z) - 0.4)));
  scatter(60, S - 16, 61, free, (x, z, i) => { const r = 0.7 + hash(i, 2) * 1.6; spheres.push({ x, y: g.height(x, z) + r * 0.2, z, r }); });
  return finish({ id: 'route', name: 'Дорога в холмах', desc: 'Грунтовое кольцо с трафиком, колеи, камни, грязь и подъёмы', hx: S - 6, hz: S - 6, boxes, spheres, cyls, cones: [], ramps: [], bumps: [], grid: g, patches, labels: [], parked: [], spawn: { x: 0, z: 10, yaw: 0 }, height: g.height, surface: g.surface, traffic: { kind: 'loop', pts: loop, lane: 2.5, speed: 13, count: 9, models: ['bison', 'atlas', 'nord', 'shin', 'nova', 'lumen'] } });
}

export function city() {
  const boxes = [], cyls = [], M = 80, W = 8, B = 32, hx = 214, hz = 214, blocks = [], parked = []; const cols = ['#c9b59a', '#a9b4ba', '#b98a74', '#d8d2c4', '#8f9da6', '#c7a24f', '#9c6f62'];
  perimeter(boxes, hx, hz, 'barrier');
  for (let i = -2; i <= 2; i++) for (let j = -2; j <= 2; j++) {
    const x = i * M, z = j * M, k = (i + 2) * 5 + j + 2, type = i === 0 && j === 0 ? 'plaza' : i === 1 && j === -1 ? 'park' : i === -1 && j === 1 ? 'parking' : 'build'; blocks.push({ x, z, type });
    if (type === 'build') for (let a = 0; a < 4; a++) { const sx = a & 1 ? 1 : -1, sz = a & 2 ? 1 : -1, w = 17 + hash(k, a) * 7, d = 17 + hash(k, a + 9) * 7, h = 8 + Math.floor(hash(k * 3, a) ** 1.6 * 11) * 3.2 * (Math.abs(i) + Math.abs(j) < 3 ? 1 : 0.6); boxes.push(box(x + sx * (B - 4 - w / 2), z + sz * (B - 4 - d / 2), w, h, d, 0, 'building', cols[Math.floor(hash(k, a + 20) * 7)])); }
    if (type === 'park') for (let a = 0; a < 16; a++) { const px = x + (hash(a, 31) - 0.5) * 46, pz = z + (hash(a, 37) - 0.5) * 46; cyls.push(cyl(px, pz, 0.2, 6 + hash(a, 3) * 3, 'tree', 0.1)); }
    if (type === 'parking') ['lumen', 'kite', 'orion', 'bison', 'mistral'].forEach((car, a) => parked.push({ car, color: null, x: x - 18 + a * 9, z: z + 8, yaw: 0 }));
    for (const s of [-1, 1]) { cyls.push(cyl(x + s * (B - 1), z - 13 * s, 0.11, 7, 'lamp')); cyls.push(cyl(x - 13 * s, z + s * (B - 1), 0.11, 7, 'lamp')); }
  }
  const curb = (x, z) => { const u = Math.abs(((x + M * 10.5) % M) - M / 2), v = Math.abs(((z + M * 10.5) % M) - M / 2), e = Math.min(B - u, B - v); return Math.max(Math.abs(x), Math.abs(z)) > 208 ? 0 : e; };
  const height = (x, z) => { const e = curb(x, z); return e <= 0 ? 0 : Math.min(0.14, e * 1.1); };
  return finish({ id: 'city', name: 'Город', desc: 'Пять на пять кварталов, перекрёстки, площадь и трафик', hx, hz, boxes, cyls, spheres: [], cones: [], ramps: [], bumps: [], blocks, block: B, parked, labels: [], spawn: { x: 37, z: -186, yaw: 0 }, height, surface(x, z) { const e = curb(x, z); if (e <= 0) return SURF.asphalt; if (Math.abs(x - 80) < 28 && Math.abs(z + 80) < 28) return SURF.grass; return SURF.concrete; }, traffic: { kind: 'grid', nodes: [-200, -120, -40, 40, 120, 200], lane: 3, speed: 11.5, count: 14, models: ['nova', 'kite', 'lumen', 'orion', 'atlas', 'shin', 'volt', 'swift', 'bison'] } });
}
const cache = {};
export const MAPS = { polygon, mountain, city, route };
export const getMap = (id) => cache[id] || (cache[id] = (MAPS[id] || polygon)());
