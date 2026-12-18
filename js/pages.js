// Biblioteca de prompts, directori d'eines i comparador de models
import { $, $$, esc, ic, img } from './ui.js';
import { St } from './state.js';
import { SECCIONS, TASCA, GRUPS } from '../data/sections.js';
import { CATEGORIES, EINA } from '../data/eines.js';
import { WEBS_PROMPTS, FONTS_SALUT } from '../data/webs.js';
import { TASQUES, TEXT, IMATGE, VIDEO, DATA_MODELS, recomana } from '../data/models.js';
import { genera } from './engine.js';

const norm = s => String(s || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');

/* ============================================================ biblioteca */
export function biblioteca() {
  const S = St.get();
  $('#main').innerHTML = `
  <header class="page-h"><p class="eyebrow">${Object.keys(TASCA).length} plantilles · bateria de la guia A–I</p><h1>Biblioteca de prompts</h1>
    <p class="lead">Totes les plantilles del treball, ordenades per secció. Es completen amb el teu projecte quan les obres.</p></header>
  <div class="filters">
    <label class="search">${ic('search')}<input id="q" placeholder="Busca: verificar, cartell, PubMed, APA…" aria-label="Busca"></label>
    <div class="chips" id="fs"><button class="chip on" data-s="">Totes</button>${SECCIONS.map(s => `<button class="chip" data-s="${s.id}" style="--c:${s.color}">${s.num} · ${s.titol}</button>`).join('')}<button class="chip" data-s="fav">${ic('star')} Preferides</button></div>
  </div>
  <div id="lib"></div>`;
  let filtre = '';
  const pinta = () => {
    const q = norm($('#q').value);
    const ts = Object.values(TASCA).filter(t => (!filtre || (filtre === 'fav' ? S.preferitsGuia.includes(t.id) : t.seccio === filtre)) && (!q || norm([t.id, t.titol, t.quan, t.t, t.r].join(' ')).includes(q)));
    $('#lib').innerHTML = ts.length ? `<div class="lib-grid">${ts.map(t => {
      const s = SECCIONS.find(x => x.id === t.seccio);
      const mostra = t.local ? 'Es genera automàticament amb la teva ruta (eines i tasques que has fet servir).' : genera(t.id, S.projecte, {}, (GRUPS[t.eines] || GRUPS.xat)[0]).text;
      return `<article class="lib card" style="--c:${s.color}">
        <header><span class="tid">${t.id}</span><span class="chip">${s.num} · ${esc(s.titol)}</span><button class="icon-btn star ${S.preferitsGuia.includes(t.id) ? 'on' : ''}" data-fav="${t.id}" aria-label="Preferida">${ic('star')}</button></header>
        <h3>${esc(t.titol)}</h3><p class="muted">${esc(t.quan)}</p>
        <details><summary>Mostra el prompt</summary><pre>${esc(mostra)}</pre></details>
        <a class="btn sm" href="#/s/${t.seccio}/${t.id}">${ic('wand-sparkles')} Fes-lo servir</a></article>`;
    }).join('')}</div>` : `<div class="empty">${ic('search')}<p>Cap plantilla amb aquest filtre.</p></div>`;
    $$('[data-fav]').forEach(b => b.onclick = () => { const k = b.dataset.fav; S.preferitsGuia = S.preferitsGuia.includes(k) ? S.preferitsGuia.filter(x => x !== k) : [...S.preferitsGuia, k]; St.desa(); b.classList.toggle('on'); });
  };
  $('#q').addEventListener('input', pinta);
  $$('#fs .chip').forEach(c => c.onclick = () => { $$('#fs .chip').forEach(x => x.classList.remove('on')); c.classList.add('on'); filtre = c.dataset.s; pinta(); });
  pinta();
}

/* ============================================================ eines */
const age = e => e === 18 ? '<span class="age a18">18+</span>' : e === 13 ? '<span class="age">13+</span>' : e === 0 ? '<span class="age a0">Sense compte</span>' : '';
export function eines() {
  $('#main').innerHTML = `
  <header class="page-h"><p class="eyebrow">64 eines · revisades el desembre de 2026</p><h1>Eines i enllaços</h1>
    <p class="lead">Totes les eines de la guia, amb captura, què fan, què és gratis i l'edat mínima. A sota, webs de prompts i fonts de salut.</p></header>
  <div class="filters">
    <label class="search">${ic('search')}<input id="q" placeholder="Busca una eina o una tasca: vídeo, APA, privacitat…" aria-label="Busca"></label>
    <div class="chips" id="fc"><button class="chip on" data-c="">Totes</button>${CATEGORIES.map(c => `<button class="chip" data-c="${c.id}">${esc(c.cat.replace(/^\w\.\s*/, ''))}</button>`).join('')}<button class="chip" data-c="webs">${ic('link')} Webs de prompts</button></div>
  </div>
  <div id="tl"></div>`;
  let cat = '';
  const pinta = () => {
    const q = norm($('#q').value);
    if (cat === 'webs') return webs();
    const blocs = CATEGORIES.filter(c => !cat || c.id === cat).map(c => {
      const it = c.items.filter(e => !q || norm([e.n, e.what, e.free, c.cat].join(' ')).includes(q));
      return it.length ? `<h2 class="h-sec">${esc(c.cat.replace(/^\w\.\s*/, ''))}</h2><div class="tools">${it.map(e => `
        <article class="tool card"><img src="./assets/img/eines/${e.id}.webp" alt="Captura de ${esc(e.n)}" loading="lazy">
          <div class="tool-b"><h3>${esc(e.n)} ${age(e.edat)}</h3><p>${esc(e.what)}</p>
          <p class="small"><b>Gratis:</b> ${esc(e.free)}</p>${e.warn ? `<p class="small warn-t">${ic('triangle-alert')} ${esc(e.warn)}</p>` : ''}
          <a class="btn sm" href="${e.u}" target="_blank" rel="noopener">${ic('external-link')} ${esc(e.u.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, ''))}</a></div></article>`).join('')}</div>` : '';
    }).join('');
    $('#tl').innerHTML = (blocs || `<div class="empty">${ic('search')}<p>Cap eina coincideix.</p></div>`) + (!cat && !q ? webs(true) : '');
  };
  const webs = (inline = false) => {
    const h = `<h2 class="h-sec">${ic('link')} Webs de prompts educatius</h2><div class="links">${WEBS_PROMPTS.map(w => `<a class="lnk card" href="${w.u}" target="_blank" rel="noopener"><b>${esc(w.n)}</b><span>${esc(w.d)}</span>${ic('external-link')}</a>`).join('')}</div>
      <h2 class="h-sec">${ic('heart-pulse')} Fonts de salut de la guia</h2><div class="links">${FONTS_SALUT.map(w => `<a class="lnk card" href="${w.u}" target="_blank" rel="noopener"><b>${esc(w.n)}</b>${ic('external-link')}</a>`).join('')}</div>`;
    if (inline) return h; $('#tl').innerHTML = h;
  };
  $('#q').addEventListener('input', pinta);
  $$('#fc .chip').forEach(c => c.onclick = () => { $$('#fc .chip').forEach(x => x.classList.remove('on')); c.classList.add('on'); cat = c.dataset.c; pinta(); });
  pinta();
}

/* ============================================================ compara */
export function compara() {
  $('#main').innerHTML = `
  <header class="page-h"><p class="eyebrow">Explicat fàcil · dades del ${DATA_MODELS}</p><h1>Compara models i eines</h1>
    <p class="lead">No hi ha un model millor per a tot. Tria segons la tasca, la teva edat i si vols registrar-te.</p></header>
  <section class="card pad quiz"><h2>${ic('target')} Quin em convé?</h2>
    <div class="qz"><p><b>1.</b> Què vols fer?</p><div class="chips" data-q="vull">${[['text', 'Idees i textos'], ['fonts', 'Buscar fonts'], ['estudi', 'Estudiar'], ['imatge', 'Imatges'], ['video', 'Vídeo']].map(([v, t], i) => `<button class="chip ${i ? '' : 'on'}" data-v="${v}">${t}</button>`).join('')}</div></div>
    <div class="qz"><p><b>2.</b> Tens 18 anys?</p><div class="chips" data-q="majorEdat"><button class="chip" data-v="1">Sí</button><button class="chip on" data-v="">No</button></div></div>
    <div class="qz"><p><b>3.</b> Vols evitar crear un compte?</p><div class="chips" data-q="senseCompte"><button class="chip" data-v="1">Sí</button><button class="chip on" data-v="">No m'importa</button></div></div>
    <div class="qz-r" id="qr"></div></section>
  <section><h2 class="h-sec">${ic('list-checks')} Quina eina per a cada cosa</h2>
    <div class="tbl-w"><table class="tbl"><thead><tr><th>Tasca</th><th>Eina recomanada (gratis)</th><th>Alternativa</th></tr></thead><tbody>${TASQUES.map(t => `<tr><td>${esc(t.tasca)}</td><td><b>${esc(t.eina)}</b></td><td>${esc(t.alt)}</td></tr>`).join('')}</tbody></table></div></section>
  <section><h2 class="h-sec">${ic('message-circle')} Xats d'IA</h2><div class="mcards">${TEXT.map(m => { const e = EINA[m.on]; return `<article class="mc card"><img src="./assets/img/eines/${m.on}.webp" alt="" loading="lazy"><h3>${esc(m.nom)}</h3><p><b>Va bé per:</b> ${esc(m.bo)}</p><p class="small"><b>Edat:</b> ${esc(m.edat)}</p><p class="ex">${ic('lightbulb')} ${esc(m.exemple)}</p>${m.compte ? `<p class="small warn-t">${ic('triangle-alert')} ${esc(m.compte)}</p>` : ''}${e ? `<a class="linkbtn" href="${e.u}" target="_blank" rel="noopener">${ic('external-link')} Obre</a>` : ''}</article>`; }).join('')}</div></section>
  <section><h2 class="h-sec">${ic('image')} Models d'imatge</h2>
    <div class="tbl-w"><table class="tbl"><thead><tr><th>Lloc</th><th>Model</th><th>On és gratis</th><th>Va bé per</th><th>Exemple del treball</th></tr></thead><tbody>${IMATGE.map(m => `<tr><td><b>${m.lloc}</b></td><td>${esc(m.nom)} <span class="muted">(${esc(m.empresa)})</span></td><td>${esc(m.on)}</td><td>${esc(m.bo)}</td><td class="muted">${esc(m.exemple)}</td></tr>`).join('')}</tbody></table></div>
    <p class="note">${ic('triangle-alert')} Per a anatomia o imatges científiques, cap model és fiable: fes servir fonts oficials.</p></section>
  <section><h2 class="h-sec">${ic('video')} Models de vídeo</h2>
    <div class="tbl-w"><table class="tbl"><thead><tr><th>Lloc</th><th>Model</th><th>On provar-lo</th><th>Va bé per</th></tr></thead><tbody>${VIDEO.map(m => `<tr><td><b>${m.lloc}</b></td><td>${esc(m.nom)} <span class="muted">(${esc(m.empresa)})</span></td><td>${esc(m.on)}</td><td>${esc(m.bo)}</td></tr>`).join('')}</tbody></table></div>
    <p class="note">${ic('lightbulb')} No generis tot el vídeo amb IA: grava tu el que puguis i fes servir 2 o 3 clips de 5-8 segons.</p></section>
  <p class="muted small">Font dels rànquings: Arena (vots a cegues), ${DATA_MODELS}. Les condicions i edats poden canviar: comprova-les a la web de cada servei.</p>`;
  const st = { vull: 'text', majorEdat: '', senseCompte: '' };
  const res = () => { const r = recomana({ vull: st.vull, majorEdat: !!st.majorEdat, senseCompte: !!st.senseCompte }); $('#qr').innerHTML = `${ic('circle-check')} <span>Et recomano: <b>${r.map(esc).join(' · ')}</b></span>`; };
  $$('.qz .chips').forEach(g => $$('.chip', g).forEach(c => c.onclick = () => { $$('.chip', g).forEach(x => x.classList.remove('on')); c.classList.add('on'); st[g.dataset.q] = c.dataset.v; res(); }));
  res();
}
