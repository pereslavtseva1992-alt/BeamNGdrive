// Раскладка кубиков: форма кузова делится на клетки 16 × 16 × 19 см, клетки соседних слоёв собираются в кубики вперевязку
import { makeShape } from './shape.js';
export const ST = 0.16, BH = 0.192;
const SIZES = [[2, 4], [4, 2], [2, 3], [3, 2], [2, 2], [1, 4], [4, 1], [1, 3], [3, 1], [1, 2], [2, 1], [1, 1]]; // [по ширине, по длине]
export function layBricks(s) {
  const S = makeShape(s), nx = Math.round(S.W / ST), nz = Math.round(S.L / ST), y0 = s.gc, ny = Math.round((S.H - y0) / BH), [c0, c1, c2, c3] = s.cab, X = (i) => (i - nx / 2 + 0.5) * ST, Z = (k) => S.zR + (k + 0.5) * ST, Y = (j) => y0 + (j + 0.5) * BH, Ra = s.wr + 0.06, dR = Math.max(S.zAR + Ra + 0.04, (c0 + c3) / 2 - 0.5);
  const arch = (x, y, z) => Math.abs(x) > S.hw - s.ww - 0.14 && [S.zAF, S.zAR].some((a) => Math.hypot(z - a, y - s.wr) < Ra + 0.05 || (Math.abs(z - a) < Ra && y < s.wr));
  const full = (i, j, k) => { if (i < 0 || j < 0 || k < 0 || i >= nx || j >= ny || k >= nz) return false; const x = Math.abs(X(i)), y = Y(j), z = Z(k), sh = S.shoulder(z); if (x > S.halfW(z) + 0.03 || arch(x, y, z)) return false; if (y < sh + 0.05) return true; const t = S.roof(z); return y < t + 0.03 && x < S.hw * (s.roofW + 0.12) + 0.02; };
  const skin = (i, j, k) => full(i, j, k) && j > 0 ? [[1, 0, 0], [-1, 0, 0], [0, 1, 0], [0, 0, 1], [0, 0, -1]].some(([a, b, c]) => !full(i + a, j + b, k + c)) : j === 0 && full(i, j, k) && (!full(i + 1, j, k) || !full(i - 1, j, k) || !full(i, j, k + 1) || !full(i, j, k - 1));
  const kind = (i, j, k) => { // деталь кузова и цвет
    const x = X(i), a = Math.abs(x), y = Y(j), z = Z(k), sh = S.shoulder(z), L = x > 0 ? 'L' : 'R', cab = y >= sh + 0.05, top = !full(i, j + 1, k), front = !full(i, j, k + 1) && z > S.zAF, back = !full(i, j, k - 1) && z < S.zAR;
    if (cab) { const roof = y > S.H - BH * 1.1, u = S.hw * (s.roofW + 0.12) - ST, post = a > u - 0.02 && (!full(i, j, k + 1) || !full(i, j, k - 1) || Math.abs(z - (c0 + c3) / 2) < ST * 0.6); if (roof) return ['shell', a < ST * 1.05 ? 'white' : 'paint']; return post ? ['shell', 'paint'] : [z > c1 ? 'glassF' : z < c2 ? 'glassB' : 'glass' + L, 'clear']; }
    if (front || (z > S.zF - 0.24 && y < sh * 0.8)) { if (front && y > 0.42 && y < 0.72 && a > S.hw * 0.5 && a < S.hw * 0.86) return ['bumperF', 'yellow']; if (front && a < S.hw * 0.45 && y > 0.3 && y < 0.6) return ['bumperF', 'grey']; return ['bumperF', j === 0 ? 'dark' : 'paint']; }
    if (back || (z < S.zR + 0.24 && y < sh * 0.8)) { if (back && y > 0.5 && y < 0.82 && a > S.hw * 0.5) return ['bumperR', 'red']; if (back && a < ST * 1.6 && y > 0.4 && y < 0.6) return ['bumperR', 'white']; return ['bumperR', j === 0 ? 'dark' : 'paint']; }
    if (j === 0) return ['shell', 'dark']; const stripe = a < ST * 1.05 ? 'white' : 'paint';
    if (top && z > c0 && a < S.hw * 0.78) return ['hood', stripe]; if (top && z < c3 && a < S.hw * 0.78) return ['trunk', stripe]; if (z > c0 - 0.05) return ['fender' + L, 'paint']; if (z > dR && a > S.hw * 0.6) return ['door' + L, 'paint']; return ['shell', 'paint']; };
  const out = []; for (let j = 0; j < ny; j++) { const cell = new Map(); for (let i = 0; i < nx; i++) for (let k = 0; k < nz; k++) if (skin(i, j, k)) { const [p, c] = kind(i, j, k); cell.set(i * 100 + k, p + '|' + c); }
    const order = j & 1 ? SIZES.map(([a, b]) => [b, a]) : SIZES, sh = j & 1; for (let pass = 0; pass < 2; pass++) for (let k = 0; k < nz; k++) for (let i = 0; i < nx; i++) { const q = cell.get(i * 100 + k); if (!q || (!pass && ((i + sh) % 2 || (k + sh) % 2))) continue; for (const [w, l] of order) { let ok = true; for (let a = 0; a < w && ok; a++) for (let b = 0; b < l; b++) if (cell.get((i + a) * 100 + k + b) !== q || k + b >= nz) { ok = false; break; } if (!ok) continue; for (let a = 0; a < w; a++) for (let b = 0; b < l; b++) cell.delete((i + a) * 100 + k + b); const [part, col] = q.split('|'); out.push({ w, l, part, col, p: [X(i) + (w - 1) * ST / 2, Y(j), Z(k) + (l - 1) * ST / 2] }); break; } } }
  return out;
}
