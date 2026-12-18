// Seccions, assistent de preguntes i targeta del prompt
import { $, $$, esc, ic, img, toast, modal, copia } from './ui.js';
import { St } from './state.js';
import { SECCIONS, TASCA, PREGUNTES, GRUPS } from '../data/sections.js';
import { SENTITS } from '../data/sentits.js';
import { EINA } from '../data/eines.js';
import { genera, avalua, VARIANTS } from './engine.js';
import { detecta } from './privacy.js';
import { porta, revisaIA } from './guide.js';
import { ves } from './app.js';

const PROJ = ['sentit', 'malaltia', 'public', 'solucio'];
export const textProjecte = p => [p.solucio && p.public ? `Vull crear ${p.solucio} per a ${p.public}.` : '', p.objectiu ? `Objectiu: ${p.objectiu}` : ''].filter(Boolean).join(' ') || 'Completa el públic i el tipus de solució.';

/* ============================================================ pàgina de secció */
export function seccio(id) {
  const s = SECCIONS.find(x => x.id === id); if (!s) return ves('#/');
  const S = St.get(), st = S.seccions[id] || {};
  const i = SECCIONS.indexOf(s), prev = SECCIONS[i - 1], next = SECCIONS[i + 1];
  const meus = S.prompts.filter(x => x.seccio === id);
  $('#main').innerHTML = `
  <header class="sec-h" style="--c:${s.color}">
    <img src="${img(s.img)}" alt="" class="sec-h-img">
    <div class="sec-h-b"><p class="eyebrow">Secció ${s.num} · Agent: ${esc(s.agent)}</p><h1>${s.titol}</h1><p class="lead">${s.intro}</p>
    <p class="deliv">${ic('clipboard-check')} <b>Lliurable:</b> ${esc(s.lliurable)}</p></div>
  </header>
  ${s.checklist ? `<section class="card pad"><h2 class="h-sec">${ic('list-checks')} Abans de començar</h2><ul class="checks">${s.checklist.map((c, k) => `<li><label><input type="checkbox" data-ck="${k}" ${(st.check || []).includes(k) ? 'checked' : ''}><span>${esc(c)}</span></label></li>`).join('')}</ul></section>` : ''}
  <section><h2 class="h-sec">${ic('sparkles')} Què vols fer ara?</h2>
  <div class="tasks">${s.tasques.map(t => {
    const fav = S.preferitsGuia.includes(t.id), n = meus.filter(x => x.tasca === t.id).length;
    return `<article class="task card" style="--c:${s.color}">
      <div class="task-h"><span class="tid">${t.id}</span><button class="icon-btn star ${fav ? 'on' : ''}" data-fav="${t.id}" aria-label="Plantilla preferida">${ic('star')}</button></div>
      <h3>${esc(t.titol)}</h3><p>${esc(t.quan)}</p>
      <div class="task-f"><span class="chip">${ic(t.tipus === 'imatge' ? 'image' : t.tipus === 'video' ? 'video' : t.local ? 'file-text' : 'message-circle')} ${t.local ? 'Es genera amb la teva ruta' : etiquetaGrup(t.eines)}</span>${n ? `<span class="chip on">${n} desat${n > 1 ? 's' : ''}</span>` : ''}</div>
      <a class="btn" href="#/s/${s.id}/${t.id}">${ic('wand-sparkles')} ${t.local ? 'Genera' : 'Fes el prompt'}</a></article>`;
  }).join('')}</div></section>
  ${meus.length ? `<section><h2 class="h-sec">${ic('save')} Els meus prompts d'aquesta secció</h2><div class="mini-l">${meus.slice().reverse().map(x => `<a class="mini" href="#/s/${id}/${x.tasca}?p=${x.id}"><b>${x.tasca}</b> ${esc(TASCA[x.tasca]?.titol || '')}<span class="muted small"> · ${esc(x.einaNom || '')}${x.editat ? ' · editat' : ''}</span>${x.preferit ? ic('star', 'gold') : ''}</a>`).join('')}</div></section>` : ''}
  <section class="sec-done card pad">
    <div><h2>${st.estat === 'feta' ? `${ic('circle-check')} Secció feta` : 'Quan ho tinguis…'}</h2><p class="muted">${st.estat === 'feta' ? 'La pots reobrir quan vulguis.' : 'Marca-la com a feta: t\'ajudarà a veure el progrés al tauler.'}</p></div>
    <button class="btn ${st.estat === 'feta' ? 'ghost' : ''}" id="done">${st.estat === 'feta' ? `${ic('rotate-ccw')} Reobre` : `${ic('check')} Marca com a feta`}</button>
  </section>
  <nav class="pager">${prev ? `<a class="btn ghost" href="#/s/${prev.id}">${ic('chevron-left')} ${prev.num} · ${prev.titol}</a>` : '<span></span>'}${next ? `<a class="btn ghost" href="#/s/${next.id}">${next.num} · ${next.titol} ${ic('chevron-right')}</a>` : ''}</nav>`;
  $$('[data-ck]').forEach(c => c.onchange = () => {
    const x = S.seccions[id] = S.seccions[id] || {}; x.check = $$('[data-ck]').filter(e => e.checked).map(e => +e.dataset.ck);
    if (!x.estat) x.estat = 'en-curs'; St.desa();
  });
  $$('[data-fav]').forEach(b => b.onclick = () => {
    const k = b.dataset.fav; S.preferitsGuia = S.preferitsGuia.includes(k) ? S.preferitsGuia.filter(x => x !== k) : [...S.preferitsGuia, k];
    St.desa(); b.classList.toggle('on');
  });
  $('#done').onclick = () => {
    const x = S.seccions[id] = S.seccions[id] || {}; x.estat = x.estat === 'feta' ? 'en-curs' : 'feta';
    St.desa(); St.ruta(x.estat === 'feta' ? 'feta' : 'desfeta', { seccio: id });
    if (x.estat === 'feta') toast(`${ic('circle-check')} Secció ${s.num} feta.${next ? ` Següent: ${next.titol}.` : ''}`, 'ok');
    seccio(id);
  };
}
const etiquetaGrup = g => ({ xat: 'Xat d\'IA', cerca: 'Cerca amb fonts', notebook: 'Gemini Notebook o xat', imatge: 'Imatge', infografia: 'Infografia', video: 'Vídeo', prototip: 'Prototip', pres: 'Presentació' })[g] || g;

/* ============================================================ assistent */
let W = null;

function passos(t, S) {
  const p = S.projecte, out = [];
  const usa = new Set((t.usa || []).map(u => u === 'mesh' ? 'malaltia' : u));
  if (usa.has('malaltia') && !p.sentit) usa.add('sentit');
  PROJ.forEach(k => { if (usa.has(k) && !p[k]) out.push(k); });
  (t.preg || []).forEach(k => out.push(k));
  const txt = [t.r, t.c, t.t, t.f, t.l].join(' ');
  if (/\{format\}/.test(txt)) out.push('format');
  out.push('eina');
  return out;
}

export function wizard(secId, tascaId, promptId) {
  const t = TASCA[tascaId]; if (!t || t.seccio !== secId) return ves(`#/s/${secId}`);
  const S = St.get();
  if (promptId) {
    const x = S.prompts.find(p => p.id === promptId);
    if (x) { W = { t, respostes: x.respostes || {}, eina: x.eina, i: 0, passos: [] }; return resultat({ desat: x }); }
  }
  if (t.local === 'declaracio') { W = { t, respostes: {}, eina: null }; return resultat(); }
  W = { t, respostes: {}, i: 0, passos: passos(t, S), eina: null };
  pas();
}

function pas() {
  const { t, i } = W, k = W.passos[i], S = St.get(), s = SECCIONS.find(x => x.id === t.seccio);
  const q = k === 'eina' ? { text: 'Amb quina eina faràs servir el prompt?', tipus: 'eina' } : PREGUNTES[k];
  const val = W.respostes[k] ?? S.projecte[k] ?? '';
  let cos = '';
  if (q.tipus === 'sentit') {
    cos = `<div class="opt-grid organs-pick">${SENTITS.map(x => `<button class="opt-card ${val === x.id ? 'on' : ''}" data-v="${x.id}"><img src="${img(x.img)}" alt=""><b>${x.nom}</b><small>${esc(x.estructures)}</small></button>`).join('')}</div>`;
  } else if (q.tipus === 'malaltia') {
    const sid = W.respostes.sentit || S.projecte.sentit, x = SENTITS.find(y => y.id === sid);
    const llista = x ? x.malalties : SENTITS.flatMap(y => y.malalties);
    cos = `<div class="chips pick">${llista.map(m => `<button class="chip big ${val === m.ca ? 'on' : ''}" data-v="${esc(m.ca)}">${esc(m.ca)} <code>${esc(m.mesh)}</code></button>`).join('')}</div>
      <label class="field">O escriu-ne una altra<input id="altra" value="${llista.some(m => m.ca === val) ? '' : esc(val)}" placeholder="p. ex. otitis de piscina"></label>`;
  } else if (q.tipus === 'una') {
    cos = `<div class="opt-list">${q.opcions.map(o => `<button class="opt-row ${val === o ? 'on' : ''}" data-v="${esc(o)}">${ic(val === o ? 'circle-check' : 'circle')} <span>${esc(o)}</span></button>`).join('')}</div>`;
  } else if (q.tipus === 'text') {
    cos = `<label class="field big"><span class="sr">${esc(q.text)}</span><input id="txt" value="${esc(val)}" placeholder="${esc(q.exemple ? 'p. ex. ' + q.exemple : '')}" maxlength="160" autofocus></label>
      <div class="fb warn" id="pii" hidden></div>`;
  } else if (q.tipus === 'eina') {
    const ids = (GRUPS[t.eines] || GRUPS.xat).filter(id => EINA[id]);
    const sel = W.eina || ids[0];
    cos = `<div class="tool-grid">${ids.map(id => { const e = EINA[id]; return `<button class="tool-pick ${sel === id ? 'on' : ''}" data-v="${id}"><img src="./assets/img/eines/${id}.webp" alt="" loading="lazy"><b>${esc(e.curt)}</b>${edatBadge(e.edat)}</button>`; }).join('')}</div>
      ${t.tipus ? '' : `<fieldset class="lang"><legend>Llengua de la resposta</legend>${['català', 'castellà'].map(l => `<label><input type="radio" name="ll" value="${l}" ${(W.respostes.llengua || 'català') === l ? 'checked' : ''}> ${l}</label>`).join('')}</fieldset>`}`;
    W.eina = sel;
  }
  const total = W.passos.length;
  $('#main').innerHTML = `
  <div class="wiz" style="--c:${s.color}">
    <a class="back" href="#/s/${s.id}">${ic('chevron-left')} ${s.num} · ${s.titol}</a>
    <div class="wiz-h"><span class="tid">${t.id}</span><div><h1>${esc(t.titol)}</h1><p class="muted">${esc(t.quan)}</p></div></div>
    <div class="prog" role="progressbar" aria-valuemin="1" aria-valuemax="${total}" aria-valuenow="${i + 1}"><i style="width:${(i + 1) / (total + 1) * 100}%"></i></div>
    <section class="q card pad">
      <p class="q-n">Pregunta ${i + 1} de ${total}${PROJ.includes(k) ? ' · <span class="chip">es desa al teu projecte</span>' : ''}</p>
      <h2>${esc(q.text)}</h2>${q.ajuda ? `<p class="muted">${esc(q.ajuda)}</p>` : ''}
      ${cos}
    </section>
    <div class="wiz-nav"><button class="btn ghost" id="enrere">${ic('chevron-left')} ${i ? 'Enrere' : 'Torna a la secció'}</button>
      <button class="btn big" id="seg">${k === 'eina' ? `${ic('wand-sparkles')} Genera el prompt` : `Següent ${ic('chevron-right')}`}</button></div>
  </div>`;
  const tria = v => { if (k === 'eina') W.eina = v; else W.respostes[k] = v; };
  $$('[data-v]').forEach(b => b.onclick = () => {
    $$('[data-v]').forEach(x => x.classList.remove('on')); b.classList.add('on'); tria(b.dataset.v);
    if (q.tipus === 'una') $$('.opt-row').forEach(x => x.querySelector('use').setAttribute('href', x.classList.contains('on') ? '#i-circle-check' : '#i-circle'));
    if (q.tipus === 'malaltia' && $('#altra')) $('#altra').value = '';
    if (q.tipus === 'una' || q.tipus === 'sentit') setTimeout(() => $('#seg').click(), 160);
  });
  $('#txt')?.addEventListener('input', e => { const p = detecta(e.target.value), b = $('#pii'); b.hidden = !p.length; b.innerHTML = p.length ? `${ic('shield-check')} Sembla que hi ha ${p.join(', ')}. Fes servir un cas inventat.` : ''; });
  $('#enrere').onclick = () => { if (W.i) { W.i--; pas(); } else ves(`#/s/${s.id}`); };
  $('#seg').onclick = () => {
    if (q.tipus === 'text') { const v = $('#txt').value.trim(); if (detecta(v).length) return toast(`${ic('shield-check')} Esborra les dades personals abans de continuar.`, 'ko'); if (!v && !q.opcional) return toast('Escriu una resposta o prem «Següent» quan la tinguis.', 'warn'); tria(v); }
    if (q.tipus === 'malaltia') { const a = $('#altra').value.trim(); if (a) { if (detecta(a).length) return toast(`${ic('shield-check')} Esborra les dades personals.`, 'ko'); tria(a); } }
    if (k === 'eina') { const ll = $('input[name=ll]:checked'); if (ll) W.respostes.llengua = ll.value; }
    if (k !== 'eina' && !q.opcional && !W.respostes[k] && !S.projecte[k]) return toast('Tria una opció per continuar.', 'warn');
    if (PROJ.includes(k) || k === 'objectiu') { S.projecte[k] = W.respostes[k]; if (k === 'malaltia') delete S.projecte.mesh; St.desa(); }
    if (W.i < W.passos.length - 1) { W.i++; pas(); } else resultat();
  };
}

const edatBadge = e => e === 18 ? '<span class="age a18">18+</span>' : e === 13 ? '<span class="age">13+</span>' : e === 0 ? '<span class="age a0">Sense compte</span>' : '';

/* ============================================================ resultat */
function declaracio(S) {
  const perEina = {};
  S.prompts.forEach(p => { const k = p.einaNom || p.eina || 'IA'; (perEina[k] = perEina[k] || new Set()).add(TASCA[p.tasca]?.titol || p.tasca); });
  const linies = Object.entries(perEina).map(([e, ts]) => `- He utilitzat ${e} per a: ${[...ts].join('; ')}.`);
  return `DECLARACIÓ D'ÚS DE LA INTEL·LIGÈNCIA ARTIFICIAL

Treball: ${S.projecte.malaltia ? `${S.projecte.solucio || 'proposta'} sobre ${S.projecte.malaltia}` : '[[TÍTOL DEL TREBALL]]'}
Alumne/a: ${S.nom} · ${'FAR 1L'} · MP0061

${linies.length ? linies.join('\n') : '- He utilitzat [[EINA]] com a [[AGENT]] per a [[TASCA]].'}

Totes les dades s'han comprovat a les fonts originals citades a la bibliografia. El text final l'he redactat jo a partir dels esquemes i de les revisions dels agents. Els enllaços de les converses són a l'annex.

Data: ${new Date().toLocaleDateString('ca-ES')}`;
}

function resultat({ desat } = {}) {
  const S = St.get(), { t } = W, s = SECCIONS.find(x => x.id === t.seccio);
  let text, eina = W.eina || desat?.eina;
  if (t.local === 'declaracio') { text = declaracio(S); eina = null; }
  else if (desat) text = desat.text;
  else { text = genera(t.id, S.projecte, W.respostes, eina).text; St.ruta('genera', { seccio: s.id, tasca: t.id, eina, einaNom: EINA[eina]?.curt }); }
  const original = desat?.original || text;
  const e = EINA[eina];
  const ids = t.local ? [] : (GRUPS[t.eines] || GRUPS.xat).filter(id => EINA[id]);
  $('#main').innerHTML = `
  <div class="res" style="--c:${s.color}">
    <a class="back" href="#/s/${s.id}">${ic('chevron-left')} ${s.num} · ${s.titol}</a>
    <div class="res-grid">
      <article class="pcard">
        <header class="pcard-h"><span class="tid">${t.id}</span><div><h1>${esc(t.titol)}</h1><p>${desat ? `Desat el ${new Date(desat.data).toLocaleDateString('ca-ES')}${desat.editat ? ' · editat per tu' : ''}` : 'Prompt generat per a tu'}</p></div>
          ${ids.length ? `<label class="tool-sel">${ic('message-circle')}<select id="eina" aria-label="Eina">${ids.map(id => `<option value="${id}" ${id === eina ? 'selected' : ''}>${esc(EINA[id].curt)}</option>`).join('')}</select></label>` : ''}</header>
        <div class="pcard-pills" id="pills"></div>
        <div class="fb warn" id="pii" hidden></div>
        <label class="sr" for="ptext">Text del prompt (el pots editar)</label>
        <textarea id="ptext" class="ptext" spellcheck="false">${esc(text)}</textarea>
        <p class="muted small edit-hint">${ic('pencil')} Pots editar-lo. Omple els espais <code>[[ … ]]</code> quan el tinguis a l'eina d'IA.</p>
        <div class="variants">${t.local ? '' : Object.entries(VARIANTS).map(([k, v]) => `<button class="chip" data-var="${k}">${ic('plus')} ${v.t}</button>`).join('')}<button class="chip" id="reset">${ic('rotate-ccw')} Torna a l'original</button></div>
        <div class="pcard-a">
          <button class="btn big" id="copy">${ic('copy')} Copia</button>
          ${e ? `<button class="btn" id="open">${ic('external-link')} Copia i obre ${esc(e.curt)}</button>` : ''}
          <button class="btn ghost" id="save">${ic('save')} ${desat ? 'Desa els canvis' : 'Desa'}</button>
          ${S.ia ? `<button class="btn ghost ia-only" id="rev">${ic('sparkles')} Revisa amb la guia IA</button>` : ''}
        </div>
        <label class="field">Notes per a tu (opcional)<input id="notes" value="${esc(desat?.notes || '')}" placeholder="p. ex. el vaig fer servir amb el Verificador el 12/1" maxlength="200"></label>
        <div id="revBox"></div>
      </article>
      <aside class="next">
        <div class="card pad next-c"><h2>${ic('route')} Com continuar</h2><p>${esc(t.seg)}</p></div>
        <div class="card pad" id="tips"></div>
        ${e ? `<div class="card pad tool-c"><img src="./assets/img/eines/${e.id}.webp" alt="Captura de ${esc(e.curt)}" loading="lazy"><h3>${esc(e.n)} ${edatBadge(e.edat)}</h3><p class="small">${esc(e.what)}</p>${e.warn ? `<p class="small warn-t">${ic('triangle-alert')} ${esc(e.warn)}</p>` : ''}<a class="linkbtn" href="${e.u}" target="_blank" rel="noopener">${ic('external-link')} ${esc(e.u.replace(/^https?:\/\//, ''))}</a></div>` : ''}
        <div class="card pad other"><h3>Altres prompts d'aquesta secció</h3>${s.tasques.filter(x => x.id !== t.id).map(x => `<a href="#/s/${s.id}/${x.id}"><b>${x.id}</b> ${esc(x.titol)}</a>`).join('')}</div>
      </aside>
    </div>
  </div>`;
  const ta = $('#ptext');
  const auto = () => { ta.style.height = 'auto'; ta.style.height = Math.min(ta.scrollHeight + 4, 900) + 'px'; };
  const refresca = () => {
    const a = avalua(ta.value);
    $('#pills').innerHTML = [['r', 'Rol'], ['c', 'Context'], ['t', 'Tasca'], ['f', 'Format'], ['l', 'Límits']].map(([k, n]) => `<span class="pill ${a.peces[k] ? 'on' : ''}" title="${n}">${k.toUpperCase()}<small>${n}</small></span>`).join('') + `<span class="score" title="Qualitat estimada">${a.punts}<small>/100</small></span>`;
    const pii = detecta(ta.value), b = $('#pii'); b.hidden = !pii.length; b.innerHTML = pii.length ? `${ic('shield-check')} Compte: sembla que hi ha ${pii.join(', ')}. Canvia-ho per un cas inventat abans de fer-lo servir.` : '';
    const tips = [...a.consells];
    if (a.buits) tips.push(`Hi ha ${a.buits} espai${a.buits > 1 ? 's' : ''} [[ … ]] per omplir amb el teu material quan siguis a l'eina.`);
    if (t.tipus === 'imatge') tips.push("Cap model d'imatge és fiable per a l'anatomia: comprova-la en una font oficial.");
    $('#tips').innerHTML = `<h3>${ic('lightbulb')} Consells</h3>${tips.length ? `<ul>${tips.map(x => `<li>${esc(x)}</li>`).join('')}</ul>` : '<p class="small">Té les cinc peces. Llegeix-lo abans d\'enviar-lo i adapta el que calgui.</p>'}`;
    auto();
  };
  ta.addEventListener('input', refresca); refresca(); requestAnimationFrame(auto);
  $('#eina')?.addEventListener('change', ev => { W.eina = ev.target.value; if (desat) desat.eina = W.eina; resultat(desat ? { desat: { ...desat, text: genera(t.id, S.projecte, W.respostes, W.eina).text, eina: W.eina } } : undefined); });
  $$('[data-var]').forEach(b => b.onclick = () => { ta.value = ta.value.trimEnd() + '\n\n' + VARIANTS[b.dataset.var].afegeix; refresca(); b.disabled = true; });
  $('#reset').onclick = () => { ta.value = original; refresca(); $$('[data-var]').forEach(b => b.disabled = false); };
  const registre = () => {
    const editat = ta.value.trim() !== original.trim();
    const obj = { tasca: t.id, seccio: s.id, eina, einaNom: e?.curt || (t.local ? 'Innova' : ''), text: ta.value, original, editat, notes: $('#notes').value.trim(), respostes: W.respostes, data: Date.now() };
    if (desat) { Object.assign(S.prompts.find(p => p.id === desat.id) || {}, obj); }
    else { desat = { id: `p${Date.now().toString(36)}`, preferit: false, ...obj }; S.prompts.push(desat); }
    const sc = S.seccions[s.id] = S.seccions[s.id] || {}; if (!sc.estat) sc.estat = 'en-curs';
    St.desa(); St.ruta('desa', { seccio: s.id, tasca: t.id, editat });
    return editat;
  };
  $('#save').onclick = () => {
    if (detecta(ta.value).length) return toast(`${ic('shield-check')} Treu les dades personals abans de desar.`, 'ko');
    const ed = registre(); $('#save').innerHTML = `${ic('check')} Desat`;
    toast(`${ic('check')} Desat${ed ? ' amb els teus canvis' : ''}. El tens a «El meu compte». Recorda descarregar els guardats de tant en tant.`, 'ok', 4200);
  };
  $('#copy').onclick = async () => {
    if (!(await porta())) return;
    if (await copia(ta.value)) { toast(`${ic('check')} Copiat. Enganxa'l a l'eina d'IA.`, 'ok'); St.ruta('copia', { seccio: s.id, tasca: t.id, einaNom: e?.curt }); }
  };
  $('#open')?.addEventListener('click', async () => {
    if (!(await porta())) return;
    await copia(ta.value); St.ruta('obre', { seccio: s.id, tasca: t.id, einaNom: e.curt });
    window.open(e.u, '_blank', 'noopener');
    toast(`${ic('check')} Prompt copiat. Enganxa'l a ${esc(e.curt)} amb Ctrl+V.`, 'ok', 4000);
  });
  $('#rev')?.addEventListener('click', async () => {
    if (!(await porta())) return;
    const box = $('#revBox'); box.innerHTML = `<div class="rev card pad loading">${ic('sparkles')} La guia IA està llegint el teu prompt…</div>`;
    const r = await revisaIA(ta.value, `${t.id} ${t.titol} (secció ${s.num} ${s.titol})`);
    St.ruta('revisa', { seccio: s.id, tasca: t.id });
    box.innerHTML = r.error ? `<div class="fb ko">${ic('triangle-alert')} ${esc(r.error)}</div>` : `<div class="rev card pad"><h3>${ic('sparkles')} Revisió de la guia IA</h3><div class="md">${md(r.text)}</div><p class="muted small">Revisió orientativa. Tu decideixes què canvies.</p></div>`;
  });
}

export const md = s => esc(s).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>').replace(/^[-•]\s+(.*)$/gm, '<li>$1</li>').replace(/(<li>.*<\/li>\n?)+/g, m => `<ul>${m}</ul>`).replace(/\n{2,}/g, '<br><br>').replace(/\n/g, '<br>');

/* ============================================================ projecte */
export async function editaProjecte(cb) {
  const S = St.get(), p = { ...S.projecte };
  const sentitOpts = SENTITS.map(x => `<option value="${x.id}" ${p.sentit === x.id ? 'selected' : ''}>${x.nom}</option>`).join('');
  const llista = sid => SENTITS.find(x => x.id === sid)?.malalties || [];
  const propia = p.malaltia && !llista(p.sentit).some(m => m.ca === p.malaltia);
  const malOpts = sid => '<option value="">— Tria —</option>' + llista(sid).map(m => `<option ${p.malaltia === m.ca ? 'selected' : ''}>${esc(m.ca)}</option>`).join('');
  const sel = (k) => `<select name="${k}"><option value="">— Tria —</option>${PREGUNTES[k].opcions.map(o => `<option ${p[k] === o ? 'selected' : ''}>${esc(o)}</option>`).join('')}</select>`;
  const v = await modal({
    titol: 'El meu projecte', ample: true,
    cos: `<p class="muted">Aquestes respostes s'afegeixen a tots els prompts. Les pots canviar quan vulguis.</p>
      <div class="form-grid">
        <label class="field">Sentit<select name="sentit"><option value="">— Tria —</option>${sentitOpts}</select></label>
        <label class="field">Malaltia o problema<select name="malaltia" id="pm">${malOpts(p.sentit)}<option value="__altra" ${propia ? 'selected' : ''}>Una altra…</option></select></label>
        <label class="field" id="altraW" ${propia ? '' : 'hidden'}>Escriu-la<input name="altra" value="${propia ? esc(p.malaltia) : ''}" placeholder="p. ex. otitis de piscina"></label>
        <label class="field">Per a qui és${sel('public')}</label>
        <label class="field">Tipus de solució${sel('solucio')}</label>
        <label class="field wide">Objectiu en una frase (opcional)<input name="objectiu" value="${esc(p.objectiu || '')}" maxlength="200" placeholder="${esc(PREGUNTES.objectiu.exemple)}"></label>
      </div><div class="fb warn" id="ppii" hidden></div>`,
    botons: [{ t: 'Cancel·la', v: null, cls: 'ghost' }, { t: `${ic('save')} Desa el projecte`, v: d => Object.fromEntries($$('select,input', d).map(i => [i.name, i.value.trim()])) }],
  });
  if (!v) return;
  const n = { ...S.projecte, sentit: v.sentit, public: v.public, solucio: v.solucio, objectiu: v.objectiu, malaltia: v.malaltia === '__altra' ? v.altra : v.malaltia };
  const pii = detecta([n.objectiu, n.malaltia].join(' '));
  if (pii.length) return toast(`${ic('shield-check')} No s'ha desat: hi ha ${pii.join(', ')}.`, 'ko', 4500);
  delete n.mesh; S.projecte = n; St.desa(); St.ruta('projecte');
  toast(`${ic('check')} Projecte desat.`, 'ok'); cb?.();
}
document.addEventListener('change', e => {
  if (e.target.name === 'sentit' && e.target.closest('.modal')) {
    const sid = e.target.value, pm = $('#pm');
    pm.innerHTML = '<option value="">— Tria —</option>' + (SENTITS.find(x => x.id === sid)?.malalties || []).map(m => `<option>${esc(m.ca)}</option>`).join('') + '<option value="__altra">Una altra…</option>'; $('#altraW').hidden = true;
  }
  if (e.target.id === 'pm') $('#altraW').hidden = e.target.value !== '__altra';
});
