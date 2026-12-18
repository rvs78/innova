// Innova · Laboratori de prompts del treball «Innova amb IA: solucions per als sentits»
import { $, $$, esc, ic, img, toast, modal, quan, ecg } from './ui.js';
import { SPRITE } from './icons.js';
import { St, exporta, importa } from './state.js';
import { PASSWORD, AUTHOR, COURSE, EMAIL_RE } from './config.js';
import { SECCIONS, TASCA } from '../data/sections.js';
import { SENTITS } from '../data/sentits.js';
import { seccio, wizard, editaProjecte, textProjecte } from './wizard.js';
import { biblioteca, eines, compara } from './pages.js';
import { guiaBoto, guiaTanca, porta } from './guide.js';

document.body.insertAdjacentHTML('afterbegin', SPRITE);
const app = $('#app');

/* ============================================================ rutes */
const rutes = [
  [/^#\/?$/, () => tauler()],
  [/^#\/s\/(\w+)$/, m => seccio(m[1])],
  [/^#\/s\/(\w+)\/(\w+)(?:\?p=([\w-]+))?$/, m => wizard(m[1], m[2], m[3])],
  [/^#\/biblioteca$/, () => biblioteca()],
  [/^#\/eines$/, () => eines()],
  [/^#\/compara$/, () => compara()],
  [/^#\/compte(?:\/(\w+))?$/, m => compte(m[1] || 'guardats')],
];

export function ves(hash) { if (location.hash === hash) render(); else location.hash = hash; }

export function render() {
  const S = St.get();
  if (!S && !St.reprèn()) { return login(); }
  document.body.dataset.screen = 'app';
  aplicaA11y();
  shell();
  const h = location.hash || '#/';
  const r = rutes.find(([rx]) => rx.test(h)) || rutes[0];
  const go = () => { r[1](h.match(r[0]) || []); marcaNav(h); window.scrollTo({ top: 0, behavior: 'instant' }); };
  if (document.startViewTransition && !St.get().a11y.quiet) { const vt = document.startViewTransition(go); vt.ready.catch(() => { }); vt.finished.catch(() => { }); vt.updateCallbackDone.catch(() => { }); } else go();
  if (!St.get().vist.benvinguda) benvinguda();
}
addEventListener('hashchange', render);

/* ============================================================ estructura */
function shell() {
  if ($('#shell')) { capcalera(); return; }
  app.innerHTML = `
  <div id="shell">
    <header class="top">
      <a class="brand" href="#/" aria-label="Innova, tauler">${marca()}<span class="bname">Innova</span><small>Laboratori de prompts</small></a>
      <div class="top-r">
        <label class="ia-switch" title="Activa o desactiva la guia IA"><input type="checkbox" id="iaSw"><span class="sw"></span><span class="lbl">${ic('sparkles')} IA</span></label>
        <button class="icon-btn" id="desaBtn" title="Descarrega els meus guardats" aria-label="Descarrega els meus guardats">${ic('download')}</button>
        <button class="icon-btn" id="menuBtn" aria-label="Menú">${ic('menu')}</button>
      </div>
    </header>
    <nav class="side" aria-label="Navegació">
      ${nav()}
      <div class="side-foot">${autor(true)}</div>
    </nav>
    <main id="main" tabindex="-1"></main>
    <nav class="bottom" aria-label="Navegació">${nav(true)}</nav>
  </div>`;
  $('#iaSw').onchange = e => { const S = St.get(); S.ia = e.target.checked; St.desa(); St.ruta(S.ia ? 'ia-on' : 'ia-off'); toast(S.ia ? `${ic('sparkles')} Guia IA activada` : 'Guia IA desactivada. Tens les recomanacions de l\'app.', 'ok'); if (!S.ia) guiaTanca(); render(); };
  $('#desaBtn').onclick = descarrega;
  $('#menuBtn').onclick = menu;
  capcalera();
}

function capcalera() {
  const S = St.get();
  $('#iaSw').checked = S.ia;
  document.body.classList.toggle('ia-off', !S.ia);
  guiaBoto(S.ia);
}

const NAV = [['#/', 'layout-dashboard', 'Tauler'], ['#/biblioteca', 'library', 'Biblioteca'], ['#/eines', 'wrench', 'Eines'], ['#/compara', 'scale', 'Compara'], ['#/compte', 'user', 'El meu compte']];
function nav(curt = false) {
  return `<ul>${NAV.map(([h, i, t]) => `<li><a href="${h}" data-nav="${h}">${ic(i)}<span>${curt ? t.replace('El meu compte', 'Compte') : t}</span></a></li>`).join('')}</ul>
  ${curt ? '' : `<p class="side-t">Seccions del treball</p><ol class="side-sec">${SECCIONS.map(s => `<li><a href="#/s/${s.id}" data-nav="#/s/${s.id}"><span class="n" style="--c:${s.color}">${s.num}</span>${s.titol}</a></li>`).join('')}</ol>`}`;
}
function marcaNav(h) {
  $$('[data-nav]').forEach(a => {
    const n = a.dataset.nav;
    const on = n === '#/' ? (h === '#/' || h === '') : h.startsWith(n);
    a.classList.toggle('on', on); if (on) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current');
  });
}

const marca = () => `<span class="mark" aria-hidden="true"><svg viewBox="0 0 32 32"><rect width="32" height="32" rx="9"/><path d="M4 18h6l2-5 3 10 3-14 2 9h8"/></svg></span>`;
export const autor = (curt = false) => `<p class="author">${curt ? '' : `${ic('graduation-cap')} `}<b>${AUTHOR.name}</b><br>${AUTHOR.school}<br><a href="mailto:${AUTHOR.email}">${AUTHOR.email}</a></p>`;

async function menu() {
  const S = St.get();
  const v = await modal({
    titol: 'Menú',
    cos: `<div class="menu-list">
      <button data-m="benv">${ic('circle-help')} Com funciona l'app</button>
      <button data-m="proj">${ic('target')} El meu projecte</button>
      <button data-m="desc">${ic('download')} Descarrega els meus guardats</button>
      <button data-m="carr">${ic('upload')} Carrega un fitxer de guardats</button>
      <button data-m="a11y">${ic('accessibility')} Accessibilitat</button>
      ${document.fullscreenEnabled ? `<button data-m="fs">${ic('maximize')} Pantalla completa</button>` : ''}
      <button data-m="surt">${ic('log-out')} Surt</button></div>
      <p class="muted small">Sessió de <b>${esc(S.nom)}</b> (${esc(S.correu)}). Els guardats es desen en aquest navegador.</p>`,
    botons: [{ t: 'Tanca', v: null, cls: 'ghost' }],
  });
  return v;
}
document.addEventListener('click', e => {
  const b = e.target.closest('[data-m]'); if (!b) return;
  const m = b.dataset.m; $('.modal-bg')?._tanca?.(null);
  setTimeout(() => ({
    benv: benvinguda, proj: () => editaProjecte(render), desc: descarrega, carr: carregaDins, a11y: a11yModal,
    fs: () => document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen(),
    surt: () => { if (confirm('Vols sortir? Els teus guardats queden en aquest navegador. Si canvies d\'ordinador, descarrega\'ls abans.')) { St.surt(); guiaTanca(); location.hash = ''; render(); } },
  }[m] || (() => { }))(), 200);
});

export async function descarrega() {
  await exporta();
  const S = St.get(); S.descarregat = Date.now(); St.desa(); St.ruta('descarrega');
  toast(`${ic('check')} Fitxer descarregat. Guarda'l a Drive o en un llapis USB i carrega'l a l'inici quan canviïs d'ordinador.`, 'ok', 5200);
}
async function carregaDins() {
  try {
    const r = await importa();
    toast(`${ic('check')} Guardats de ${esc(r.correu)} carregats (${r.prompts} prompts).${r.signat ? '' : ' El fitxer s\'ha modificat fora de l\'app.'}`, r.signat ? 'ok' : 'warn', 5000);
    if (r.correu === St.get().correu) { St.inicia(r.correu, r.nom); render(); }
    else toast('El fitxer és d\'un altre correu: surt i entra amb aquell correu per veure\'l.', 'warn', 5000);
  } catch (e) { if (e.message !== 'cancel·lat' && e.message !== 'cap fitxer') toast(`${ic('triangle-alert')} ${esc(e.message)}`, 'ko', 5000); }
}

/* ============================================================ accessibilitat */
function aplicaA11y() {
  const a = St.get()?.a11y || {};
  const h = document.documentElement;
  h.classList.toggle('a-gran', !!a.gran); h.classList.toggle('a-contrast', !!a.contrast); h.classList.toggle('a-quiet', !!a.quiet);
}
export async function a11yModal() {
  const S = St.get(); const a = S?.a11y || JSON.parse(localStorage.getItem('innova-a11y') || '{}');
  const v = await modal({
    titol: 'Accessibilitat',
    cos: `<div class="opts">
      <label class="opt"><input type="checkbox" name="gran" ${a.gran ? 'checked' : ''}><span><b>Lletra més gran</b><br><small>Tot el text un 15 % més gran.</small></span></label>
      <label class="opt"><input type="checkbox" name="contrast" ${a.contrast ? 'checked' : ''}><span><b>Contrast alt</b><br><small>Textos més foscos i vores marcades.</small></span></label>
      <label class="opt"><input type="checkbox" name="quiet" ${a.quiet ? 'checked' : ''}><span><b>Sense animacions</b><br><small>Atura transicions i moviments.</small></span></label></div>`,
    botons: [{ t: 'Cancel·la', v: null, cls: 'ghost' }, { t: 'Desa', v: d => Object.fromEntries($$('input', d).map(i => [i.name, i.checked])) }],
  });
  if (!v) return;
  if (S) { S.a11y = v; St.desa(); } else localStorage.setItem('innova-a11y', JSON.stringify(v));
  const h = document.documentElement; h.classList.toggle('a-gran', v.gran); h.classList.toggle('a-contrast', v.contrast); h.classList.toggle('a-quiet', v.quiet);
}

/* ============================================================ entrada */
function login() {
  document.body.dataset.screen = 'login';
  const a = JSON.parse(localStorage.getItem('innova-a11y') || '{}');
  document.documentElement.classList.toggle('a-gran', !!a.gran); document.documentElement.classList.toggle('a-contrast', !!a.contrast); document.documentElement.classList.toggle('a-quiet', !!a.quiet);
  app.innerHTML = `
  <section class="login">
    <div class="login-art">
      <div class="logos"><img src="./assets/img/logo/isvh-blanc.png" alt="Institut d'FP Sanitària Vall d'Hebron"><img src="./assets/img/logo/ceb-blanc.png" alt="Consorci d'Educació de Barcelona"></div>
      <div class="hero">
        <p class="eyebrow">${COURSE.module} · ${COURSE.group}</p>
        <h1>Innova<span>Laboratori de prompts</span></h1>
        ${ecg('hero-ecg')}
        <p class="lead">Fes prompts professionals per a cada part del treball <b>«Innova amb IA: solucions per als sentits»</b>. Tu tries què necessites; l'app t'ajuda a demanar-ho bé i a verificar-ho.</p>
        <ul class="organs">${SENTITS.map(s => `<li><img src="${img(s.img)}" alt=""><span>${s.nom}</span></li>`).join('')}</ul>
      </div>
      <p class="course">${COURSE.cycle} · Curs ${COURSE.year}</p>
    </div>
    <form id="login" class="login-card" novalidate>
      <h2>Entra</h2>
      <label class="field">Nom i cognoms<input name="nom" autocomplete="name" required></label>
      <label class="field">Correu del centre<input name="correu" type="email" autocomplete="email" placeholder="nom.cognom@isvh.cat" required></label>
      <label class="field">Contrasenya de classe<input name="pw" type="password" autocomplete="current-password" required></label>
      <div class="fb ok" id="resum" hidden></div>
      <div class="fb ko" id="fb" hidden role="alert"></div>
      <button class="btn big" type="submit">${ic('arrow-right')} Entra</button>
      <div class="row-links">
        <button type="button" class="linkbtn" id="carrega">${ic('upload')} Carrega els meus guardats</button>
        <button type="button" class="linkbtn" id="a11y">${ic('accessibility')} Accessibilitat</button>
        ${document.fullscreenEnabled ? `<button type="button" class="linkbtn" id="fs">${ic('maximize')} Pantalla completa</button>` : ''}
      </div>
      <p class="muted small">${ic('lock')} Els teus guardats es desen només en aquest navegador. Per continuar en un altre ordinador, descarrega el fitxer de guardats i carrega'l aquí.</p>
      ${autor()}
    </form>
  </section>`;
  const f = $('#login');
  const resum = () => {
    const r = St.resum(String(f.correu.value).trim().toLowerCase()), box = $('#resum');
    box.hidden = !r;
    if (r) { box.innerHTML = `${ic('circle-check')}<span>Hi ha guardats de <b>${esc(r.nom)}</b>: ${r.prompts} prompts, ${r.fetes} seccions fetes (${quan(r.desat)}). Continuaràs on ho vas deixar.</span>`; if (!f.nom.value) f.nom.value = r.nom || ''; }
  };
  f.correu.value = St.lastUser(); f.correu.addEventListener('input', resum); resum();
  $('#a11y').onclick = a11yModal;
  $('#fs')?.addEventListener('click', () => document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen());
  $('#carrega').onclick = async () => {
    try {
      const r = await importa();
      f.correu.value = r.correu; f.nom.value = r.nom || ''; resum(); f.pw.focus();
      toast(`${ic('check')} Guardats carregats (${r.prompts} prompts). Escriu la contrasenya i entra.${r.signat ? '' : ' Atenció: el fitxer s\'ha modificat fora de l\'app.'}`, r.signat ? 'ok' : 'warn', 5000);
    } catch (e) { if (e.message !== 'cancel·lat' && e.message !== 'cap fitxer') toast(`${ic('triangle-alert')} ${esc(e.message)}`, 'ko', 5000); }
  };
  f.onsubmit = e => {
    e.preventDefault();
    const nom = f.nom.value.trim(), correu = f.correu.value.trim().toLowerCase();
    const fail = m => { const b = $('#fb'); b.hidden = false; b.innerHTML = `${ic('triangle-alert')}<span>${m}</span>`; f.classList.remove('shake'); void f.offsetWidth; f.classList.add('shake'); };
    if (!nom) return fail('Escriu el teu nom i cognoms.');
    if (!EMAIL_RE.test(correu)) return fail('Fes servir el correu del centre (@isvh.cat).');
    if (f.pw.value.trim().toLowerCase() !== PASSWORD) return fail('La contrasenya no és correcta. Demana-la al professor.');
    St.inicia(correu, nom); St.ruta('entra');
    location.hash = '#/'; render();
  };
}

/* ============================================================ benvinguda */
async function benvinguda() {
  const S = St.get(); S.vist.benvinguda = true; St.desa();
  await modal({
    titol: `Benvingut/da, ${esc(S.nom.split(' ')[0])}`, ample: true,
    cos: `<div class="welcome">
      <div class="wcard"><span class="wn">1</span><h3>Què és un bon prompt?</h3><p>Una instrucció amb cinc peces: <b>R</b>ol, <b>C</b>ontext, <b>T</b>asca, <b>F</b>ormat i <b>L</b>ímits. L'app les munta per tu a partir de les teves respostes.</p><div class="rctfl"><i>R</i><i>C</i><i>T</i><i>F</i><i>L</i></div></div>
      <div class="wcard"><span class="wn">2</span><h3>Com funciona</h3><p>Tria una <b>secció del treball</b>, respon unes preguntes fàcils i tria l'eina. Tindràs el prompt adaptat, el pots <b>editar</b>, <b>desar</b> i copiar. Sempre et dirà <b>com continuar</b>.</p></div>
      <div class="wcard dark"><span class="wn">3</span><h3>La regla d'or</h3><p>La IA és el teu equip, no el teu substitut. <b>Mai dades reals</b> de ningú, comprova cada dada i declara l'ús de la IA.</p></div></div>
      <p class="muted small">La <b>guia IA</b> (botó ${ic('sparkles')} de baix a la dreta) et pot orientar quan dubtis. La pots apagar amb l'interruptor «IA» de dalt.</p>`,
    botons: [{ t: `${ic('arrow-right')} Comença`, v: true }],
  });
}

/* ============================================================ suggeriments (sense IA) */
export function suggeriments() {
  const S = St.get(), p = S.projecte, out = [];
  const nP = id => S.prompts.filter(x => x.seccio === id).length;
  const feta = id => S.seccions[id]?.estat === 'feta';
  if (!p.malaltia || !p.public) out.push({ i: 'target', t: 'Defineix el teu projecte: sentit, malaltia, públic i tipus de solució.', h: '#/s/problema', b: 'Defineix-lo' });
  if (!feta('prepara') && !(S.seccions.prepara?.check || []).length) out.push({ i: 'shield-check', t: "Abans de res, prepara el correu d'estudi i el document de treball.", h: '#/s/prepara', b: "Prepara't" });
  if (!S.prompts.some(x => x.seccio === 'equip')) out.push({ i: 'bot', t: 'Crea el teu primer agent: el Planificador organitzarà el treball.', h: '#/s/equip/A1', b: 'Crea el Planificador' });
  if (nP('investiga') && !nP('verifica')) out.push({ i: 'triangle-alert', t: 'Encara no has verificat les fonts de la recerca. És el 10 % de la nota.', h: '#/s/verifica', b: 'Verifica' });
  if (S.prompts.some(x => /^E1|^E5/.test(x.tasca))) out.push({ i: 'eye', t: "Revisa l'anatomia de les imatges generades en una font oficial (prompt E3).", h: '#/s/crea/E3', b: 'Revisa la imatge' });
  if (S.prompts.length >= 3 && (!S.descarregat || Date.now() - S.descarregat > 3 * 864e5)) out.push({ i: 'download', t: 'Fa dies que no descarregues els teus guardats. Fes-ne una còpia.', act: 'desc', b: 'Descarrega' });
  const seg = SECCIONS.find(s => s.num > 0 && s.num < 9 && !feta(s.id) && !nP(s.id));
  if (seg && out.length < 3) out.push({ i: 'route', t: `Següent secció recomanada: ${seg.num} · ${seg.titol}.`, h: `#/s/${seg.id}`, b: 'Obre-la' });
  return out.slice(0, 3);
}

/* ============================================================ tauler */
function tauler() {
  const S = St.get(), p = S.projecte;
  const fetes = SECCIONS.filter(s => S.seccions[s.id]?.estat === 'feta').length;
  const pct = Math.round(fetes / SECCIONS.length * 100);
  const darrer = [...S.ruta].reverse().find(r => r.tasca || r.seccio);
  const cont = darrer ? (darrer.tasca && TASCA[darrer.tasca] ? `#/s/${TASCA[darrer.tasca].seccio}/${darrer.tasca}` : `#/s/${darrer.seccio}`) : '#/s/prepara';
  const contT = darrer?.tasca && TASCA[darrer.tasca] ? TASCA[darrer.tasca].titol : SECCIONS.find(s => s.id === darrer?.seccio)?.titol || "Prepara't";
  const sent = SENTITS.find(s => s.id === p.sentit);
  const sug = suggeriments();
  $('#main').innerHTML = `
  <section class="dash-hero">
    <div class="dh-l">
      <p class="eyebrow">Hola, ${esc(S.nom.split(' ')[0])}</p>
      <h1>Què necessites per al teu treball avui?</h1>
      <div class="dh-actions"><a class="btn big" href="${cont}">${ic('play')} Continua: ${esc(contT)}</a><a class="btn ghost" href="#/biblioteca">${ic('library')} Tots els prompts</a></div>
    </div>
    <div class="ring" style="--p:${pct}" role="img" aria-label="${fetes} de ${SECCIONS.length} seccions fetes"><svg viewBox="0 0 120 120"><circle cx="60" cy="60" r="52"/><circle class="v" cx="60" cy="60" r="52" pathLength="100"/></svg><div><b>${fetes}/${SECCIONS.length}</b><span>seccions fetes</span><small>${S.prompts.length} prompts desats</small></div></div>
  </section>
  <section class="proj card">
    ${sent ? `<img src="${img(sent.img)}" alt="" class="proj-img">` : `<div class="proj-img empty">${ic('target')}</div>`}
    <div class="proj-b"><p class="eyebrow">El meu projecte</p>
      ${p.malaltia ? `<h2>${esc(p.malaltia)}${sent ? ` <span class="muted">· ${sent.nom}</span>` : ''}</h2><p>${esc(textProjecte(p))}</p>` : '<h2>Encara no l\'has definit</h2><p>Tria sentit, malaltia, públic i tipus de solució. L\'app farà servir aquestes respostes a tots els prompts.</p>'}
    </div>
    <button class="btn ghost" id="editP">${ic('pencil')} ${p.malaltia ? 'Edita' : 'Defineix-lo'}</button>
  </section>
  ${sug.length ? `<section class="sugg"><h2 class="h-sec">${ic('lightbulb')} Et recomano</h2><div class="sugg-l">${sug.map(s => `<div class="sg">${ic(s.i)}<p>${s.t}</p>${s.act ? `<button class="btn sm" data-act="${s.act}">${s.b}</button>` : `<a class="btn sm" href="${s.h}">${s.b}</a>`}</div>`).join('')}</div></section>` : ''}
  <section><h2 class="h-sec">${ic('list-checks')} Les seccions del treball</h2>
  <div class="secs">${SECCIONS.map(s => {
    const st = S.seccions[s.id]?.estat, n = S.prompts.filter(x => x.seccio === s.id).length;
    return `<a class="sec-card ${st || ''}" href="#/s/${s.id}" style="--c:${s.color}">
      <img src="${img(s.img)}" alt="" loading="lazy"><span class="sn">${s.num}</span>
      <div class="sc-b"><h3>${s.titol}</h3><p>${s.intro}</p>
      <div class="sc-f"><span class="chip">${ic('bot')} ${s.agent}</span>${st === 'feta' ? `<span class="chip ok">${ic('check')} Feta</span>` : n ? `<span class="chip on">${n} prompt${n > 1 ? 's' : ''}</span>` : '<span class="chip">Per començar</span>'}</div></div></a>`;
  }).join('')}</div></section>`;
  $('#editP').onclick = () => editaProjecte(render);
  $$('[data-act="desc"]').forEach(b => b.onclick = descarrega);
}

/* ============================================================ compte */
function compte(tab) {
  const S = St.get();
  const tabs = [['guardats', 'save', 'Guardats'], ['preferits', 'star', 'Preferits'], ['suggeriments', 'lightbulb', 'Suggeriments'], ['ruta', 'route', 'Ruta'], ['fitxer', 'folder-open', 'Fitxer i compte']];
  const llista = arr => arr.length ? `<div class="saved">${arr.map(x => {
    const t = TASCA[x.tasca];
    return `<article class="sv card" data-id="${x.id}">
      <div class="sv-h"><span class="chip" style="--c:${SECCIONS.find(s => s.id === x.seccio)?.color}">${x.tasca} · ${esc(t?.titol || '')}</span><span class="muted small">${quan(x.data)} · ${esc(x.einaNom || '')}${x.editat ? ' · editat per tu' : ''}</span>
      <button class="icon-btn star ${x.preferit ? 'on' : ''}" data-star aria-label="Preferit">${ic('star')}</button></div>
      <pre class="sv-t">${esc(x.text)}</pre>
      ${x.notes ? `<p class="small"><b>Notes:</b> ${esc(x.notes)}</p>` : ''}
      <div class="sv-a"><button class="btn sm" data-copy>${ic('copy')} Copia</button><a class="btn sm ghost" href="#/s/${x.seccio}/${x.tasca}?p=${x.id}">${ic('pencil')} Obre i edita</a><button class="btn sm ghost" data-del>${ic('trash-2')} Esborra</button></div></article>`;
  }).join('')}</div>` : `<div class="empty">${ic('save')}<p>Encara no hi ha res. Genera un prompt en qualsevol secció i prem «Desa».</p><a class="btn" href="#/">Ves al tauler</a></div>`;
  const cos = {
    guardats: () => llista([...S.prompts].reverse()),
    preferits: () => llista(S.prompts.filter(x => x.preferit).reverse()) + (S.preferitsGuia.length ? `<h3 class="h-sec">Plantilles preferides</h3><div class="chips">${S.preferitsGuia.map(id => TASCA[id] ? `<a class="chip big" href="#/s/${TASCA[id].seccio}/${id}">${ic('star')} ${id} · ${esc(TASCA[id].titol)}</a>` : '').join('')}</div>` : ''),
    suggeriments: () => { const s = suggeriments(); return s.length ? `<div class="sugg-l">${s.map(x => `<div class="sg">${ic(x.i)}<p>${x.t}</p>${x.act ? `<button class="btn sm" data-act="${x.act}">${x.b}</button>` : `<a class="btn sm" href="${x.h}">${x.b}</a>`}</div>`).join('')}</div>` : `<div class="empty">${ic('circle-check')}<p>Ho tens tot al dia. Continua amb la secció següent.</p></div>`; },
    ruta: () => S.ruta.length ? `<ol class="timeline">${[...S.ruta].reverse().slice(0, 120).map(r => `<li><time>${quan(r.d)}</time><p>${rutaText(r)}</p></li>`).join('')}</ol>` : `<div class="empty">${ic('route')}<p>Aquí veuràs el camí que has seguit: seccions, prompts i eines.</p></div>`,
    fitxer: () => `<div class="grid2">
      <div class="card pad"><h3>${ic('download')} Descarrega els meus guardats</h3><p>Un fitxer <code>.innova.json</code> amb el projecte, els prompts (també els que has editat), preferits i la ruta. Guarda'l a Drive o en un USB.</p><button class="btn" id="dl">${ic('download')} Descarrega</button>${S.descarregat ? `<p class="muted small">Última descàrrega: ${quan(S.descarregat)}</p>` : ''}</div>
      <div class="card pad"><h3>${ic('upload')} Carrega un fitxer</h3><p>Per recuperar els guardats en aquest navegador. També ho pots fer des de la pantalla d'entrada.</p><button class="btn ghost" id="ul">${ic('upload')} Carrega</button></div>
      <div class="card pad"><h3>${ic('accessibility')} Accessibilitat</h3><p>Lletra més gran, contrast alt o sense animacions.</p><button class="btn ghost" id="ax">${ic('accessibility')} Opcions</button></div>
      <div class="card pad danger"><h3>${ic('trash-2')} Esborra el meu compte</h3><p>Elimina de <b>aquest navegador</b> tots els teus guardats. Descarrega'ls abans si els vols conservar.</p><button class="btn ghost" id="del">${ic('trash-2')} Esborra</button></div></div>
      <p class="muted small">${ic('lock')} Innova no té base de dades: res surt del navegador si tu no ho descarregues o ho envies a la guia IA.</p>`,
  };
  $('#main').innerHTML = `<header class="page-h"><p class="eyebrow">${esc(S.correu)}</p><h1>El meu compte</h1></header>
    <div class="tabs" role="tablist">${tabs.map(([id, i, t]) => `<a role="tab" href="#/compte/${id}" class="${id === tab ? 'on' : ''}" aria-selected="${id === tab}">${ic(i)} ${t}</a>`).join('')}</div>
    <div class="tab-b">${(cos[tab] || cos.guardats)()}</div>`;
  $('#dl')?.addEventListener('click', descarrega);
  $('#ul')?.addEventListener('click', carregaDins);
  $('#ax')?.addEventListener('click', a11yModal);
  $('#del')?.addEventListener('click', () => { if (confirm('Segur? S\'esborraran tots els teus guardats d\'aquest navegador.') && confirm('Últim avís: no es pot desfer. Continuar?')) { St.esborra(); location.hash = ''; render(); } });
  $$('[data-act="desc"]').forEach(b => b.onclick = descarrega);
  $$('.sv').forEach(el => {
    const x = S.prompts.find(p => p.id === el.dataset.id);
    $('[data-star]', el).onclick = () => { x.preferit = !x.preferit; St.desa(); compte(tab); };
    $('[data-del]', el).onclick = () => { if (confirm('Esborrar aquest prompt?')) { S.prompts = S.prompts.filter(p => p.id !== x.id); St.desa(); compte(tab); } };
    $('[data-copy]', el).onclick = async () => { if (!(await porta())) return; const { copia } = await import('./ui.js'); if (await copia(x.text)) toast(`${ic('check')} Copiat`, 'ok'); };
  });
}
function rutaText(r) {
  const t = r.tasca && TASCA[r.tasca], s = SECCIONS.find(x => x.id === (r.seccio || t?.seccio));
  return ({
    entra: 'Has entrat a l\'app', descarrega: 'Has descarregat els guardats', 'ia-on': 'Has activat la guia IA', 'ia-off': 'Has desactivat la guia IA',
    genera: `Prompt generat: <b>${r.tasca} · ${esc(t?.titol)}</b> per a ${esc(r.einaNom || r.eina)}`,
    desa: `Prompt desat: <b>${r.tasca} · ${esc(t?.titol)}</b>${r.editat ? ' (editat per tu)' : ''}`,
    copia: `Prompt copiat: <b>${r.tasca}</b> per a ${esc(r.einaNom || '')}`,
    obre: `Has obert <b>${esc(r.einaNom || '')}</b> amb el prompt ${r.tasca}`,
    feta: `Secció feta: <b>${esc(s?.titol)}</b>`, desfeta: `Secció reoberta: <b>${esc(s?.titol)}</b>`,
    guia: 'Has consultat la guia IA', revisa: `La guia IA ha revisat el prompt ${r.tasca}`, projecte: 'Has actualitzat el teu projecte',
  })[r.accio] || esc(r.accio);
}

/* ============================================================ arrencada */
render();
