/* мова на текстових сторінках: about, oferta, privacy */
(() => {
const $$ = s => [...document.querySelectorAll(s)], uk = {}, b = document.querySelector('#lang');
$$('[data-t]').forEach(e => uk[e.dataset.t] ??= e.textContent);
function set(l) {
  const en = l === 'en', d = en ? { ...uk, ...window.EN } : uk; document.documentElement.lang = l;
  $$('[data-t]').forEach(e => e.textContent = d[e.dataset.t]); $$('[data-l]').forEach(e => e.hidden = e.dataset.l !== l);
  document.title = document.querySelector('[data-l]:not([hidden]) h1').textContent + '. ' + (en ? 'Rivno' : 'Рівно');
  b.setAttribute('aria-checked', en); b.setAttribute('aria-label', en ? 'Українська версія' : 'English version');
  const fix = u => { en ? u.searchParams.set('lang', 'en') : u.searchParams.delete('lang'); return u.href; };
  $$('a[href*=".html"]').forEach(a => a.href = fix(new URL(a.href))); try { history.replaceState(null, '', fix(new URL(location))); } catch {}
}
b.addEventListener('click', () => set(document.documentElement.lang === 'en' ? 'uk' : 'en'));
set(new URLSearchParams(location.search).get('lang') === 'en' ? 'en' : 'uk');
})();
