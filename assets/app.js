/* KOVEROZ — языки, рендер из data.js, форма, мелкая анимация */
(() => {
  'use strict';
  const C = window.CONFIG, T = window.I18N, root = document.documentElement;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const LANGS = ['ru', 'en'];
  let lang = root.lang === 'en' ? 'en' : 'ru';

  const get = (l, path) => path.split('.').reduce((o, k) => (o == null ? o : o[k]), T[l]);
  const t = path => get(lang, path);

  /* Оба языка лежат в одной ячейке сетки, виден один — поэтому при смене языка размеры не меняются */
  function dual(src) {
    const box = document.createElement('span');
    box.className = 't';
    LANGS.forEach((l, i) => {
      const s = document.createElement('span');
      s.lang = l;
      s.textContent = typeof src === 'string' ? get(l, src) : src[i];
      box.append(s);
    });
    return box;
  }
  function el(tag, cls, kids = []) {
    const n = document.createElement(tag);
    if (cls) n.className = cls;
    n.append(...kids);
    return n;
  }
  const ARROW = '<svg class="arr" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 7l10 10M17 8v9H8" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>';

  /* ---------- статичные тексты ---------- */
  $$('[data-t]').forEach(n => n.replaceChildren(dual(n.dataset.t)));

  /* ---------- списки ---------- */
  const both = path => LANGS.map(l => get(l, path));
  const pair = (path, i, j) => both(path).map(a => a[i][j]);

  const what = $('#whatList');
  T.ru.what.items.forEach((it, i) => {
    const b = el('button', 'row', [el('h3', '', [dual(pair('what.items', i, 1))]), el('p', '', [dual(pair('what.items', i, 2))])]);
    b.type = 'button';
    b.dataset.svc = it[0];
    b.insertAdjacentHTML('beforeend', ARROW);
    what.append(el('li', '', [b]));
  });
  const why = $('#whyList');
  T.ru.why.items.forEach((_, i) => why.append(el('div', '', [el('h3', '', [dual(pair('why.items', i, 0))]), el('p', '', [dual(pair('why.items', i, 1))])])));
  const how = $('#howList');
  T.ru.how.items.forEach((_, i) => how.append(el('li', '', [el('h3', '', [dual(pair('how.items', i, 0))]), el('p', '', [dual(pair('how.items', i, 1))])])));

  const chips = $('#chips');
  Object.keys(T.ru.contact.types).forEach(k => {
    const inp = document.createElement('input');
    inp.type = 'radio'; inp.name = 'type'; inp.value = k;
    chips.append(el('label', 'chip', [inp, el('span', 'c', [dual(`contact.types.${k}`)])]));
  });

  /* ---------- язык ---------- */
  const waHref = text => `https://wa.me/${C.whatsapp}?text=${encodeURIComponent(text)}`;
  function setLang(l, save) {
    lang = l;
    root.lang = l;
    if (save) try { localStorage.setItem('kv_lang', l); } catch (e) {}
    $$('.lang button').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.lang === l)));
    document.title = t('meta.title');
    $('meta[name=description]').content = t('meta.desc');
    $$('[data-ph]').forEach(n => (n.placeholder = t(n.dataset.ph)));
    $$('.wa-link').forEach(a => (a.href = waHref(t('contact.waHello'))));
    $('.links').setAttribute('aria-label', l === 'en' ? 'Sections' : 'Разделы');
  }
  $$('.lang button').forEach(b => b.addEventListener('click', () => { if (b.dataset.lang !== lang) setLang(b.dataset.lang, true); }));
  setLang(lang, false);

  /* ---------- уведомления ---------- */
  function toast(msg) {
    const box = $('#toasts');
    box.replaceChildren();
    const n = el('div', 'toast', [msg]);
    n.setAttribute('role', 'status');
    box.append(n);
    setTimeout(() => { n.classList.add('out'); setTimeout(() => n.remove(), 300); }, 5000);
  }

  /* ---------- форма ---------- */
  const form = $('#form');
  const field = f => form.querySelector(`[data-f="${f}"]`);
  const val = f => (f === 'type' ? (form.elements.type.value || '') : form.elements[f].value.trim());
  const RULES = { name: v => v.length > 0, reach: v => v.length >= 3, type: v => !!v };
  const ERR = { name: 'contact.errName', reach: 'contact.errReach', type: 'contact.errType' };

  function check(f) {
    const ok = RULES[f](val(f)), box = field(f), err = box.querySelector('.err');
    box.classList.toggle('has-err', !ok);
    err.replaceChildren(ok ? '' : dual(ERR[f]));
    const inp = box.querySelector('input:not([type=radio]),textarea');
    if (inp) inp.setAttribute('aria-invalid', String(!ok));
    return ok;
  }
  ['name', 'reach'].forEach(f => {
    const n = form.elements[f];
    n.addEventListener('blur', () => { if (n.value.trim() || n.dataset.touched) check(f); n.dataset.touched = '1'; });
    n.addEventListener('input', () => { if (field(f).classList.contains('has-err')) check(f); });
  });
  chips.addEventListener('change', () => check('type'));

  function data(l) {
    const type = val('type');
    return { name: val('name'), reach: val('reach'), type: type ? get(l, `contact.types.${type}`) : '', msg: val('msg') };
  }
  function waText() {
    const d = data(lang), L = t('contact.waLabels');
    return [L.head, `${L.name}: ${d.name}`, `${L.reach}: ${d.reach}`, `${L.type}: ${d.type}`, d.msg ? `${L.msg}: ${d.msg}` : ''].filter(Boolean).join('\n');
  }
  function busy(on) {
    const b = $('#send');
    b.disabled = on;
    b.classList.toggle('is-busy', on);
    b.setAttribute('aria-busy', String(on));
  }

  form.addEventListener('submit', async e => {
    e.preventDefault();
    $('#alert').hidden = true;
    const bad = ['name', 'reach', 'type'].filter(f => !check(f));
    if (bad.length) {
      const f = bad[0];
      (f === 'type' ? form.querySelector('[name=type]') : form.elements[f]).focus();
      return;
    }
    if (form.elements.botcheck.checked) return;
    const text = waText();

    if (!C.web3formsKey) {
      window.open(waHref(text), '_blank', 'noopener');
      toast(t('contact.waOpened'));
      return;
    }
    busy(true);
    try {
      const d = data('ru');
      const email = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(d.reach) ? d.reach : undefined;
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          access_key: C.web3formsKey,
          subject: `Заявка с сайта Koveroz: ${d.type}`,
          from_name: 'koveroz.github.io',
          replyto: email,
          'Имя': d.name, 'Связь': d.reach, 'Нужно': d.type, 'О проекте': d.msg || '—', 'Язык сайта': lang
        })
      });
      const j = await res.json().catch(() => ({}));
      if (!res.ok || j.success === false) throw new Error(j.message || res.status);
      busy(false);
      form.hidden = true;
      $('#done').hidden = false;
      $('#done').focus({ preventScroll: true });
    } catch (err) {
      busy(false);
      $('#alertWa').href = waHref(text);
      $('#alert').hidden = false;
    }
  });
  $('#again').addEventListener('click', () => {
    form.reset();
    $$('.field', form).forEach(f => { f.classList.remove('has-err'); const e = f.querySelector('.err'); if (e) e.replaceChildren(); });
    form.elements.name.dataset.touched = '';
    form.elements.reach.dataset.touched = '';
    $('#done').hidden = true;
    form.hidden = false;
    form.elements.name.focus();
  });

  /* строка услуги → выбор в заявке */
  what.addEventListener('click', e => {
    const b = e.target.closest('[data-svc]');
    if (!b) return;
    const r = form.querySelector(`[name=type][value="${b.dataset.svc}"]`);
    if (r) { r.checked = true; check('type'); }
    if (form.hidden) $('#again').click();
    $('#contact').scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' });
    form.elements.name.focus({ preventScroll: true });
  });

  /* ---------- шапка, активный раздел, нижняя кнопка ---------- */
  const nav = $('#nav'), dock = $('#dock'), hero = $('#top'), contact = $('#contact'), svg = $('#ksvg');
  let ticking = false;
  function onScroll() {
    ticking = false;
    nav.classList.toggle('is-scrolled', scrollY > 8);
    const h = innerHeight, hb = hero.getBoundingClientRect();
    dock.classList.toggle('show', hb.bottom < 0 && contact.getBoundingClientRect().top > h * .85);
  }
  addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }, { passive: true });
  addEventListener('resize', onScroll);
  onScroll();

  const navLinks = $$('.links a');
  const io = new IntersectionObserver(es => es.forEach(en => {
    if (en.isIntersecting) navLinks.forEach(a => a.classList.toggle('is-on', a.getAttribute('href') === '#' + en.target.id));
  }), { rootMargin: '-45% 0px -50% 0px' });
  ['what', 'why', 'how', 'contact'].forEach(id => io.observe(document.getElementById(id)));

  /* ---------- K следует за курсором ---------- */
  if (!reduce && matchMedia('(hover: hover) and (pointer: fine)').matches) {
    const mark = $('#mark');
    hero.addEventListener('mousemove', e => {
      const r = mark.getBoundingClientRect();
      const x = (e.clientX - (r.left + r.width / 2)) / innerWidth, y = (e.clientY - (r.top + r.height / 2)) / innerHeight;
      svg.style.transform = `rotateY(${x * 18}deg) rotateX(${-y * 18}deg)`;
    });
    hero.addEventListener('mouseleave', () => (svg.style.transform = ''));
  }
  setTimeout(() => root.classList.remove('intro'), 2200);
  $('#year').textContent = new Date().getFullYear();
})();
