// Салон для вида от водителя. Вид салона и цвета — в data/salon.js: панель, живые приборы, экран, двери, кресла и зеркало с отражением
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { makeShape } from '../data/shape.js';
import { salonOf } from '../data/salon.js';
import { seatOf } from './carbody.js';
import { GAUGE, wide, aux } from './gauges.js';
const PI = Math.PI, lerp = (a, b, t) => a + (b - a) * t, lin = (h) => new THREE.Color(h).toArray(), dim = (c, k) => c.map((x) => Math.min(1, x * k));
const BLACK = [0.012, 0.012, 0.014], METAL = [0.5, 0.51, 0.53], DARK = [0.03, 0.031, 0.034];
// Склейка с развёрткой по направлению грани (метры), чтобы дерево, карбон и кожа ложились ровно
function merge(list) { const P = [], C = [], N = [], U = []; for (const [g0, c] of list) { const g = g0.index ? g0.toNonIndexed() : g0, p = g.attributes.position, n = g.attributes.normal; for (let i = 0; i < p.count; i += 3) { let a = 0, b = 0, d = 0; for (let k = i; k < i + 3; k++) { a += Math.abs(n.getX(k)); b += Math.abs(n.getY(k)); d += Math.abs(n.getZ(k)); } for (let k = i; k < i + 3; k++) { const x = p.getX(k), y = p.getY(k), z = p.getZ(k); P.push(x, y, z); N.push(n.getX(k), n.getY(k), n.getZ(k)); C.push(...c); a > b && a > d ? U.push(z, y) : b > d ? U.push(x, z) : U.push(x, y); } } g0.dispose(); } const G = new THREE.BufferGeometry(), F = (a, k) => new THREE.Float32BufferAttribute(a, k); G.setAttribute('position', F(P, 3)); G.setAttribute('normal', F(N, 3)); G.setAttribute('color', F(C, 3)); G.setAttribute('uv', F(U, 2)); return G; }
const rb = (w, h, d, x, y, z, rx = 0, r = 0.02) => new RoundedBoxGeometry(w, h, d, 2, Math.min(r, w / 2.1, h / 2.1, d / 2.1)).rotateX(rx).translate(x, y, z), bx = (w, h, d, x, y, z, rx = 0) => new THREE.BoxGeometry(w, h, d).rotateX(rx).translate(x, y, z);
const cyl = (r0, r1, h, x, y, z, rx = 0, n = 20) => new THREE.CylinderGeometry(r0, r1, h, n).rotateX(rx).translate(x, y, z), ring = (R, r, x, y, z, rx = 0) => new THREE.TorusGeometry(R, r, 8, 36).rotateX(rx).translate(x, y, z);
const bar = (a, b, r) => { const A = new THREE.Vector3(...a), d = new THREE.Vector3(...b).sub(A), g = new THREE.CylinderGeometry(r, r, d.length(), 12); g.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.clone().normalize())); return g.translate(A.x + d.x / 2, A.y + d.y / 2, A.z + d.z / 2); };
// Поверхность по сетке точек f(доля поперёк, номер ряда j0…j1)
function sheet(nu, j0, j1, f) { const P = [], I = [], m = j1 - j0; for (let i = 0; i <= nu; i++) for (let j = j0; j <= j1; j++) P.push(...f(i / nu, j)); for (let i = 0; i < nu; i++) for (let j = 0; j < m; j++) { const a = i * (m + 1) + j; I.push(a, a + 1, a + m + 2, a, a + m + 2, a + m + 1); } const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setIndex(I); g.computeVertexNormals(); return g; }
// Рисованные материалы
const TEX = {}; function tex(kind) {
  if (TEX[kind]) return TEX[kind]; const c = document.createElement('canvas'), n = (c.width = c.height = 128), g = c.getContext('2d'); let rep = 8, s = 7; const rnd = () => (s = (s * 16807) % 2147483647) / 2147483647;
  if (kind === 'carbon') { const q = 16; for (let y = 0; y < 8; y++) for (let x = 0; x < 8; x++) { const h = (x + y) % 4 < 2, l = g.createLinearGradient(x * q, y * q, x * q + (h ? q : 0), y * q + (h ? 0 : q)); l.addColorStop(0, h ? '#8a8a8a' : '#4a4a4a'); l.addColorStop(0.5, h ? '#e0e0e0' : '#6e6e6e'); l.addColorStop(1, h ? '#8a8a8a' : '#4a4a4a'); g.fillStyle = l; g.fillRect(x * q, y * q, q, q); } rep = 22; }
  else if (kind === 'wood') { g.fillStyle = '#d8d8d8'; g.fillRect(0, 0, n, n); for (let i = 0; i < 70; i++) { const y = rnd() * n, a = 1 + Math.floor(rnd() * 2); g.strokeStyle = `rgba(${rnd() < 0.7 ? '40,20,8' : '255,240,215'},${0.12 + rnd() * 0.3})`; g.lineWidth = 0.5 + rnd() * 2; for (const o of [-n, 0, n]) { g.beginPath(); for (let x = 0; x <= n; x += 8) g.lineTo(x, y + o + Math.sin(x / n * PI * 2 * a + i) * 3); g.stroke(); } } rep = 5; }
  else if (kind === 'brushed') { g.fillStyle = '#d0d0d0'; g.fillRect(0, 0, n, n); for (let i = 0; i < 260; i++) { g.fillStyle = `rgba(${rnd() < 0.5 ? '0,0,0' : '255,255,255'},${rnd() * 0.16})`; g.fillRect(0, rnd() * n, n, 1); } rep = 7; }
  else { g.fillStyle = '#ececec'; g.fillRect(0, 0, n, n); for (let i = 0; i < 1100; i++) { const x = rnd() * n, y = rnd() * n, r = 2 + rnd() * 3; g.strokeStyle = `rgba(0,0,0,${0.03 + rnd() * 0.05})`; for (const a of [-n, 0, n]) for (const b of [-n, 0, n]) { if (x + a < -6 || x + a > n + 6 || y + b < -6 || y + b > n + 6) continue; g.beginPath(); g.arc(x + a, y + b, r, 0, 7); g.stroke(); } } rep = 14; }
  const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(rep, rep); t.anisotropy = 4; t.colorSpace = THREE.SRGBColorSpace; return (TEX[kind] = t);
}
// Сечения панели: [доля пути от стекла к водителю или сдвиг от передней грани, высота]
const DASH = {
  soft: [[0.08, -0.035], [0.49, 0.004], [0.82, 0.004], [0.95, -0.012], [null, -0.04, 0.004], [null, -0.1, 0], [null, -0.125, 0.03], [null, -0.2, 0.025], [null, -0.3, 0.06], [null, -0.42, 0.2]],
  wedge: [[0.08, -0.035], [0.45, -0.004], [0.8, 0.004], [0.96, -0.006], [null, -0.02, -0.006], [null, -0.075, 0.035], [null, -0.082, 0.02], [null, -0.19, 0.06], [null, -0.3, 0.1], [null, -0.42, 0.22]],
  panel: [[0.08, -0.03], [0.5, 0], [0.85, 0], [0.97, -0.002], [null, -0.012, 0], [null, -0.15, 0.03], [null, -0.215, 0.045], [null, -0.225, 0.06], [null, -0.23, 0.12], [null, -0.24, 0.2]],
  flat: [[0.08, -0.03], [0.5, 0.004], [0.9, 0.004], [0.99, -0.004], [null, -0.03, -0.008], [null, -0.155, -0.008], [null, -0.175, 0.006], [null, -0.2, 0.05], [null, -0.27, 0.12], [null, -0.36, 0.22]],
  upright: [[0.08, -0.03], [0.5, 0], [0.86, 0], [0.98, -0.008], [null, -0.035, -0.006], [null, -0.16, -0.006], [null, -0.18, 0.012], [null, -0.29, 0.012], [null, -0.32, 0.04], [null, -0.44, 0.2]],
  slim: [[0.08, -0.035], [0.5, -0.006], [0.85, -0.008], [0.97, -0.018], [null, -0.03, -0.004], [null, -0.062, 0], [null, -0.074, 0.02], [null, -0.09, 0.09], [null, -0.14, 0.16], [null, -0.24, 0.24]],
};
export class Cockpit {
  constructor(v, mapCanvas) {
    const s = v.spec, T = (this.T = salonOf(s)), S = makeShape(s), [c0, c1, c2, c3] = s.cab, k = seatOf(s), sh = S.shoulder(c0), iw = S.hw - 0.1, G = (this.root = new THREE.Group()), soft = [], metal = [], trim = [], gloss = [], glow = [], brick = T.dash === 'brick';
    const M = lin(T.main), SE = lin(T.seat), TR = lin(T.trim), AC = lin(T.acc), LOW = dim(M, 0.55); this.v = v; this.own = []; this.t = 0; this.map = mapCanvas; this.live = [];
    const dz = brick ? k.z + 0.075 : k.dz, cd = c0 - dz, gy = brick ? k.y + 0.12 : sh + 0.035;
    const plane = (w, h, x, y, z, rx, px, py, draw, clear) => { const c = document.createElement('canvas'); c.width = px; c.height = py; const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map: t, transparent: !!clear, alphaTest: clear ? 0.4 : 0 })); m.rotation.set(-rx, PI, 0, 'YXZ'); m.position.set(x, y, z); G.add(m); this.own.push(m.material, m.geometry, t); const g = c.getContext('2d'); this.live.push(() => { draw(g); t.needsUpdate = true; }); };
    if (brick) this.bricks(k, S, s, dz, gloss, AC); else {
      const prof = DASH[T.dash].map(([f, y, o]) => [f === null ? dz + o : c0 - cd * f, y]), w = Math.min(iw, S.halfW(c0 - 0.2) - 0.05), bend = (u) => 0.05 * u * u, at = (t, j) => { const u = t * 2 - 1, [z, y] = prof[j]; return [u * w, sh + y - 0.012 * u * u, z + (j > 2 ? bend(u) : 0)]; };
      const zf = (y) => { for (let j = 4; j < 9; j++) if (y <= prof[j][1] && y >= prof[j + 1][1]) return lerp(prof[j][0], prof[j + 1][0], (prof[j][1] - y) / (prof[j][1] - prof[j + 1][1])); return dz; };
      // Накладка на панель, повторяющая её изгиб
      const band = (y0, y1, out, u0 = -1, u1 = 1) => sheet(20, 0, 1, (t, j) => { const u = lerp(u0, u1, t), y = j ? y1 : y0; return [u * w, sh + y - 0.012 * u * u, zf(y) + bend(u) - out]; });
      soft.push([sheet(20, 0, 5, at), M], [sheet(20, 5, 9, at), LOW]);
      const FACE = { soft: [-0.052, -0.098], wedge: [-0.024, -0.07], panel: [-0.016, -0.148], flat: [-0.034, -0.152], upright: [-0.04, -0.155], slim: [-0.032, -0.06] }[T.dash]; trim.push([band(FACE[0], FACE[1], 0.004), TR]);
      if (T.dash !== 'panel') metal.push([band(FACE[1] - 0.002, FACE[1] - 0.01, 0.006), T.kind === 'super' ? AC : METAL]);
      if (T.glow) glow.push([band(FACE[1] - 0.012, FACE[1] - 0.019, 0.007), AC]);
      // Строчка по краю панели
      if (T.dash !== 'panel') for (let i = 0; i < 90; i++) { const u = i / 89 * 1.94 - 0.97; soft.push([bx(w * 0.013, 0.0022, 0.0022, u * w, sh + prof[3][1] - 0.012 * u * u + 0.0065, prof[3][0] + bend(u) + 0.012), AC]); }
      const fx = (x) => bend(x / w), X = [k.x + 0.29, 0.31, -0.02, -k.x - 0.26].filter((x, i) => (i === 0 || i === 3) && Math.abs(x) < iw - 0.09), fy2 = (FACE[0] + FACE[1]) / 2;
      // Дефлекторы
      for (const x of T.vents === 'round' ? [...X, -k.x + 0.02] : X) { const y = sh + fy2, z = zf(fy2) + fx(x);
        if (T.vents === 'slat') { gloss.push([rb(0.13, 0.066, 0.02, x, y, z + 0.004, 0, 0.012), DARK]); for (let i = -1; i <= 1; i++) metal.push([rb(0.112, 0.005, 0.024, x, y + i * 0.017, z - 0.002, 0.4, 0.002), dim(METAL, 0.45)]); }
        else if (T.vents === 'round') { gloss.push([cyl(0.04, 0.04, 0.02, x, y, z, PI / 2, 28), BLACK]); metal.push([ring(0.042, 0.006, x, y, z - 0.01), METAL]); for (let i = -1; i <= 1; i++) metal.push([bx(0.07 - Math.abs(i) * 0.012, 0.004, 0.014, x, y + i * 0.02, z - 0.008), METAL]); }
        else if (T.vents === 'hex') { gloss.push([cyl(0.045, 0.052, 0.03, x, y - 0.004, z - 0.004, PI / 2, 6), BLACK]); metal.push([new THREE.TorusGeometry(0.047, 0.004, 6, 6).rotateZ(PI / 6).translate(x, y - 0.004, z - 0.018), AC]); for (let i = -1; i <= 1; i++) metal.push([bx(0.064, 0.004, 0.01, x, y - 0.004 + i * 0.018, z - 0.016), dim(METAL, 0.5)]); }
        else if (T.vents === 'big') { gloss.push([rb(0.13, 0.105, 0.04, x, y, z - 0.004, 0, 0.01), DARK]); for (let i = -1; i <= 1; i++) gloss.push([rb(0.108, 0.012, 0.03, x, y + i * 0.028, z - 0.016, 0.3, 0.003), dim(METAL, 0.25)]); metal.push([rb(0.02, 0.03, 0.012, x, y, z - 0.034, 0, 0.004), AC]); } }
      if (T.vents === 'line') gloss.push([band(-0.036, -0.046, 0.007, -0.97, 0.97), BLACK]);
      // Козырёк приборов
      if (T.gauge === 'retro') { for (const g of [1, -1]) { const x = k.x + g * 0.0928; soft.push([cyl(0.077, 0.082, 0.1, x, gy + 0.012, dz + 0.05, PI / 2, 32), M]); metal.push([ring(0.07, 0.0065, x, gy + 0.018, dz - 0.012, -0.18), METAL]); } }
      else if (T.gauge === 'slim') gloss.push([rb(0.35, 0.115, 0.012, k.x, gy + 0.033, dz - 0.002, 0.18, 0.02), BLACK], [bx(0.06, 0.08, 0.02, k.x, sh + 0.005, dz + 0.02), DARK]);
      else if (T.gauge === 'race') { gloss.push([rb(0.32, 0.158, 0.03, k.x, gy + 0.016, dz + 0.008, 0.18, 0.012), DARK]); for (const a of [-1, 1]) for (const b of [-1, 1]) metal.push([cyl(0.005, 0.005, 0.006, k.x + a * 0.151, gy + 0.018 + b * 0.069, dz - 0.012 + b * 0.012, PI / 2 + 0.18, 6), METAL]); }
      else { const bw = T.gauge === 'jeep' ? 0.36 : 0.35; gloss.push([rb(bw, 0.16, 0.02, k.x, gy + 0.016, dz + 0.004, 0.18, 0.02), BLACK]); if (T.gauge === 'jeep') soft.push([rb(0.4, 0.022, 0.13, k.x, gy + 0.105, dz + 0.02, 0.05, 0.01), M], [rb(0.022, 0.17, 0.12, k.x + 0.189, gy + 0.02, dz + 0.03, 0, 0.01), M], [rb(0.022, 0.17, 0.12, k.x - 0.189, gy + 0.02, dz + 0.03, 0, 0.01), M]); else { const g = new THREE.CylinderGeometry(0.19, 0.2, 0.15, 24, 1, true, -PI / 2, PI).rotateX(PI / 2).scale(1, 0.55, 1).translate(k.x, gy - 0.02, dz + 0.055); g.computeVertexNormals(); soft.push([g, M], [new THREE.TorusGeometry(0.19, 0.012, 8, 24, PI).scale(1, 0.55, 1).translate(k.x, gy - 0.02, dz - 0.02), T.kind === 'super' ? AC : dim(M, 1.5)]); } }
      this.middle(T, s, k, sh, dz, zf, { soft, metal, trim, gloss, glow }, { M, LOW, SE, TR, AC });
      // Обшивка дверей повторяет изгиб кузова
      const z0 = c0 - 0.06, z1 = c3 + 0.1, P = [[0.03, 0.012], [0.075, 0.012], [0.1, -0.03], [0.105, -0.17], [0.075, -0.2], [0.09, -0.36], [0.12, -0.5]]; for (const g of [1, -1]) {
        const f = (t, j) => { const z = lerp(z0, z1, t), [a, y] = P[j]; return [g * (Math.min(S.halfW(z), S.hw) - s.tumble - a), Math.max(s.gc + 0.05, S.shoulder(z) + y), z]; }, xd = (z, a) => g * (Math.min(S.halfW(z), S.hw) - s.tumble - a), race = T.kind === 'race';
        soft.push([sheet(14, 0, 2, f), M], [sheet(14, 4, 6, f), LOW]); (race ? trim : soft).push([sheet(14, 2, 4, f), race ? TR : SE]); const ez = k.eye[2]; if (race) gloss.push([bar([xd(ez + 0.45, 0.125), S.shoulder(ez) - 0.1, ez + 0.45], [xd(ez + 0.2, 0.125), S.shoulder(ez) - 0.1, ez + 0.2], 0.012), AC]); else { soft.push([rb(0.07, 0.045, 0.46, xd(ez, 0.125), S.shoulder(ez) - 0.2, ez + 0.14, 0, 0.018), M]); const hz = Math.min(c0 - 0.6, ez + 0.35); metal.push([rb(0.012, 0.022, 0.12, xd(hz, 0.115), S.shoulder(hz) - 0.075, hz, 0, 0.005), METAL]); for (let i = 0; i < 3; i++) gloss.push([rb(0.02, 0.008, 0.022, xd(ez, 0.13), S.shoulder(ez) - 0.176, ez + 0.2 + i * 0.03, 0, 0.003), BLACK]); }
        if (T.glow) glow.push([sheet(14, 0, 1, (t, j) => { const z = lerp(z0 - 0.05, z1, t); return [xd(z, 0.102), S.shoulder(z) - 0.034 - j * 0.006, z]; }), AC]);
        if (T.vents !== 'line' && !race) gloss.push([cyl(0.055, 0.055, 0.01, 0, 0, 0, 0, 24).rotateZ(PI / 2).translate(xd(c0 - 0.38, 0.098), S.shoulder(c0 - 0.38) - 0.36, c0 - 0.38), DARK]);
      }
      this.seats(T, s, S, k, soft, metal, gloss, { M, SE, AC, LOW });
      if (!s.open && T.kind !== 'race') for (const g of [1, -1]) soft.push([rb(0.36, 0.014, 0.13, g * 0.29, S.H - 0.075, c1 - 0.07, 0.12, 0.006), dim(lin(T.liner), 1.2)]);
      // Дуги каркаса вдоль стоек
      if (T.bars) for (const g of [1, -1]) gloss.push([bar([g * (S.hw * s.roofW - 0.07), S.H - 0.05, c1 - 0.03], [g * (Math.min(S.halfW(c0), S.hw) - s.tumble - 0.12), sh - 0.06, c0 - 0.14], 0.019), AC]);
      if (T.bars) gloss.push([bar([-(S.hw * s.roofW - 0.06), S.H - 0.05, c1 - 0.03], [S.hw * s.roofW - 0.06, S.H - 0.05, c1 - 0.03], 0.019), AC]);
      if (T.handle) { const x = -k.x, y = sh - 0.098, z = zf(-0.1) - 0.045; gloss.push([bar([x - 0.13, y, z], [x + 0.13, y, z], 0.014), DARK]); for (const g of [-1, 1]) metal.push([bar([x + g * 0.125, y, z], [x + g * 0.125, y, z + 0.06], 0.012), METAL]); }
    }
    // Приборы
    this.max = Math.ceil(v.vtop * 3.6 / 40) * 40 + 20; const slim = T.gauge === 'slim', gw = slim ? 0.32 : T.gauge === 'race' ? 0.29 : 0.33; plane(gw, slim ? 0.1 : gw * 224 / 512, k.x, gy + (slim ? 0.035 : 0.018), dz - (T.gauge === 'race' ? 0.0085 : 0.0125), 0.18, 512, 224, (g) => GAUGE[T.gauge](g, v, this.max, T.acc), T.gauge === 'retro'); if (brick) gloss.push([rb(0.35, 0.17, 0.03, k.x, gy + 0.016, dz + 0.007, 0.18, 0.008), AC]);
    // Экран
    if (T.screen === 'square' || (T.screen === 'gps' && mapCanvas)) { const w = T.screen === 'gps' ? 0.13 : 0.17, y = sh + (T.screen === 'gps' ? 0.045 : -0.02), z = dz - 0.042; plane(w, w, 0, y, z, 0.12, 256, 256, (g) => mapCanvas && g.drawImage(mapCanvas, 0, 0, 256, 256)); gloss.push([rb(w + 0.026, w + 0.026, 0.022, 0, y, z + 0.0135, 0.12, 0.01), BLACK]); if (T.screen === 'gps') metal.push([cyl(0.007, 0.007, 0.08, 0, sh - 0.03, z + 0.04, 0.4), METAL]); }
    else if (T.screen === 'wide') { const w = 0.29, h = w * 256 / 448, y = sh + (T.kind === 'ev' ? -0.015 : 0.0), z = dz - 0.05, x = -0.03; plane(w, h, x, y, z, 0.12, 448, 256, (g) => wide(g, v, mapCanvas, T.acc)); gloss.push([rb(w + 0.02, h + 0.02, 0.014, x, y, z + 0.0095, 0.12, 0.006), BLACK]); }
    else if (T.screen === 'aux') { const w = 0.27, h = w * 150 / 448, y = sh - 0.094, z = dz - 0.02; for (const i of [-1, 0, 1]) metal.push([ring(68 / 448 * w + 0.002, 0.004, i * 149 / 448 * w, y, z), METAL]); plane(w, h, 0, y, z - 0.001, 0, 448, 150, (g) => aux(g, v), true); }
    // Зеркало: отражение рисуется отдельной камерой назад
    const mz = brick ? k.eye[2] + 0.42 : Math.max(k.eye[2] + 0.42, lerp(c1, c0, 0.22)), my = Math.min(S.H - 0.1, k.eye[1] + 0.13), mx = brick ? -0.02 : 0; this.rt = new THREE.WebGLRenderTarget(360, 110, { samples: 0 }); this.rt.texture.wrapS = THREE.RepeatWrapping; this.rt.texture.repeat.x = -1; this.rt.texture.offset.x = 1; const m = new THREE.Mesh(new THREE.PlaneGeometry(0.215, 0.062), new THREE.MeshBasicMaterial({ map: this.rt.texture, color: 0xdde3e6 })), a = Math.atan2(k.eye[0] - mx, mz - k.eye[2]) * 0.6; m.rotation.set(0.1, PI - a, 0, 'YXZ'); m.position.set(mx + Math.sin(a) * 0.014, my, mz - 0.0145 * Math.cos(a)); G.add(m); this.own.push(m.material, m.geometry, this.rt); gloss.push([rb(0.235, 0.078, 0.026, 0, 0, 0, 0, T.kind === 'race' ? 0.004 : 0.03).rotateY(-a).translate(mx, my, mz), T.kind === 'retro' ? METAL : BLACK], [rb(0.014, 0.08, 0.014, mx, my + 0.055, mz + 0.02, 0.4, 0.004), BLACK]);
    this.mc = new THREE.PerspectiveCamera(17, 3.3, 0.5, 700); this.mp = [mx, my, S.zR - 0.1];
    const mat = (o) => new THREE.MeshStandardMaterial({ vertexColors: true, side: THREE.DoubleSide, ...o }), leather = tex('leather'), tt = T.tex && tex(T.tex);
    for (const [l, mt] of [[soft, mat({ roughness: 0.78, envMapIntensity: 0.6, map: leather })], [metal, mat({ roughness: 0.28, metalness: 0.6 })], [trim, mat({ roughness: T.tex === 'wood' ? 0.3 : T.tex === 'brushed' ? 0.45 : 0.35, metalness: T.tex === 'brushed' ? 0.55 : 0.1, map: tt || null })], [gloss, mat({ roughness: 0.32, envMapIntensity: 0.8 })], [glow, new THREE.MeshBasicMaterial({ vertexColors: true, side: THREE.DoubleSide })]]) { this.own.push(mt); if (!l.length) continue; const g = merge(l), o = new THREE.Mesh(g, mt); o.frustumCulled = false; o.receiveShadow = true; G.add(o); this.own.push(g); }
    this.liner = new THREE.MeshStandardMaterial({ color: T.liner, roughness: 0.95, side: THREE.DoubleSide, envMapIntensity: 0.5 }); this.own.push(this.liner); this.draw();
  }
  // Тоннель, рычаги и кнопки между креслами
  middle(T, s, k, sh, dz, zf, B, C) {
    const fy = s.gc + 0.04, ty = Math.max(fy + 0.2, sh - 0.42), { soft, metal, trim, gloss, glow } = B, { M, LOW, SE, TR, AC } = C, race = T.kind === 'race', ev = T.kind === 'ev', knob = (x, y, z, r = 0.014) => { gloss.push([cyl(r, r * 1.1, 0.022, x, y, z - 0.008, PI / 2), DARK]); metal.push([ring(r * 1.05, 0.0018, x, y, z - 0.018), METAL]); };
    if (race) { trim.push([bx(0.2, 0.012, 0.8, 0, ty - 0.04, dz - 0.34), TR]); soft.push([bx(0.16, ty - fy - 0.04, 0.8, 0, (ty + fy) / 2 - 0.02, dz - 0.34), LOW]); }
    else { soft.push([rb(0.24, ty - fy, 0.95, 0, (ty + fy) / 2, dz - 0.36, 0, 0.03), ev ? M : LOW]); trim.push([rb(0.2, 0.012, 0.44, 0, ty + 0.004, dz - 0.27, 0, 0.004), TR]); soft.push([rb(0.2, 0.09, 0.3, 0, ty + 0.05, dz - 0.72, 0, 0.03), SE]); for (const z of [-0.42, -0.5]) { gloss.push([cyl(0.036, 0.036, 0.008, (z < -0.45 ? 1 : 1) * -0.045, ty + 0.012, dz + z, 0, 28), BLACK]); metal.push([ring(0.037, 0.003, -0.045, ty + 0.016, dz + z, PI / 2), METAL]); } }
    const y0 = sh - (T.screen === 'aux' ? 0.2 : 0.165), zc = zf(y0 - sh);
    // Блок кнопок под экраном
    if (T.toggles) { const y = sh - 0.105, z = zf(-0.105) - 0.008; for (let i = 0; i < 7; i++) { const x = -0.105 + i * 0.035; metal.push([cyl(0.008, 0.008, 0.006, x, y, z, PI / 2, 6), METAL], [bar([x, y, z], [x, y + (i % 3 ? 0.018 : -0.018), z - 0.02], 0.0032), METAL]); glow.push([cyl(0.0045, 0.0045, 0.004, x, y + 0.034, z, PI / 2, 12), i % 3 ? lin('#35e06a') : lin('#ff3b30')]); } gloss.push([cyl(0.014, 0.016, 0.02, -0.15, y, z - 0.004, PI / 2), lin('#e0302a')], [bx(0.05, 0.04, 0.004, 0.155, y, z + 0.004), lin('#ffcf26')]); metal.push([cyl(0.01, 0.01, 0.018, 0.155, y, z - 0.004, PI / 2), METAL]); }
    else if (T.kind === 'super') { for (const g of [-1, 1]) for (let i = 0; i < 4; i++) gloss.push([cyl(0.014, 0.016, 0.012, g * 0.045, ty + 0.014, dz - 0.12 - i * 0.05, 0, 6), i === 0 ? AC : DARK]); gloss.push([rb(0.035, 0.03, 0.05, 0, ty + 0.02, dz - 0.34, 0.3, 0.006), lin('#e0302a')]); }
    else if (!ev && T.screen !== 'aux') { for (const x of [-0.07, 0, 0.07]) knob(x, y0 - 0.045, zf(y0 - sh - 0.045), 0.018); for (let i = 0; i < 5; i++) gloss.push([rb(0.03, 0.014, 0.01, -0.072 + i * 0.036, y0 - 0.005, zc - 0.002, 0, 0.003), i === 2 ? AC : DARK]); }
    // Рычаги
    const boot = (x, z, h, r) => soft.push([new THREE.ConeGeometry(r, h, 16).translate(x, ty + h / 2, z), LOW]), z = dz - 0.2;
    if (T.shift === 'ball') { boot(0, z, 0.1, 0.055); metal.push([cyl(0.007, 0.009, 0.13, 0, ty + 0.12, z), METAL]); if (T.kind === 'retro') trim.push([new THREE.SphereGeometry(0.028, 20, 14).translate(0, ty + 0.19, z), TR]); else gloss.push([new THREE.SphereGeometry(0.03, 20, 14).translate(0, ty + 0.19, z), BLACK], [cyl(0.02, 0.02, 0.004, 0, ty + 0.22, z), AC]); soft.push([rb(0.035, 0.035, 0.24, 0.07, ty + 0.05, dz - 0.36, 0.18, 0.015), M]); }
    else if (T.shift === 'auto') { metal.push([cyl(0.01, 0.014, 0.09, 0, ty + 0.05, z), METAL]); soft.push([rb(0.05, 0.05, 0.1, 0, ty + 0.11, z - 0.01, 0.1, 0.02), M]); trim.push([rb(0.036, 0.008, 0.08, 0, ty + 0.137, z - 0.01, 0.1, 0.004), TR]); metal.push([cyl(0.024, 0.027, 0.018, 0.055, ty + 0.018, z - 0.13), METAL]); }
    else if (T.shift === 'tall') { metal.push([bar([0.03, ty - 0.03, z], [0.03, ty + 0.27, z - 0.02], 0.009), METAL]); gloss.push([new THREE.SphereGeometry(0.03, 20, 14).translate(0.03, ty + 0.29, z - 0.02), BLACK]); metal.push([bar([-0.055, ty - 0.03, z + 0.03], [-0.055, ty + 0.18, z - 0.01], 0.01), METAL]); soft.push([bar([-0.055, ty + 0.16, z - 0.006], [-0.055, ty + 0.31, z - 0.035], 0.017), AC]); }
    else if (T.shift === 'twin') { for (const [x, h, zz] of [[0.035, 0.22, z], [-0.055, 0.13, z - 0.03]]) { boot(x, zz, 0.09, 0.045); metal.push([bar([x, ty + 0.05, zz], [x, ty + h - 0.02, zz - 0.02], 0.008), METAL]); gloss.push([cyl(0.024, 0.02, 0.045, x, ty + h, zz - 0.022), BLACK]); metal.push([cyl(0.018, 0.018, 0.004, x, ty + h + 0.024, zz - 0.022), x > 0 ? METAL : AC]); } }
    if (T.kind === 'race' && !s.open) { gloss.push([cyl(0.05, 0.05, 0.26, -k.x, fy + 0.08, dz - 0.12, 0, 24).rotateZ(0), lin('#d3161b')]); metal.push([cyl(0.02, 0.03, 0.05, -k.x, fy + 0.235, dz - 0.12), METAL]); }
  }
  seats(T, s, S, k, soft, metal, gloss, { M, SE, AC, LOW }) {
    for (const x of [k.x, -k.x]) { const z = k.eye[2] - 0.06, sy = Math.max(s.gc + 0.34, S.shoulder(0) - 0.38, k.eye[1] - 0.68), other = x < 0, b = z - 0.17, sofa = T.seats === 'sofa', bucket = T.seats === 'bucket';
      soft.push([rb(sofa ? 0.54 : 0.44, 0.15, 0.5, x, sy, z + 0.2, -0.08, 0.05), SE], [rb(0.44, 0.6, 0.13, x, sy + 0.32, b, -0.2, 0.05), SE]);
      if (sofa) { for (let i = -2; i <= 2; i++) soft.push([rb(0.075, 0.02, 0.44, x + i * 0.09, sy + 0.074, z + 0.2, -0.08, 0.01), dim(SE, 1.12)], [rb(0.075, 0.52, 0.02, x + i * 0.082, sy + 0.33, b + 0.067, -0.2, 0.01), dim(SE, 1.12)]); }
      else for (const g of [-1, 1]) { const h = bucket ? 0.26 : 0.19; soft.push([rb(0.09, h, 0.46, x + g * 0.225, sy + 0.03, z + 0.18, -0.08, 0.04), M], [rb(0.09, bucket ? 0.66 : 0.5, bucket ? 0.24 : 0.19, x + g * 0.21, sy + (bucket ? 0.34 : 0.28), b + 0.04, -0.2, 0.04), M]); for (let i = 0; i < 12; i++) soft.push([bx(0.003, 0.003, 0.018, x + g * 0.176, sy + 0.082 + (i - 5.5) * 0.0028, z + 0.0 + i * 0.036, -0.08), AC]); }
      if (bucket) { if (other) { soft.push([rb(0.32, 0.24, 0.1, x, sy + 0.72, b - 0.1, -0.15, 0.05), M]); for (const g of [-1, 1]) gloss.push([rb(0.06, 0.035, 0.12, x + g * 0.09, sy + 0.62, b - 0.075, 0, 0.01), BLACK], [rb(0.05, 0.6, 0.008, x + g * 0.09, sy + 0.32, b + 0.08, -0.2, 0.003), AC], [rb(0.05, 0.008, 0.3, x + g * 0.12, sy + 0.09, z + 0.12, -0.08, 0.003), AC]); metal.push([cyl(0.032, 0.032, 0.02, x, sy + 0.12, z + 0.1, PI / 2 - 0.4, 24), METAL]); } }
      else if (other) { soft.push([rb(0.26, 0.17, 0.1, x, sy + 0.7, b - 0.09, -0.15, 0.04), sofa ? SE : M]); for (const g of [-1, 1]) metal.push([rb(0.012, 0.1, 0.012, x + g * 0.05, sy + 0.61, b - 0.075, -0.15, 0.004), METAL]); } }
  }
  // Салон Кубика: всё из кубиков с пупырышками
  bricks(k, S, s, dz, out, AC) {
    const U = 0.08, H = 0.096, GREY = lin('#8f959b'), DK = lin('#2b2e33'), BL = lin('#2453b8'), YE = lin('#ffcf26'), RED = lin('#d3161b'), GR = lin('#19a56b'), WH = lin('#f4f3ee');
    const br = (w, l, x, y, z, c, h = H, studs = true) => { out.push([rb(w * U - 0.0015, h - 0.0015, l * U - 0.0015, x, y + h / 2, z, 0, 0.004), c]); if (studs) for (let i = 0; i < w; i++) for (let j = 0; j < l; j++) out.push([cyl(U * 0.3, U * 0.3, 0.018, x + (i - (w - 1) / 2) * U, y + h + 0.008, z + (j - (l - 1) / 2) * U, 0, 16), c]); };
    const y0 = k.y - 0.14, zd = dz + 0.088, n = Math.floor((S.hw - 0.2) / U); for (let j = 0; j < 2; j++) for (let i = -n + 1 + (j ? 1 : 0); i < n; i += 4) { const c = j ? [GREY, GREY, DK][Math.abs(i) % 3] : DK; br(Math.min(4, n - i), 2, (i + Math.min(4, n - i) / 2) * U, y0 + j * H, zd, c, H, j === 1); }
    br(2, 1, -0.32, y0 + 2 * H, zd, GR); br(1, 1, -0.32, y0 + 3 * H, zd, YE); br(2, 1, -0.04, y0 + 2 * H, zd, RED, H / 3 + 0.004); br(1, 1, 0.0, y0 + 2 * H + 0.036, zd, WH, H / 3); // цветок и кнопки на панели
    for (const [x, c] of [[-0.12, RED], [-0.04, YE], [0.04, GR]]) out.push([cyl(U * 0.32, U * 0.32, 0.02, x, y0 + H * 1.5, zd - U - 0.008, PI / 2, 20), c]);
    const f = s.gc + 0.12; for (let j = 0; j < 2; j++) br(2, 6, 0, f + j * H, 0.02, j ? GREY : DK, H, j === 1); out.push([bar([0, f + 2 * H, 0.12], [0, f + 2 * H + 0.15, 0.09], 0.012), DK], [new THREE.SphereGeometry(0.03, 16, 12).translate(0, f + 2 * H + 0.16, 0.088), RED]);
    for (let j = 0; j < 2; j++) br(5, 5, -k.x, f + 0.05 + j * H, k.eye[2] + 0.02, BL, H, j === 1); for (let j = 0; j < 5; j++) br(5, 1, -k.x, f + 0.05 + (j + 2) * H, k.eye[2] - 0.22, j === 4 ? YE : BL, H, j === 4); br(4, 4, k.x, f, k.eye[2] + 0.1, BL);
    out.push([bar([k.x, k.y, k.z], [k.x, k.y - 0.05, dz + 0.06], 0.03), DK]);
  }
  draw() { for (const f of this.live) f(); }
  update(dt) { if ((this.t -= dt) > 0) return; this.t = 1 / 20; this.draw(); }
  // Своя машина в отражении не рисуется, тени не пересчитываются
  reflect(R, scene, own) { const v = this.v, c = this.mc, p = v.toWorld(...this.mp, [0, 0, 0]), t = v.toWorld(this.mp[0], this.mp[1] - 0.6, this.mp[2] - 20, [0, 0, 0]), r = v.R, s = R.shadowMap.autoUpdate; c.position.set(...p); c.up.set(r[1], r[4], r[7]); c.lookAt(...t); own.visible = false; R.shadowMap.autoUpdate = false; R.setRenderTarget(this.rt); R.render(scene, c); R.setRenderTarget(null); R.shadowMap.autoUpdate = s; own.visible = true; }
  dispose() { for (const o of this.own) o.dispose(); }
}
