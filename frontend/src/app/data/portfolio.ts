// Todo el contenido del sitio vive aquí (EN por defecto, ES opcional): el portafolio NO depende del backend para verse.
// Regla: nada de datos reales de Pochonance (clientes, cuentas, montos, IPs, credenciales).

export type Lang = 'en' | 'es';

export interface CasoEstudio {
  id: string;
  titulo: string;
  icono: string;
  problema: string;
  solucion: string;
  resultado: string;
  tags: string[];
  demo?: string; // ruta/nombre de demo interactiva (fase 2)
}
export interface Habilidad { grupo: string; items: string[]; }
export interface PasoArquitectura { nombre: string; detalle: string; tipo: 'externo' | 'backend' | 'cliente' | 'datos'; }

// Datos que no cambian con el idioma.
export const CONTACTO = {
  nombre: 'David Torres Ovallos',
  github: 'https://github.com/DavidTorresOvallos',
  linkedin: 'https://www.linkedin.com/in/david-torres-ovallos-281278238/',
  correo: 'davidtorresovallos@gmail.com',
  // Usuario de Telegram SIN @ (p. ej. 'david_torres'); vacío = el botón no se muestra. Nunca el número de teléfono.
  telegram: 'EtNobilis',
  // Clave pública de Web3Forms (web3forms.com) para enviar el formulario sin abrir el correo; vacío = abre el correo como respaldo.
  formKey: 'da4c29fb-1ed1-48f5-8397-5d73224f300a',
};

export interface Contenido {
  rol: string;
  titular: string;
  resumen: string;
  sobreMi: string[];
  metricas: { valor: string; etiqueta: string }[];
  casos: CasoEstudio[];
  arquitectura: PasoArquitectura[];
  habilidades: Habilidad[];
}

export const CONTENIDO: Record<Lang, Contenido> = {
  es: {
    rol: 'Desarrollador de software',
    titular: 'Desarrollador de sistemas · construyo soluciones, no solo código',
    resumen:
      'Construyo sistemas que mueven dinero real y no pueden fallar: integraciones con APIs externas, ' +
      'automatización de procesos y backends concurrentes, con pruebas y diagnóstico en producción.',
    sobreMi: [
      'Soy David, de Cúcuta. De niño quería hacer videojuegos, y de ahí nació mi amor por la ingeniería.',
      'Me gusta leer, las motos y pensar cómo usar las tecnologías nuevas para resolver problemas de personas reales.',
      'Me comunico bien, propongo ideas y busco liderar, pero sobre todo ser humilde para seguir aprendiendo.',
    ],
    metricas: [
      { valor: '2', etiqueta: 'nodos en redundancia' },
      { valor: '3', etiqueta: 'bots de Telegram' },
      { valor: '2.000', etiqueta: 'ventas en prueba de carga' },
      { valor: '7 min', etiqueta: 'para activar el respaldo de pago' },
    ],
    casos: [
      {
        id: 'asignacion', titulo: 'Asignación automática de ventas', icono: '⚖️',
        problema: 'Cada venta debe recibir una cuenta bancaria con cupo disponible, respetando límites por día y canal, sin repetir monto en una misma cuenta y sin que dos ciclos se pisen.',
        solucion: 'Motor transaccional por ciclos que elige la cuenta activa más cercana a su límite donde quepa, con cupos por canal y horario, regla de "no repetidas" y asignación de rescate cuando nada cabe.',
        resultado: 'Reparto determinista y probado con 2.000 ventas simuladas, incluidas ventas liberadas a mitad de ciclo.',
        tags: ['Spring Boot', 'Transacciones', 'Concurrencia', 'JUnit + Mockito'], demo: 'simulador-asignacion',
      },
      {
        id: 'hora-pico', titulo: 'Diagnóstico de un fallo en hora pico', icono: '🔥',
        problema: 'En hora pico, una excepción controlada dejaba la transacción en "rollback-only" y se deshacía el ciclo completo: decenas de asignaciones perdidas y ventas sin mensaje.',
        solucion: 'Rastreé la causa en los logs de producción, aislé la excepción con noRollbackFor, programé los envíos después del commit y añadí un barrido de recuperación.',
        resultado: 'Causa raíz documentada, arreglo cubierto por pruebas de resistencia y sin perder asignaciones.',
        tags: ['Logs de producción', 'Rollback', 'afterCommit', 'Pruebas de carga'],
      },
      {
        id: 'verificacion', titulo: 'Verificación de pagos con respaldo', icono: '🛡️',
        problema: 'El pago de un cliente puede no notificarse por la vía principal (correo del banco) y la venta queda esperando sin que nadie lo sepa.',
        solucion: 'Segunda fuente de pagos y flujo de contingencia: a los 7 minutos se crea una comprobación que toma un nodo, entra al banco y notifica; si nadie la toma en 5 minutos, salta una alerta.',
        resultado: 'Ningún pago queda en el aire sin que una persona o un nodo lo revise.',
        tags: ['Redundancia', 'Colas', 'Cloudflare Worker', 'Alertas'], demo: 'linea-de-tiempo-pago',
      },
      {
        id: 'binance', titulo: 'Resiliencia frente a límites de la API', icono: '🌐',
        problema: 'La API de un exchange bloqueaba la IP por consumo ajeno: la salida compartida del hosting agotaba el límite.',
        solucion: 'Medí el peso real por minuto, añadí respeto al bloqueo con reintento gradual y enruté las llamadas por un proxy propio en una VPS con IP dedicada.',
        resultado: 'El peso por minuto bajó de miles a casi cero y el sondeo de órdenes volvió a ser estable.',
        tags: ['Backoff', 'Proxy HTTP', 'Observabilidad', 'VPS'],
      },
      {
        id: 'movimientos', titulo: 'Lectura automática de movimientos bancarios', icono: '🤖',
        problema: 'Detectar pagos y retiros en tiempo real en varias cuentas sin que el banco bloquee la sesión.',
        solucion: 'Procesos Python con Playwright repartidos en dos PCs (nodos A y B), con latido, colas por nodo, captura de incidentes y navegación solo por clics.',
        resultado: 'Detección en tiempo real repartida en dos IP para evitar bloqueos, con alertas si un nodo cae.',
        tags: ['Python', 'Playwright', 'Nodos', 'Telegram'],
      },
      {
        id: 'telegram', titulo: 'Bots de Telegram y Mini App', icono: '💬',
        problema: 'Los retiradores y operadores necesitan pedir y confirmar retiros, y recibir avisos, desde el celular.',
        solucion: 'Bots para cuentas P2P, retiros y saldos, y una Mini App que confirma retiros y concilia contra el banco.',
        resultado: 'Operación diaria desde Telegram, con confirmación automática de retiros.',
        tags: ['Telegram Bot API', 'Mini App', 'Webhooks'],
      },
    ],
    arquitectura: [
      { nombre: 'Cliente P2P', detalle: 'Orden y chat en el exchange', tipo: 'externo' },
      { nombre: 'Backend Spring Boot', detalle: 'Asignación, verificación, retiros', tipo: 'backend' },
      { nombre: 'MySQL', detalle: 'Cuentas, órdenes, cajas', tipo: 'datos' },
      { nombre: 'Nodos A y B', detalle: 'Leen el banco y avisan pagos', tipo: 'cliente' },
      { nombre: 'Bots Telegram', detalle: 'Cuentas, retiros, saldos', tipo: 'cliente' },
      { nombre: 'Frontend Angular', detalle: 'Panel de operación', tipo: 'cliente' },
    ],
    habilidades: [
      { grupo: 'Backend', items: ['Java 17', 'Spring Boot 3', 'JPA / Hibernate', 'MySQL', 'JUnit', 'Mockito'] },
      { grupo: 'Frontend', items: ['Angular', 'TypeScript', 'RxJS', 'PrimeNG', 'SCSS'] },
      { grupo: 'Automatización', items: ['Python', 'Playwright', 'Telegram Bot API', 'Cloudflare Workers'] },
      { grupo: 'Operación', items: ['Railway', 'Vercel', 'Docker', 'Git / GitHub', 'Logs y diagnóstico'] },
      { grupo: 'También conozco', items: ['Ruby on Rails', 'PostgreSQL', 'Python'] },
    ],
  },
  en: {
    rol: 'Software developer',
    titular: 'Systems developer · I build solutions, not just code',
    resumen:
      'I build systems that move real money and cannot fail: integrations with external APIs, ' +
      'process automation and concurrent backends, backed by tests and production diagnostics.',
    sobreMi: [
      'I\u2019m David, from Cúcuta, Colombia. As a kid I wanted to make video games, and that is where my love for engineering began.',
      'I like reading, motorcycles, and thinking about how to use new technology to solve real people\u2019s problems.',
      'I communicate well, bring ideas and try to lead, but above all I aim to stay humble and keep learning.',
    ],
    metricas: [
      { valor: '2', etiqueta: 'redundant nodes' },
      { valor: '3', etiqueta: 'Telegram bots' },
      { valor: '2,000', etiqueta: 'sales in the load test' },
      { valor: '7 min', etiqueta: 'to trigger the payment fallback' },
    ],
    casos: [
      {
        id: 'asignacion', titulo: 'Automatic sale allocation', icono: '⚖️',
        problema: 'Every sale must get a bank account with available quota, respecting daily and channel limits, never repeating an amount on the same account and without two cycles stepping on each other.',
        solucion: 'A cycle-based transactional engine that picks the active account closest to its limit where the sale fits, with quotas per channel and schedule, a "no repeats" rule and a rescue allocation when nothing fits.',
        resultado: 'Deterministic allocation, tested with 2,000 simulated sales, including sales released mid-cycle.',
        tags: ['Spring Boot', 'Transactions', 'Concurrency', 'JUnit + Mockito'], demo: 'simulador-asignacion',
      },
      {
        id: 'hora-pico', titulo: 'Diagnosing a peak-hour failure', icono: '🔥',
        problema: 'At peak hours, a handled exception left the transaction "rollback-only" and the whole cycle was undone: dozens of allocations lost and sales left without a message.',
        solucion: 'I traced the cause in production logs, isolated the exception with noRollbackFor, scheduled the sends after the commit and added a recovery sweep.',
        resultado: 'Root cause documented, fix covered by stress tests and no allocations lost.',
        tags: ['Production logs', 'Rollback', 'afterCommit', 'Load testing'],
      },
      {
        id: 'verificacion', titulo: 'Payment verification with a fallback', icono: '🛡️',
        problema: 'A customer’s payment may not be reported through the main channel (the bank email) and the sale waits with nobody knowing.',
        solucion: 'A second payment source and a contingency flow: after 7 minutes a check is created that a node picks up, logs into the bank and reports; if nobody takes it within 5 minutes, an alert fires.',
        resultado: 'No payment is left hanging without a person or a node reviewing it.',
        tags: ['Redundancy', 'Queues', 'Cloudflare Worker', 'Alerts'], demo: 'linea-de-tiempo-pago',
      },
      {
        id: 'binance', titulo: 'Resilience against API rate limits', icono: '🌐',
        problema: 'An exchange API kept banning the IP because of other tenants’ traffic: the hosting’s shared outbound IP exhausted the limit.',
        solucion: 'I measured the real weight per minute, added ban awareness with gradual retry and routed calls through my own proxy on a VPS with a dedicated IP.',
        resultado: 'Weight per minute dropped from thousands to almost zero and order polling became stable again.',
        tags: ['Backoff', 'HTTP proxy', 'Observability', 'VPS'],
      },
      {
        id: 'movimientos', titulo: 'Automated bank transaction reading', icono: '🤖',
        problema: 'Detect payments and withdrawals in real time across several accounts without the bank blocking the session.',
        solucion: 'Python processes with Playwright spread across two PCs (nodes A and B), with heartbeat, per-node queues, incident capture and click-only navigation.',
        resultado: 'Real-time detection split across two IPs to avoid blocks, with alerts if a node goes down.',
        tags: ['Python', 'Playwright', 'Nodes', 'Telegram'],
      },
      {
        id: 'telegram', titulo: 'Telegram bots and Mini App', icono: '💬',
        problema: 'Withdrawal agents and operators need to request and confirm withdrawals, and receive alerts, from their phones.',
        solucion: 'Bots for P2P accounts, withdrawals and balances, and a Mini App that confirms withdrawals and reconciles against the bank.',
        resultado: 'Daily operations run from Telegram, with automatic withdrawal confirmation.',
        tags: ['Telegram Bot API', 'Mini App', 'Webhooks'],
      },
    ],
    arquitectura: [
      { nombre: 'P2P customer', detalle: 'Order and chat on the exchange', tipo: 'externo' },
      { nombre: 'Spring Boot backend', detalle: 'Allocation, verification, withdrawals', tipo: 'backend' },
      { nombre: 'MySQL', detalle: 'Accounts, orders, cash boxes', tipo: 'datos' },
      { nombre: 'Nodes A and B', detalle: 'Read the bank and report payments', tipo: 'cliente' },
      { nombre: 'Telegram bots', detalle: 'Accounts, withdrawals, balances', tipo: 'cliente' },
      { nombre: 'Angular frontend', detalle: 'Operations dashboard', tipo: 'cliente' },
    ],
    habilidades: [
      { grupo: 'Backend', items: ['Java 17', 'Spring Boot 3', 'JPA / Hibernate', 'MySQL', 'JUnit', 'Mockito'] },
      { grupo: 'Frontend', items: ['Angular', 'TypeScript', 'RxJS', 'PrimeNG', 'SCSS'] },
      { grupo: 'Automation', items: ['Python', 'Playwright', 'Telegram Bot API', 'Cloudflare Workers'] },
      { grupo: 'Operations', items: ['Railway', 'Vercel', 'Docker', 'Git / GitHub', 'Logs & diagnostics'] },
      { grupo: 'Also familiar with', items: ['Ruby on Rails', 'PostgreSQL', 'Python'] },
    ],
  },
};

export const CASOS_TOTAL = CONTENIDO.en.casos.length;

// Textos de la interfaz.
export interface Textos {
  navSobre: string; navProyectos: string; navStack: string; navResumen: string; navContacto: string;
  heroArrancar: string; heroResumen: string;
  paradas: Record<string, string>; proyecto: string;
  expPuente: string; formChip: string;
  titulo: string;
  ascAuto: string;
  ascLinea1: string; ascLinea2: string;
  ascChip: string; ascTitulo: string; ascSub: string; ascNota: string; ascEje: string; meses: string[];
  proyChip: string; proyTitulo: string; proyTexto: string;
  prologoA: string; prologoB: string; prologoC: string; prologoBoton: string;
  pruebaChip: string; pruebaTitulo: string; pruebas: { t: string; d: string }[]; pruebaCierre: string; idiomasLinea: string;
  trayChip: string; trayTitulo: string; expTitulo: string; expCargo: string; expFecha: string; expLugar: string; expDetalle: string; formTitulo: string; formCarrera: string; formUni: string; formFecha: string; formNota: string;
  trabajoChip: string; trabajoTitulo: string; trabajoLead: string; trabajoFlujo: string[]; trabajoAuto: string; trabajoEnfoque: string[]; trabajoImgAlt: string; trabajoImgPie: string; trabajoTags: string[];
  vidaChip: string; vidaTitulo: string; vidaSub: string; vidaHitos: { a: string; t: string[] }[];
  sobreTitulo: string; sobreChip: string; lugar: string; sobreTags: string[]; fotoAlt: string;
  problema: string; solucion: string; resultado: string;
  tallerChip: string; tallerTitulo: string;
  cTitulo: string; cNombre: string; cCorreo: string; cMensaje: string; cEnviar: string; cEnviando: string; cOk: string; cError: string; cFaltan: string; cCorreoAbierto: string;
  destinoChip: string; destinoTitulo: string; destinoTexto: string; destinoGracias: string;
  resumenQuien: string; resumenDatos: string[]; resumenLista: string[]; resumenTitulo: string; resumenProyectos: string; resumenStack: string; irContacto: string; hacerViaje: string; cerrar: string;
  preguntaMotor: string; si: string; no: string;
  sonidoOn: string; sonidoOff: string; idioma: string; motoAlt: string; salida: string; espejo: string; anterior: string; siguiente: string;
}

export const UI: Record<Lang, Textos> = {
  es: {
    navSobre: 'Sobre mí', navProyectos: 'Proyectos', navStack: 'Stack', navResumen: 'Resumen rápido', navContacto: 'Contacto',
    heroArrancar: 'Arrancar el viaje ↓', heroResumen: 'Ver resumen rápido',
    paradas: { formacion: 'Formación', ascenso: 'El ascenso', proyectos: 'Mis proyectos', prologo: 'Prólogo', prueba: 'La prueba', salida: 'Salida', vida: 'Mi historia', trabajo: 'Mi trabajo', 'sobre-mi': 'Sobre mí', trayectoria: 'Mi camino', 'proy-1': 'Colinas 1–2', 'proy-2': 'Colinas 3–4', 'proy-3': 'Colinas 5–6', taller: 'Taller · Stack', destino: 'Hablemos' },
    proyecto: 'Proyecto',
    expPuente: 'Así ha crecido la operación ↓', formChip: 'Formación',
    titulo: 'David Torres · Mi Biker Curriculum',
    ascAuto: 'La verificación de pagos es automática: el sistema detecta el pago y lo confirma sin intervención humana.',
    ascLinea1: 'Con los sistemas (datos reales)', ascLinea2: 'Ritmo de las primeras semanas (referencia)',
    ascChip: 'El ascenso', ascTitulo: 'Las ventas semanales se multiplicaron por más de {n} en cinco meses', ascSub: 'Ventas P2P semanales de Pochonance',
    ascNota: 'Datos reales, expresados como índice (promedio de las 4 primeras semanas = 1×), media móvil de 3 semanas. Sin cifras absolutas del negocio.', ascEje: 'veces', meses: ['Jul', 'Ago', 'Sep', 'Oct', 'Nov', 'Dic'],
    proyChip: 'Mis proyectos', proyTitulo: 'Mis proyectos', proyTexto: 'Soluciones reales, en producción y con dinero real. Estas son las herramientas con las que las construí.',
    prologoA: '¿Buscas sistemas?', prologoB: '¿Buscas soluciones?', prologoC: 'Entonces sigue el camino.', prologoBoton: 'Comenzar el camino ↓',
    pruebaChip: 'La prueba', pruebaTitulo: 'La IA escribe código. Yo respondo por el sistema.',
    pruebas: [
      { t: 'Reproduzco el problema en local', d: 'Un fallo solo aparecía en hora pico. Lo reproduje en local a partir de los registros y hallé su causa raíz, sin experimentar sobre dinero real.' },
      { t: 'Mido antes de cambiar', d: 'Medí el consumo real contra la API de un exchange y reencaminé las llamadas: de miles de peso por minuto a casi cero.' },
      { t: 'Diseño para cuando algo falla', d: 'Si un pago no se reporta, a los 7 minutos entra una segunda comprobación y, si nadie la toma, salta una alerta.' },
      { t: 'Lo demuestro con pruebas', d: 'El motor de asignación se verificó con 2.000 ventas simuladas y cada arreglo queda cubierto por pruebas.' },
    ],
    pruebaCierre: 'Uso IA todos los días, como herramienta. El criterio y la responsabilidad son míos.',
    idiomasLinea: 'Idiomas: español (nativo) · inglés (B1)',
    trayChip: 'Trayectoria', trayTitulo: 'Mi camino hasta aquí', expTitulo: 'Experiencia', expCargo: 'Desarrollador de software', expFecha: 'Mayo 2026 – actualidad',
    expLugar: 'Pochonance · plataforma financiera de compraventa P2P de cripto', expDetalle: 'Backend en Java y Spring Boot, frontend en Angular y automatización. Diagnóstico en producción, pruebas y mejoras sobre un sistema que opera todos los días.',
    formTitulo: 'Formación', formCarrera: 'Ingeniería de Sistemas', formUni: 'Universidad Francisco de Paula Santander', formFecha: 'Desde 2017', formNota: 'Cúcuta, Norte de Santander, Colombia',
    trabajoImgAlt: 'Pantalla de acceso de la plataforma Pochonance', trabajoImgPie: 'Pochonance · la plataforma en la que trabajo',
    trabajoChip: 'Mi trabajo', trabajoTitulo: 'Lo que hago', trabajoTags: ['Java', 'Spring Boot', 'Angular', 'Python', 'MySQL', 'Automatización'],
    trabajoLead: 'Desarrollador principal en Pochonance, plataforma financiera de compraventa P2P de cripto.',
    trabajoFlujo: ['Venta', 'Asignación', 'Verificación', 'Retiro'], trabajoAuto: 'Todo el recorrido, automatizado.',
    trabajoEnfoque: ['Mi enfoque no es solo hacer un sistema que se vea bonito: es crear una solución real que genere un ', 'retorno real', ' para el negocio, con ingresos y ganancias que se puedan medir.'],
    vidaChip: 'Mi historia', vidaTitulo: 'Antes del código, el camino', vidaSub: 'Un recorrido corto por mi vida',
    vidaHitos: [
      { a: '1999', t: ['Nací', '28 de mayo'] },
      { a: 'De niño', t: ['Soñaba con hacer', 'videojuegos'] },
      { a: '2016', t: ['Terminé', 'el colegio'] },
      { a: '2017', t: ['Comencé mi carrera de', 'Ingeniería de Sistemas'] },
      { a: 'Con amigos', t: ['Inicié un estudio', 'de videojuegos'] },
      { a: '2026', t: ['Mi primer trabajo', 'como desarrollador'] },
    ],
    sobreTitulo: 'Parada en el mirador', sobreChip: 'Sobre mí', lugar: 'Cúcuta, Colombia', sobreTags: ['Motos', 'Lectura', 'Videojuegos', 'Nuevas tecnologías'],
    fotoAlt: 'Retrato de David Torres en una terraza, con banderas de Colombia al fondo',
    problema: 'Problema', solucion: 'Solución', resultado: 'Resultado',
    tallerChip: 'Taller', tallerTitulo: 'Con qué construyo',
    cTitulo: 'Escríbeme', cNombre: 'Tu nombre', cCorreo: 'Tu correo', cMensaje: 'Tu mensaje', cEnviar: 'Enviar mensaje', cEnviando: 'Enviando…',
    cOk: '¡Mensaje enviado! Te responderé pronto.', cError: 'No se pudo enviar. Inténtalo de nuevo o escríbeme por LinkedIn.', cFaltan: 'Completa tu nombre, un correo válido y tu mensaje.',
    cCorreoAbierto: 'Se abrió tu aplicación de correo con el mensaje listo: envíalo desde ahí para que me llegue.',
    destinoChip: 'Destino', destinoTitulo: 'HABLEMOS', destinoTexto: 'Si buscas a alguien que lleve un sistema de la idea a producción, escríbeme.', destinoGracias: 'Gracias por acompañarme en el viaje.',
    resumenQuien: 'Soy David, de Cúcuta (Colombia). Creo sistemas que resuelven problemas reales y generan retorno real. Hoy soy desarrollador principal en Pochonance, una plataforma financiera P2P de cripto.',
    resumenDatos: ['Cúcuta, Colombia', 'Pochonance · desde mayo 2026', 'Ingeniería de Sistemas · UFPS', 'Español nativo · Inglés B1', 'Apasionado por las motos'],
    resumenLista: ['Asignación automática de ventas', 'Verificación de pagos', 'Diagnóstico de fallos en producción', 'Resiliencia ante los límites de Binance', 'Lectura automática de movimientos', 'Bots de Telegram y Mini App'],
    resumenTitulo: 'Resumen rápido', resumenProyectos: 'Proyectos que he hecho', resumenStack: 'Stack', irContacto: 'Ir a contacto', hacerViaje: 'Hacer el viaje', cerrar: 'Cerrar',
    preguntaMotor: '¿Quieres encender el motor para acompañarme en este viaje?', si: 'Sí', no: 'No',
    sonidoOn: 'Silenciar el motor', sonidoOff: 'Encender el motor', idioma: 'Cambiar idioma', motoAlt: 'Manubrio de una moto café racer visto desde el piloto', salida: 'Volver a la salida', espejo: 'Retrovisor', anterior: 'Estación anterior', siguiente: 'Siguiente estación',
  },
  en: {
    navSobre: 'About', navProyectos: 'Projects', navStack: 'Stack', navResumen: 'Quick summary', navContacto: 'Contact',
    heroArrancar: 'Start the journey ↓', heroResumen: 'See quick summary',
    paradas: { formacion: 'Education', ascenso: 'The climb', proyectos: 'My projects', prologo: 'Prologue', prueba: 'The proof', salida: 'Departure', vida: 'My story', trabajo: 'My work', 'sobre-mi': 'About me', trayectoria: 'My path', 'proy-1': 'Hills 1–2', 'proy-2': 'Hills 3–4', 'proy-3': 'Hills 5–6', taller: 'Workshop · Stack', destino: 'Let’s talk' },
    proyecto: 'Project',
    expPuente: 'How the operation has grown ↓', formChip: 'Education',
    titulo: 'David Torres · My Biker Curriculum',
    ascAuto: 'Payment verification is automatic: the system detects the payment and confirms it with no human intervention.',
    ascLinea1: 'With the systems (real data)', ascLinea2: 'Pace of the first weeks (reference)',
    ascChip: 'The climb', ascTitulo: 'Weekly sales multiplied by more than {n} in five months', ascSub: 'Weekly P2P sales at Pochonance',
    ascNota: 'Real data, shown as an index (average of the first 4 weeks = 1×), 3-week moving average. No absolute business figures.', ascEje: '×', meses: ['Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
    proyChip: 'My projects', proyTitulo: 'My projects', proyTexto: 'Real solutions, running in production with real money. These are the tools I built them with.',
    prologoA: 'Looking for systems?', prologoB: 'Looking for solutions?', prologoC: 'Then follow the road.', prologoBoton: 'Start the road ↓',
    pruebaChip: 'The proof', pruebaTitulo: 'AI writes code. I answer for the system.',
    pruebas: [
      { t: 'I reproduce it locally', d: 'A failure only showed up at peak hour. I reproduced it locally from the logs and found the root cause, without experimenting on real money.' },
      { t: 'I measure before I change', d: 'I measured real usage against an exchange API and rerouted the calls: from thousands of weight per minute to almost zero.' },
      { t: 'I design for when things fail', d: 'If a payment is not reported, a second check kicks in after 7 minutes and, if nobody takes it, an alert fires.' },
      { t: 'I prove it with tests', d: 'The allocation engine was verified with 2,000 simulated sales and every fix is covered by tests.' },
    ],
    pruebaCierre: 'I use AI every day, as a tool. The judgment and the responsibility are mine.',
    idiomasLinea: 'Languages: Spanish (native) · English (B1)',
    trayChip: 'Path', trayTitulo: 'My path so far', expTitulo: 'Experience', expCargo: 'Software developer', expFecha: 'May 2026 – present',
    expLugar: 'Pochonance · financial platform for P2P crypto trading', expDetalle: 'Backend in Java and Spring Boot, Angular frontend and automation. Production diagnostics, testing and improvements on a system that runs every day.',
    formTitulo: 'Education', formCarrera: 'Systems Engineering', formUni: 'Universidad Francisco de Paula Santander', formFecha: 'Since 2017', formNota: 'Cúcuta, Norte de Santander, Colombia',
    trabajoImgAlt: 'Login screen of the Pochonance platform', trabajoImgPie: 'Pochonance · the platform I work on',
    trabajoChip: 'My work', trabajoTitulo: 'What I do', trabajoTags: ['Java', 'Spring Boot', 'Angular', 'Python', 'MySQL', 'Automation'],
    trabajoLead: 'Main developer at Pochonance, a financial platform for P2P crypto trading.',
    trabajoFlujo: ['Sale', 'Allocation', 'Verification', 'Withdrawal'], trabajoAuto: 'The whole route, automated.',
    trabajoEnfoque: ['My approach is not just to build a system that looks good: it is to create a real solution that generates a ', 'real return', ' for the business, with income and profit you can measure.'],
    vidaChip: 'My story', vidaTitulo: 'Before the code, the road', vidaSub: 'A short ride through my life',
    vidaHitos: [
      { a: '1999', t: ['Born', 'May 28'] },
      { a: 'As a kid', t: ['I dreamed of', 'making video games'] },
      { a: '2016', t: ['Finished', 'high school'] },
      { a: '2017', t: ['I started my degree in', 'Systems Engineering'] },
      { a: 'With friends', t: ['I started a video', 'game studio'] },
      { a: '2026', t: ['My first job', 'as a developer'] },
    ],
    sobreTitulo: 'Stop at the lookout', sobreChip: 'About me', lugar: 'Cúcuta, Colombia', sobreTags: ['Motorcycles', 'Reading', 'Video games', 'New technology'],
    fotoAlt: 'Portrait of David Torres on a terrace with Colombian flags in the background',
    problema: 'Problem', solucion: 'Solution', resultado: 'Result',
    tallerChip: 'Workshop', tallerTitulo: 'What I build with',
    cTitulo: 'Write me', cNombre: 'Your name', cCorreo: 'Your email', cMensaje: 'Your message', cEnviar: 'Send message', cEnviando: 'Sending…',
    cOk: 'Message sent! I will reply soon.', cError: 'Could not send. Try again or reach me on LinkedIn.', cFaltan: 'Please add your name, a valid email and your message.',
    cCorreoAbierto: 'Your email app opened with the message ready: send it from there so it reaches me.',
    destinoChip: 'Destination', destinoTitulo: 'LET’S TALK', destinoTexto: 'If you are looking for someone to take a system from idea to production, write to me.', destinoGracias: 'Thanks for riding along.',
    resumenQuien: 'I’m David, from Cúcuta (Colombia). I build systems that solve real problems and generate a real return. Today I’m the main developer at Pochonance, a P2P crypto financial platform.',
    resumenDatos: ['Cúcuta, Colombia', 'Pochonance · since May 2026', 'Systems Engineering · UFPS', 'Spanish native · English B1', 'Passionate about motorcycles'],
    resumenLista: ['Automatic sale allocation', 'Payment verification', 'Diagnosing production failures', 'Resilience against Binance rate limits', 'Automatic movement reading', 'Telegram bots and Mini App'],
    resumenTitulo: 'Quick summary', resumenProyectos: 'Projects I’ve built', resumenStack: 'Stack', irContacto: 'Go to contact', hacerViaje: 'Take the journey', cerrar: 'Close',
    preguntaMotor: 'Want to start the engine and ride along with me on this journey?', si: 'Yes', no: 'No',
    sonidoOn: 'Mute the engine', sonidoOff: 'Start the engine', idioma: 'Change language', motoAlt: 'Café racer motorcycle handlebar seen from the rider’s point of view', salida: 'Back to the start', espejo: 'Mirror', anterior: 'Previous stop', siguiente: 'Next stop',
  },
};
