import { G } from './vehicle.js';
import { SUB } from './soft.js';
const clamp = (v, a, b) => (v < a ? a : v > b ? b : v);
export const STEP = 1 / 120, SLOW_STEP = STEP / 4;
const N3 = [0, 1, 0], LC = [0, 0, 0], OP = { n: [0, 0, 0] }, RIM = [[1, 0], [-1, 0], [0.7, 0.7], [-0.7, 0.7], [0.7, -0.5], [-0.7, -0.5]];
// Точка против препятствий: возвращает глубину и нормаль
export function probe(map, near, x, y, z, o) {
  let best = 0;
  for (const b of near.boxes) {
    const dx = x - b.x, dz = z - b.z, lx = dx * b.c - dz * b.s, lz = dx * b.s + dz * b.c, ax = b.hx - Math.abs(lx), az = b.hz - Math.abs(lz); if (ax <= 0 || az <= 0) continue; const ay = b.hy - Math.abs(y - b.y); if (ay <= 0) continue;
    let d = 1e9, nx = 0, ny = 0, nz = 0; if (b.skip !== 'x' && ax < d) { d = ax; nx = Math.sign(lx) * b.c; nz = -Math.sign(lx) * b.s; } if (b.skip !== 'z' && az < d) { d = az; nx = Math.sign(lz) * b.s; nz = Math.sign(lz) * b.c; } if (y > b.y && ay < d) { d = ay; nx = nz = 0; ny = 1; }
    if (d > best) { best = d; o.n[0] = nx; o.n[1] = ny; o.n[2] = nz; o.kind = b.kind; }
  }
  for (const c of near.cyls) { const dx = x - c.x, dz = z - c.z, r = Math.hypot(dx, dz); if (r >= c.r || y > c.y0 + c.h) continue; const d = c.r - r, t = c.y0 + c.h - y; if (t < d) { if (t > best) { best = t; o.n[0] = o.n[2] = 0; o.n[1] = 1; o.kind = c.kind; } } else if (d > best) { best = d; const l = 1 / (r + 1e-6); o.n[0] = dx * l; o.n[1] = 0; o.n[2] = dz * l; o.kind = c.kind; } }
  for (const s of near.spheres) { const dx = x - s.x, dy = y - s.y, dz = z - s.z, r = Math.hypot(dx, dy, dz); if (r >= s.r) continue; const d = s.r - r; if (d > best) { best = d; const l = 1 / (r + 1e-6); o.n[0] = dx * l; o.n[1] = dy * l; o.n[2] = dz * l; o.kind = 'rock'; } }
  o.d = best; return best > 0;
}
export class Debris { // оторванные детали, колёса, конусы
  constructor(pos, q, v, w, half, mass, tag) { this.pos = pos; this.q = q; this.v = v; this.w = w; this.h = half; this.m = mass; this.tag = tag; this.sleep = false; this.t = 0; this.still = 0; }
  step(dt, map, near) {
    if (this.sleep) return; this.t += dt; const { v, w, pos: p, q, h } = this; v[1] -= G * dt;
    const [x, y, z, s] = q, R = [1 - 2 * (y * y + z * z), 2 * (x * y - z * s), 2 * (x * z + y * s), 2 * (x * y + z * s), 1 - 2 * (x * x + z * z), 2 * (y * z - x * s), 2 * (x * z - y * s), 2 * (y * z + x * s), 1 - 2 * (x * x + y * y)];
    const I = this.m * (h[0] ** 2 + h[1] ** 2 + h[2] ** 2) * 0.33 + 0.01, im = 1 / this.m, n = [0, 1, 0]; let lift = 0;
    for (let c = 0; c < 8; c++) {
      const a = (c & 1 ? 1 : -1) * h[0], b = (c & 2 ? 1 : -1) * h[1], d = (c & 4 ? 1 : -1) * h[2], rx = R[0] * a + R[1] * b + R[2] * d, ry = R[3] * a + R[4] * b + R[5] * d, rz = R[6] * a + R[7] * b + R[8] * d;
      const gh = map.height(p[0] + rx, p[2] + rz), pen = gh - (p[1] + ry); if (pen <= 0) continue; map.normal(p[0] + rx, p[2] + rz, n); lift = Math.max(lift, pen);
      const vx = v[0] + w[1] * rz - w[2] * ry, vy = v[1] + w[2] * rx - w[0] * rz, vz = v[2] + w[0] * ry - w[1] * rx, vn = vx * n[0] + vy * n[1] + vz * n[2]; if (vn >= 0) continue;
      const cx = ry * n[2] - rz * n[1], cy = rz * n[0] - rx * n[2], cz = rx * n[1] - ry * n[0], j = -vn * (vn < -1 ? 1.25 : 1) / (im + (cx * cx + cy * cy + cz * cz) / I);
      let tx = vx - vn * n[0], ty = vy - vn * n[1], tz = vz - vn * n[2]; const tl = Math.hypot(tx, ty, tz) + 1e-6, jt = Math.min(j * 0.5, tl * this.m * 0.4); const jx = j * n[0] - tx / tl * jt, jy = j * n[1] - ty / tl * jt, jz = j * n[2] - tz / tl * jt;
      v[0] += jx * im; v[1] += jy * im; v[2] += jz * im; w[0] += (ry * jz - rz * jy) / I; w[1] += (rz * jx - rx * jz) / I; w[2] += (rx * jy - ry * jx) / I;
    }
    p[1] += lift * 0.4; const o = { n: [0, 0, 0] }; if (near) for (const [ex, ez] of this.tag === 'wheel' ? [[0, 0], [h[2], 0], [-h[2], 0], [0, h[2]], [0, -h[2]]] : [[0, 0]]) if (probe(map, near, p[0] + ex, p[1], p[2] + ez, o)) { const vn = v[0] * o.n[0] + v[1] * o.n[1] + v[2] * o.n[2]; if (vn < 0) { v[0] -= 1.4 * vn * o.n[0]; v[1] -= 1.4 * vn * o.n[1]; v[2] -= 1.4 * vn * o.n[2]; } p[0] += o.n[0] * o.d; p[1] += o.n[1] * o.d; p[2] += o.n[2] * o.d; }
    const wl = Math.hypot(...w); if (wl > 25) { const k = 25 / wl; w[0] *= k; w[1] *= k; w[2] *= k; } const dm = 1 - dt * (lift > 0 ? 1.6 : 0.2); w[0] *= dm; w[1] *= dm; w[2] *= dm;
    p[0] += v[0] * dt; p[1] += v[1] * dt; p[2] += v[2] * dt; const k = dt / 2; q[0] += k * (w[0] * s + w[1] * z - w[2] * y); q[1] += k * (w[1] * s + w[2] * x - w[0] * z); q[2] += k * (w[2] * s + w[0] * y - w[1] * x); q[3] += k * (-w[0] * x - w[1] * y - w[2] * z); const l = 1 / Math.hypot(...q); for (let i = 0; i < 4; i++) q[i] *= l;
    if (Math.hypot(...v) < 0.25 && wl < 0.5 && lift > 0) { this.still += dt; if (this.still > 0.7) this.sleep = true; } else this.still = 0;
  }
}
export class World {
  constructor(map) { this.map = map; this.cars = []; this.debris = []; this.events = []; this.time = 0; this.acc = 0; this.cones = []; }
  add(v) { this.cars.push(v); return v; }
  nearOf(p, r, o = { boxes: [], cyls: [], spheres: [] }) {
    const m = this.map; o.boxes.length = o.cyls.length = o.spheres.length = 0;
    for (const b of m.boxes) { const dx = Math.abs(p[0] - b.x), dz = Math.abs(p[2] - b.z); if (dx < b.rad + r && dz < b.rad + r) o.boxes.push(b); }
    for (const c of m.cyls) if (Math.abs(p[0] - c.x) < c.r + r && Math.abs(p[2] - c.z) < c.r + r) o.cyls.push(c); for (const c of m.spheres) if (Math.abs(p[0] - c.x) < c.r + r && Math.abs(p[2] - c.z) < c.r + r) o.spheres.push(c); return o;
  }
  // Фиксированный шаг: результат не зависит от частоты кадров
  advance(dt, max = 6, h = STEP) { this.acc += Math.min(dt, 0.1); let n = 0; while (this.acc >= h - 1e-9 && n < max) { this.step(h); this.acc -= h; n++; } if (n === max) this.acc = Math.min(this.acc, h); return n; }
  // h — длина шага; в замедлении шаг короче (SLOW_STEP), а подшаг физики тот же, поэтому движение плавное
  step(h = STEP) {
    if (this.traffic) this.traffic.step(h); const sub = Math.round(SUB * h / STEP);
    const cars = (this.live = this.cars.filter((c) => !c.rail)), dt = STEP / SUB, map = this.map;
    for (const c of cars) { c.pairs = cars.filter((o) => o !== c && Math.abs(o.pos[1] - c.pos[1]) < 6 && Math.hypot(o.pos[0] - c.pos[0], o.pos[2] - c.pos[2]) < o.radius + c.radius + 0.4); if (c.sleep && (c.input.throttle || c.input.brake || c.input.hand)) c.sleep = false; }
    const run = cars.filter((c) => !c.sleep); for (const c of run) this.prepare(c); const P = []; for (let i = 0; i < cars.length; i++) for (let j = i + 1; j < cars.length; j++) { const a = cars[i], b = cars[j]; if (a.pairs.includes(b) && !(a.sleep && b.sleep)) P.push([a, b]); }
    for (let k = 0; k < sub; k++) {
      if ((k & 3) === 0) { for (const c of run) if (!c.sleep) c.forces(dt * 4, map); for (const p of P) p[2] = this.detect(p[0], p[1], dt * 4); }
      for (const c of run) c.soft.beams(dt);
      for (const c of run) this.solids(c, dt); for (const p of P) if (p[2].length) { for (const q of p) if (q.sleep) { q.sleep = false; q.idle = 0; run.push(q); this.prepare(q); q.forces(dt, map); } this.touch(p[2], dt); }
      if ((k & 3) === 3) for (const c of run) if (c.near.cyls.length && c.contactsN) this.pillars(c);
      if (k & 1) for (const c of run) this.tyres(c);
      for (const c of run) c.soft.move(dt);
    }
    for (const c of run) {
      c.frame(); c.assess(h); const q = c.hit; if (q && q.vn > 1 && this.time - (c.lastHit ?? -9) > 0.09) { c.lastHit = this.time; if (c.isTraffic && q.vn > 1.2 && q.kind !== 'ground') c.bumped = true; this.events.push({ type: 'hit', car: c, other: q.other, kind: q.kind, pos: q.p, n: q.n, speed: q.vn, slide: q.vt }); }
      if (c.speed < 0.12 && Math.hypot(...c.w) < 0.08 && !c.input.throttle && !c.input.brake) { c.idle += h; if (c.idle > 1 && c.parked && c.active <= 0) { c.sleep = true; c.soft.v.fill(0); } } else c.idle = 0;
    }
    for (const c of cars) if (c.events.length) { for (const e of c.events) { e.car = c; this.events.push(e); } c.events.length = 0; }
    for (const d of this.debris) if (!d.sleep) { d.near = this.nearOf(d.pos, 1, d.near); d.step(h, this.map, d.near); }
    for (const cn of this.cones) { if (cn.d) continue; for (const c of cars) { if (c.sleep) continue; const l = c.toLocal(cn.x, cn.y + 0.3, cn.z, [0, 0, 0]), S = c.shape; if (Math.abs(l[0]) < S.hw + 0.1 && l[2] < S.zF + 0.1 && l[2] > S.zR - 0.1 && l[1] < S.H && l[1] > -0.3) { const v = c.v, k = 1.15; cn.d = new Debris([cn.x, cn.y + 0.36, cn.z], [0, 0, 0, 1], [v[0] * k + (cn.x - c.pos[0]) * 0.8, 1.5 + c.speed * 0.12, v[2] * k + (cn.z - c.pos[2]) * 0.8], [v[2] * 0.7, 1, -v[0] * 0.7], [0.18, 0.34, 0.18], 3, 'cone'); this.debris.push(cn.d); this.events.push({ type: 'cone', pos: [cn.x, cn.y, cn.z], speed: c.speed }); break; } } }
    // Оторванные колёса отскакивают от машин, а не лежат внутри них
    for (const d of this.debris) if (d.tag === 'wheel' || d.tag === 'brick') for (const c of cars) { if (c.sleep || d.t < (d.tag === 'brick' ? 0.5 : 0.15) || (d.tag === 'brick' && c.speed < 0.5) || Math.abs(d.pos[0] - c.pos[0]) > c.radius || Math.abs(d.pos[2] - c.pos[2]) > c.radius) continue; const l = c.toLocal(...d.pos, LC), S = c.shape, r = d.h[1], a = S.hw + r - Math.abs(l[0]), f = Math.min(S.zF + r - l[2], l[2] - S.zR + r); if (a <= 0 || f <= 0 || l[1] < -0.2 || l[1] > 1) continue; const i = a < f ? 0 : 2, s = Math.sign(i ? l[2] - (S.zF + S.zR) / 2 : l[0]) || 1, q = Math.min(a, f), n = [c.R[i] * s, 0, c.R[6 + i] * s], vn = (d.v[0] - c.v[0]) * n[0] + (d.v[2] - c.v[2]) * n[2]; if (c.speed < 0.3 && q < 0.02) continue; d.sleep = false; d.still = 0; const j = Math.max(0, 0.5 - vn * 1.2); for (const k of [0, 2]) { d.v[k] += n[k] * j; d.pos[k] += n[k] * Math.min(q, 0.04); } }
    this.time += h;
  }
  // Раз в 1/120 с отбираются точки, которые могут коснуться земли или препятствий
  prepare(c) {
    const T = c.soft.T, x = c.soft.x, v = c.soft.v, map = this.map, near = (c.near = this.nearOf(c.pos, c.radius + 1.5 + c.speed * STEP * 2 + (c.maxHit > 0.2 ? 1 : 0), c.near)), g = (c.gc = c.gc || []), C = (c.oc = c.oc || []); g.length = C.length = 0; c.hit = null; c.contactsN = 0; c.scrape = 0;
    for (let i = 0; i < T.ns; i++) { const a = T.sa[i] * 3, b = T.sb[i] * 3, w = T.sw[i], u = 1 - w, X = x[a] * w + x[b] * u, Y = x[a + 1] * w + x[b + 1] * u, Z = x[a + 2] * w + x[b + 2] * u, m = 0.06 + (Math.abs(v[a]) + Math.abs(v[a + 1]) + Math.abs(v[a + 2])) * STEP * 1.3; if (c.soft.frozen[T.G[T.sa[i]]]) continue; if (Y - map.height(X, Z) < m + 0.05) g.push(i);
      for (const q of near.boxes) { const dx = X - q.x, dz = Z - q.z; if (Math.abs(dx * q.c - dz * q.s) < q.hx + m && Math.abs(dx * q.s + dz * q.c) < q.hz + m && Math.abs(Y - q.y) < q.hy + m) C.push(i, 0, q); } for (const q of near.cyls) if (Math.hypot(X - q.x, Z - q.z) < q.r + m && Y < q.y0 + q.h + m) C.push(i, 1, q); for (const q of near.spheres) if (Math.hypot(X - q.x, Y - q.y, Z - q.z) < q.r + m) C.push(i, 2, q); }
  }
  solids(c, dt) {
    const map = this.map, g = c.gc, C = c.oc, T = c.soft.T, x = c.soft.x, n = N3;
    for (let k = 0; k < g.length; k++) { const i = g[k], a = T.sa[i] * 3, b = T.sb[i] * 3, w = T.sw[i], u = 1 - w, X = x[a] * w + x[b] * u, Y = x[a + 1] * w + x[b + 1] * u, Z = x[a + 2] * w + x[b + 2] * u, d = map.height(X, Z) - Y; if (d <= 0) continue; map.normal(X, Z, n); this.bounce(c, i, n[0], n[1], n[2], d * n[1], 0.55, 'ground', X, Y, Z); }
    for (let k = 0; k < C.length; k += 3) {
      const i = C[k], q = C[k + 2], a = T.sa[i] * 3, b = T.sb[i] * 3, w = T.sw[i], u = 1 - w, X = x[a] * w + x[b] * u, Y = x[a + 1] * w + x[b + 1] * u, Z = x[a + 2] * w + x[b + 2] * u, ty = C[k + 1];
      if (ty === 0) { const dx = X - q.x, dz = Z - q.z, lx = dx * q.c - dz * q.s, lz = dx * q.s + dz * q.c, ax = q.hx - Math.abs(lx), az = q.hz - Math.abs(lz), ay = q.hy - Math.abs(Y - q.y); if (ax <= 0 || az <= 0 || ay <= 0) continue; let d = 1e9, nx = 0, ny = 0, nz = 0; if (q.skip !== 'x') { d = ax; const s = Math.sign(lx); nx = s * q.c; nz = -s * q.s; } if (q.skip !== 'z' && az < d) { d = az; const s = Math.sign(lz); nx = s * q.s; nz = s * q.c; } if (Y > q.y && ay < d) { d = ay; nx = nz = 0; ny = 1; } this.bounce(c, i, nx, ny, nz, d, 0.35, q.kind, X, Y, Z); }
      else if (ty === 1) { if (Y > q.y0 + q.h) continue; const dx = X - q.x, dz = Z - q.z, r = Math.hypot(dx, dz); if (r >= q.r) continue; const t = q.y0 + q.h - Y; if (t < q.r - r) this.bounce(c, i, 0, 1, 0, t, 0.35, q.kind, X, Y, Z); else this.bounce(c, i, dx / (r + 1e-6), 0, dz / (r + 1e-6), q.r - r, 0.45, q.kind, X, Y, Z); }
      else { const dx = X - q.x, dy = Y - q.y, dz = Z - q.z, r = Math.hypot(dx, dy, dz); if (r < q.r) this.bounce(c, i, dx / (r + 1e-6), dy / (r + 1e-6), dz / (r + 1e-6), q.r - r, 0.45, 'rock', X, Y, Z); }
    }
  }
  // Неупругий удар точки с сухим трением; импульс получают сами узлы
  bounce(c, i, nx, ny, nz, d, mu, kind, X, Y, Z) {
    const T = c.soft.T, x = c.soft.x, v = c.soft.v, ia = T.sa[i], ib = T.sb[i], a = ia * 3, b = ib * 3, w = T.sw[i], u = 1 - w, vx = v[a] * w + v[b] * u, vy = v[a + 1] * w + v[b + 1] * u, vz = v[a + 2] * w + v[b + 2] * u, vn = vx * nx + vy * ny + vz * nz, ma = T.im[ia] * w, mb = ib === ia ? 0 : T.im[ib] * u, k = 1 / (ma * w + mb * u); c.contactsN++;
    if (vn < 0) { const j = -vn * k, tx = vx - vn * nx, ty = vy - vn * ny, tz = vz - vn * nz, tl = Math.hypot(tx, ty, tz) + 1e-9, f = Math.min(mu * j, tl * k) / tl, jx = j * nx - tx * f, jy = j * ny - ty * f, jz = j * nz - tz * f; v[a] += jx * ma; v[a + 1] += jy * ma; v[a + 2] += jz * ma; if (mb) { v[b] += jx * mb; v[b + 1] += jy * mb; v[b + 2] += jz * mb; }
      if (tl > 1 && tl > c.scrape) { c.scrape = tl; c.scrapeP = [X, Y, Z]; } if (vn < -0.6 && (!c.hit || -vn > c.hit.vn)) c.hit = { vn: -vn, vt: tl, kind, p: [X, Y, Z], n: [nx, ny, nz], other: null }; }
    const e = Math.min(d * 0.35, 0.004) * k; x[a] += nx * e * ma; x[a + 1] += ny * e * ma; x[a + 2] += nz * e * ma; if (mb) { x[b] += nx * e * mb; x[b + 1] += ny * e * mb; x[b + 2] += nz * e * mb; }
  }
  // Машина в машину: точки одной против деформированных треугольников обшивки другой
  detect(A, B, dt) { const out = []; this.cross(A, B, dt, out); this.cross(B, A, dt, out); this.cores(A, B); this.cabin(A, B); this.cabin(B, A); return out; }
  // Салон — непроходимый объём: всё, что проскочило сквозь обшивку, выталкивается к ближайшей грани. Отдача достаётся клетке салона
  cabin(A, B) {
    const TA = A.soft.T, TB = B.soft.T, x = A.soft.x, v = A.soft.v, V = B.soft.v, R = B.R, l = LC, bx = this.cabBox(B), m = 1 / bx.m, I = B.I, kI = B.m * m; let ax = 0, ay = 0, az = 0, wx = B.w[0], wy = B.w[1], wz = B.w[2]; const w0 = [wx, wy, wz]; let hit = false;
    const point = (X, Y, Z, a, b, w) => {
      B.toLocal(X, Y, Z, l); const f = bx.z1 - l[2], q = l[2] - bx.z0, s = bx.x1 - l[0], u = l[0] - bx.x0, top = bx.y1 - l[1]; if (f <= 0 || q <= 0 || s <= 0 || u <= 0 || top <= 0 || l[1] < bx.y0) return;
      let d = f, i = 2, sg = 1; if (q < d) { d = q; sg = -1; } if (s < d) { d = s; i = 0; sg = 1; } if (u < d) { d = u; i = 0; sg = -1; } if (top < d) { d = top; i = 1; sg = 1; }
      const nx = R[i] * sg, ny = R[3 + i] * sg, nz = R[6 + i] * sg, e = 1 - w, ia = TA.im[a / 3] * w, ib = b === a ? 0 : TA.im[b / 3] * e, rx = X - B.pos[0], ry = Y - B.pos[1], rz = Z - B.pos[2], vx = v[a] * w + v[b] * e - (B.v[0] + ax + wy * rz - wz * ry), vy = v[a + 1] * w + v[b + 1] * e - (B.v[1] + ay + wz * rx - wx * rz), vz = v[a + 2] * w + v[b + 2] * e - (B.v[2] + az + wx * ry - wy * rx), vn = vx * nx + vy * ny + vz * nz, want = Math.min(1, d * 5), push = Math.min(d * 0.06, 0.004) / (ia * w + ib * e); x[a] += nx * push * ia; x[a + 1] += ny * push * ia; x[a + 2] += nz * push * ia; if (ib) { x[b] += nx * push * ib; x[b + 1] += ny * push * ib; x[b + 2] += nz * push * ib; } if (vn >= want) return;
      const cx = ry * nz - rz * ny, cy = rz * nx - rx * nz, cz = rx * ny - ry * nx, Ix = (I[0] * cx + I[1] * cy + I[2] * cz) * kI, Iy = (I[3] * cx + I[4] * cy + I[5] * cz) * kI, Iz = (I[6] * cx + I[7] * cy + I[8] * cz) * kI, j = (want - vn) / (ia * w + ib * e + m + cx * Ix + cy * Iy + cz * Iz);
      v[a] += nx * j * ia; v[a + 1] += ny * j * ia; v[a + 2] += nz * j * ia; if (ib) { v[b] += nx * j * ib; v[b + 1] += ny * j * ib; v[b + 2] += nz * j * ib; }
      ax -= nx * j * m; ay -= ny * j * m; az -= nz * j * m; wx -= Ix * j; wy -= Iy * j; wz -= Iz * j; hit = true; };
    for (let i = 0; i < TA.ns; i++) { const a = TA.sa[i], b = TA.sb[i], g = TA.G[a]; if (A.soft.deg[a] < 3 || A.soft.deg[b] < 3 || (g > 1 && A.soft.frozen[g])) continue; const p = a * 3, q = b * 3, w = TA.sw[i], u = 1 - w, X = x[p] * w + x[q] * u, Z = x[p + 2] * w + x[q + 2] * u; if (Math.abs(X - B.pos[0]) > bx.r || Math.abs(Z - B.pos[2]) > bx.r) continue; point(X, x[p + 1] * w + x[q + 1] * u, Z, p, q, w); }
    for (const h of A.wheels) if (h.attached) this.rim(A, h, (X, Y, Z, k) => point(X, Y, Z, k, k, 1));
    if (!hit) return; const dx = wx - w0[0], dy = wy - w0[1], dz = wz - w0[2]; for (const i of TB.core) { const k = i * 3, X = B.soft.x[k] - B.pos[0], Y = B.soft.x[k + 1] - B.pos[1], Z = B.soft.x[k + 2] - B.pos[2]; V[k] += ax + dy * Z - dz * Y; V[k + 1] += ay + dz * X - dx * Z; V[k + 2] += az + dx * Y - dy * X; }
  }
  cabBox(c) { const o = (c.cb ||= { m: c.soft.T.core.reduce((s, i) => s + c.soft.T.m[i], 0) }), l = LC; o.x0 = o.y0 = o.z0 = 9; o.x1 = o.y1 = o.z1 = -9; const r = c.soft.T.rest; for (const i of c.soft.T.core) { if (c.soft.deg[i] < 6) continue; c.local(i, l); for (let q = 0; q < 3; q++) { const e = r[i * 3 + q], out = q === 1 || e - c.com[q] > 0; l[q] = clamp(l[q], e - (out ? 0.6 : 0.1), e + (out ? 0.1 : 0.6)); } if (l[0] < o.x0) o.x0 = l[0]; if (l[0] > o.x1) o.x1 = l[0]; if (l[1] < o.y0) o.y0 = l[1]; if (l[1] > o.y1) o.y1 = l[1]; if (l[2] < o.z0) o.z0 = l[2]; if (l[2] > o.z1) o.z1 = l[2]; } o.r = Math.hypot(Math.max(o.x1, -o.x0), Math.max(o.z1 - c.com[2], c.com[2] - o.z0)) + 0.1; return o; }
  // Точки на ободе колеса: вперёд, назад и по диагоналям; колесо держится на узле ступицы
  rim(c, h, f) { const k = c.soft.T.B.hub[h.i] * 3, x = c.soft.x, R = c.R, r = c.spec.wr * 0.94; for (const [a, b] of RIM) f(x[k] + (R[2] * a + R[1] * b) * r, x[k + 1] + (R[5] * a + R[4] * b) * r, x[k + 2] + (R[8] * a + R[7] * b) * r, k); }
  // Колёса упираются в стены, столбы и камни (бордюры и землю обрабатывает подвеска)
  tyres(c) { const N = c.near; if (!N.boxes.length && !N.cyls.length && !N.spheres.length) return; const x = c.soft.x, v = c.soft.v; for (const h of c.wheels) if (h.attached) this.rim(c, h, (X, Y, Z, k) => { if (!probe(this.map, N, X, Y, Z, OP) || OP.n[1] > 0.5) return; const n = OP.n, vn = v[k] * n[0] + v[k + 1] * n[1] + v[k + 2] * n[2], j = Math.max(0, -vn), e = Math.min(OP.d, 0.05) * 0.6; if (j) { const q = Math.min(0.3 * j, 1), tx = v[k] - vn * n[0], tz = v[k + 2] - vn * n[2], tl = Math.hypot(tx, tz) + 1e-6, s = Math.min(1, q / tl); v[k] += n[0] * j - tx * s; v[k + 1] += n[1] * j; v[k + 2] += n[2] * j - tz * s; } x[k] += n[0] * e; x[k + 1] += n[1] * e; x[k + 2] += n[2] * e; }); }
  cross(A, B, dt, out) {
    const TA = A.soft.T, TB = B.soft.T, xa = A.soft.x, xb = B.soft.x, va = A.soft.v, vb = B.soft.v, bb = (x, n) => { const o = [1e9, 1e9, 1e9, -1e9, -1e9, -1e9]; for (let i = 0; i < n * 3; i += 3) for (let k = 0; k < 3; k++) { const q = x[i + k]; if (q < o[k]) o[k] = q; if (q > o[k + 3]) o[k + 3] = q; } return o; }, a = bb(xa, TA.n), b = bb(xb, TB.n), lo = [0, 1, 2].map((k) => Math.max(a[k], b[k]) - 0.12), hi = [0, 1, 2].map((k) => Math.min(a[k + 3], b[k + 3]) + 0.12); if (lo[0] > hi[0] || lo[1] > hi[1] || lo[2] > hi[2]) return;
    const S = []; for (let i = 0; i < TA.ns; i++) { const p = TA.sa[i] * 3, q = TA.sb[i] * 3, w = TA.sw[i], u = 1 - w, X = xa[p] * w + xa[q] * u, Y = xa[p + 1] * w + xa[q + 1] * u, Z = xa[p + 2] * w + xa[q + 2] * u; if (X > lo[0] && X < hi[0] && Y > lo[1] && Y < hi[1] && Z > lo[2] && Z < hi[2]) S.push(i, X, Y, Z, va[p] * w + va[q] * u, va[p + 1] * w + va[q + 1] * u, va[p + 2] * w + va[q + 2] * u); } if (!S.length) return;
    for (const t of TB.tris) { const p = t[0] * 3, q = t[1] * 3, r = t[2] * 3, ax = xb[p], ay = xb[p + 1], az = xb[p + 2], ux = xb[q] - ax, uy = xb[q + 1] - ay, uz = xb[q + 2] - az, wx = xb[r] - ax, wy = xb[r + 1] - ay, wz = xb[r + 2] - az; if (Math.max(ax, ax + ux, ax + wx) < lo[0] || Math.min(ax, ax + ux, ax + wx) > hi[0] || Math.max(az, az + uz, az + wz) < lo[2] || Math.min(az, az + uz, az + wz) > hi[2] || Math.max(ay, ay + uy, ay + wy) < lo[1]) continue; let nx = uy * wz - uz * wy, ny = uz * wx - ux * wz, nz = ux * wy - uy * wx; const l2 = nx * nx + ny * ny + nz * nz; if (l2 < 1e-6) continue; const il = 1 / Math.sqrt(l2); nx *= il; ny *= il; nz *= il; const vx = (vb[p] + vb[q] + vb[r]) / 3, vy = (vb[p + 1] + vb[q + 1] + vb[r + 1]) / 3, vz = (vb[p + 2] + vb[q + 2] + vb[r + 2]) / 3;
      for (let k = 0; k < S.length; k += 7) { const X = S[k + 1] - ax, Y = S[k + 2] - ay, Z = S[k + 3] - az, d = X * nx + Y * ny + Z * nz; if (d > 0.14 || d < -0.4) continue; const cl = -((S[k + 4] - vx) * nx + (S[k + 5] - vy) * ny + (S[k + 6] - vz) * nz); if (d > cl * dt + 0.01 || d < -(0.05 + Math.max(0, cl) * dt * 1.8)) continue; const cx = Y * nz - Z * ny, cy = Z * nx - X * nz, cz = X * ny - Y * nx; const g = -(cx * ux + cy * uy + cz * uz) * il, h = (cx * wx + cy * wy + cz * wz) * il; const e = 1 - g - h; if (g < -0.04 || h < -0.04 || e < -0.04) continue; const hv = Math.hypot(S[k + 4] - vx, S[k + 6] - vz), fl = hv > 3 && Math.abs(S[k + 5] - vy) < hv * 0.6 ? 0.25 : 1, nl = 1 / Math.hypot(nx, ny * fl, nz); if (nl > 3) continue; out.push({ A, B, i: S[k], t, b: [e, h, g], n: [nx * nl, ny * fl * nl, nz * nl] }); } }
  }
  touch(L, dt) {
    for (const o of L) { const { A, B, i, t, b, n } = o, TA = A.soft.T, TB = B.soft.T, x = A.soft.x, v = A.soft.v, X = B.soft.x, V = B.soft.v, ia = TA.sa[i], ib = TA.sb[i], a = ia * 3, c = ib * 3, w = TA.sw[i], u = 1 - w; let d = 0, vn = 0; const r = [0, 0, 0]; for (let k = 0; k < 3; k++) { let p = x[a + k] * w + x[c + k] * u, q = v[a + k] * w + v[c + k] * u; for (let m = 0; m < 3; m++) { p -= X[t[m] * 3 + k] * b[m]; q -= V[t[m] * 3 + k] * b[m]; } d += p * n[k]; r[k] = q; vn += q * n[k]; } if (d > 0 || vn > 0) { if (d > 0) continue; }
      const ma = TA.im[ia] * w, mb = ia === ib ? 0 : TA.im[ib] * u; let K = ma * w + mb * u; for (let m = 0; m < 3; m++) K += TB.im[t[m]] * b[m] * b[m]; K = 1 / K; A.contactsN++; B.contactsN++; if (vn < 0) { const tl = Math.hypot(r[0] - vn * n[0], r[1] - vn * n[1], r[2] - vn * n[2]) + 1e-9, j = -vn * K, f = Math.min(0.35 * j, tl * K) / tl; for (let k = 0; k < 3; k++) { const J = j * n[k] - (r[k] - vn * n[k]) * f; v[a + k] += J * ma; if (mb) v[c + k] += J * mb; for (let m = 0; m < 3; m++) V[t[m] * 3 + k] -= J * TB.im[t[m]] * b[m]; } if (vn < -0.6 && (!A.hit || -vn > A.hit.vn)) { const p = [x[a], x[a + 1], x[a + 2]]; A.hit = { vn: -vn, vt: tl, kind: 'car', p, n, other: B }; if (!B.hit || -vn > B.hit.vn) B.hit = { vn: -vn, vt: tl, kind: 'car', p, n: [-n[0], -n[1], -n[2]], other: A }; } }
      const e = Math.min(-d * 0.08, 0.001) * K; // раздвигать мягко: резкий сдвиг узлов сжимает балки и подбрасывает машины
       for (let k = 0; k < 3; k++) { x[a + k] += n[k] * e * ma; if (mb) x[c + k] += n[k] * e * mb; for (let m = 0; m < 3; m++) X[t[m] * 3 + k] -= n[k] * e * TB.im[t[m]] * b[m]; } }
  }
  // Подстраховка: моторы и салоны не проходят друг сквозь друга
  // Столб или дерево останавливается о клетку салона, а не прорезает её насквозь
  pillars(c) { for (const a of this.balls(c)) for (const q of c.near.cyls) { if (a.p[1] > q.y0 + q.h + 0.2) continue; const dx = a.p[0] - q.x, dz = a.p[2] - q.z, l = Math.hypot(dx, dz) + 1e-6, o = a.r * 0.85 + q.r - l; if (o <= 0) continue; const nx = dx / l, nz = dz / l, vn = a.v[0] * nx + a.v[2] * nz, j = Math.max(0, Math.min(1, o * 6) - vn); for (const i of a.idx) { c.soft.v[i * 3] += nx * j; c.soft.v[i * 3 + 2] += nz * j; } } }
  balls(c) { const T = c.soft.T, x = c.soft.x, v = c.soft.v, f = (idx, r) => { const o = [0, 0, 0, 0, 0, 0]; let m = 0; for (const i of idx) { const w = T.m[i]; m += w; for (let k = 0; k < 3; k++) { o[k] += w * x[i * 3 + k]; o[k + 3] += w * v[i * 3 + k]; } } return { idx, r, m, p: o.slice(0, 3).map((q) => q / m), v: o.slice(3).map((q) => q / m) }; }, cab = T.B.cab, h = (k) => [...cab.floor[k], ...cab.floor[k + 1], cab.belt[0][k], cab.belt[1][k], cab.belt[0][k + 1], cab.belt[1][k + 1]]; return [...(c.spec.engine === 'ev' ? [] : [f(T.B.eng, 0.27)]), f(h(0), 0.5), f(h(2), 0.5)]; }
  cores(A, B) {
    const S = (c) => this.balls(c);
    for (const a of S(A)) for (const b of S(B)) { const d = a.p.map((q, k) => q - b.p[k]), l = Math.hypot(...d), o = a.r + b.r - l; if (o <= 0 || l < 1e-6) continue; const n = (() => { const h = [d[0], d[1] * 0.15, d[2]], q = Math.hypot(...h) + 1e-9; return h.map((v) => v / q); })(), vn = n.reduce((s, q, k) => s + q * (a.v[k] - b.v[k]), 0), im = 1 / a.m + 1 / b.m, j = Math.max(0, Math.min(1, o * 4) - vn) / im; for (const i of a.idx) for (let k = 0; k < 3; k++) A.soft.v[i * 3 + k] += n[k] * j / a.m; for (const i of b.idx) for (let k = 0; k < 3; k++) B.soft.v[i * 3 + k] -= n[k] * j / b.m; }
  }
}
// Безопасное место: ищет ближайшую точку, где корпус не пересекает препятствия
export function freeSpot(world, x, z, r = 2.8, self = null) {
  const m = world.map, ok = (a, b) => { const n = world.nearOf([a, 0, b], r + 1), h = m.height(a, b); for (const c of n.cyls) if (Math.hypot(a - c.x, b - c.z) < c.r + r) return false; for (const c of n.spheres) if (Math.hypot(a - c.x, b - c.z) < c.r + r) return false; for (const q of n.boxes) { const dx = a - q.x, dz = b - q.z, lx = Math.max(0, Math.abs(dx * q.c - dz * q.s) - q.hx), lz = Math.max(0, Math.abs(dx * q.s + dz * q.c) - q.hz); if (Math.hypot(lx, lz) < r && q.y - q.hy < h + 2) return false; } for (const c of world.cars) if (c !== self && Math.hypot(c.pos[0] - a, c.pos[2] - b) < r + 2.8) return false; return Math.abs(a) < m.hx - r && Math.abs(b) < m.hz - r; };
  for (let d = 0; d < 40; d += 1) for (let i = 0; i < Math.max(1, d * 5); i++) { const t = i / Math.max(1, d * 5) * Math.PI * 2, a = x + Math.sin(t) * d, b = z + Math.cos(t) * d; if (ok(a, b)) return [a, b]; } return [m.spawn.x, m.spawn.z];
}
