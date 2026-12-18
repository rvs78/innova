// Estat de l'alumne: navegador (localStorage) + fitxer de guardats .innova.json
const PREFIX = 'innova-v1:';
const LAST = 'innova-last';
const SESS = 'innova-session';
const SALT = 'innova·FAR1L·ISVH·2026';
let S = null;

const nou = (correu, nom) => ({
  v: 1, correu, nom, creat: Date.now(), desat: Date.now(),
  ia: true, a11y: { gran: false, contrast: false, quiet: false },
  vist: { benvinguda: false },
  projecte: {},
  seccions: {},        // id: { estat: 'en-curs' | 'feta', check: [] }
  prompts: [],         // { id, tasca, seccio, eina, text, original, editat, preferit, notes, data }
  preferitsGuia: [],
  ruta: [],            // { d, seccio, tasca, accio, eina }
});

export const St = {
  get: () => S,
  lastUser: () => { try { return localStorage.getItem(LAST) || ''; } catch { return ''; } },
  sessio: () => { try { return sessionStorage.getItem(SESS); } catch { return null; } },
  carrega(correu) { try { return JSON.parse(localStorage.getItem(PREFIX + correu) || 'null'); } catch { return null; } },
  inicia(correu, nom) {
    S = St.carrega(correu) || nou(correu, nom);
    if (nom) S.nom = nom;
    try { localStorage.setItem(LAST, correu); sessionStorage.setItem(SESS, correu); } catch { /* */ }
    St.desa();
    return S;
  },
  reprèn() { const c = St.sessio(); if (c) { S = St.carrega(c); return !!S; } return false; },
  surt() { try { sessionStorage.removeItem(SESS); } catch { /* */ } S = null; },
  desa() { if (!S) return; S.desat = Date.now(); try { localStorage.setItem(PREFIX + S.correu, JSON.stringify(S)); } catch { /* */ } },
  esborra() { if (!S) return; try { localStorage.removeItem(PREFIX + S.correu); } catch { /* */ } St.surt(); },
  ruta(accio, extra = {}) { if (!S) return; S.ruta.push({ d: Date.now(), accio, ...extra }); if (S.ruta.length > 600) S.ruta.shift(); St.desa(); },
  resum(correu) {
    const x = St.carrega(correu); if (!x) return null;
    return { nom: x.nom, prompts: x.prompts.length, fetes: Object.values(x.seccions).filter(s => s.estat === 'feta').length, desat: x.desat };
  },
};

async function hmac(text) {
  const enc = new TextEncoder();
  const key = await crypto.subtle.importKey('raw', enc.encode(SALT), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']);
  const sig = await crypto.subtle.sign('HMAC', key, enc.encode(text));
  return [...new Uint8Array(sig)].map(b => b.toString(16).padStart(2, '0')).join('');
}

export async function exporta() {
  const estat = JSON.stringify(S);
  const fitxer = JSON.stringify({ app: 'innova', v: 1, estat: S, signatura: await hmac(estat) }, null, 1);
  const net = (S.nom || 'alumne').normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^\w]+/g, '_');
  const data = new Date().toISOString().slice(0, 10);
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([fitxer], { type: 'application/json' }));
  a.download = `Innova_${net}_${data}.innova.json`;
  document.body.append(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 2000);
}

export function importa() {
  return new Promise((resolve, reject) => {
    const inp = Object.assign(document.createElement('input'), { type: 'file', accept: '.json,.innova.json,application/json' });
    inp.onchange = async () => {
      try {
        const f = inp.files[0]; if (!f) return reject(new Error('cap fitxer'));
        if (f.size > 3_000_000) throw new Error('El fitxer és massa gran.');
        const j = JSON.parse(await f.text());
        if (j.app !== 'innova' || !j.estat?.correu) throw new Error("Aquest fitxer no és un fitxer de guardats d'Innova.");
        const ok = (await hmac(JSON.stringify(j.estat))) === j.signatura;
        const actual = St.carrega(j.estat.correu);
        if (actual && actual.desat > j.estat.desat && !confirm('En aquest navegador hi ha guardats més recents d\'aquest correu. Vols substituir-los pels del fitxer?')) return reject(new Error('cancel·lat'));
        localStorage.setItem(PREFIX + j.estat.correu, JSON.stringify(j.estat));
        resolve({ correu: j.estat.correu, nom: j.estat.nom, signat: ok, prompts: j.estat.prompts.length });
      } catch (e) { reject(e); }
    };
    inp.click();
  });
}
