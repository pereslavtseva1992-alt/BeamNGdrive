// Полёт: четыре подъёмных двигателя по углам и два маршевых в корме. Тяга прикладывается к узлам каркаса,
// поэтому помятый угол тянет слабее и машину кренит. Высоту и крен держит автопилот, как у квадрокоптера.
const clamp = (v, a, b) => (v < a ? a : v > b ? b : v), P = [0, 0, 0];
export const LIFT = 0.56, CEIL = 170, VMAX = 62; // тяга одного двигателя в долях веса, потолок в метрах, предел скорости м/с
export function jetSpots(s) { const x = s.size[1] / 2 - 0.34, z = s.wb / 2 - s.wr - 0.34; return [[x, z], [-x, z], [x, -z], [-x, -z]]; }
export class Flight {
  constructor(v) { this.v = v; this.at = jetSpots(v.spec); this.reset(); }
  reset() { this.on = false; this.f = [0, 0, 0, 0]; this.push = 0; this.hold = 0; this.land = 0; this.alt = 0; }
  toggle() { const v = this.v; this.on = !this.on; this.land = 0; if (this.on) { v.sleep = false; v.reverse = false; this.hold = v.pos[1] + (this.alt < 1 ? 1.6 : 0); } return this.on; }
  get level() { return (this.f[0] + this.f[1] + this.f[2] + this.f[3]) / (this.v.m * 9.81); }
  // Крыша здания тоже опора: на неё можно сесть
  ground(map, x, y, z) { let h = map.height(x, z); for (const b of this.v.near?.boxes || []) { const t = b.y + b.hy; if (t <= h || y < t - 0.35) continue; const dx = x - b.x, dz = z - b.z; if (Math.abs(dx * b.c - dz * b.s) < b.hx && Math.abs(dx * b.s + dz * b.c) < b.hz) h = t; } return h; }
  step(dt, map) {
    const v = this.v, s = v.spec, m = v.m, g = 9.81, R = v.R, V = v.v, w = v.w, inp = v.input, sets = v.soft.T.wset, p = v.pos; this.alt = Math.max(0, p[1] - v.com[1] - this.ground(map, p[0], p[1], p[2]));
    // Воздух сопротивляется боку и днищу сильнее, чем носу
    if (v.air > 2) { const E = v.soft.ext, T = v.soft.T, [L, W, H] = s.size, sp = v.speed, l = [0, 1, 2].map((i) => V[0] * R[i] + V[1] * R[3 + i] + V[2] * R[6 + i]), k = 0.6 * sp, fx = -k * 1.0 * L * H * 0.7 * l[0], fy = -k * 1.1 * L * W * 0.75 * l[1], a = [0, 1, 2].map((i) => (R[i * 3] * fx + R[i * 3 + 1] * fy) / m); for (let i = 0; i < T.n; i++) if (T.G[i] < 2) { const q = i * 3; E[q] += a[0] * T.m[i]; E[q + 1] += a[1] * T.m[i]; E[q + 2] += a[2] * T.m[i]; } }
    const want = [0, 0, 0, 0], max = m * g * LIFT; let push = 0, yawF = 0;
    if (this.on) {
      const yaw = v.yaw, sn = Math.sin(yaw), cs = Math.cos(yaw), vf = V[0] * sn + V[2] * cs, vl = V[0] * cs - V[2] * sn;
      const up = inp.hand ? 1 : 0, dn = inp.down ? 1 : 0; let vy; if (up || dn) { vy = up * 9 - dn * clamp(this.alt * 1.1 + 0.7, 0.8, 8); this.hold = p[1] + V[1] * 0.8; } else vy = clamp((this.hold - p[1]) * 1.4, -4, 4);
      let ay = clamp((vy - V[1]) * 2.6, -6, 8); if (p[1] > CEIL) { ay = Math.min(ay, (CEIL - p[1]) * 0.8 - V[1]); this.hold = Math.min(this.hold, CEIL); }
      let af = inp.throttle ? clamp((VMAX - vf) * 0.5, 0, 9) : inp.brake ? clamp((-9 - vf) * 0.9, -9, 4) : clamp(-vf * 0.35, -2.2, 2.2); const rate = inp.steer * (1.2 - 0.85 * clamp(vf / 40, 0, 1)), al = clamp(vf * rate - vl * 0.9, -6.5, 6.5);
      let bx = 0, bz = 0; const ex = p[0] + V[0] * 1.6; if (Math.abs(ex) > map.hx - 12) bx = -Math.sign(ex) * clamp((Math.abs(ex) - map.hx + 12) * 0.9, 0, 14); const ez = p[2] + V[2] * 1.6; if (Math.abs(ez) > map.hz - 12) bz = -Math.sign(ez) * clamp((Math.abs(ez) - map.hz + 12) * 0.9, 0, 14); // у края карты сильный встречный ветер
      // Наклон создаёт часть ускорения: нос вниз при разгоне, крен внутрь поворота
      const tf = af * 0.32, ux = sn * tf + cs * al + bx * 0.15, uy = Math.max(4, g + ay), uz = cs * tf - sn * al + bz * 0.15, ul = 1 / Math.hypot(ux, uy, uz), U = [ux * ul, uy * ul, uz * ul], B = [R[1], R[4], R[7]];
      if (bx || bz) { const E = v.soft.ext, T = v.soft.T; for (let i = 0; i < T.n; i++) if (T.G[i] < 2) { E[i * 3] += bx * 0.85 * T.m[i]; E[i * 3 + 2] += bz * 0.85 * T.m[i]; } }
      const e = [B[1] * U[2] - B[2] * U[1], B[2] * U[0] - B[0] * U[2], B[0] * U[1] - B[1] * U[0]], aw = [e[0] * 26 - w[0] * 8, (rate - w[1]) * 5, e[2] * 26 - w[2] * 8], loc = (i) => aw[0] * R[i] + aw[1] * R[3 + i] + aw[2] * R[6 + i], tx = clamp(loc(0), -9, 9) / v.iI[0], ty = clamp(loc(1), -5, 5) / v.iI[1], tz = clamp(loc(2), -11, 11) / v.iI[2];
      const T = B[1] > 0.15 ? clamp(m * (ux * B[0] + uy * B[1] + uz * B[2]), 0, max * 4) : 0; let sx = 0, sz = 0; for (const [x, z] of this.at) { sx += x * x; sz += (z - v.com[2]) ** 2; } this.at.forEach(([x, z], i) => { want[i] = T / 4 - tx * (z - v.com[2]) / sz + tz * x / sx; }); yawF = ty / sz; push = clamp(m * (af - tf), -m * 5.5, m * 7);
      this.land = v.air < 2 && !up && Math.abs(V[1]) < 0.5 && dn ? this.land + dt : 0; if (this.land > 0.4) { this.on = false; this.land = 0; v.events.push({ type: 'landed' }); }
    }
    const lag = 1 - Math.exp(-dt / 0.09), pw = v.engine; this.push += (push * pw - this.push) * lag * 0.7; if (Math.abs(this.push) < 1) this.push = 0;
    const cushion = 1 + 0.14 * clamp(1 - this.alt / 1.5, 0, 1); // воздушная подушка у земли
    for (let i = 0; i < 4; i++) { const h = v.wheels[i], hp = (h.attached ? clamp((h.health - 0.15) / 0.6, 0, 1) : 0) * pw, F = (this.f[i] += (clamp(want[i], 0, max) * hp - this.f[i]) * lag); if (F < 1) { if (!this.on) this.f[i] = 0; continue; } const [x, z] = this.at[i], q = v.toWorld(x, v.com[1] * 0.6, z, P), N = F * cushion, side = clamp(yawF * (z - v.com[2]), -0.3 * F, 0.3 * F); v.spread(sets[i], q[0], q[1], q[2], R[1] * N + R[0] * side, R[4] * N + R[3] * side, R[7] * N + R[6] * side); }
    if (this.push) for (const i of this.push > 0 ? [2, 3] : [0, 1]) { const q = v.toWorld(this.at[i][0], v.com[1], this.at[i][1], P), F = this.push / 2 * (v.wheels[i].attached ? 1 : 0); v.spread(sets[i], q[0], q[1], q[2], R[2] * F, R[5] * F, R[8] * F); }
  }
}
