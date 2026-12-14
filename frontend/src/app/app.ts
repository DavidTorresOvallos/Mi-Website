import { Component, DestroyRef, ElementRef, afterNextRender, computed, inject, signal, viewChild } from '@angular/core';
import { LOGOS } from './data/iconos';
import { VCAMINO, VHITOS, VH, VW, VVCAMINO, VVHITOS, VVH, VVW, puntoVida, puntoVidaV } from './data/vida';
import { AREA, FACTOR_FINAL, GH, GW, LINEA, MESES, PUNTOS, TICKS_Y, X0, X1, Y_BASE, puntoEn } from './data/ascenso';
import { CASOS_TOTAL, CONTACTO, CONTENIDO, Lang, UI } from './data/portfolio';

interface Parada { id: string; km: number; a: number; b: number; casos?: number[]; }
interface Estado { o: number; s: number; y: number; }

const ESCENAS = [
  'escena-0-amanecer.webp', 'escena-1-manana.webp', 'escena-2-mediodia.webp',
  'escena-3-tarde.webp', 'escena-4-atardecer.webp', 'escena-5-hora-azul.webp', 'escena-6-sol-naciente.webp',
];
// Colores por hora del día para lo que se anima encima del paisaje (árboles, postes, rayas).
const PAL = [
  { d: [20, 34, 48], l: [255, 200, 154], h: [255, 207, 166], r: [255, 211, 120], b: 1.0, s: 1.0 },
  { d: [18, 48, 31], l: [244, 220, 154], h: [244, 226, 198], r: [255, 232, 150], b: 1.06, s: 1.0 },
  { d: [16, 52, 31], l: [184, 216, 144], h: [232, 238, 244], r: [255, 245, 190], b: 1.12, s: .95 },
  { d: [20, 42, 34], l: [255, 216, 144], h: [255, 217, 170], r: [255, 220, 140], b: 1.03, s: 1.0 },
  { d: [16, 26, 34], l: [255, 200, 144], h: [255, 200, 138], r: [255, 196, 110], b: 1.0, s: 1.0 },
  { d: [10, 16, 32], l: [216, 120, 144], h: [232, 138, 142], r: [255, 170, 120], b: .8, s: .9 },
  { d: [26, 36, 36], l: [255, 216, 144], h: [255, 220, 160], r: [255, 226, 150], b: 1.04, s: 1.0 },
];
const FIN_VH = 2700;
const DIST_TOTAL = 150;

/** Posición en la tira de escenas: hasta el 90 % del viaje recorre las 6 horas del día; el último tramo llega al sol naciente. */
const posFondo = (p: number) => p < 0.9 ? (p / 0.9) * 5 : 5 + (p - 0.9) * 10;
const suave = (a: number, b: number, x: number) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
const hash = (n: number) => { let x = Math.sin(n * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
const mezcla = (a: number[], b: number[], t: number) => a.map((v, i) => v + (b[i] - v) * t);

function construirParadas(movil: boolean): Parada[] {
  if (!movil) {
    return [
      { id: 'prologo', km: 0, a: 0, b: 0.025 },
      { id: 'salida', km: 0, a: 0.057, b: 0.09 },
      { id: 'vida', km: 8, a: 0.114, b: 0.158 },
      { id: 'sobre-mi', km: 16, a: 0.186, b: 0.23 },
      { id: 'trabajo', km: 24, a: 0.258, b: 0.302 },
      { id: 'trayectoria', km: 32, a: 0.33, b: 0.374 },
      { id: 'ascenso', km: 42, a: 0.402, b: 0.453 },
      { id: 'formacion', km: 52, a: 0.481, b: 0.516 },
      { id: 'proyectos', km: 62, a: 0.544, b: 0.579 },
      { id: 'proy-1', km: 74, a: 0.607, b: 0.651, casos: [0, 1] },
      { id: 'proy-2', km: 88, a: 0.679, b: 0.723, casos: [2, 3] },
      { id: 'proy-3', km: 102, a: 0.751, b: 0.795, casos: [4, 5] },
      { id: 'prueba', km: 116, a: 0.823, b: 0.867 },
      { id: 'taller', km: 128, a: 0.895, b: 0.93 },
      { id: 'destino', km: 142, a: 1.0, b: 1.05 },
    ];
  }
  const lista: Parada[] = [
    { id: 'prologo', km: 0, a: 0, b: 0.022 },
    { id: 'salida', km: 0, a: 0.04, b: 0.066 },
    { id: 'vida', km: 8, a: 0.084, b: 0.118 },
    { id: 'sobre-mi', km: 14, a: 0.136, b: 0.17 },
    { id: 'trabajo', km: 20, a: 0.188, b: 0.222 },
    { id: 'trayectoria', km: 26, a: 0.24, b: 0.274 },
    { id: 'ascenso', km: 34, a: 0.292, b: 0.33 },
    { id: 'formacion', km: 44, a: 0.348, b: 0.376 },
    { id: 'proyectos', km: 52, a: 0.394, b: 0.422 },
  ];
  for (let i = 0; i < CASOS_TOTAL; i++) {
    const a = 0.44 + i * 0.064;
    lista.push({ id: 'caso-' + i, km: 60 + i * 8, a, b: a + 0.03, casos: [i] });
  }
  lista.push({ id: 'prueba', km: 112, a: 0.824, b: 0.854 });
  lista.push({ id: 'taller', km: 126, a: 0.886, b: 0.916 });
  lista.push({ id: 'destino', km: 142, a: 0.97, b: 1.05 });
  return lista;
}

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {
  readonly contacto = CONTACTO;
  // formulario de contacto
  readonly nombreF = signal(''); readonly correoF = signal(''); readonly mensajeF = signal(''); readonly honey = signal('');
  readonly estadoF = signal<'idle' | 'enviando' | 'ok' | 'error' | 'faltan' | 'correo'>('idle');
  async enviarMensaje(ev: Event) {
    ev.preventDefault();
    if (this.estadoF() === 'enviando') return;
    const n = this.nombreF().trim(), c = this.correoF().trim(), m = this.mensajeF().trim();
    if (!n || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(c) || m.length < 5) { this.estadoF.set('faltan'); return; }
    if (this.honey()) { this.estadoF.set('ok'); return; } // trampa para bots
    if (!CONTACTO.formKey) { // sin servicio configurado: abre el correo con el mensaje listo
      window.location.href = 'mailto:' + CONTACTO.correo + '?subject=' + encodeURIComponent('Mensaje desde tu portafolio · ' + n) + '&body=' + encodeURIComponent(m + '\n\n' + n + ' · ' + c);
      this.estadoF.set('correo'); return;
    }
    this.estadoF.set('enviando');
    try {
      const r = await fetch('https://api.web3forms.com/submit', {
        method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ access_key: CONTACTO.formKey, subject: 'Mensaje desde tu portafolio · ' + n, name: n, email: c, message: m }),
      });
      const j = await r.json();
      if (j.success) { this.estadoF.set('ok'); this.nombreF.set(''); this.correoF.set(''); this.mensajeF.set(''); } else { this.estadoF.set('error'); }
    } catch { this.estadoF.set('error'); }
  }
  readonly lang = signal<Lang>('en');
  readonly t = computed(() => UI[this.lang()]);
  readonly c = computed(() => CONTENIDO[this.lang()]);
  readonly preguntaMotor = signal(true);
  readonly escenas = ESCENAS;
  readonly logos = LOGOS;
  readonly gr = { w: GW, h: GH, linea: LINEA, area: AREA, ticks: TICKS_Y, meses: MESES, factor: FACTOR_FINAL, yBase: Y_BASE, x0: X0, x1: X1, fin: PUNTOS.at(-1)! };
  /** Avance de la motito por la montaña (0→1) mientras dura la estación "El ascenso". */
  readonly ascenso = computed(() => {
    const pa = this.paradas().find((x) => x.id === 'ascenso'); if (!pa) return 0;
    return suave(0, 1, (this.progreso() - pa.a) / ((pa.b - pa.a) * 0.72));
  });
  readonly motito = computed(() => puntoEn(this.ascenso()));
  /** Avance de la motito por el camino de la vida (0→1) en la estación "Mi historia". */
  readonly vida = computed(() => {
    const pa = this.paradas().find((x) => x.id === 'vida'); if (!pa) return 0;
    return suave(0, 1, (this.progreso() - pa.a) / ((pa.b - pa.a) * 0.72));
  });
  /** Avance del recorrido de la venta (Venta → Retiro) en la estación "Mi trabajo". */
  readonly trab = computed(() => {
    const pa = this.paradas().find((x) => x.id === 'trabajo'); if (!pa) return 0;
    return suave(0, 1, (this.progreso() - pa.a) / ((pa.b - pa.a) * 0.6));
  });
  readonly motoVida = computed(() => puntoVida(this.vida()));
  readonly motoVidaV = computed(() => puntoVidaV(this.vida()));
  readonly gvv = { w: VVW, h: VVH, camino: VVCAMINO, hitos: VVHITOS };
  readonly gv = { w: VW, camino: VCAMINO, hitos: VHITOS };
  /** Posiciones de las etiquetas del camino de vida: [arriba, abajo]; en celular van más grandes y separadas. */
  readonly vo = computed(() => this.movil()
    ? { a: [-66, 48], l1: [-40, 76], l2: [-14, 102], h: 310 }
    : { a: [-58, 38], l1: [-38, 58], l2: [-20, 76], h: VH });
  titulo(txt: string) { return txt.replace('{n}', String(this.gr.factor)); }
  readonly finVh = computed(() => (this.movil() ? 3000 : FIN_VH));

  private readonly destroyRef = inject(DestroyRef);
  private readonly lienzo = viewChild<ElementRef<HTMLCanvasElement>>('carretera');

  readonly movil = signal(false);
  readonly paradas = computed(() => construirParadas(this.movil()));
  readonly progreso = signal(0);
  readonly resumenAbierto = signal(false);
  readonly sonido = signal(false);
  nombre(pa: Parada): string {
    if (pa.id.startsWith('caso-')) return this.t().proyecto + ' ' + (Number(pa.id.slice(5)) + 1);
    return this.t().paradas[pa.id] ?? pa.id;
  }
  cambiarIdioma() {
    const n: Lang = this.lang() === 'en' ? 'es' : 'en';
    this.lang.set(n);
    try { localStorage.setItem('lang', n); } catch { /* sin almacenamiento */ }
    document.documentElement.lang = n;
    document.title = this.t().titulo;
  }
  responderMotor(si: boolean) {
    this.preguntaMotor.set(false);
    if (si && !this.sonido()) this.alternarSonido();
  }
  readonly cargado = signal(false);

  readonly bgPos = computed(() => posFondo(this.progreso()));
  readonly estados = computed<Estado[]>(() => {
    const p = this.progreso();
    return this.paradas().map((pa) => {
      const f = 0.032;
      const ent = suave(pa.a - f * 1.4, pa.a, p);
      const sal = suave(pa.b, pa.b + f, p);
      return { o: ent * (1 - sal), s: 0.9 + 0.1 * ent + 0.07 * sal, y: (1 - ent) * 34 - sal * 10 };
    });
  });
  readonly km = computed(() => Math.round(this.progreso() * 142));
  /** 0→1 durante el tramo final: la moto se aleja y aparecen los motociclistas rumbo al sol. */
  readonly final = computed(() => suave(0.95, 1, this.progreso()));
  readonly velocidad = signal(0);
  /** Aguja del velocímetro (coordenadas de la imagen de la moto, 2000×667). */
  readonly aguja = computed(() => {
    const v = this.velocidad(), th = (-135 + (v / 160) * 270) * Math.PI / 180;
    const hx = 1004.5, hy = 317, rx = 74.3, ry = 49.5;
    const dx = Math.sin(th), dy = -Math.cos(th), ex = rx * dx, ey = ry * dy, ln = Math.hypot(ex, ey), ux = ex / ln, uy = ey / ln;
    const p = (k: number) => `${(hx + ux * k).toFixed(1)},${(hy + uy * k).toFixed(1)}`;
    return { punta: p(ln), base: p(10), cola: p(-18), colaBase: p(-10), rojo: p(ln * 0.84), tx: hx + ex, ty: hy + ey };
  });
  readonly filtroMoto = computed(() => {
    const i = Math.min(ESCENAS.length - 2, Math.floor(this.bgPos())), f = this.bgPos() - i;
    const b = PAL[i].b + (PAL[i + 1].b - PAL[i].b) * f, s = PAL[i].s + (PAL[i + 1].s - PAL[i].s) * f;
    return `brightness(${b.toFixed(3)}) saturate(${s.toFixed(3)}) drop-shadow(0 -6px 26px rgba(255,150,70,.2))`;
  });

  // Lo que ya quedó atrás, para los retrovisores.
  private readonly pasadas = computed(() => {
    const p = this.progreso();
    return this.paradas().filter((x) => x.b < p + 0.005 && x.id !== 'destino');
  });
  readonly espejoIzq = computed(() => this.pasadas().at(-1) ?? null);
  readonly espejoDer = computed(() => this.pasadas().at(-2) ?? null);
  escenaDe(pa: Parada | null): number {
    if (!pa) return 0;
    return Math.max(0, Math.min(ESCENAS.length - 1, Math.round(posFondo((pa.a + pa.b) / 2))));
  }
  fondoEspejo(pa: Parada | null): string { return `url(/escenas/${ESCENAS[this.escenaDe(pa)]})`; }

  opacidadFondo(i: number): number {
    const d = Math.abs(this.bgPos() - i);
    return d >= 1 ? 0 : 1 - suave(0, 1, d) * 0.999;
  }
  pad(n: number): string { return String(n).padStart(3, '0'); }

  // ---------- estado interno ----------
  private objetivo = 0;
  private reducido = false;
  private ctx: CanvasRenderingContext2D | null = null;
  private vw = 0; private vh = 0; private dpr = 1;
  private readonly amigos = [0, 1, 2, 3].map(i => { const im = new Image(); im.src = `/moto/grupo-${i}.png`; return im; });
  private audio: { ctx: AudioContext; g: GainNode; o1: OscillatorNode; o2: OscillatorNode; f: BiquadFilterNode; lfo: OscillatorNode; lg: GainNode } | null = null;

  constructor() {
    afterNextRender(() => this.iniciar());
  }

  private iniciar() {
    this.reducido = matchMedia('(prefers-reduced-motion: reduce)').matches;
    try { const g = localStorage.getItem('lang'); if (g === 'es' || g === 'en') this.lang.set(g); } catch { /* sin almacenamiento */ }
    document.documentElement.lang = this.lang();
    document.title = this.t().titulo;
    const medir = () => {
      this.vw = innerWidth; this.vh = innerHeight; this.dpr = Math.min(devicePixelRatio || 1, 1.5);
      const c = this.lienzo()!.nativeElement;
      c.width = Math.round(this.vw * this.dpr); c.height = Math.round(this.vh * this.dpr);
      this.ctx = c.getContext('2d');
      this.movil.set(this.vw < 760);
      this.leerScroll();
    };
    const alScroll = () => this.leerScroll();
    const alTeclado = (e: KeyboardEvent) => {
      if (e.key === 'Escape') { this.resumenAbierto.set(false); if (this.preguntaMotor()) this.responderMotor(false); return; }
      // flechas ↑ ↓ (y RePág/AvPág): saltar de estación en estación
      const d = e.key === 'ArrowDown' || e.key === 'PageDown' ? 1 : e.key === 'ArrowUp' || e.key === 'PageUp' ? -1 : 0;
      if (!d || e.altKey || e.ctrlKey || e.metaKey || e.shiftKey || this.resumenAbierto() || this.preguntaMotor()) return;
      const el = e.target as HTMLElement | null;
      if (el && (el.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(el.tagName))) return;
      e.preventDefault();
      this.saltar(d);
    };
    addEventListener('resize', medir); addEventListener('scroll', alScroll, { passive: true }); addEventListener('keydown', alTeclado);
    medir();
    let raf = 0, previo = -1, t0 = performance.now();
    const bucle = (t: number) => {
      const actual = this.progreso();
      let siguiente = this.reducido ? this.objetivo : actual + (this.objetivo - actual) * 0.085;
      if (Math.abs(this.objetivo - siguiente) < 0.00004) siguiente = this.objetivo;
      if (siguiente !== actual) this.progreso.set(siguiente);
      if (siguiente !== previo) { this.dibujar(siguiente); previo = siguiente; }
      this.motor(Math.abs(siguiente - actual) * 60, (t - t0) / 1000);
      raf = requestAnimationFrame(bucle);
    };
    raf = requestAnimationFrame(bucle);
    // precarga los paisajes para que el cruce no parpadee
    Promise.all(ESCENAS.map((f) => new Promise<void>((ok) => { const i = new Image(); i.onload = i.onerror = () => ok(); i.src = '/escenas/' + f; })))
      .then(() => this.cargado.set(true));
    const alOcultar = () => { const a = this.audio; if (!a) return; if (document.hidden) a.ctx.suspend(); else if (this.sonido()) a.ctx.resume(); };
    document.addEventListener('visibilitychange', alOcultar);
    this.destroyRef.onDestroy(() => { document.removeEventListener('visibilitychange', alOcultar); cancelAnimationFrame(raf); removeEventListener('resize', medir); removeEventListener('scroll', alScroll); removeEventListener('keydown', alTeclado); this.audio?.ctx.close(); });
  }

  private leerScroll() {
    const max = document.documentElement.scrollHeight - innerHeight;
    this.objetivo = max > 0 ? Math.min(1, Math.max(0, scrollY / max)) : 0;
  }

  irA(id: string) {
    const pa = this.paradas().find((x) => x.id === id) ?? this.paradas()[0];
    const p = id === 'prologo' ? 0 : id === 'destino' ? 1 : Math.min(0.995, pa.a + (pa.b - pa.a) * 0.35);
    const max = document.documentElement.scrollHeight - innerHeight;
    scrollTo({ top: p * max, behavior: this.reducido ? 'auto' : 'smooth' });
    this.resumenAbierto.set(false);
  }
  arrancar() { this.irA('sobre-mi'); }
  private ultimoSalto = { t: 0, i: 0 };
  /** Estación más cercana al punto al que se dirige el scroll (o a la que se acaba de saltar). */
  readonly estacion = computed(() => {
    const e = this.estados();
    let mejor = 0; e.forEach((x, i) => { if (x.o > e[mejor].o) mejor = i; });
    return mejor;
  });
  puedeSubir = computed(() => this.estacion() > 0 || this.progreso() > 0.01);
  puedeBajar = computed(() => this.estacion() < this.paradas().length - 1);
  saltar(d: number) {
    // base: la estación a la que ya se saltó hace poco; si no, la más cercana a la posición real del scroll
    const max = document.documentElement.scrollHeight - innerHeight, p = max > 0 ? scrollY / max : 0;
    let cercana = 0, mejor = Infinity;
    this.paradas().forEach((x, i) => { const dd = Math.abs(p - (x.id === 'destino' ? 1 : x.id === 'prologo' ? 0 : (x.a + x.b) / 2)); if (dd < mejor) { mejor = dd; cercana = i; } });
    const base = Date.now() - this.ultimoSalto.t < 2500 ? this.ultimoSalto.i : cercana;
    const i = Math.max(0, Math.min(this.paradas().length - 1, base + d));
    this.ultimoSalto = { t: Date.now(), i };
    this.irA(this.paradas()[i].id);
  }

  // ---------- carretera y árboles en perspectiva ----------
  private dibujar(p: number) {
    const ctx = this.ctx; if (!ctx) return;
    const W = 1440, H = 900, HZ = 470;
    const k = Math.max(this.vw / W, this.vh / H), ox = (this.vw - W * k) / 2, oy = (this.vh - H * k) / 2;
    ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.clearRect(0, 0, this.vw * this.dpr, this.vh * this.dpr);
    ctx.setTransform(k * this.dpr, 0, 0, k * this.dpr, ox * this.dpr, oy * this.dpr);
    const bp = p * (ESCENAS.length - 1), i = Math.min(ESCENAS.length - 2, Math.floor(bp)), f = bp - i;
    const dark = mezcla(PAL[i].d, PAL[i + 1].d, f), lit = mezcla(PAL[i].l, PAL[i + 1].l, f), haze = mezcla(PAL[i].h, PAL[i + 1].h, f), dash = mezcla(PAL[i].r, PAL[i + 1].r, f);
    const rgb = (c: number[], a = 1) => `rgba(${c[0] | 0},${c[1] | 0},${c[2] | 0},${a})`;
    const dist = p * DIST_TOTAL;
    const proy = (z: number) => HZ + (H - HZ) / z;

    // postes reflectores y rayas del centro
    const pasoRaya = 2.2;
    for (let j = Math.floor((dist + 0.4) / pasoRaya); j <= Math.floor((dist + 16) / pasoRaya); j++) {
      const z0 = Math.max(1.02, j * pasoRaya - dist), z1 = j * pasoRaya - dist + 1.0;
      if (z1 <= 1.02) continue;
      const niebla = Math.min(1, Math.max(0, 1 - 1 / z0 * 5.2)) * 0.8;
      const y0 = proy(z0), y1 = proy(z1), w0 = (800 / z0) * 0.016, w1 = (800 / z1) * 0.016;
      ctx.fillStyle = rgb(mezcla(dash, haze, niebla), 0.92);
      ctx.beginPath(); ctx.moveTo(720 - w0, y0); ctx.lineTo(720 + w0, y0); ctx.lineTo(720 + w1, y1); ctx.lineTo(720 - w1, y1); ctx.closePath(); ctx.fill();
    }
    for (let j = Math.floor((dist + 0.4) / 1.6); j <= Math.floor((dist + 15) / 1.6); j++) {
      const z = j * 1.6 - dist; if (z < 1.05) continue;
      const t = 1 / z, y = proy(z), niebla = Math.min(1, Math.max(0, 1 - t * 5)) * 0.85, a = Math.min(1, (15 - z) / 3);
      for (const lado of [-1, 1]) {
        const x = 720 + lado * 800 * t * 1.1, h = 52 * t * 1.7, w = 5.5 * t * 1.7;
        ctx.fillStyle = rgb(mezcla([236, 232, 224], haze, niebla), a); ctx.fillRect(x - w / 2, y - h, w, h);
        ctx.fillStyle = rgb(mezcla([255, 120, 50], haze, niebla), a); ctx.fillRect(x - w / 2, y - h, w, h * 0.22);
      }
    }
    // pinos al borde de la carretera
    const paso = 0.55;
    for (let j = Math.floor((dist + 1) / paso); j <= Math.floor((dist + 15) / paso); j++) {
      for (const lado of [-1, 1]) {
        const sd = hash(j * 2 + (lado > 0 ? 1 : 0));
        if (sd > 0.8) continue;
        const z = j * paso + (hash(j * 3.7) - 0.5) * 0.3 - dist; if (z < 1) continue;
        const lx = 1.5 + hash(j * 9.1 + lado) * 5.2, esc = 0.7 + hash(j * 5.3 + lado) * 0.75, t = 1 / z;
        const x = 720 + lado * 800 * t * lx, y = proy(z), alto = 430 * t * esc, ancho = alto * 0.26;
        if (x < -ancho * 2 || x > W + ancho * 2) continue;
        const a = Math.min(1, (14.5 - z) / 2.5), niebla = Math.min(1, Math.max(0, 1 - t * 5)) * 0.9;
        const col = mezcla(dark, mezcla(haze, dark, 0.5), niebla), luz = mezcla(lit, haze, niebla * 0.6);
        ctx.globalAlpha = a;
        ctx.fillStyle = rgb(col); ctx.fillRect(x - ancho * 0.04, y - alto * 0.1, ancho * 0.08, alto * 0.1);
        for (let n = 0; n < 5; n++) {
          const arriba = y - alto * (1 - n * 0.17), abajo = y - alto * (0.78 - n * 0.17) + alto * 0.05, ww = ancho * (0.38 + n * 0.16);
          ctx.fillStyle = rgb(col); ctx.beginPath(); ctx.moveTo(x, arriba + alto * 0.02); ctx.lineTo(x - ww, abajo); ctx.lineTo(x - ww * 0.4, abajo - alto * 0.02); ctx.lineTo(x + ww * 0.4, abajo - alto * 0.02); ctx.lineTo(x + ww, abajo); ctx.closePath(); ctx.fill();
          ctx.fillStyle = rgb(luz, 0.5); ctx.beginPath(); ctx.moveTo(x, arriba + alto * 0.02); ctx.lineTo(x - lado * ww, abajo); ctx.lineTo(x - lado * ww * 0.78, abajo - alto * 0.012); ctx.closePath(); ctx.fill();
        }
        ctx.globalAlpha = 1;
      }
    }
    // tramo final: el grupo de amigos se aleja rumbo al sol naciente
    const q = this.final();
    if (q > 0.001) {
      const e = q * q * (3 - 2 * q), zi = 2.2, zf = 6.4;
      // [sprite, carril, retraso en z]: el grupo avanza escalonado
      const grupo: [number, number, number][] = [[0, -0.62, 0.5], [1, -0.2, 0.05], [2, 0.22, 0.35], [3, 0.64, 0]];
      ctx.save();
      for (const [i, lane, dz] of [...grupo].sort((p, r) => r[2] - p[2])) {
        const img = this.amigos[i]; if (!img.complete || !img.naturalWidth) continue;
        const z = zi + (zf - zi) * e + dz, t = 1 / z, alto = 640 * t, ancho = alto * img.naturalWidth / img.naturalHeight;
        ctx.globalAlpha = Math.min(1, q * 5);
        ctx.shadowColor = 'rgba(255,190,110,.85)'; ctx.shadowBlur = Math.max(2, alto * 0.04);
        ctx.drawImage(img, 720 + lane * 800 * t - ancho / 2, proy(z) - alto, ancho, alto);
      }
      ctx.restore();
    }
  }

  // ---------- sonido del motor (opcional, sintetizado; se puede cambiar por un audio real) ----------
  alternarSonido() {
    if (this.sonido()) { this.silenciar(); return; }
    if (!this.audio) {
      const ctx = new AudioContext(), g = ctx.createGain(), trem = ctx.createGain(), f = ctx.createBiquadFilter(), o1 = ctx.createOscillator(), o2 = ctx.createOscillator();
      const lfo = ctx.createOscillator(), lg = ctx.createGain();
      o1.type = 'sawtooth'; o2.type = 'triangle'; f.type = 'lowpass'; f.frequency.value = 240; g.gain.value = 0;
      trem.gain.value = 0.65; lfo.frequency.value = 7; lg.gain.value = 0.35;   // golpeteo del motor: 0.3–1.0 del volumen
      lfo.connect(lg); lg.connect(trem.gain);
      o1.connect(f); o2.connect(f); f.connect(trem); trem.connect(g);
      o1.start(); o2.start(); lfo.start();
      this.audio = { ctx, g, o1, o2, f, lfo, lg };
    }
    const a = this.audio;
    try { a.g.disconnect(); } catch { /* ya estaba desconectado */ }
    a.g.connect(a.ctx.destination);
    a.g.gain.cancelScheduledValues(a.ctx.currentTime);
    a.g.gain.setValueAtTime(0.06, a.ctx.currentTime);
    a.ctx.resume();
    this.sonido.set(true);
  }
  /** Silencio total e inmediato: corta la salida y pausa el audio. */
  private silenciar() {
    this.sonido.set(false);
    const a = this.audio; if (!a) return;
    a.g.gain.cancelScheduledValues(a.ctx.currentTime);
    a.g.gain.setValueAtTime(0, a.ctx.currentTime);
    try { a.g.disconnect(); } catch { /* ya estaba desconectado */ }
    a.ctx.suspend();
  }
  private motor(velocidad: number, t: number) {
    const v = Math.min(1, velocidad * 18);
    // aguja: sube al avanzar y vuelve a cero al detenerse
    const meta = v * 150, actual = this.velocidad();
    const nv = actual + (meta - actual) * (meta > actual ? 0.07 : 0.045);
    this.velocidad.set(Math.abs(nv) < 0.15 ? 0 : nv);
    const a = this.audio; if (!a || !this.sonido()) return;
    const now = a.ctx.currentTime;
    a.o1.frequency.setTargetAtTime(38 + v * 34, now, 0.1); a.o2.frequency.setTargetAtTime(19 + v * 17, now, 0.1);
    a.f.frequency.setTargetAtTime(200 + v * 420, now, 0.1); a.lfo.frequency.setTargetAtTime(6.5 + v * 11, now, 0.1);
    a.g.gain.setTargetAtTime(0.06 + v * 0.06, now, 0.2);
  }
}
