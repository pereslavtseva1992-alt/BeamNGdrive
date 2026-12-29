// Особые умения: ракетный ускоритель и прыжок лягушки. Сила делится по массе узлов, поэтому сама по себе кузов не мнёт.
import { Flight } from './flight.js';
import { GROUPS } from './soft.js';
const clamp = (v, a, b) => (v < a ? a : v > b ? b : v);
class Trick {
  constructor(v) { this.v = v; this.reset(); }
  reset() { this.t = 0; this.cd = 0; this.alt = 0; this.state = 'idle'; }
  ground(map, x, y, z) { return Flight.prototype.ground.call(this, map, x, y, z); }
  // Ускорение всего кузова (ax, ay, az) и вращение (e): сорванные детали не участвуют
  pull(ax, ay, az, e) { const v = this.v, B = v.soft, T = B.T, E = B.ext, p = v.pos; for (let i = 0; i < T.n; i++) { const g = T.G[i]; if (g > 1 && v.panels[GROUPS[g]].state === 2) continue; const k = i * 3, m = T.m[i]; let x = ax, y = ay, z = az; if (e) { const a = B.x[k] - p[0], b = B.x[k + 1] - p[1], c = B.x[k + 2] - p[2]; x += e[1] * c - e[2] * b; y += e[2] * a - e[0] * c; z += e[0] * b - e[1] * a; } E[k] += x * m; E[k + 1] += y * m; E[k + 2] += z * m; } }
}
export class Rocket extends Trick {
  kind = 'rocket'; label = 'Турбо';
  use() { const v = this.v; if (v.engine < 0.15) return 'Двигатель разбит: нужен ремонт'; if (this.cd > 0) return `Турбо остывает: ${Math.ceil(this.cd)} с`; this.t = 4; this.cd = 12; v.sleep = false; v.reverse = false; return 'ТУРБО!'; }
  get active() { return this.t > 0; }
  step(dt) { const v = this.v, R = v.R; this.cd = Math.max(0, this.cd - dt); this.t = Math.max(0, this.t - dt); if (v.input.brake > 0.1) this.t = 0; const F = this.t > 0 ? clamp((78 - v.fwd) * 0.6, 0, 13) * v.engine : 0; if (F) this.pull(R[2] * F, R[5] * F, R[8] * F); }
}
export class Frog extends Trick {
  kind = 'frog'; label = 'Прыжок';
  get active() { return this.state !== 'idle'; }
  get power() { let h = 0; for (const w of this.v.wheels) h += w.attached ? clamp(w.health, 0, 1) / 4 : 0; return h * (0.5 + 0.5 * this.v.engine); }
  use() { const v = this.v; if (this.active || v.air > 2 || v.R[4] < 0.6) return ''; if (this.power < 0.3) return 'Лапы сломаны: нужен ремонт'; this.state = 'push'; this.t = 0; this.up = 17 * Math.sqrt(this.power); this.go = clamp(24 - v.fwd, 0, 7); v.sleep = false; v.reverse = false; return 'Ква-а-а!'; }
  step(dt, map) {
    if (this.state === 'idle') return; this.v.sleep = false; const v = this.v, R = v.R, V = v.v, w = v.w, p = v.pos, g = 9.81; this.t += dt; this.alt = Math.max(0, p[1] - v.com[1] - this.ground(map, p[0], p[1], p[2]));
    if (this.state === 'push') { const A = 100, k = this.go * A / this.up, s = Math.sin(v.yaw), c = Math.cos(v.yaw); this.pull(s * k, A + g, c * k); if (V[1] >= this.up || this.t > 0.3) { this.state = 'air'; v.events.push({ type: 'hop' }); } return; }
    // В воздухе держится ровно и немного поворачивает; перед землёй лапы выпрямляются и гасят удар
    const e = [-R[7], 0, R[1]], al = [e[0] * 30 - w[0] * 9, (v.input.steer * 1.1 - w[1]) * 4, e[2] * 30 - w[2] * 9]; let a = 0; if (V[1] < -1 && this.alt < 3.5 && R[4] > 0.5) a = clamp((V[1] * V[1] - 1) / (2 * Math.max(0.04, this.alt - 0.06)), 0, 130) * Math.min(1, this.power * 1.3) + g; this.pull(0, a, 0, al);
    if (this.t > 7 || this.t > 0.5 && (v.air < 2 || (this.alt < 0.12 && Math.abs(V[1]) < 1.2))) { this.state = 'idle'; this.t = 0; v.events.push({ type: 'hopped' }); }
  }
}
