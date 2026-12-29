// Машина из кубиков: каждый кубик жёсткий и держится за ближайшие узлы каркаса. Когда узлы под ним разъехались
// или рядом пришёлся удар, кубик отщёлкивается и дальше летит сам по себе
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { layBricks, ST, BH } from '../data/bricks.js';
import { Debris } from '../physics/world.js';
import { GROUPS, matchRotation } from '../physics/soft.js';
const COL = { white: '#f4f3ee', dark: '#2b2e33', grey: '#8f959b', yellow: '#ffcf26', red: '#d3161b', clear: '#a9d8ef' }, M = new THREE.Matrix4(), Q = new THREE.Quaternion(), P = new THREE.Vector3(), ONE = new THREE.Vector3(1, 1, 1), ZERO = new THREE.Vector3(1e-5, 1e-5, 1e-5), C = new THREE.Color();
const geos = {}; function geo(w, l) { const k = w + 'x' + l; if (geos[k]) return geos[k]; const list = [new RoundedBoxGeometry(w * ST - 0.004, BH - 0.003, l * ST - 0.004, 1, 0.009)]; for (let a = 0; a < w; a++) for (let b = 0; b < l; b++) { const c = new THREE.CylinderGeometry(ST * 0.3, ST * 0.31, 0.036, 12, 1).toNonIndexed(); c.translate((a - (w - 1) / 2) * ST, BH / 2 + 0.016, (b - (l - 1) / 2) * ST); list.push(c); }
  let n = 0; const pl = list.map((g) => (g.index ? g.toNonIndexed() : g)); for (const g of pl) n += g.attributes.position.count; const p = new Float32Array(n * 3), m = new Float32Array(n * 3); let o = 0; for (const g of pl) { p.set(g.attributes.position.array, o); m.set(g.attributes.normal.array, o); o += g.attributes.position.array.length; } const G = new THREE.BufferGeometry(); G.setAttribute('position', new THREE.BufferAttribute(p, 3)); G.setAttribute('normal', new THREE.BufferAttribute(m, 3)); return (geos[k] = G); }
const plans = {};
function plan(v) { const id = v.spec.id; if (plans[id]) return plans[id]; const T = v.soft.T, r = T.rest, L = layBricks(v.spec); for (const b of L) { const g = Math.max(0, GROUPS.indexOf(b.part)); b.g = g; b.idx = T.groups[g].map((i) => [Math.hypot(r[i * 3] - b.p[0], r[i * 3 + 1] - b.p[1], r[i * 3 + 2] - b.p[2]), i]).sort((x, y) => x[0] - y[0]).slice(0, 7).map((q) => q[1]); b.pairs = []; for (let i = 0; i < 4; i++) for (let j = i + 1; j < 5; j++) if (b.idx[j] !== undefined) { const a = b.idx[i] * 3, c = b.idx[j] * 3; b.pairs.push([a, c, Math.hypot(r[a] - r[c], r[a + 1] - r[c + 1], r[a + 2] - r[c + 2])]); } b.h = Math.sin(b.p[0] * 91.7 + b.p[1] * 47.3 + b.p[2] * 73.1) * 0.5 + 0.5; } return (plans[id] = L); }
export class Bricks {
  constructor(scene, v, color) {
    this.scene = scene; this.v = v; this.root = new THREE.Group(); scene.add(this.root); this.list = plan(v).map((b) => ({ b, d: null, q: [0, 0, 0, 1] })); const by = {}; for (const o of this.list) (by[`${o.b.w}x${o.b.l}${o.b.col === 'clear' ? 'c' : ''}`] ||= []).push(o);
    this.mat = new THREE.MeshStandardMaterial({ roughness: 0.28, metalness: 0 }); this.clear = new THREE.MeshStandardMaterial({ roughness: 0.1, transparent: true, opacity: 0.55 });
    this.sets = Object.values(by).map((L) => { const { w, l, col } = L[0].b, c = col === 'clear', m = new THREE.InstancedMesh(geo(w, l), c ? this.clear : this.mat, L.length); m.castShadow = !c; m.receiveShadow = !c; m.frustumCulled = false; if (c) m.renderOrder = 2; L.forEach((o, i) => { o.m = m; o.i = i; }); this.root.add(m); return m; }); this.setColor(color); this.lost = 0; this.first = true;
  }
  setInside(on) { this.clear.opacity = on ? 0.16 : 0.55; }
  setColor(c) { for (const o of this.list) o.m.setColorAt(o.i, C.set(o.b.col === 'paint' ? c : COL[o.b.col]).multiplyScalar(0.94 + o.b.h * 0.12)); for (const m of this.sets) m.instanceColor.needsUpdate = true; }
  // Положение кубика по его узлам: мировые координаты и поворот
  pose(o) { const T = this.v.soft.T, f = matchRotation(o.b.idx, T.m, T.rest, this.v.soft.x, o.q, o.fresh ? 2 : 12, this.fr ||= {}); o.fresh = true; const [a, b, c] = o.b.p, R = f.R, u = a - f.r[0], w = b - f.r[1], z = c - f.r[2]; o.x = [R[0] * u + R[1] * w + R[2] * z + f.c[0], R[3] * u + R[4] * w + R[5] * z + f.c[1], R[6] * u + R[7] * w + R[8] * z + f.c[2]]; }
  pop(o, world, kick, from) { const v = this.v, V = v.soft.v; let a = 0, b = 0, c = 0; for (const i of o.b.idx) { a += V[i * 3]; b += V[i * 3 + 1]; c += V[i * 3 + 2]; } const n = o.b.idx.length, r = () => Math.random() - 0.5, e = from ? o.x.map((q, i) => q - from[i]) : [0, 1, 0], l = Math.hypot(...e) + 0.2, w = o.b.w * ST / 2, h = o.b.l * ST / 2; o.d = new Debris([...o.x], [...o.q], [a / n * 0.8 + e[0] / l * kick + r() * 2, b / n * 0.8 + Math.abs(e[1] / l) * kick * 0.6 + 1 + Math.random() * 2.2, c / n * 0.8 + e[2] / l * kick + r() * 2], [r() * 16, r() * 16, r() * 16], [w, BH / 2, h], 0.35 * o.b.w * o.b.l, 'brick'); world.debris.push(o.d); this.lost++; }
  // Удар: чем он сильнее, тем дальше от места удара отщёлкиваются кубики
  hit(e, world) { if (e.speed < 2.5) return; const R = Math.min(4.2, (e.speed - 1.5) * 0.14); let k = 0; for (const o of this.list) if (!o.d && o.x) { const d = Math.hypot(o.x[0] - e.pos[0], o.x[1] - e.pos[1], o.x[2] - e.pos[2]); if (d < R * (0.55 + o.b.h * 0.6)) { this.pop(o, world, Math.min(7, e.speed * 0.28) * (1 - d / R * 0.5), e.pos); k++; } } return k; }
  update(world) {
    const v = this.v, x = v.soft.x, still = v.sleep || v.rail; if (still && !this.first && this.calm) { return; } this.calm = still; const loose = world && v.soft.plastic > 0;
    for (const o of this.list) { if (o.d) { P.set(...o.d.pos); Q.set(...o.d.q); o.m.setMatrixAt(o.i, M.compose(P, Q, ONE)); continue; } this.pose(o); if (loose) { let s = 0; for (const [a, c, L] of o.b.pairs) s = Math.max(s, Math.abs(Math.hypot(x[a] - x[c], x[a + 1] - x[c + 1], x[a + 2] - x[c + 2]) - L)); if (s > 0.05 + o.b.h * 0.07) this.pop(o, world, 1.5, v.pos); } P.set(...o.x); Q.set(...o.q); o.m.setMatrixAt(o.i, M.compose(P, Q, ONE)); }
    for (const m of this.sets) m.instanceMatrix.needsUpdate = true; this.first = false;
  }
  restore(world) { for (const o of this.list) { if (o.d && world) { const i = world.debris.indexOf(o.d); if (i >= 0) world.debris.splice(i, 1); } o.d = null; o.fresh = false; o.q = [0, 0, 0, 1]; } this.lost = 0; this.calm = false; }
  dispose(world) { this.restore(world); this.scene.remove(this.root); for (const m of this.sets) m.dispose(); this.mat.dispose(); this.clear.dispose(); }
}
