// Comprova dades i motor: totes les plantilles generen prompts sense variables {x} sense omplir.
import { SECCIONS, TASCA, PREGUNTES, GRUPS } from '../data/sections.js';
import { EINA, CATEGORIES } from '../data/eines.js';
import { SENTITS } from '../data/sentits.js';
import { genera, avalua } from '../js/engine.js';
let errors = 0; const err = m => { console.error('✗', m); errors++; };
const proj = { sentit: 'oida', malaltia: 'Otitis externa', public: 'esportistes i nedadors', solucio: 'una campanya de prevenció', objectiu: 'Prevenir l\'otitis' };
const n = CATEGORIES.reduce((a, c) => a + c.items.length, 0); if (n !== 64) err(`eines: ${n} (calen 64)`);
for (const [g, ids] of Object.entries(GRUPS)) ids.forEach(id => { if (!EINA[id]) err(`grup ${g}: eina ${id} no existeix`); });
let total = 0;
for (const s of SECCIONS) for (const t of s.tasques) {
  (t.preg || []).forEach(q => { if (!PREGUNTES[q]) err(`${t.id}: pregunta ${q} no existeix`); });
  if (t.local) continue;
  if (!t.seg) err(`${t.id}: falta seguentPas`);
  const resp = Object.fromEntries((t.preg || []).map(q => [q, PREGUNTES[q].opcions?.[0] || 'exemple']));
  for (const e of GRUPS[t.eines]) {
    const { text } = genera(t.id, proj, { ...resp, llengua: 'català' }, e);
    total++;
    if (/\{\w+\}/.test(text)) err(`${t.id}/${e}: variable sense omplir → ${text.match(/\{\w+\}/)[0]}`);
    if (!t.tipus) { const a = avalua(text); if (a.punts < 70) err(`${t.id}/${e}: puntuació baixa ${a.punts} ${JSON.stringify(a.peces)}`); }
  }
}
const noProj = genera('B1', {}, {}, 'chatgpt').text;
if (!/\[\[/.test(noProj)) err('sense projecte hauria de deixar [[...]]');
console.log(`${Object.keys(TASCA).length} plantilles · ${total} combinacions plantilla × eina · ${SENTITS.length} sentits · ${n} eines`);
if (errors) { console.error(`${errors} errors`); process.exit(1); } else console.log('✓ Tot correcte');
