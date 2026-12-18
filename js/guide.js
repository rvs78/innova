// Guia IA (encesa per defecte) i porta de privacitat
import { $, $$, esc, ic, modal } from './ui.js';
import { St } from './state.js';
import { pregunta } from './ai.js';
import { COMPROMISOS, detecta } from './privacy.js';
import { SECCIONS, TASCA } from '../data/sections.js';
import { suggeriments } from './app.js';

const PORTA = 'innova-porta';
let xat = [];       // conversa de la sessió (no es desa)

// Avís de privacitat i seguretat abans de fer res amb IA (un cop per sessió)
export async function porta() {
  try { if (sessionStorage.getItem(PORTA) === '1') return true; } catch { /* */ }
  const ok = await new Promise(resolve => {
    modal({
      titol: `${ic('shield-check')} Abans de fer servir la IA`,
      cos: `<p>Marca els quatre compromisos. Els tornaràs a veure a cada sessió.</p>
        <div class="opts">${COMPROMISOS.map((c, i) => `<label class="opt"><input type="checkbox" data-c="${i}"><span>${esc(c)}</span></label>`).join('')}</div>
        <p class="muted small">Edats mínimes: ChatGPT 13 anys (13-17, mode Teens); Gemini, Claude, Google Flow, AI Studio i Muse, 18 anys. Duck.ai i Arena no demanen compte.</p>`,
      botons: [{ t: 'Ara no', v: false, cls: 'ghost' }, { t: `${ic('check')} Ho entenc i ho compleixo`, v: true, dis: true }],
    }).then(resolve);
    const d = $$('.modal-bg').pop();
    d.addEventListener('change', () => { const tot = $$('[data-c]', d).every(x => x.checked); $('.modal-f .btn:last-child', d).disabled = !tot; });
  });
  if (ok) { try { sessionStorage.setItem(PORTA, '1'); } catch { /* */ } }
  return !!ok;
}

function context() {
  const S = St.get(), p = S.projecte, h = location.hash;
  const m = h.match(/^#\/s\/(\w+)(?:\/(\w+))?/);
  const sec = m && SECCIONS.find(s => s.id === m[1]);
  const t = m?.[2] && TASCA[m[2]];
  const fetes = SECCIONS.filter(s => S.seccions[s.id]?.estat === 'feta').map(s => s.num).join(', ') || 'cap';
  return [
    sec ? `Secció actual: ${sec.num} ${sec.titol}${t ? `, tasca ${t.id} ${t.titol}` : ''}.` : `Pantalla actual: ${h || 'tauler'}.`,
    p.malaltia ? `Projecte: ${p.sentit || ''}, ${p.malaltia}, ${p.solucio || 'solució per decidir'} per a ${p.public || 'públic per decidir'}.` : 'Encara no ha definit el projecte.',
    `Seccions fetes: ${fetes}. Prompts desats: ${S.prompts.length}.`,
  ].join(' ');
}

export async function revisaIA(text, tasca) {
  return pregunta('revisa', [{ role: 'user', content: `Tasca de l'app: ${tasca}\n\nEl meu prompt:\n${text}` }], context());
}

/* ------------------------------------------------------------ botó i calaix */
export function guiaBoto(on) {
  let b = $('#guiaBtn');
  if (!on) { b?.remove(); return; }
  if (b) return;
  document.body.insertAdjacentHTML('beforeend', `<button id="guiaBtn" class="guia-btn" aria-label="Obre la guia IA">${ic('sparkles')}<span>Guia IA</span></button>`);
  $('#guiaBtn').onclick = obre;
}
export function guiaTanca() { $('#guia')?.remove(); document.body.classList.remove('guia-open'); }

const RAPIDES = ['Què faig ara?', 'Com sé si una font és fiable?', 'Explica\'m què és un agent', 'No entenc el meu prompt'];

async function obre() {
  if ($('#guia')) return guiaTanca();
  if (!(await porta())) return;
  document.body.insertAdjacentHTML('beforeend', `
  <aside id="guia" class="guia" role="dialog" aria-label="Guia IA">
    <header><div>${ic('sparkles')}<b>Guia IA</b><small>DeepSeek V4.1 Flash · OpenRouter</small></div><button class="icon-btn" id="gX" aria-label="Tanca">${ic('x')}</button></header>
    <div class="g-msgs" id="gM" aria-live="polite"></div>
    <div class="g-quick">${RAPIDES.map(r => `<button class="chip">${esc(r)}</button>`).join('')}</div>
    <form id="gF"><textarea id="gT" rows="2" placeholder="Pregunta sobre el treball o l'app…" maxlength="1200"></textarea><button class="btn" aria-label="Envia">${ic('send')}</button></form>
    <p class="g-note">${ic('lock')} No escriguis dades personals. La guia orienta; no fa el treball per tu.</p>
  </aside>`);
  document.body.classList.add('guia-open');
  pinta();
  $('#gX').onclick = guiaTanca;
  $$('.g-quick .chip').forEach(c => c.onclick = () => envia(c.textContent));
  $('#gF').onsubmit = e => { e.preventDefault(); envia($('#gT').value); };
  $('#gT').addEventListener('keydown', e => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); envia($('#gT').value); } });
  $('#gT').focus();
}

function pinta(carregant = false) {
  const box = $('#gM'); if (!box) return;
  const S = St.get();
  const benv = `<div class="g-m a">Hola, ${esc(S.nom.split(' ')[0])}! Soc la guia del treball. Pregunta'm què et convé fer ara, com funciona una secció o què vol dir un concepte.</div>`;
  box.innerHTML = benv + xat.map(m => `<div class="g-m ${m.role === 'user' ? 'u' : 'a'}">${m.role === 'user' ? esc(m.content) : md(m.content)}</div>`).join('') + (carregant ? '<div class="g-m a dots"><i></i><i></i><i></i></div>' : '');
  box.scrollTop = box.scrollHeight;
}
const md = s => esc(s).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>').replace(/^\s*(?:\d+\.|[-•])\s+(.*)$/gm, '<li>$1</li>').replace(/(<li>.*<\/li>\n?)+/g, m => `<ul>${m}</ul>`).replace(/\n/g, '<br>');

async function envia(text) {
  text = String(text || '').trim(); if (!text) return;
  const pii = detecta(text);
  if (pii.length) { xat.push({ role: 'assistant', content: `Abans d'enviar-ho, esborra ${pii.join(', ')}. Fes servir un cas inventat.` }); pinta(); return; }
  $('#gT').value = '';
  xat.push({ role: 'user', content: text }); pinta(true);
  St.ruta('guia');
  const r = await pregunta('guia', xat.slice(-6), context());
  if (r.error) {
    const s = suggeriments()[0];
    xat.push({ role: 'assistant', content: `${r.error}${s ? `\n\nMentrestant, l'app et recomana: **${s.t}**` : ''}` });
  } else xat.push({ role: 'assistant', content: r.text });
  pinta();
}
