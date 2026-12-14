/**
 * Ventas P2P semanales de Pochonance, expresadas como ÍNDICE (promedio de las 4 primeras semanas = 1).
 * Se publican solo índices; no hay cifras absolutas del negocio. Semana ISO → ventas (conteo real, consulta de solo lectura, 12/2026).
 */
const SEMANAS: [number, number][] = [
  [27, 311], [28, 374], [29, 490], [30, 523], [31, 801], [32, 654], [33, 309], [34, 753], [35, 1305], [36, 1355], [37, 1778], [38, 2547],
  [39, 2904], [40, 2832], [41, 2990], [42, 1223], [44, 1513], [45, 3610], [46, 3182], [47, 3153], [48, 1903], [49, 3354], [50, 3987],
];

export const GW = 1000, GH = 340;
const PL = 54, PR = 24, PT = 26, PB = 44;
const base = SEMANAS.slice(0, 4).reduce((s, [, v]) => s + v, 0) / 4;
const idx = SEMANAS.map(([w, v]) => ({ w, v: v / base }));
// media móvil de 3 semanas para que la montaña se lea como tendencia
const suav = idx.map((p, i) => { const a = idx.slice(Math.max(0, i - 1), i + 2); return { w: p.w, v: a.reduce((s, q) => s + q.v, 0) / a.length }; });
const VMAX = Math.ceil(Math.max(...suav.map(p => p.v)) + 0.5);
const x = (w: number) => PL + ((w - 27) / (50 - 27)) * (GW - PL - PR);
const y = (v: number) => GH - PB - ((v - 0) / VMAX) * (GH - PB - PT);

export const Y_BASE = y(1);
export const X0 = PL, X1 = GW - PR;
export const PUNTOS = suav.map(p => ({ x: x(p.w), y: y(p.v) }));
export const LINEA = PUNTOS.map((p, i) => (i ? 'L' : 'M') + p.x.toFixed(1) + ' ' + p.y.toFixed(1)).join(' ');
export const AREA = LINEA + ` L${PUNTOS.at(-1)!.x.toFixed(1)} ${GH - PB} L${PUNTOS[0].x.toFixed(1)} ${GH - PB} Z`;
export const TICKS_Y = Array.from({ length: VMAX + 1 }, (_, v) => v).filter(v => v % Math.max(1, Math.round(VMAX / 4)) === 0).map(v => ({ v, y: y(v) }));
// marcas de mes (semana ISO en la que cae el día 1 aproximadamente)
export const MESES = [[27, 0], [31, 1], [36, 2], [40, 3], [45, 4], [49, 5]].map(([w, m]) => ({ m, x: x(w) }));

/** Punto de la curva en t∈[0,1] (a lo largo de la polilínea) y su ángulo de subida en grados. */
export function puntoEn(t: number) {
  const n = PUNTOS.length - 1, f = Math.min(Math.max(t, 0), 1) * n, i = Math.min(n - 1, Math.floor(f)), u = f - i;
  const a = PUNTOS[i], b = PUNTOS[i + 1], c = PUNTOS[Math.max(0, i - 1)], d = PUNTOS[Math.min(n, i + 2)];
  const px = a.x + (b.x - a.x) * u, py = a.y + (b.y - a.y) * u;
  const ang = Math.atan2(d.y - c.y, d.x - c.x) * 180 / Math.PI;
  return { x: px, y: py, ang };
}
export const FACTOR_FINAL = Math.round(idx.slice(-4).reduce((s, p) => s + p.v, 0) / 4);
