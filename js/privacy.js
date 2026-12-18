// Privacitat: detector local de dades personals i porta abans de fer servir la IA.
const PATRONS = [
  [/\b\d{8}[A-HJ-NP-TV-Z]\b/i, 'un DNI'],
  [/\b[XYZ]\d{7}[A-HJ-NP-TV-Z]\b/i, 'un NIE'],
  [/(\+34\s?)?\b[6789]\d{2}[\s.-]?\d{3}[\s.-]?\d{3}\b/, 'un telèfon'],
  [/\b[\w.+-]+@[\w-]+\.[\w.]+\b/, 'un correu electrònic'],
  [/\b[A-Z]{4}\s?\d{10}\b/, 'una targeta sanitària (CIP)'],
  [/\b(0?[1-9]|[12]\d|3[01])[/-](0?[1-9]|1[0-2])[/-](19|20)\d{2}\b/, 'una data de naixement'],
  [/\b(carrer|c\/|avinguda|avda\.?|plaça|passeig)\s+[A-ZÀ-Ú]/i, 'una adreça'],
  [/\b(el meu|la meva|els meus|les meves)\s+(pare|mare|avi|àvia|germà|germana|tiet|tieta|cosí|cosina|amic|amiga|veí|veïna|parella|nòvi[oa]?|professor|professora)\b/i, 'informació d\'una persona propera'],
  [/\b(mi|mis)\s+(padre|madre|abuel[oa]|herman[oa]|tí[oa]|prim[oa]|amig[oa]|vecin[oa]|novi[oa])\b/i, 'información de una persona cercana'],
  [/\b(jo tinc|tinc diagnosticat|em van diagnosticar|prenc (la|el|les|els) medicació)\b/i, 'dades de salut teves'],
];

export function detecta(text) {
  const s = String(text || '').replace(/\[\[[^\]]*\]\]/g, '');
  return PATRONS.filter(([rx]) => rx.test(s)).map(([, nom]) => nom);
}

export const COMPROMISOS = [
  'No escriuré noms, fotos ni dades de salut reals de ningú: només casos inventats.',
  "Faré servir el correu d'estudi o un àlies, no el personal.",
  "Respectaré l'edat mínima de cada servei (si no la tinc, triaré una alternativa).",
  "Comprovaré cada dada en una font fiable: la IA s'equivoca i inventa referències.",
];
