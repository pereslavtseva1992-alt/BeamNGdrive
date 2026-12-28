import * as THREE from 'three';
import { probe } from '../physics/world.js';
const V = new THREE.Vector3(), W = new THREE.Vector3(), o = { n: [0, 0, 0] };
export class Cam {
  constructor() { this.c = new THREE.PerspectiveCamera(62, 1.8, 0.1, 2400); this.mode = 0; this.yaw = 0; this.orb = { yaw: 0.7, pitch: 0.35, dist: 7 }; this.shake = 0; this.dist = 6; }
  snap(v) { this.yaw = v.yaw; this.y = null; this.dist = 6; }
  block(world, from, dx, dy, dz, len) { const near = world.nearOf([from.x, from.y, from.z], len + 1); for (let t = 0.6; t < len; t += 0.25) { const x = from.x + dx * t, y = from.y + dy * t, z = from.z + dz * t; if (probe(world.map, near, x, y, z, o) || world.map.height(x, z) > y - 0.25) return Math.max(0.9, t - 0.35); } return len; }
  update(v, world, dt, free) {
    const c = this.c, L = v.shape.L, H = v.shape.H, P = v.toWorld(0, H * 0.6, 0, [0, 0, 0]); this.shake *= Math.exp(-dt * 6);
    if (free) { const { yaw, pitch, dist } = this.orb, dx = Math.sin(yaw) * Math.cos(pitch), dy = Math.sin(pitch), dz = Math.cos(yaw) * Math.cos(pitch); V.set(P[0], P[1], P[2]); const d = this.block(world, V, dx, dy, dz, dist); c.position.set(V.x + dx * d, Math.max(world.map.height(V.x + dx * d, V.z + dz * d) + 0.25, V.y + dy * d), V.z + dz * d); c.up.set(0, 1, 0); c.lookAt(V); this.fov(56, dt); return; }
    if (this.mode === 1) { const S = v.shape, z = v.spec.cab[0] + 0.05, q = v.toWorld(0, S.shoulder(z) + 0.36, z, [0, 0, 0]), t = v.toWorld(0, S.shoulder(z) + 0.28, z + 10, [0, 0, 0]), u = v.R; c.position.set(...q); c.up.set(u[1], u[4], u[7]); c.lookAt(...t); this.fov(72, dt); return; }
    // Камера следует за вектором скорости, а не вращает машину
    const sp = Math.hypot(v.v[0], v.v[2]); let ty = v.yaw; if (sp > 3 && v.fwd > 1) { const vy = Math.atan2(v.v[0], v.v[2]); let d = vy - ty; d = Math.atan2(Math.sin(d), Math.cos(d)); ty += Math.max(-1.1, Math.min(1.1, d)) * 0.62 * Math.min(1, (sp - 3) / 6); } else if (v.fwd < -3) ty += 0; let d = ty - this.yaw; d = Math.atan2(Math.sin(d), Math.cos(d)); this.yaw += d * (1 - Math.exp(-dt * 5));
    const far = this.mode === 2; const want = (L * 0.92 + 1.7 + Math.min(1.6, sp * 0.03)) * (far ? 1.7 : 1), h = (H * 0.75 + 0.55) * (far ? 2 : 1); this.y = this.y == null ? P[1] : this.y + (P[1] - this.y) * (1 - Math.exp(-dt * 12)); V.set(P[0], this.y + 0.25, P[2]); W.set(-Math.sin(this.yaw) * want, h, -Math.cos(this.yaw) * want); const l = W.length(); W.divideScalar(l); const b = this.block(world, V, W.x, W.y, W.z, l); this.dist = b < this.dist ? b : this.dist + (b - this.dist) * (1 - Math.exp(-dt * 3)); const s = this.shake; c.position.copy(V).addScaledVector(W, this.dist); c.position.x += (Math.random() - 0.5) * s; c.position.y += (Math.random() - 0.5) * s; const g = world.map.height(c.position.x, c.position.z) + 0.35; if (c.position.y < g) c.position.y = g; c.up.set(0, 1, 0); c.lookAt(P[0] + Math.sin(this.yaw) * 2.2, this.y + 0.15, P[2] + Math.cos(this.yaw) * 2.2); this.fov(60 + Math.min(14, sp * 0.24), dt);
  }
  fov(f, dt) { this.c.fov += (f - this.c.fov) * Math.min(1, dt * 5); this.c.updateProjectionMatrix(); }
}
