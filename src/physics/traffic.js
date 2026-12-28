// Трафик: пока рядом никого нет, машина едет по полосе; при сближении включается полная физика,
// поэтому она мнётся, теряет детали и вылетает с дороги так же, как машина игрока.
import { Vehicle } from './vehicle.js';
import { carById, COLORS } from '../data/cars.js';
const rnd = Math.random, clamp = (v, a, b) => (v < a ? a : v > b ? b : v);
class Driver {
  constructor(tr, v) { this.tr = tr; this.v = v; this.path = []; this.s = 0; this.i = 0; this.speed = 0; this.crashed = false; this.calm = 0; this.stuck = 0; this.lock = null; }
  start(pts, node) { this.path = pts; this.node = node; this.i = 0; this.s = 0; this.crashed = false; this.speed = this.tr.cfg.speed * 0.8; const v = this.v; v.repair(); v.sleep = false; v.parked = false; v.rail = true; this.pose(0); }
  point(ahead, o = [0, 0, 0, 0]) { let i = this.i, d = this.s + ahead; const P = this.path; while (i < P.length - 2) { const l = Math.hypot(P[i + 1][0] - P[i][0], P[i + 1][1] - P[i][1]); if (d <= l) break; d -= l; i++; } const a = P[i], b = P[i + 1] || a, l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, t = Math.min(1, d / l); o[0] = a[0] + (b[0] - a[0]) * t; o[1] = a[1] + (b[1] - a[1]) * t; o[2] = (b[0] - a[0]) / l; o[3] = (b[1] - a[1]) / l; return o; }
  advance(d) { this.s += d; const P = this.path; while (this.i < P.length - 2) { const l = Math.hypot(P[this.i + 1][0] - P[this.i][0], P[this.i + 1][1] - P[this.i][1]); if (this.s < l) break; this.s -= l; this.i++; } if (P.length - this.i < 14) this.tr.extend(this); if (this.i > 40) { P.splice(0, 30); this.i -= 30; } }
  pose(dt) {
    const v = this.v, map = this.tr.map, f = this.point(v.spec.wb / 2), fx = f[0], fz = f[1], b = this.point(0), hy = map.height(b[0], b[1]), hf = map.height(fx, fz); let dx = fx - b[0], dy = hf - hy, dz = fz - b[1]; const l = Math.hypot(dx, dy, dz) || 1; dx /= l; dy /= l; dz /= l; const n = map.normal(b[0], b[1], [0, 1, 0]);
    let rx = n[1] * dz - n[2] * dy, ry = n[2] * dx - n[0] * dz, rz = n[0] * dy - n[1] * dx; const r = Math.hypot(rx, ry, rz) || 1; rx /= r; ry /= r; rz /= r; const ux = dy * rz - dz * ry, uy = dz * rx - dx * rz, uz = dx * ry - dy * rx;
    const yaw = Math.atan2(dx, dz), t = 1 + rx + uy + dz; if (t > 0.1) { const s = Math.sqrt(t) * 2; v.q = [(uz - dy) / s, (dx - rz) / s, (ry - ux) / s, s / 4]; } else v.q = [0, Math.sin(yaw / 2), 0, Math.cos(yaw / 2)];
    v.updR(); const c = v.com; v.pos = [b[0] + ux * c[1], hy + uy * c[1] + 0.01, b[1] + uz * c[1]]; v.v = [dx * this.speed, dy * this.speed, dz * this.speed]; const w = dt ? clamp((yaw - (this.yaw ?? yaw) + Math.PI * 3) % (Math.PI * 2) - Math.PI, -0.1, 0.1) / dt : 0; this.yaw = yaw; v.w = [0, w, 0];
    for (const h of v.wheels) { h.omega = this.speed / v.spec.wr; h.spin += h.omega * dt; h.comp = 0; h.steer = h.i < 2 ? clamp(w * v.spec.wb / Math.max(3, this.speed), -0.5, 0.5) : 0; h.contact = true; h.slip = 0; }
  }
  target() {
    const v = this.v, T = this.tr; let sp = T.cfg.speed * (this.k || 1); const a = this.point(0).slice(), b = this.point(9); const turn = 1 - (a[2] * b[2] + a[3] * b[3]); sp = Math.min(sp, 4.5 + 9 * Math.max(0, 1 - turn * 1.5));
    const px = v.pos[0], pz = v.pos[2]; for (const o of T.world.cars) { if (o === v) continue; const dx = o.pos[0] - px, dz = o.pos[2] - pz; if (Math.abs(dx) > 30 || Math.abs(dz) > 30) continue; const q = this.point(Math.hypot(dx, dz)), lat = Math.hypot(o.pos[0] - q[0], o.pos[2] - q[1]), f = dx * a[2] + dz * a[3]; if (f > 0 && lat < 2.1 && Math.abs(o.pos[1] - v.pos[1]) < 4) { const gap = f - 5.4, ov = Math.max(0, o.v[0] * a[2] + o.v[2] * a[3]); sp = Math.min(sp, gap < 0.5 ? 0 : ov + gap * 0.8); } }
    if (T.cfg.kind === 'grid') sp = Math.min(sp, T.gate(this)); return sp;
  }
  step(dt) {
    const v = this.v, T = this.tr, p = T.player;
    if (this.crashed) { v.input.throttle = 0; v.input.brake = 0; v.input.hand = 0; v.parked = true; this.dead += dt; if (this.dead > 14 && p && Math.hypot(p.pos[0] - v.pos[0], p.pos[2] - v.pos[2]) > 110) T.spawn(this); return; }
    this.think = (this.think || 0) - dt; if (this.think <= 0) { this.think = 0.1; this.goal = this.target(); let near = false; for (const o of T.world.cars) if (o !== v && !o.rail && (!o.sleep || Math.hypot(o.pos[0] - v.pos[0], o.pos[2] - v.pos[2]) < 6) && Math.hypot(o.pos[0] - v.pos[0], o.pos[2] - v.pos[2]) < 8 + o.speed * 0.25) near = true; this.near = near; if (this.goal < 0.5 && p && Math.hypot(p.pos[0] - v.pos[0], p.pos[2] - v.pos[2]) < 14) { this.stuck += 0.1; if (this.stuck > 3) { this.stuck = -4; T.world.events.push({ type: 'horn', pos: [...v.pos] }); } } }
    if (v.rail) { this.speed += clamp(this.goal - this.speed, -7 * dt, 2.6 * dt); if (this.speed < 0) this.speed = 0; this.advance(this.speed * dt); this.pose(dt); if (this.near) { v.rail = false; v.sleep = false; v.sync(); v.rpm = 1800; v.gear = 2; this.calm = 0; } return; }
    // Полная физика: водитель держит полосу
    if (v.maxHit > 0.03 || v.brokenCount || v.bumped) { this.crashed = true; this.dead = 0; v.bumped = false; if (this.lock) { this.lock.by = null; this.lock = null; } return; }
    const a = this.point(0), dx = v.pos[0] - a[0], dz = v.pos[2] - a[1], along = dx * a[2] + dz * a[3]; if (along > 0) this.advance(along); const off = Math.hypot(dx - a[2] * along, dz - a[3] * along), q = this.point(4 + v.speed * 0.4), l = v.toLocal(q[0], v.pos[1], q[1], [0, 0, 0]);
    v.input.steer = clamp(Math.atan2(l[0], l[2]) * 2.2, -1, 1); const e = this.goal - v.fwd; v.input.throttle = e > 0.3 ? clamp(e * 0.25, 0, 0.6) : 0; v.input.brake = e < -0.8 && v.fwd > 0.7 ? clamp(-e * 0.3, 0, 1) : 0; if (this.goal < 0.3) { v.input.throttle = 0; v.input.hand = v.fwd < 1 ? 1 : 0; } else v.input.hand = 0;
    this.speed = Math.max(0, v.fwd); if (!this.near) this.calm += dt; else this.calm = 0; if (this.calm > 1 && off < 0.6 && v.R[4] > 0.8) { v.rail = true; v.input.steer = v.input.throttle = v.input.brake = v.input.hand = 0; } else if (off > 6 && this.calm > 3) { this.crashed = true; this.dead = 0; }
  }
}
export class Traffic {
  constructor(world, player, share = 1) {
    this.world = world; this.map = world.map; this.cfg = world.map.traffic; this.player = player; this.locks = {}; this.drivers = []; const n = Math.max(2, Math.round(this.cfg.count * share)); this.byCar = new Map();
    if (this.cfg.kind === 'loop') { const P = this.cfg.pts, m = P.length; this.lanes = [1, -1].map((d) => { const q = []; for (let i = 0; i < m; i++) { const a = P[(i - 1 + m) % m], b = P[(i + 1) % m], p = P[i], l = Math.hypot(b[0] - a[0], b[2] - a[2]), tx = (b[0] - a[0]) / l, tz = (b[2] - a[2]) / l; q.push([p[0] - d * tz * this.cfg.lane, p[2] + d * tx * this.cfg.lane]); } return d > 0 ? q : q.reverse(); }); }
    for (let i = 0; i < n; i++) { const spec = carById(this.cfg.models[i % this.cfg.models.length]), v = new Vehicle(spec); v.color = COLORS[(i * 5 + 3) % COLORS.length]; v.isTraffic = true; const d = new Driver(this, v); d.k = 0.85 + (i % 4) * 0.08; this.drivers.push(d); this.byCar.set(v, d); world.add(v); d.index = i; this.spawn(d, true); }
    world.traffic = this;
  }
  spawn(d, first) {
    const p = this.player; if (d.lock) { d.lock.by = null; d.lock = null; } for (let k = 0; k < 40; k++) {
      let pts, node = null;
      if (this.cfg.kind === 'loop') { const lane = d.index % 2, L = this.lanes[lane], at = Math.floor(first && k === 0 ? (d.index + 0.5) / this.drivers.length * L.length : rnd() * L.length); d.lane = L; d.at = at; pts = []; for (let i = 0; i < 30; i++) pts.push(L[(at + i) % L.length]); d.at = at + 30; }
      else { const N = this.cfg.nodes, i = Math.floor(rnd() * 6), j = Math.floor(rnd() * 6), dirs = [[1, 0], [-1, 0], [0, 1], [0, -1]].filter(([a, b]) => N[i + a] !== undefined && N[j + b] !== undefined), [a, b] = dirs[Math.floor(rnd() * dirs.length)]; pts = this.seg(i, j, a, b, 0.2 + rnd() * 0.4); node = { i: i + a, j: j + b, a, b }; }
      const [x, z] = pts[0]; if (p && Math.hypot(p.pos[0] - x, p.pos[2] - z) < (first ? 22 : 90)) continue; if (this.world.cars.some((c) => c !== d.v && Math.hypot(c.pos[0] - x, c.pos[2] - z) < 11)) continue;
      d.start(pts, node); return;
    }
    d.crashed = true; d.dead = 0;
  }
  // Прямой участок между перекрёстками по правой полосе
  seg(i, j, a, b, from = 0) { const N = this.cfg.nodes, L = this.cfg.lane, x0 = N[i] - b * L + a * 11, z0 = N[j] + a * L + b * 11, x1 = N[i + a] - b * L - a * 11, z1 = N[j + b] + a * L - b * 11, o = []; for (let t = from; t < 1.0001; t += 1 / 24) o.push([x0 + (x1 - x0) * t, z0 + (z1 - z0) * t]); return o; }
  extend(d) {
    if (this.cfg.kind === 'loop') { for (let i = 0; i < 20; i++) d.path.push(d.lane[(d.at + i) % d.lane.length]); d.at += 20; return; }
    const N = this.cfg.nodes, { i, j, a, b } = d.node, opt = [[a, b], [b, -a], [-b, a], [a, b]].filter(([p, q]) => N[i + p] !== undefined && N[j + q] !== undefined), [p, q] = opt[Math.floor(rnd() * opt.length)], S = this.seg(i, j, p, q), e = d.path[d.path.length - 1], f = S[0], c = p === a && q === b ? [(e[0] + f[0]) / 2, (e[1] + f[1]) / 2] : [a ? f[0] : e[0], a ? e[1] : f[1]];
    d.cross = { key: i + ',' + j, x: N[i], z: N[j], in: e }; for (let k = 1; k < 9; k++) { const t = k / 9, u = 1 - t; d.path.push([u * u * e[0] + 2 * u * t * c[0] + t * t * f[0], u * u * e[1] + 2 * u * t * c[1] + t * t * f[1]]); } d.path.push(...S); d.node = { i: i + p, j: j + q, a: p, b: q };
  }
  // Перекрёсток занимает одна машина; остальные ждут у линии
  gate(d) {
    const v = d.v, c = d.cross; if (d.lock) { if (Math.hypot(v.pos[0] - d.lock.x, v.pos[2] - d.lock.z) > 15 && d.lock.in !== c?.in) { d.lock.by = null; d.lock = null; } else if (Math.hypot(v.pos[0] - d.lock.x, v.pos[2] - d.lock.z) > 15.5 && d.passed) { d.lock.by = null; d.lock = null; d.passed = false; d.cross = null; } else { if (Math.hypot(v.pos[0] - d.lock.x, v.pos[2] - d.lock.z) < 10) d.passed = true; return 99; } }
    if (!c || d.cross !== c) return 99; const dist = Math.hypot(v.pos[0] - c.in[0], v.pos[2] - c.in[1]); if (dist > 22) return 99; const L = this.locks[c.key] || (this.locks[c.key] = { by: null }); if (!L.by || L.by.crashed) { L.by = d; L.x = c.x; L.z = c.z; L.in = c.in; d.lock = L; d.passed = false; return 99; } return dist < 3 ? 0 : dist * 0.5;
  }
  step(dt) { for (const d of this.drivers) d.step(dt); }
}
