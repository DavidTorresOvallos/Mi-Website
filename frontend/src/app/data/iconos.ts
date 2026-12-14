import { siAngular, siBinance, siCloudflare, siDocker, siGit, siGithub, siHibernate, siJunit5, siMysql, siOpenjdk, siPython, siRailway, siSpringboot, siTelegram, siTypescript, siVercel } from 'simple-icons';

export interface Logo { nombre: string; path: string; color: string; }

const L = (nombre: string, i: { path: string; hex: string }): Logo => ({ nombre, path: i.path, color: '#' + i.hex });

/** Herramientas usadas en los proyectos (iconos de simple-icons, CC0). */
export const LOGOS: Logo[] = [
  L('Java', siOpenjdk), L('Spring Boot', siSpringboot), L('Hibernate', siHibernate), L('JUnit', siJunit5),
  L('Angular', siAngular), L('TypeScript', siTypescript), L('Python', siPython), L('MySQL', siMysql),
  L('Docker', siDocker), L('Railway', siRailway), L('Vercel', siVercel), L('Cloudflare', siCloudflare),
  L('Telegram', siTelegram), L('Binance API', siBinance), L('Git', siGit), L('GitHub', siGithub),
];
