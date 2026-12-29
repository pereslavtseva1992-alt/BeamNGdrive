import * as THREE from 'three';
import { probe } from '../physics/world.js';
import { seatOf } from './carbody.js';
const V = new THREE.Vector3(), W = new THREE.Vector3(), o = { n: [0, 0, 0] };
export const LOOK_BACK = 3; // через сколько секунд после отпускания камера возвращается
export class Cam {
  constructor() { this.c = new THREE.PerspectiveCamera(62, 1.8, 0.1, 2400); this.mode = 0; this.yaw = 0; this.look = { yaw: 0, pitch: 0, zoom: 1, t: 0, held: false, on: false }; this.shake = 0; this.dist = 6; }
  // Осмотр пальцем: поворот прибавляется к обычной камере; пока палец на экране, отсчёт до возврата не идёт
  turn(dx, dy) { const o = this.look; o.yaw -= dx * 0.008; o.pitch += dy * 0.006; o.on = true; o.t = LOOK_BACK; }
  zoom(k) { const o = this.look; o.zoom = Math.max(0.45, Math.min(3.5, o.zoom * k)); o.on = true; o.t = LOOK_BACK; }
  hold(on) { this.look.held = on; if (this.look.on) this.look.t = LOOK_BACK; }
  relax(dt) { const o = this.look; if (!o.on || o.held) return; if (o.t > 0) { o.t -= dt; return; } const k = Math.exp(-dt * 4.5); o.yaw = Math.atan2(Math.sin(o.yaw), Math.cos(o.yaw)) * k; o.pitch *= k; o.zoom = 1 + (o.zoom - 1) * k; if (Math.abs(o.yaw) + Math.abs(o.pitch) + Math.abs(o.zoom - 1) < 0.012) this.drop(); }
  drop() { Object.assign(this.look, { yaw: 0, pitch: 0, zoom: 1, t: 0, held: false, on: false }); }
  get hood() { return this.mode === 2 && !this.look.on; }
  get cabin() { return this.mode === 1; }
  snap(v) { this.drop(); this.yaw = v.yaw; this.y = null; this.dist = 6; }
  block(world, from, dx, dy, dz, len) { const near = world.nearOf([from.x, from.y, from.z], len + 1); for (let t = 0.6; t < len; t += 0.25) { const x = from.x + dx * t, y = from.y + dy * t, z = from.z + dz * t; if (probe(world.map, near, x, y, z, o) || world.map.height(x, z) > y - 0.25) return Math.max(0.9, t - 0.35); } return len; }
  update(v, world, dt) {
    this.relax(dt);
    const c = this.c, L = v.shape.L, H = v.shape.H, P = v.toWorld(0, H * 0.6, 0, [0, 0, 0]); this.shake *= Math.exp(-dt * 6);
    if (this.cabin) { // глаза водителя; пальцем можно повернуть голову
      if (this.seatId !== v.spec.id) { this.seatId = v.spec.id; this.eye = seatOf(v.spec).eye; } const o = this.look, e = this.eye, R = v.R; o.pitch = Math.max(-0.7, Math.min(0.9, o.pitch)); const a = -o.yaw, p = -0.1 - o.pitch, d = [Math.sin(-a) * Math.cos(p), Math.sin(p), Math.cos(a) * Math.cos(p)], q = v.toWorld(e[0], e[1], e[2], [0, 0, 0]), t = v.toWorld(e[0] + d[0], e[1] + d[1], e[2] + d[2], [0, 0, 0]), s = this.shake * 0.12; c.position.set(q[0] + (Math.random() - 0.5) * s, q[1] + (Math.random() - 0.5) * s, q[2]); c.up.set(R[1], R[4], R[7]); c.lookAt(...t); this.yaw = v.yaw; this.y = null; this.fov(74 / Math.sqrt(o.zoom), dt); return; }
    if (this.hood) { const S = v.shape, z = v.spec.cab[0] + 0.05, q = v.toWorld(0, S.shoulder(z) + 0.36, z, [0, 0, 0]), t = v.toWorld(0, S.shoulder(z) + 0.28, z + 10, [0, 0, 0]), u = v.R; c.position.set(...q); c.up.set(u[1], u[4], u[7]); c.lookAt(...t); this.fov(72, dt); return; }
    // Камера следует за вектором скорости, а не вращает машину
    const sp = Math.hypot(v.v[0], v.v[2]); let ty = v.yaw; if (sp > 3 && v.fwd > 1) { const vy = Math.atan2(v.v[0], v.v[2]); let d = vy - ty; d = Math.atan2(Math.sin(d), Math.cos(d)); ty += Math.max(-1.1, Math.min(1.1, d)) * 0.62 * Math.min(1, (sp - 3) / 6); } else if (v.fwd < -3) ty += 0; let d = ty - this.yaw; d = Math.atan2(Math.sin(d), Math.cos(d)); this.yaw += d * (1 - Math.exp(-dt * 5));
    const far = this.mode === 3; const want = (L * 0.92 + 1.7 + Math.min(1.6, sp * 0.03)) * (far ? 1.7 : 1), h = (H * 0.75 + 0.55) * (far ? 2 : 1); this.y = this.y == null ? P[1] : this.y + (P[1] - this.y) * (1 - Math.exp(-dt * 12)); V.set(P[0], this.y + 0.25, P[2]); W.set(-Math.sin(this.yaw) * want, h, -Math.cos(this.yaw) * want); let l = W.length(); W.divideScalar(l); const o = this.look; let ahead = 1;
    if (o.on) { const p0 = Math.asin(W.y), p = Math.max(-0.12, Math.min(1.45, p0 + o.pitch)), a = Math.atan2(W.x, W.z) + o.yaw; o.pitch = p - p0; W.set(Math.sin(a) * Math.cos(p), Math.sin(p), Math.cos(a) * Math.cos(p)); l *= o.zoom; ahead = Math.max(0, 1 - (Math.abs(Math.sin(o.yaw / 2)) + Math.abs(o.pitch)) * 2.5); }
     const b = this.block(world, V, W.x, W.y, W.z, l); this.dist = b < this.dist ? b : this.dist + (b - this.dist) * (1 - Math.exp(-dt * (o.on ? 9 : 3))); const s = this.shake; c.position.copy(V).addScaledVector(W, this.dist); c.position.x += (Math.random() - 0.5) * s; c.position.y += (Math.random() - 0.5) * s; const g = world.map.height(c.position.x, c.position.z) + 0.35; if (c.position.y < g) c.position.y = g; c.up.set(0, 1, 0); c.lookAt(P[0] + Math.sin(this.yaw) * 2.2 * ahead, this.y + 0.15, P[2] + Math.cos(this.yaw) * 2.2 * ahead); this.fov(60 + Math.min(14, sp * 0.24), dt);
  }
  fov(f, dt) { this.c.fov += (f - this.c.fov) * Math.min(1, dt * 5); this.c.updateProjectionMatrix(); }
}
