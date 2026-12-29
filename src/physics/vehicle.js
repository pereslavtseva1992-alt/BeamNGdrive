// Настройки помощника заноса (подобраны перебором на заднеприводных машинах)
const TU = { a: 0.15, b: 0.48, c: 0.2, d: 0.5, e: 0.5, f: 0.15 };
import { SoftBody, matchRotation, GROUPS } from './soft.js';
import { makeShape } from '../data/shape.js';
import { Flight } from './flight.js';
import { Rocket, Frog } from './tricks.js';
export const G = 9.81;
const clamp = (v, a, b) => (v < a ? a : v > b ? b : v);
const B_ = 1.6, C_ = 1.4, PEAK = B_ * C_;
const tmp = [0, 0, 0], nn = [0, 1, 0];
const LP = [0, 0, 0];
const PANEL_RU = { hood: 'капот', trunk: 'багажник', bumperF: 'передний бампер', bumperR: 'задний бампер', fenderL: 'левое крыло', fenderR: 'правое крыло', doorL: 'левая дверь', doorR: 'правая дверь' };
export { PANEL_RU };

export class Vehicle {
  constructor(spec) {
    this.spec = spec; this.shape = makeShape(spec); this.soft = new SoftBody(spec, this.shape);
    const m = this.m = spec.mass, [L, W, H] = spec.size;
    this.com = [0, spec.cg, spec.cgz];
    this.iI = [12 / (m * (H * H + L * L)) / 0.92, 12 / (m * (W * W + L * L)) / 0.92, 12 / (m * (W * W + H * H)) / 0.92];
    this.pos = [0, 0, 0]; this.q = [0, 0, 0, 1]; this.v = [0, 0, 0]; this.w = [0, 0, 0]; this.R = new Float64Array(9); this.I = new Float64Array(9);
    this.input = { steer: 0, throttle: 0, brake: 0, hand: 0, down: 0 };
    this.assist = true;
    // Колёса: 0 ЛП, 1 ПП, 2 ЛЗ, 3 ПЗ
    const tr = W / 2 - spec.ww / 2 - 0.035, zf = spec.wb / 2, a = zf - spec.cgz, b = zf + spec.cgz;
    const nF = m * G * b / spec.wb / 2, nR = m * G * a / spec.wb / 2;
    this.wheels = [[tr, zf], [-tr, zf], [tr, -zf], [-tr, -zf]].map(([x, z], i) => {
      const N0 = i < 2 ? nF : nR, k = N0 / G * (2 * Math.PI * spec.freq) ** 2;
      return { i, x, z, N0, k, c: 2 * spec.zeta * Math.sqrt(k * N0 / G), I: 0.9 * (spec.wr / 0.32) ** 3 * (spec.ww / 0.24) + 0.25, omega: 0, spin: 0, comp: 0, steer: 0, toe: 0, camber: 0, shift: [0, 0, 0], attached: true, contact: false, slip: 0, slipSide: 0, load: 0, health: 1, surf: null, cp: [0, 0, 0] };
    });
    this.droop = spec.travel * 0.5; this.bump = spec.travel * 0.5;
    this.power = spec.hp * 735.5; const wp = spec.rpm * Math.PI / 30; this.Tp = this.power / wp; this.red = spec.rpm * 1.1;
    const vtop = Math.min(95, Math.cbrt(this.power / (0.6 * spec.cda * 1.0)) * 1.02), v1 = spec.gears === 1 ? vtop : 16.5, wred = this.red * Math.PI / 30;
    this.ratios = Array.from({ length: spec.gears }, (_, i) => wred * spec.wr / (v1 * Math.pow(vtop / v1, spec.gears === 1 ? 0 : i / (spec.gears - 1)))); this.revRatio = spec.gears === 1 ? this.ratios[0] : this.ratios[0] * 1.05;
    this.vtop = vtop;
    this.buildPanels(); this.flight = spec.fly ? new Flight(this) : null; this.trick = spec.trick === 'rocket' ? new Rocket(this) : spec.trick === 'frog' ? new Frog(this) : null;
    this.events = []; this.reset(0, 0, 0, 0);
  }
  buildPanels() {
    const S = this.shape, T = this.soft.T; this.radius = Math.hypot(S.L / 2 + 0.3, S.hw + 0.3, S.H / 2);
    this.panels = {}; for (let g = 2; g < 10; g++) this.panels[GROUPS[g]] = { name: GROUPS[g], g, state: 0, mounts: T.mt.map((m, i) => (m.g === g ? i : -1)).filter((i) => i >= 0), t: 0 };
    this.glass = { glassF: { state: 0 }, glassB: { state: 0 }, glassL: { state: 0 }, glassR: { state: 0 } };
  }
  repair() {
    this.soft.heal(); this.engine = 1; this.trans = 1; this.maxHit = 0; this.brokenCount = 0; this.active = 0;
    for (const k in this.panels) { this.panels[k].state = 0; this.panels[k].t = 0; } for (const k in this.glass) this.glass[k].state = 0;
    for (const w of this.wheels) { w.attached = true; w.toe = w.camber = 0; w.shift = [0, 0, 0]; w.health = 1; }
    this.damageVersion = (this.damageVersion || 0) + 1; this.reason = ''; if (this.R[0] || this.R[2]) this.sync();
  }
  // Узлы ставятся по текущему положению машины (после ремонта, переноса или включения физики)
  sync() { this.updR(); this.soft.place(this.pos, this.R, this.com, this.v, this.w); this.soft.ext.fill(0); this.soft.anyFrozen = false; }
  // Положение машины — это положение её узлов: система отсчёта берётся по каркасу салона
  frame() {
    const T = this.soft.T, x = this.soft.x, v = this.soft.v, m = T.m, o = matchRotation(T.core, m, T.rest, x, this.q, 2, this.fr || (this.fr = {})); this.updR(); const R = this.R, d0 = this.com[0] - o.r[0], d1 = this.com[1] - o.r[1], d2 = this.com[2] - o.r[2], p0 = R[0] * d0 + R[1] * d1 + R[2] * d2, p1 = R[3] * d0 + R[4] * d1 + R[5] * d2, p2 = R[6] * d0 + R[7] * d1 + R[8] * d2;
    let vx = 0, vy = 0, vz = 0, M = 0, l0 = 0, l1 = 0, l2 = 0, a = 0, b = 0, c = 0, d = 0, e = 0, f = 0; for (const i of T.core) { const w = m[i], k = i * 3; M += w; vx += w * v[k]; vy += w * v[k + 1]; vz += w * v[k + 2]; } vx /= M; vy /= M; vz /= M;
    for (const i of T.core) { const w = m[i], k = i * 3, X = x[k] - o.c[0], Y = x[k + 1] - o.c[1], Z = x[k + 2] - o.c[2], u = v[k] - vx, s = v[k + 1] - vy, t = v[k + 2] - vz; l0 += w * (Y * t - Z * s); l1 += w * (Z * u - X * t); l2 += w * (X * s - Y * u); a += w * (Y * Y + Z * Z); b += w * (X * X + Z * Z); c += w * (X * X + Y * Y); d -= w * X * Y; e -= w * X * Z; f -= w * Y * Z; }
    const c0 = b * c - f * f, c1 = e * f - d * c, c2 = d * f - b * e, D = 1 / (a * c0 + d * c1 + e * c2), w = this.w; w[0] = D * (c0 * l0 + c1 * l1 + c2 * l2); w[1] = D * (c1 * l0 + (a * c - e * e) * l1 + (d * e - a * f) * l2); w[2] = D * (c2 * l0 + (d * e - a * f) * l1 + (a * b - d * d) * l2);
    this.pos[0] = o.c[0] + p0; this.pos[1] = o.c[1] + p1; this.pos[2] = o.c[2] + p2; this.v[0] = vx + w[1] * p2 - w[2] * p1; this.v[1] = vy + w[2] * p0 - w[0] * p2; this.v[2] = vz + w[0] * p1 - w[1] * p0;
  }
  // Сила в точке контакта колеса раздаётся узлам крепления подвески с сохранением силы и момента
  spread(set, px, py, pz, fx, fy, fz) { const l = this.toLocal(px, py, pz, LP), I = set.inv, g0 = I[0][0] + I[0][1] * l[0] + I[0][2] * l[1] + I[0][3] * l[2], g1 = I[1][0] + I[1][1] * l[0] + I[1][2] * l[1] + I[1][3] * l[2], g2 = I[2][0] + I[2][1] * l[0] + I[2][2] * l[1] + I[2][3] * l[2], g3 = I[3][0] + I[3][1] * l[0] + I[3][2] * l[1] + I[3][3] * l[2], r = this.soft.T.rest, E = this.soft.ext; for (const i of set.idx) { const k = i * 3, w = g0 + g1 * r[k] + g2 * r[k + 1] + g3 * r[k + 2]; E[k] += fx * w; E[k + 1] += fy * w; E[k + 2] += fz * w; } }
  reset(x, y, z, yaw) { this.repair(); this.place(x, y, z, yaw); }
  // keep: переставить машину вместе с вмятинами (узлы сохраняют форму, оторванные детали остаются лежать)
  place(x, y, z, yaw, keep = false) {
    const B = this.soft, T = B.T, old = keep ? Array.from({ length: T.n }, (_, i) => this.local(i, [0, 0, 0])) : null, loose = (i) => T.G[i] > 1 && this.panels[GROUPS[T.G[i]]].state === 2, was = keep ? [B.x.slice(), B.v.slice(), B.anyFrozen] : null;
    this.q = [0, Math.sin(yaw / 2), 0, Math.cos(yaw / 2)]; this.v = [0, 0, 0]; this.w = [0, 0, 0]; this.updR();
    const c = this.com, R = this.R; this.pos = [x + R[2] * c[2], y + c[1] + 0.02, z + R[8] * c[2]];
    for (const w of this.wheels) { w.omega = 0; w.comp = 0; w.steer = 0; } this.steer = 0; this.thr = 0; this.gear = 1; this.shiftT = 0; this.rpm = 900; this.sleep = false; this.idle = 0; this.reverse = false; this.air = 0; this.flight?.reset(); this.trick?.reset(); this.sx = 0; this.contactsN = 0; this.cat = null; this.sync();
    if (keep) { let low = 0; for (let i = 0; i < T.n; i++) { const k = i * 3; if (loose(i)) { for (let c = 0; c < 3; c++) { B.x[k + c] = was[0][k + c]; B.v[k + c] = was[1][k + c]; } continue; } const p = this.toWorld(...old[i], LP); for (let c = 0; c < 3; c++) B.x[k + c] = p[c]; if (B.deg[i] > 2) low = Math.min(low, p[1] - y - 0.03); } if (low < 0) { this.pos[1] -= low; for (let i = 0; i < T.n; i++) if (!loose(i)) B.x[i * 3 + 1] -= low; } B.anyFrozen = was[2]; this.active = 40; }
  }
  updR() {
    const [x, y, z, w] = this.q, R = this.R;
    R[0] = 1 - 2 * (y * y + z * z); R[1] = 2 * (x * y - z * w); R[2] = 2 * (x * z + y * w); R[3] = 2 * (x * y + z * w); R[4] = 1 - 2 * (x * x + z * z); R[5] = 2 * (y * z - x * w); R[6] = 2 * (x * z - y * w); R[7] = 2 * (y * z + x * w); R[8] = 1 - 2 * (x * x + y * y);
    const [a, b, c] = this.iI, I = this.I; for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) I[i * 3 + j] = R[i * 3] * a * R[j * 3] + R[i * 3 + 1] * b * R[j * 3 + 1] + R[i * 3 + 2] * c * R[j * 3 + 2];
  }
  toWorld(x, y, z, o) { const R = this.R, c = this.com, X = x - c[0], Y = y - c[1], Z = z - c[2]; o[0] = R[0] * X + R[1] * Y + R[2] * Z + this.pos[0]; o[1] = R[3] * X + R[4] * Y + R[5] * Z + this.pos[1]; o[2] = R[6] * X + R[7] * Y + R[8] * Z + this.pos[2]; return o; }
  toLocal(px, py, pz, o) { const R = this.R, x = px - this.pos[0], y = py - this.pos[1], z = pz - this.pos[2]; o[0] = R[0] * x + R[3] * y + R[6] * z + this.com[0]; o[1] = R[1] * x + R[4] * y + R[7] * z + this.com[1]; o[2] = R[2] * x + R[5] * y + R[8] * z + this.com[2]; return o; }
  impulse(jx, jy, jz, rx, ry, rz) {
    const v = this.v, w = this.w, I = this.I, im = 1 / this.m; v[0] += jx * im; v[1] += jy * im; v[2] += jz * im;
    const tx = ry * jz - rz * jy, ty = rz * jx - rx * jz, tz = rx * jy - ry * jx; w[0] += I[0] * tx + I[1] * ty + I[2] * tz; w[1] += I[3] * tx + I[4] * ty + I[5] * tz; w[2] += I[6] * tx + I[7] * ty + I[8] * tz;
  }
  get speed() { return Math.hypot(this.v[0], this.v[1], this.v[2]); }
  get fwd() { return this.v[0] * this.R[2] + this.v[1] * this.R[5] + this.v[2] * this.R[8]; }
  get yaw() { return Math.atan2(this.R[2], this.R[8]); }
  get slipAngle() { const vl = this.v[0] * this.R[0] + this.v[1] * this.R[3] + this.v[2] * this.R[6]; return Math.atan2(vl, Math.abs(this.fwd)); }
  engineTorque(rpm) { const s = this.spec; if (s.engine === 'ev') { const w = Math.max(rpm, 1) * Math.PI / 30; return Math.min(this.Tp * 2.6, this.power / w); } const x = clamp(rpm / s.rpm, 0.15, 1.2), u = (x - 0.65) / 0.35; return this.Tp * (1.15 - 0.15 * u * u) * (rpm > this.red ? 0 : 1); }

  // Управление и трансмиссия — раз в подшаг
  drivetrain(dt) {
    const s = this.spec, inp = this.input, W = this.wheels, vf = this.fwd, av = Math.abs(vf);
    // Руль: предел зависит от скорости; «кастор» доворачивает колёса по вектору скорости, кузов при этом не вращается искусственно
    const lock = s.lock * Math.PI / 180, lim = lock * (0.16 + 0.84 / (1 + (av / 15) ** 2)); let beta = vf > 4 ? this.slipAngle : 0;
    const into = inp.steer * beta < 0, ab = Math.abs(beta), sl = clamp((vf - 4) / 6, 0, 1); let user = inp.steer * lim * (1 + Math.min(1, ab * 1.4));
    if (this.assist && into) user *= clamp(1 - (ab - TU.a) / TU.b, 0, 1);
    const target = clamp(user + beta * (this.assist ? 1.0 : 0.30) * sl - (this.assist ? this.w[1] * TU.c * sl * clamp((ab - 0.12) * 5, 0, 1) : 0), -lock, lock);
    this.steer += clamp(target - this.steer, -4.2 * dt, 4.2 * dt);
    const tn = Math.tan(this.steer), tr = Math.abs(W[0].x) * 2, wb = s.wb;
    W[0].steer = Math.atan(tn / (1 - tn * tr / 2 / wb)) + W[0].toe; W[1].steer = Math.atan(tn / (1 + tn * tr / 2 / wb)) + W[1].toe; W[2].steer = W[2].toe; W[3].steer = W[3].toe;
    if (Math.abs(this.steer) > 0.7) { W[0].steer = this.steer + W[0].toe; W[1].steer = this.steer + W[1].toe; }
    // Тормоз на месте включает плавный задний ход
    let thr = inp.throttle, brk = inp.brake;
    if (this.reverse) { if (inp.throttle > 0.05 && vf > -0.6) this.reverse = false; else { thr = inp.brake * clamp(1 - (av - 9) / 4, 0, 1); brk = inp.throttle; } }
    else if (inp.brake > 0.05 && vf < 0.6 && inp.throttle < 0.05 && !this.cat) { this.reverse = true; thr = 0; }
    if (this.reverse && inp.brake < 0.05 && inp.throttle < 0.05 && av < 0.3) this.reverse = false;
    const rate = this.reverse ? 1.8 : 6; this.thr += clamp(thr - this.thr, -10 * dt, rate * dt);
    const drv = s.drive === 'RWD' ? [2, 3] : s.drive === 'FWD' ? [0, 1] : [0, 1, 2, 3], live = drv.filter((i) => W[i].attached);
    let wm = 0; for (const i of live) wm += W[i].omega; wm = live.length ? wm / live.length : 0;
    const ratio = this.reverse ? -this.revRatio : this.ratios[this.gear - 1];
    let rpm = Math.abs(wm * ratio) * 30 / Math.PI; const launch = s.engine === 'ev' ? 0 : 950 + this.thr * s.rpm * 0.42;
    const eRpm = Math.max(rpm, launch); this.rpm += (Math.min(eRpm, this.red * 1.02) - this.rpm) * Math.min(1, dt * 14);
    if (this.shiftT > 0) this.shiftT -= dt; this.sinceShift = (this.sinceShift || 0) + dt;
    if (!this.reverse && s.gears > 1 && this.sinceShift > 0.45) {
      const rv = av / s.wr * 30 / Math.PI;
      if (rpm > s.rpm * (0.62 + 0.40 * this.thr) && this.gear < s.gears && (rv * this.ratios[this.gear] > s.rpm * 0.28)) { this.gear++; this.shiftT = 0.14; this.sinceShift = 0; }
      else if (this.gear > 1 && Math.max(rpm, rv * this.ratios[this.gear - 1]) * this.ratios[this.gear - 2] / this.ratios[this.gear - 1] < s.rpm * (0.50 + 0.28 * this.thr)) { this.gear--; this.shiftT = 0.1; this.sinceShift = 0; }
    }
    if (this.reverse) this.gear = 1;
    const health = this.engine * this.trans; let T = 0;
    if (live.length && this.shiftT <= 0) { T = this.thr * this.engineTorque(eRpm) * health * ratio * 0.88; if (!inp.throttle && !this.reverse) T -= Math.sign(wm) * this.Tp * 0.10 * Math.abs(ratio) * clamp(Math.abs(wm) / 10, 0, 1) * 0.6; }
    for (const w of W) { w.T = 0; w.B = 0; }
    const share = s.drive === 'AWD' ? (live.some((i) => i < 2) && live.some((i) => i > 1) ? [0.4, 0.6] : [1, 1]) : [1, 1];
    for (const ax of [[0, 1], [2, 3]]) { const l = ax.filter((i) => live.includes(i)), f = share[ax[0] ? 1 : 0]; for (const i of l) W[i].T = T * f / l.length; if (l.length === 2) { const k = clamp((W[ax[0]].omega - W[ax[1]].omega) * (s.off > 1 || s.lock > 45 ? 130 : 70), -900, 900); W[ax[0]].T -= k; W[ax[1]].T += k; } }
    if (s.drive === 'AWD' && live.length === 4) { const k = clamp((W[0].omega + W[1].omega - W[2].omega - W[3].omega) * 30, -700, 700); W[0].T -= k; W[1].T -= k; W[2].T += k; W[3].T += k; }
    const bt = this.m * G * 1.25 * s.wr; W[0].B = W[1].B = brk * bt * 0.32; W[2].B = W[3].B = brk * bt * 0.18;
    if (inp.hand) { W[2].B = W[3].B = this.m * G * s.wr * 0.8; W[2].hand = W[3].hand = true; if (s.drive !== 'FWD') { W[2].T = W[3].T = 0; } } else W[2].hand = W[3].hand = false;
    // Электронный помощник: при слишком большом угле подтормаживает внешнее переднее колесо (момент создают шины)
    if (this.assist && !inp.hand && vf > 3) { const b = this.slipAngle, ex = clamp((Math.abs(b) - TU.d) * 3, 0, 1); if (ex > 0 && b * this.w[1] < 0) W[b < 0 ? 1 : 0].B += ex * bt * 0.45; }
    if (this.parked) for (const w of W) w.B = bt * 0.3;
    if (this.assist) for (const i of live) { const w = W[i], lim2 = (w.surf?.off ? 2 : 1) * (s.drive === 'RWD' ? clamp(0.15 + Math.abs(inp.steer) * 0.35 + Math.min(0.25, Math.abs(this.slipAngle)) - Math.max(0, Math.abs(this.slipAngle) - TU.e) * 1.5, TU.f, 1) : 0.2 + Math.min(0.4, Math.abs(this.slipAngle))); if (w.contact && w.T * w.sx > 0 && Math.abs(w.sx) > lim2) w.T *= clamp(1 - (Math.abs(w.sx) - lim2) * 3, 0.05, 1); }
  }

  forces(dt, map) {
    if (this.sleep || this.rail) return;
    const fl = this.flight; this.frame(); if (fl?.on) { const keep = this.input; this.input = { ...keep, throttle: 0, brake: 0, hand: 0, steer: keep.steer * 0.4 }; this.drivetrain(dt); this.input = keep; this.reverse = false; } else this.drivetrain(dt); const E = this.soft.ext, sets = this.soft.T.wset; E.fill(0);
    const s = this.spec, R = this.R, W = this.wheels, v = this.v, w = this.w; let air = 0;
    const F = [0, 0, 0];
    const ux = R[1], uy = R[4], uz = R[7];
    for (const h of W) {
      if (!h.attached) { h.contact = false; h.load = 0; h.slip = 0; air++; continue; }
      const P = this.toWorld(h.x + h.shift[0], 0, h.z + h.shift[2], tmp); let x = -9; h.contact = false;
      h.roof = false; if (uy > 0.3) { x = (map.height(P[0], P[2]) - P[1]) / uy; x = (map.height(P[0] + ux * x, P[2] + uz * x) - P[1]) / uy; if (fl || this.trick) { const r = ((fl || this.trick).ground(map, P[0], P[1] + 0.3, P[2]) - P[1]) / uy; if (r > x + 0.05) { x = r; h.roof = true; } } }
      if (x < -this.droop) { h.compT = -this.droop; } else { h.contact = true; h.compT = Math.min(x, this.bump + 0.10); }
      h.compV = (h.compT - h.comp) / dt; h.comp += clamp(h.compT - h.comp, -3.5 * dt, 60 * dt);
      h.cp[0] = P[0] + ux * h.comp; h.cp[1] = P[1] + uy * h.comp; h.cp[2] = P[2] + uz * h.comp; h.x_ = x;
    }
    for (let i = 0; i < 4; i++) {
      const h = W[i]; if (!h.attached) continue;
      if (!h.contact) { air++; h.load = 0; h.slip = 0; h.sx = 0; const Tb = Math.min(Math.abs(h.omega), h.B * dt / h.I); h.omega += h.T * dt / h.I; h.omega -= Math.sign(h.omega) * Tb; h.omega = clamp(h.omega, -260, 260); h.spin += h.omega * dt; h.surf = null; continue; }
      const cx = h.cp[0], cy = h.cp[1], cz = h.cp[2], n = h.roof ? [0, 1, 0] : map.normal(cx, cz, nn), nx = n[0], ny = n[1], nz = n[2];
      const rx = cx - this.pos[0], ry = cy - this.pos[1], rz = cz - this.pos[2];
      const vx = v[0] + w[1] * rz - w[2] * ry, vy = v[1] + w[2] * rx - w[0] * rz, vz = v[2] + w[0] * ry - w[1] * rx, vn = vx * nx + vy * ny + vz * nz;
      const x = h.comp, kH = h.k * (0.4 + 0.6 * h.health); let N = x < 0 ? h.N0 * (1 + x / this.droop) : h.N0 + kH * x;
      if (x > this.bump) N += kH * 7 * (x - this.bump);
      N += clamp(-vn * h.c * (vn > 0 ? 1.15 : 0.85), -h.N0 * 2.5, h.N0 * 5);
      const o = W[i ^ 1]; if (o.contact && o.attached) N += s.arb * h.k * (x - o.comp);
      N = clamp(N, 0, h.N0 * 9); h.load = N;
      const surf = map.surface(cx, cz); h.surf = surf;
      const cs = Math.cos(h.steer), sn = Math.sin(h.steer); let fx = R[0] * sn + R[2] * cs, fy = R[3] * sn + R[5] * cs, fz = R[6] * sn + R[8] * cs; const d = fx * nx + fy * ny + fz * nz; fx -= d * nx; fy -= d * ny; fz -= d * nz; const l = 1 / (Math.hypot(fx, fy, fz) + 1e-9); fx *= l; fy *= l; fz *= l;
      const sx = ny * fz - nz * fy, sy = nz * fx - nx * fz, sz = nx * fy - ny * fx;
      const vlo = vx * fx + vy * fy + vz * fz, vla = vx * sx + vy * sy + vz * sz, vr = Math.max(Math.abs(vlo), 3 + 2 * clamp(1 - this.speed / 3, 0, 1)), rad = s.wr;
      const mu = (i < 2 ? s.grip : s.gripRear) * surf.mu * (surf.off ? s.off : 1) * clamp(1.06 - 0.06 * N / h.N0, 0.72, 1.06) * (0.65 + 0.35 * h.health);
      const loose = surf.off ? 1.9 : 1, sx0 = 0.09 * loose, sy0 = 0.13 * loose, sb = -vla / vr / sy0;
      const f = (om) => { const sa = (om * rad - vlo) / vr / sx0, q = Math.hypot(sa, sb) + 1e-6; return mu * N * Math.sin(C_ * Math.atan(B_ * q)) / q; };
      const K = mu * N * PEAK / (sx0 * vr) * rad, den = h.I + dt * rad * K;
      const g0 = f(h.omega) * ((h.omega * rad - vlo) / vr / sx0);
      let om = h.omega + dt * (h.T - g0 * rad) / den; let B = h.B; if (this.assist && !h.hand && B > 0 && (vlo - om * rad) / vr > 0.13 && vlo > 3) B *= 0.12; // ABS
      B += surf.roll * N * rad + (1 - h.health) * h.N0 * 0.12 * rad; const db = dt * B / den; om = Math.abs(om) <= db ? 0 : om - Math.sign(om) * db;
      h.omega = clamp(om, -260, 260); h.spin += h.omega * dt;
      const sa = (h.omega * rad - vlo) / vr / sx0, q = Math.hypot(sa, sb) + 1e-6, fm = mu * N * Math.sin(C_ * Math.atan(B_ * q)) / q, Fx = fm * sa, Fy = fm * sb;
      h.sx = sa * sx0; h.slip = clamp((q - 1.6) / 4, 0, 1) * clamp(Math.hypot(h.omega * rad - vlo, vla) / 4, 0, 1); h.slipSide = vla;
      this.spread(sets[i], cx, cy, cz, nx * N, ny * N, nz * N);
      const up = 0.32 * s.cg; this.spread(sets[i], cx + ux * up, cy + uy * up, cz + uz * up, fx * Fx + sx * Fy, fy * Fx + sy * Fy, fz * Fx + sz * Fy);
    }
    this.air = air; fl?.step(dt, map); this.trick?.step(dt, map);
    const sp = this.speed, dr = 0.6 * s.cda * sp; F[0] -= v[0] * dr; F[1] -= v[1] * dr; F[2] -= v[2] * dr; if (air < 3) { const df = 0.6 * s.df * sp * sp; F[0] -= ux * df; F[1] -= uy * df; F[2] -= uz * df; }
    if (this.cat) { const c = this.cat; c.t -= dt; if (c.t <= 0 || this.input.brake > 0.1 || this.input.hand) this.cat = null; else { const a = clamp((c.v - (v[0] * c.x + v[2] * c.z)) * 5, 0, 8) * this.m; F[0] += c.x * a; F[2] += c.z * a; } }
    const T = this.soft.T, q = 1 / this.m; for (let i = 0; i < T.n; i++) { if (T.G[i] > 1) continue; const k = i * 3, m = T.m[i] * q; E[k] += F[0] * m; E[k + 1] += F[1] * m; E[k + 2] += F[2] * m; }
    { // внутреннее трение металла: гасит дрожь каркаса, не мешая движению машины целиком
      const free = (this.freeG ||= new Uint8Array(10)); for (let g = 2; g < 10; g++) free[g] = this.panels[GROUPS[g]].state; // закреплённые детали гасятся вместе с кузовом, сорванные с замка болтаются свободно
      const X = this.soft.x, V = this.soft.v, k = 1 - Math.exp(-9 * dt), p = this.pos; let P0 = 0, P1 = 0, P2 = 0, L0 = 0, L1 = 0, L2 = 0, Ms = 0, A = 1e-6, B = 1e-6, C = 1e-6, D = 0, E2 = 0, H = 0; for (let i = 0; i < T.n; i++) { if (free[T.G[i]]) continue; const j = i * 3, a = X[j] - p[0], b = X[j + 1] - p[1], c = X[j + 2] - p[2]; const d0 = k * (V[j] - v[0] - w[1] * c + w[2] * b), d1 = k * (V[j + 1] - v[1] - w[2] * a + w[0] * c), d2 = k * (V[j + 2] - v[2] - w[0] * b + w[1] * a), m = T.m[i]; V[j] -= d0; V[j + 1] -= d1; V[j + 2] -= d2; Ms += m; P0 += m * d0; P1 += m * d1; P2 += m * d2; L0 += m * (b * d2 - c * d1); L1 += m * (c * d0 - a * d2); L2 += m * (a * d1 - b * d0); A += m * (b * b + c * c); B += m * (a * a + c * c); C += m * (a * a + b * b); D -= m * a * b; E2 -= m * a * c; H -= m * b * c; }
      // забранный трением импульс возвращается кузову: внутренняя сила не может ни разгонять, ни тормозить машину
      P0 /= Ms; P1 /= Ms; P2 /= Ms; const c0 = B * C - H * H, c1 = E2 * H - D * C, c2 = D * H - B * E2, q = 1 / (A * c0 + D * c1 + E2 * c2), o0 = q * (c0 * L0 + c1 * L1 + c2 * L2), o1 = q * (c1 * L0 + (A * C - E2 * E2) * L1 + (D * E2 - A * H) * L2), o2 = q * (c2 * L0 + (D * E2 - A * H) * L1 + (A * B - D * D) * L2); for (let i = 0; i < T.n; i++) { if (free[T.G[i]]) continue; const j = i * 3, a = X[j] - p[0], b = X[j + 1] - p[1], c = X[j + 2] - p[2]; V[j] += P0 + o1 * c - o2 * b; V[j + 1] += P1 + o2 * a - o0 * c; V[j + 2] += P2 + o0 * b - o1 * a; } }
    const vf = this.fwd; if (this.panels.hood.state === 1 && vf > 8 && this.soft.mBroken[this.hoodLatch ??= T.mt.findIndex((m) => m.g === 2 && m.kind === 'замок')]) { const l = 0.36 * vf * vf / T.groups[2].length; for (const i of T.groups[2]) { E[i * 3] += ux * l; E[i * 3 + 1] += uy * l; E[i * 3 + 2] += uz * l; } } // набегающий поток поднимает незапертый капот
  }
  // Состояние деталей и агрегатов читается из положения узлов и порванных балок
  local(i, o) { const x = this.soft.x, k = i * 3; return this.toLocal(x[k], x[k + 1], x[k + 2], o); }
  assess(dt) {
    const B = this.soft, T = B.T; if (B.dirty) B.relist();
    if (B.log.length) { for (const q of B.log) { const p = this.panels[GROUPS[T.mt[q].g]]; const left = p.mounts.filter((i) => !B.mBroken[i]).length, st = left ? 1 : 2; if (st > p.state) { p.state = st; this.events.push({ type: 'panel', panel: p.name, state: st }); this.damageVersion++; if (st === 2) { for (let e = 0; e < T.nb; e++) if (T.type[e] && (T.G[T.a[e]] === p.g || T.G[T.b[e]] === p.g)) B.dead[e] = 1; B.relist(); if (p.name.startsWith('door')) this.breakGlass(p.name === 'doorL' ? 'glassL' : 'glassR', 3); } } } B.log.length = 0; }
    for (const k in this.panels) { const p = this.panels[k]; if (p.state === 2 && !B.frozen[p.g]) { p.t += dt; if (p.t > 1.2) { let s = 0; for (const i of T.groups[p.g]) s = Math.max(s, Math.abs(B.v[i * 3]) + Math.abs(B.v[i * 3 + 1]) + Math.abs(B.v[i * 3 + 2])); if (s < 0.35 || p.t > 14) { B.frozen[p.g] = 1; B.anyFrozen = true; B.relist(); } } } }
    if (B.plastic === this.lastPl) { if (this.active > 0) this.active--; return; } this.lastPl = B.plastic; this.active = 40; for (const h of this.wheels) if (h.attached) { const i = T.B.hub[h.i], k = i * 3, o = this.local(i, LP), a = o[0] - T.rest[k], b = o[2] - T.rest[k + 2]; if (Math.hypot(a, b) > 0.02) { h.shift = [clamp(a, -0.45, 0.45), 0, clamp(b, -0.45, 0.45)]; if (Math.hypot(a, (o[1] - T.rest[k + 1]) * 0.6, b) > 0.44) { h.attached = false; this.damageVersion++; this.events.push({ type: 'wheel', i: h.i }); } } } if ((this.asT = (this.asT || 0) + 1) % 3) return;
    const l = [0, 0, 0], r = T.rest; let mx = 0; for (let i = 0; i < T.n; i++) { const g = T.G[i]; if ((g > 1 && this.panels[GROUPS[g]].state) || B.deg[i] < 5) continue; this.local(i, l); const k = i * 3; mx = Math.max(mx, Math.hypot(l[0] - r[k], l[1] - r[k + 1], l[2] - r[k + 2])); } if (mx > 0.025) this.maxHit = Math.max(this.maxHit, mx); this.brokenCount = B.broken;
    for (const k in this.glass) { const g = this.glass[k]; if (g.state >= 3) continue; let q = 0; for (const [i, j, d] of T.glass[k]) { const a = i * 3, b = j * 3, x = B.x; q = Math.max(q, Math.abs(Math.hypot(x[a] - x[b], x[a + 1] - x[b + 1], x[a + 2] - x[b + 2]) - d) / d); } const st = q > 0.10 ? 3 : q > 0.045 ? 2 : q > 0.02 ? 1 : 0; if (st > g.state) this.breakGlass(k, st); }
    let ed = 0; for (const i of T.B.eng) { this.local(i, l); ed += Math.hypot(l[0] - r[i * 3], l[1] - r[i * 3 + 1], l[2] - r[i * 3 + 2]) / T.B.eng.length; } const s = this.spec, en = 1 - clamp((ed - 0.07) / 0.42, 0, 1); let td = 0; const ax = s.engine === 'mid' || s.drive === 'RWD' ? [2, 3] : [0, 1]; for (const i of ax) { this.local(T.B.hub[i], l); td = Math.max(td, Math.abs(l[2] - r[T.B.hub[i] * 3 + 2])); } const tr = 1 - clamp((td - 0.08) / 0.4, 0, 0.9);
    if (en < this.engine - 0.004) { this.engine = en; this.damageVersion++; } if (tr < this.trans - 0.004) { this.trans = tr; this.damageVersion++; }
    if (this.engine * this.trans < 0.97) { const e = 1 - this.engine, t = 1 - this.trans; this.reason = `Тяга −${Math.round((1 - this.engine * this.trans) * 100)}%: ${e >= t ? (s.engine === 'ev' ? 'повреждена батарея' : 'двигатель сорван с опор') : 'повреждена трансмиссия'}`; }
    this.wheels.forEach((w, i) => { if (!w.attached) return; const h = T.B.hub[i], k = h * 3; this.local(h, l); const d0 = l[0] - r[k], d1 = l[1] - r[k + 1], d2 = l[2] - r[k + 2], D = Math.hypot(d0, d1 * 0.6, d2), sg = Math.sign(w.x); if (D < 0.02) return; w.shift = [clamp(d0, -0.45, 0.45), 0, clamp(d2, -0.45, 0.45)]; w.toe = clamp(d0 * 0.55 - d2 * sg * 0.75, -0.5, 0.5); w.camber = clamp(-d0 * 1.8, -0.6, 0.6); const q = 1 - clamp((D - 0.03) / 0.33, 0, 1); if (q < w.health - 0.004) { w.health = q; this.damageVersion++; } if (D > 0.44) { w.attached = false; this.damageVersion++; this.events.push({ type: 'wheel', i }); } });
  }
  breakGlass(k, st) { const g = this.glass[k]; if (!g || g.state >= st || (this.spec.open && k !== 'glassF')) return; g.state = st; this.damageVersion++; this.events.push({ type: 'glass', glass: k, state: st }); }
}
