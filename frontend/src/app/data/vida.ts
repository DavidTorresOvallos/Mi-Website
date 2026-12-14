// Camino de la "motito" por la línea de vida: carretera ondulada con 6 hitos.
export const VW = 1000, VH = 300;
const N = 160, X0 = 70, X1 = 930;
const yEn = (x: number) => 150 + 36 * Math.sin((x - X0) / 105);
export const VPTS = Array.from({ length: N + 1 }, (_, i) => { const x = X0 + (X1 - X0) * i / N; return { x, y: yEn(x) }; });
export const VCAMINO = 'M' + VPTS.map((p) => p.x.toFixed(1) + ' ' + p.y.toFixed(1)).join(' L');
export const HITOS_N = 6;
export const VHITOS = Array.from({ length: HITOS_N }, (_, i) => { const x = X0 + (X1 - X0) * i / (HITOS_N - 1); return { x, y: yEn(x), t: i / (HITOS_N - 1), arriba: i % 2 === 0 }; });
export function puntoVida(t: number) {
  const f = Math.min(Math.max(t, 0), 1) * N, i = Math.min(N - 1, Math.floor(f)), u = f - i;
  const a = VPTS[i], b = VPTS[i + 1], c = VPTS[Math.max(0, i - 1)], d = VPTS[Math.min(N, i + 2)];
  return { x: a.x + (b.x - a.x) * u, y: a.y + (b.y - a.y) * u, ang: Math.atan2(d.y - c.y, d.x - c.x) * 180 / Math.PI };
}

// Versión vertical (celular): la carretera baja por el lado izquierdo y los textos quedan a la derecha.
export const VVW = 300, VVH = 640;
const xv = (y: number) => 46 + 12 * Math.sin(y / 58);
const Y0 = 50, Y1 = 590;
export const VVPTS = Array.from({ length: N + 1 }, (_, i) => { const y = Y0 + (Y1 - Y0) * i / N; return { x: xv(y), y }; });
export const VVCAMINO = 'M' + VVPTS.map((p) => p.x.toFixed(1) + ' ' + p.y.toFixed(1)).join(' L');
export const VVHITOS = Array.from({ length: HITOS_N }, (_, i) => { const y = Y0 + (Y1 - Y0) * i / (HITOS_N - 1); return { x: xv(y), y, t: i / (HITOS_N - 1) }; });
export function puntoVidaV(t: number) {
  const f = Math.min(Math.max(t, 0), 1) * N, i = Math.min(N - 1, Math.floor(f)), u = f - i;
  const a = VVPTS[i], b = VVPTS[i + 1];
  return { x: a.x + (b.x - a.x) * u, y: a.y + (b.y - a.y) * u };
}
