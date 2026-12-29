(() => {
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const still = matchMedia('(prefers-reduced-motion: reduce)');

/* ---------- ціни та терміни: міняти тут ---------- */
const RATE = { cosm: 6500, cap: 14500, des: 22000 };          // ₴ за м²
const OLD = 900, PROJECT = 650;                               // демонтаж і дизайн-проєкт, ₴ за м²
const WORK = { cosm: .5, cap: .46, des: .42 };                // частка робіт у ціні
const weeksFor = (a, type, old) => Math.round({ cosm: 2 + a / 30, cap: 8 + a / 15, des: 11 + a / 12 }[type]) + (old ? (type === 'cosm' ? 1 : 2) : 0);
const STAGES = { // [початок, кінець] як частка всього терміну
  cosm: [['measure', 0, .2], ['prep', .15, .5], ['paint', .4, .75], ['floor', .65, .95], ['clean', .9, 1]],
  cap: [['measure', 0, .08], ['demo', .06, .17], ['pipes', .15, .36], ['plaster', .32, .56], ['tile', .52, .73], ['finish', .68, .92], ['clean', .92, 1]],
  des: [['project', 0, .2], ['demo', .18, .27], ['pipes', .25, .43], ['plaster', .4, .61], ['tile', .58, .76], ['finish', .72, .93], ['clean', .93, 1]]
};
const S = {
  uk: {
    measure: 'Замір, кошторис, договір', project: 'Дизайн-проєкт і кошторис', demo: 'Підготовка й розмітка', demoOld: 'Демонтаж і вивіз', pipes: 'Електрика й труби', plaster: 'Штукатурка і стяжка', tile: 'Плитка', finish: 'Фарба, підлога, двері', prep: 'Підготовка стін', paint: 'Фарбування', floor: 'Підлога й двері', clean: 'Світло, прибирання, здача',
    week: n => n + ' ' + (n % 10 === 1 && n % 100 !== 11 ? 'тиждень' : [2, 3, 4].includes(n % 10) && ![12, 13, 14].includes(n % 100) ? 'тижні' : 'тижнів'),
    span: (a, b) => a === b ? a + '-й тиждень' : `тижні ${a}–${b}`,
    when: (w, s, e) => `${w}. Почнемо ${s}, здамо до ${e}.`, for: (t, a, w) => `${t} ремонт, ${a} м²: ${w}. Графік змінюється разом із калькулятором.`,
    type: { cosm: 'Косметичний', cap: 'Капітальний', des: 'Дизайнерський' }, work: 'Роботи', mat: 'Матеріали', dem: 'Демонтаж', pr: 'Дизайн-проєкт', free: 'у ціні',
    proj: 'Додати дизайн-проєкт, +650 ₴/м²', projIn: 'Дизайн-проєкт уже в ціні',
    say: 'Вирівняйте кімнату', near: 'Ще трохи', ok: 'Рівно. Кімната готова', levelV: d => `Нахил ${d} градуса`,
    sum: (t, a, s) => `${t} ремонт, ${a} м², орієнтовно ${s}`, eName: 'Напишіть, як до вас звертатися', eTel: 'Перевірте номер: потрібно щонайменше 9 цифр', eDate: 'Оберіть день, починаючи із завтра',
    done: (n, d) => `${n}, чекайте на замірника ${d}. Це концепт, тож насправді заявка нікуди не пішла.`, lang: 'English version'
  },
  en: {
    measure: 'Survey, estimate, contract', project: 'Design project and estimate', demo: 'Prep and marking out', demoOld: 'Strip-out and removal', pipes: 'Wiring and pipes', plaster: 'Plaster and screed', tile: 'Tiling', finish: 'Paint, floors, doors', prep: 'Wall preparation', paint: 'Painting', floor: 'Floors and doors', clean: 'Lights, cleaning, handover',
    week: n => n + (n === 1 ? ' week' : ' weeks'), span: (a, b) => a === b ? 'week ' + a : `weeks ${a}–${b}`,
    when: (w, s, e) => `${w}. We start on ${s} and hand over by ${e}.`, for: (t, a, w) => `${t} renovation, ${a} m²: ${w}. The schedule follows the calculator.`,
    type: { cosm: 'Cosmetic', cap: 'Full', des: 'Designer' }, work: 'Labour', mat: 'Materials', dem: 'Strip-out', pr: 'Design project', free: 'included',
    proj: 'Add a design project, +650 ₴/m²', projIn: 'Design project is already included',
    say: 'Level the room', near: 'Almost there', ok: 'Level. The room is ready', levelV: d => `Tilt ${d} degrees`,
    sum: (t, a, s) => `${t} renovation, ${a} m², about ${s}`, eName: 'Tell us your name', eTel: 'Check the number: at least 9 digits', eDate: 'Pick a day from tomorrow on',
    done: (n, d) => `${n}, expect us on ${d}. This is a concept, so nothing was actually sent.`, lang: 'Українська версія'
  }
};

/* ---------- мова ---------- */
let lang = 'uk';
const uk = {}; $$('[data-t]').forEach(e => uk[e.dataset.t] ??= e.textContent); $$('[data-ta]').forEach(e => uk[e.dataset.ta] = e.alt); uk.title = document.title;
const t = () => S[lang];
const num = n => Math.round(n).toLocaleString(lang === 'uk' ? 'uk-UA' : 'en-US').replace(/\s/g, '\u00a0');
const money = n => num(n) + '\u00a0₴';
const day = (d, y) => d.toLocaleDateString(lang === 'uk' ? 'uk-UA' : 'en-GB', { day: 'numeric', month: 'long', ...(y && { year: 'numeric' }) }).replace(/\sр\.$/, ' року');
const nb = s => s.replace(/(\d) (?=\d{3}\b|₴|м²|m²)/g, '$1\u00a0');
function setLang(l) {
  lang = l; const d = l === 'en' ? { ...uk, ...window.EN } : uk;
  document.documentElement.lang = l; document.title = d.title;
  $$('[data-t]').forEach(e => e.textContent = nb(d[e.dataset.t])); $$('[data-ta]').forEach(e => e.alt = d[e.dataset.ta]);
  $$('.pack__sum b, .opts small:not([data-t]), .tag b:not([data-t]), .chip b:not([data-t]), .more dd:not([data-t])').forEach(e => {
    e.dataset.uk ??= e.textContent; e.textContent = nb(l === 'en' ? e.dataset.uk.replace(/(\d) (\d{3})/g, '$1,$2').replace('м²', 'm²') : e.dataset.uk);
  });
  $('.area span').textContent = l === 'en' ? 'm²' : 'м²';
  const b = $('#lang'); b.setAttribute('aria-checked', l === 'en'); b.setAttribute('aria-label', t().lang);
  const u = new URL(location); l === 'en' ? u.searchParams.set('lang', 'en') : u.searchParams.delete('lang');
  u.searchParams.delete('type'); try { history.replaceState(null, '', u); } catch {}
  $$('[data-page]').forEach(a => { const p = new URL(a.href); l === 'en' ? p.searchParams.set('lang', 'en') : p.searchParams.delete('lang'); a.href = p.href; });
  $$('.err').forEach(e => e.textContent = ''); $$('[aria-invalid]').forEach(e => e.removeAttribute('aria-invalid'));
  level(); calc(true); if (!$('#done').hidden) showDone();
}

/* ---------- рівень ---------- */
const box = $('#level'), range = $('#levelRange'); let anim = 0;
function level() {
  const x = +range.value, off = x - 50, deg = Math.abs(off) / 50 * 3.2, ok = Math.abs(off) < .3;
  box.style.setProperty('--x', x); box.style.setProperty('--tilt', off / 50 * 3.2 + 'deg');
  box.style.setProperty('--cr', Math.max(0, 100 - 2 * x) + '%'); box.style.setProperty('--cl', Math.max(0, 2 * x - 100) + '%');
  box.classList.toggle('is-ok', ok);
  const say = ok ? t().ok : Math.abs(off) < 13 ? t().near : t().say, el = $('#levelSay'); if (el.textContent !== say) el.textContent = say;
  const d = deg.toFixed(1).replace('.', lang === 'uk' ? ',' : '.'); $('#levelDeg').textContent = d + '°'; range.setAttribute('aria-valuetext', ok ? t().ok : t().levelV(d));
}
function glide(to, ms, ease = p => 1 - (1 - p) ** 3) {
  cancelAnimationFrame(anim); if (still.matches) { range.value = to; return level(); }
  const from = +range.value, t0 = performance.now();
  const step = n => { const p = Math.min(1, (n - t0) / ms); range.value = from + (to - from) * ease(p); level(); if (p < 1) anim = requestAnimationFrame(step); };
  anim = requestAnimationFrame(step);
}
range.addEventListener('pointerdown', () => cancelAnimationFrame(anim));
range.addEventListener('keydown', () => cancelAnimationFrame(anim));
range.addEventListener('input', level);
range.addEventListener('change', () => { if (Math.abs(range.value - 50) < 5) glide(50, 260); });

/* ---------- калькулятор ---------- */
const form = $('#calcForm'), area = $('#area'), areaNum = $('#areaNum'), proj = $('#proj'); let shown = 0, sumAnim = 0, sumEnd = 0;
function calc(instant) {
  const a = +area.value, type = form.elements.type.value, old = form.elements.home.value === 'old', des = type === 'des';
  proj.disabled = des; $('#projText').textContent = nb(des ? t().projIn : t().proj); proj.closest('.check').classList.toggle('is-in', des);
  const p = proj.checked && !des, base = a * RATE[type], dem = old ? a * OLD : 0, pr = p ? a * PROJECT : 0, total = base + dem + pr, w = weeksFor(a, type, old) + (p ? 2 : 0);
  const start = new Date(); start.setDate(start.getDate() + 14); start.setDate(start.getDate() + (8 - start.getDay()) % 7);
  const end = new Date(start); end.setDate(end.getDate() + w * 7 - 3);
  area.style.setProperty('--p', (a - 15) / 185);
  const out = $('#sum'); cancelAnimationFrame(sumAnim); clearTimeout(sumEnd);
  if (instant || still.matches) { shown = total; out.textContent = money(total); }
  else { const from = shown, t0 = performance.now(); const st = n => { const k = Math.min(1, (n - t0) / 380); shown = from + (total - from) * (1 - (1 - k) ** 3); out.textContent = money(k < 1 ? Math.round(shown / 500) * 500 : total); if (k < 1) sumAnim = requestAnimationFrame(st); }; sumAnim = requestAnimationFrame(st);
    sumEnd = setTimeout(() => { cancelAnimationFrame(sumAnim); shown = total; out.textContent = money(total); }, 450); } // у фоновій вкладці анімація стоїть, а сума має бути правильна
  $('#when').textContent = t().when(t().week(w), day(start), day(end, true));
  const rows = [[t().work, money(base * WORK[type])], [t().mat, money(base * (1 - WORK[type]))]]; if (dem) rows.push([t().dem, money(dem)]); if (des || p) rows.push([t().pr, des ? t().free : money(pr)]);
  $('#split').innerHTML = rows.map(r => `<div><dt>${r[0]}</dt><dd>${r[1]}</dd></div>`).join('');
  $('#weeksFor').textContent = t().for(t().type[type], a, t().week(w)); $('#visitSum').textContent = t().sum(t().type[type], a, money(total));
  gantt(p && type !== 'des' ? STAGES[type].map(([n, x, y], i) => i ? [n, (x * (w - 2) + 2) / w, (y * (w - 2) + 2) / w] : ['project', 0, 2.4 / w]) : STAGES[type], w, old);
}
function gantt(st, w, old) {
  const step = w > 20 ? 4 : w > 10 ? 2 : 1;
  $('#axis').innerHTML = Array.from({ length: w }, (_, i) => `<span>${i % step ? '' : i + 1}</span>`).join('');
  const ol = $('#gantt'); while (ol.children.length > st.length) ol.lastChild.remove(); while (ol.children.length < st.length) ol.insertAdjacentHTML('beforeend', '<li><b></b><span class="bar"><i></i></span><small></small></li>');
  st.forEach(([n, x, y], i) => {
    const s = Math.floor(x * w + 1e-6) + 1, e = Math.min(w, Math.max(s, Math.ceil(y * w - 1e-6))), li = ol.children[i];
    li.children[0].textContent = t()[n === 'demo' && old ? 'demoOld' : n]; li.children[2].textContent = t().span(s, e);
    li.style.setProperty('--l', (s - 1) / w); li.style.setProperty('--w', (e - s + 1) / w);
  });
}
area.addEventListener('input', () => { areaNum.value = area.value; calc(); });
areaNum.addEventListener('input', () => { const v = +areaNum.value; if (v >= 15 && v <= 200) { area.value = v; calc(); } });
areaNum.addEventListener('blur', () => { area.value = Math.min(200, Math.max(15, Math.round(+areaNum.value) || 60)); areaNum.value = area.value; calc(); });
form.addEventListener('change', e => { if (e.target !== area && e.target !== areaNum) calc(); });
form.addEventListener('submit', e => e.preventDefault());
$$('[data-type]').forEach(b => b.addEventListener('click', () => { form.elements.type.value = b.dataset.type; calc(); }));

/* ---------- заявка ---------- */
const vf = $('#visitForm'), iso = d => new Date(d - d.getTimezoneOffset() * 6e4).toISOString().slice(0, 10);
const tomorrow = new Date(); tomorrow.setDate(tomorrow.getDate() + 1); $('#date').min = iso(tomorrow);
const bad = { name: v => v.trim().length < 2 && 'eName', tel: v => v.replace(/\D/g, '').length < 9 && 'eTel', date: v => (!v || v < iso(tomorrow)) && 'eDate' };
const check = n => { const f = vf.elements[n], k = bad[n](f.value); $('#e-' + n).textContent = k ? t()[k] : ''; k ? f.setAttribute('aria-invalid', 'true') : f.removeAttribute('aria-invalid'); return !k; };
Object.keys(bad).forEach(n => vf.elements[n].addEventListener('input', () => vf.elements[n].hasAttribute('aria-invalid') && check(n)));
function showDone() { $('#doneText').textContent = t().done(vf.elements.name.value.trim(), day(new Date(vf.elements.date.value + 'T12:00'))); }
vf.addEventListener('submit', e => { e.preventDefault(); const f = Object.keys(bad).filter(n => !check(n)); if (f.length) return vf.elements[f[0]].focus(); showDone(); vf.hidden = true; $('#done').hidden = false; $('#done').focus({ preventScroll: true }); });
$('#again').addEventListener('click', () => { $('#done').hidden = true; vf.hidden = false; vf.elements.name.focus(); });

/* ---------- шапка, поява блоків ---------- */
const burger = $('#burger'), menu = o => { document.body.classList.toggle('menu', o); burger.setAttribute('aria-expanded', o); };
burger.addEventListener('click', () => menu(!document.body.classList.contains('menu')));
$('#nav').addEventListener('click', e => e.target.closest('a') && menu(false));
addEventListener('keydown', e => { if (e.key === 'Escape' && document.body.classList.contains('menu')) { menu(false); burger.focus(); } });
$('#lang').addEventListener('click', () => setLang(lang === 'uk' ? 'en' : 'uk'));
let last = scrollY, rest; addEventListener('scroll', () => { // бульбашка в логотипі хитається від прокрутки
  if (still.matches) return; const v = Math.max(-1, Math.min(1, (scrollY - last) / 60)); last = scrollY; document.documentElement.style.setProperty('--sway', v); clearTimeout(rest); rest = setTimeout(() => document.documentElement.style.setProperty('--sway', 0), 90);
}, { passive: true });
if ('IntersectionObserver' in window && !still.matches) {
  const io = new IntersectionObserver(es => es.filter(e => e.isIntersecting).forEach((e, i) => { e.target.style.transitionDelay = i * 80 + 'ms'; e.target.classList.add('in'); io.unobserve(e.target); }), { rootMargin: '0px 0px -8% 0px' });
  $$('[data-in]').forEach(e => io.observe(e));
} else $$('[data-in]').forEach(e => e.classList.add('in'));

const ask = new URLSearchParams(location.search); // з текстових сторінок: index.html?type=cap#calc
if (Object.hasOwn(RATE, ask.get('type'))) form.elements.type.value = ask.get('type');
setLang(ask.get('lang') === 'en' ? 'en' : 'uk');
if (!still.matches) { range.value = 6; level(); setTimeout(() => +range.value === 6 && glide(28, 1700), 500); }
})();
