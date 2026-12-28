// Аналитическая форма кузова: общая для физики (точки контакта) и для видимой сетки.
export function makeShape(s) {
  const [L, W, H] = s.size, zF = s.wb / 2 + s.fo, zR = zF - L, hw = W / 2, rF = s.corner, rR = s.corner * 0.75, bF = s.bulge, bR = s.bulge * 0.5;
  const [c0, c1, c2, c3] = s.cab, zMid = (zF + zR) / 2;
  const lerp = (a, b, t) => a + (b - a) * t, clamp01 = (t) => Math.min(1, Math.max(0, t));
  const taper = (z) => hw * (1 - 0.07 * Math.pow(Math.abs(z - zMid) / (L / 2), 3));
  const zcF = zF - bF - rF, zcR = zR + bR + rR; // начало скруглений углов
  const halfW = (z) => { let w = taper(z); if (z > zcF) { const t = Math.min(rF, z - zcF); w = taper(zcF) - rF + Math.sqrt(Math.max(0, rF * rF - t * t)); } else if (z < zcR) { const t = Math.min(rR, zcR - z); w = taper(zcR) - rR + Math.sqrt(Math.max(0, rR * rR - t * t)); } return w; };
  const wf = taper(zcF) - rF, wr = taper(zcR) - rR;
  const frontZ = (x) => zF - bF * Math.min(1, (x / wf) ** 2), rearZ = (x) => zR + bR * Math.min(1, (x / wr) ** 2);
  const ease = (t) => t * t * (3 - 2 * t);
  const shoulder = (z) => { const [n, a, b, t] = s.sh; if (z >= c0) { const u = clamp01((zF - z) / (zF - c0)); return lerp(n, a, Math.pow(u, 0.62)); } if (z >= c3) return lerp(a, b, ease(clamp01((c0 - z) / (c0 - c3)))); return lerp(b, t, clamp01((c3 - z) / (c3 - zR))); };
  const roof = (z) => { if (z > c0 || z < c3) return 0; const yb = shoulder(z); if (z > c1) return lerp(yb, H, (c0 - z) / (c0 - c1)); if (z < c2) return lerp(H, yb, (c2 - z) / (c2 - c3)); return H; };
  const top = (z) => (s.open ? shoulder(z) : Math.max(shoulder(z), roof(z)));
  return { L, W, H, hw, zF, zR, zcF, zcR, wf, wr, rF, rR, halfW, frontZ, rearZ, shoulder, roof, top, zAF: s.wb / 2, zAR: -s.wb / 2 };
}
