// Motor de prompts local (sense IA): plantilla RCTFL + respostes + adaptador de l'eina.
import { TASCA, PREGUNTES, LIMITS_BASE, LIMITS_SALUT } from '../data/sections.js';
import { EINA } from '../data/eines.js';
import { SENTITS } from '../data/sentits.js';

export const BLOCS = [['r', 'Rol'], ['c', 'Context'], ['t', 'Tasca'], ['f', 'Format'], ['l', 'Límits']];

// Valors derivats del projecte de l'alumne
export function valors(projecte = {}, respostes = {}) {
  const v = { ...projecte, ...respostes };
  const s = SENTITS.find(x => x.id === v.sentit);
  if (s) v.sentit = s.art;
  if (v.malaltia && !v.mesh) {
    const m = SENTITS.flatMap(x => x.malalties).find(m => m.ca.toLowerCase() === String(v.malaltia).toLowerCase());
    v.mesh = m ? m.mesh : '[[TERME MeSH: busca\'l al MeSH Browser]]';
  }
  if (v.malaltia) v.malaltia = String(v.malaltia).toLowerCase();
  if (!v.format) v.format = 'En una taula';
  if (!v.lliurament) v.lliurament = '[[DATA DE LLIURAMENT]]';
  if (!v.nomApp) v.nomApp = '[[NOM DE L\'APP]]';
  return v;
}

const cap = s => s ? s.charAt(0).toUpperCase() + s.slice(1) : s;

export function omple(text, v) {
  return String(text || '').replace(/\{(\w+)\}/g, (_, k) => {
    const x = v[k];
    if (x === undefined || x === null || x === '') return `[[${(PREGUNTES[k]?.text || k).replace(/\?$/, '').toUpperCase()}]]`;
    return x;
  }).replace(/(^|\.\s+)([a-zà-ú])/g, (m, a, b) => a + b.toUpperCase());
}

// Construeix els blocs omplerts d'una tasca
export function blocs(tascaId, projecte, respostes) {
  const t = TASCA[tascaId];
  const v = valors(projecte, respostes);
  if (t.tipus === 'imatge' || t.tipus === 'video') {
    return { visual: true, camps: t.camps.map(([k, x]) => [k, omple(x, v)]) };
  }
  const l = [omple(t.l, v), LIMITS_BASE, t.salut ? LIMITS_SALUT : ''].filter(Boolean).join(' ');
  const llengua = v.llengua ? ` Respon en ${v.llengua}.` : '';
  return { visual: false, r: omple(t.r, v), c: omple(t.c, v), t: omple(t.t, v), f: cap(omple(t.f, v)), l: l + llengua };
}

// Adaptadors: mateix contingut, forma diferent segons l'eina
export function adapta(b, einaId) {
  const e = EINA[einaId] || { adapt: 'md' };
  if (b.visual) {
    if (e.id === 'flow' || e.id === 'dreamina' || e.id === 'pixverse' || e.id === 'kling' || e.id === 'hailuo') {
      return b.camps.map(([k, x]) => `${k}: ${x}.`).join(' ').replace(/\.\./g, '.');
    }
    return b.camps.map(([k, x]) => `${k}: ${x}`).join('\n');
  }
  switch (e.adapt) {
    case 'xml':
      return `<rol>${b.r}</rol>\n<context>${b.c}</context>\n<tasca>${b.t}</tasca>\n<format>${b.f}</format>\n<limits>${b.l}</limits>`;
    case 'gemini':
      return `${b.r} ${b.c}\n\n${b.t}\n\nFormat: ${b.f}\n\nImportant: ${b.l}`;
    case 'cerca':
      return `${b.t}\n\nRol: ${b.r}\nContext: ${b.c}\nFonts: prioritza fonts oficials (OMS, Canal Salut, CIMA, MedlinePlus) i articles revisats per experts dels últims 5 anys. Cita cada dada amb el seu enllaç.\nFormat: ${b.f}\nLímits: ${b.l}`;
    case 'notebook':
      return `Fes servir NOMÉS les fonts carregades en aquest quadern i indica de quina font surt cada idea.\n\n${b.r} ${b.c}\n\n${b.t}\n\nFormat: ${b.f}\nLímits: ${b.l}`;
    default:
      return `### Rol\n${b.r}\n\n### Context\n${b.c}\n\n### Tasca\n${b.t}\n\n### Format\n${b.f}\n\n### Límits\n${b.l}`;
  }
}

export function genera(tascaId, projecte, respostes, einaId) {
  const b = blocs(tascaId, projecte, respostes);
  return { text: adapta(b, einaId), blocs: b };
}

// Variants ràpides (locals)
export const VARIANTS = {
  curt: { t: 'Més curt', afegeix: 'Respon en un màxim de 120 paraules.' },
  detall: { t: 'Més detallat', afegeix: 'Dona més detall i un exemple per a cada punt.' },
  pro: { t: 'Per a un professional', afegeix: 'Adreça la resposta a un professional sanitari, amb terminologia tècnica.' },
  pas: { t: 'Pas a pas', afegeix: 'Fes-ho pas a pas i espera la meva confirmació abans de continuar.' },
};

// Avaluador local RCTFL d'un prompt (també dels editats per l'alumne)
const RX = {
  r: /(actua com|ets (el|la|un|una|el meu|la meva)|<rol>|### rol|fes de )/i,
  c: /(soc alumne|context|<context>|faig un treball|estudio|investigo|la meva solució|tinc |per a (joves|la|el|persones|professionals))/i,
  t: /\b(fes|crea|explica|resumeix|proposa|classifica|converteix|revisa|busca|dona'm|digues-me|analitza|escriu|identifica|transforma|indica|tradueix|avalua|divideix)\b/i,
  f: /(format|taula|llista|esquema|pics|paraules|passos|blocs|numera|srt)/i,
  l: /(no inventis|límits|<limits>|no facis|no escriguis|no canviïs|no afegeixis|evita|només el que|\[verificar\])/i,
};
export function avalua(text) {
  const s = String(text || '');
  const peces = Object.fromEntries(Object.entries(RX).map(([k, rx]) => [k, rx.test(s)]));
  const paraules = s.split(/\s+/).filter(Boolean).length;
  const buits = (s.match(/\[\[[^\]]+\]\]/g) || []).length;
  let punts = Object.values(peces).filter(Boolean).length * 17;
  if (paraules >= 25 && paraules <= 450) punts += 10; else punts += 3;
  if (!/(dni|nie|\d{9}|@)/i.test(s)) punts += 5;
  punts = Math.min(100, punts);
  const consells = [];
  if (!peces.r) consells.push('Falta el Rol: comença amb «Actua com a farmacèutic comunitari…».');
  if (!peces.c) consells.push('Falta el Context: digues qui ets i per a qui és (p. ex. «per a joves que van a la piscina»).');
  if (!peces.t) consells.push('La Tasca ha de començar amb un verb clar: «Fes», «Explica», «Classifica»…');
  if (!peces.f) consells.push('Indica el Format: «en una taula: signe | quan derivar».');
  if (!peces.l) consells.push('Afegeix Límits: «No inventis dades; marca amb [VERIFICAR] el que no sàpigues».');
  if (paraules > 450) consells.push('És molt llarg: divideix-lo en dos prompts.');
  return { punts, peces, paraules, buits, consells: consells.slice(0, 3) };
}
