// Utilitats d'interfície
export const $ = (s, el = document) => el.querySelector(s);
export const $$ = (s, el = document) => [...el.querySelectorAll(s)];
export const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
export const ic = (n, cls = '') => `<svg class="ic ${cls}" aria-hidden="true"><use href="#i-${n}"/></svg>`;
export const img = n => `./assets/img/sentits/${n}.webp`;

export function toast(html, tipus = 'ok', ms = 3200) {
  let box = $('#toasts');
  if (!box) { box = document.createElement('div'); box.id = 'toasts'; box.setAttribute('aria-live', 'polite'); document.body.append(box); }
  const t = document.createElement('div');
  t.className = `toast ${tipus}`; t.innerHTML = html; box.append(t);
  requestAnimationFrame(() => t.classList.add('in'));
  setTimeout(() => { t.classList.remove('in'); setTimeout(() => t.remove(), 300); }, ms);
}

// Modal accessible. Retorna una promesa que es resol amb el valor de tancament.
export function modal({ titol, cos, botons = [{ t: 'Tanca', v: null, cls: 'ghost' }], ample = false, tancable = true }) {
  return new Promise(resolve => {
    const prev = document.activeElement;
    const d = document.createElement('div');
    d.className = 'modal-bg';
    d.innerHTML = `<div class="modal ${ample ? 'wide' : ''}" role="dialog" aria-modal="true" aria-labelledby="mt">
      <div class="modal-h"><h2 id="mt">${titol}</h2>${tancable ? `<button class="icon-btn" data-x aria-label="Tanca">${ic('x')}</button>` : ''}</div>
      <div class="modal-b">${cos}</div>
      <div class="modal-f">${botons.map((b, i) => `<button class="btn ${b.cls || ''}" data-i="${i}" ${b.dis ? 'disabled' : ''}>${b.t}</button>`).join('')}</div></div>`;
    document.body.append(d);
    document.body.classList.add('noscroll');
    const tanca = v => { d.classList.add('out'); setTimeout(() => d.remove(), 180); document.body.classList.remove('noscroll'); prev?.focus?.(); resolve(v); };
    d.addEventListener('click', e => {
      if (e.target === d && tancable) return tanca(null);
      const x = e.target.closest('[data-x]'); if (x) return tanca(null);
      const b = e.target.closest('[data-i]'); if (b) { const bt = botons[+b.dataset.i]; return tanca(typeof bt.v === 'function' ? bt.v(d) : bt.v); }
    });
    d.addEventListener('keydown', e => { if (e.key === 'Escape' && tancable) tanca(null); });
    d._tanca = tanca;
    requestAnimationFrame(() => { d.classList.add('in'); ($('[autofocus]', d) || $('.modal-f .btn:last-child', d) || $('.modal', d)).focus?.(); });
    if (botons.some(b => b.dis)) d._habilita = () => $$('.modal-f .btn', d).forEach(b => b.disabled = false);
    d.dataset.open = '1';
  });
}

export async function copia(text) {
  try { await navigator.clipboard.writeText(text); return true; } catch {
    const ta = Object.assign(document.createElement('textarea'), { value: text });
    ta.style.position = 'fixed'; ta.style.opacity = '0'; document.body.append(ta); ta.select();
    let ok = false; try { ok = document.execCommand('copy'); } catch { /* */ }
    ta.remove(); return ok;
  }
}

export const quan = ts => new Date(ts).toLocaleString('ca-ES', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' });

export function ecg(cls = '') {
  return `<svg class="ecg ${cls}" viewBox="0 0 600 120" preserveAspectRatio="none" aria-hidden="true"><path d="M0 70 H210 L226 60 L238 80 L250 70 H270 L288 12 L306 108 L322 44 L334 70 H420 L432 60 L444 70 H600"/></svg>`;
}
