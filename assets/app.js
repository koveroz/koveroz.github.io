/* KOVEROZ — логика сайта: языки, меню, рендер из data.js, форма, страница кейса */
(() => {
  'use strict';
  const C = window.CONFIG, P = window.PROJECTS, T = window.I18N;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fine = matchMedia('(hover: hover) and (pointer: fine)').matches;

  /* ---------- язык ---------- */
  let lang = 'ru';
  try {
    const q = new URLSearchParams(location.search).get('lang');
    lang = (q === 'en' || q === 'ru') ? q : (localStorage.getItem('kv_lang') === 'en' ? 'en' : 'ru');
  } catch (e) {}
  const t = key => key.split('.').reduce((o, k) => (o == null ? o : o[k]), T[lang]);
  const L = v => (v && typeof v === 'object' && !Array.isArray(v)) ? (v[lang] ?? v.ru) : v;

  /* ---------- маленький помощник для разметки (только textContent) ---------- */
  function el(tag, attrs = {}, kids = []) {
    const n = document.createElement(tag);
    for (const [k, v] of Object.entries(attrs)) {
      if (v == null || v === false) continue;
      if (k === 'text') n.textContent = v;
      else if (k === 'html') n.innerHTML = v;          // только для своих SVG-иконок
      else if (k === 'class') n.className = v;
      else n.setAttribute(k, v === true ? '' : v);
    }
    (Array.isArray(kids) ? kids : [kids]).forEach(c => c != null && n.append(c));
    return n;
  }

  const ICON = {
    arrow: '<svg class="arrow" viewBox="0 0 18 18" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M3 9h12M10 4l5 5-5 5"/></svg>',
    ext: '<svg class="arrow" viewBox="0 0 18 18" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M6 12L13 5M7 5h6v6"/></svg>',
    check: '<svg viewBox="0 0 18 18" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M3.5 9.5l3.5 3.5 7.5-8"/></svg>',
    info: '<svg viewBox="0 0 18 18" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><circle cx="9" cy="9" r="7"/><path d="M9 8v5M9 5.5v.5"/></svg>',
    wa: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2c-1.6 0-3.1-.4-4.4-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.2-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3c-.2.3-.9.9-.9 2.2s.9 2.5 1 2.7c.1.2 1.8 2.8 4.4 3.9 1.6.7 2.3.8 3.1.6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2-.1-.1-.3-.2-.5-.3z"/></svg>',
    tg: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M21.9 4.3 18.7 19.4c-.2 1.1-.9 1.3-1.8.8l-4.9-3.6-2.4 2.3c-.3.3-.5.5-1 .5l.3-5 9.1-8.2c.4-.4-.1-.6-.6-.2L6.2 13l-4.8-1.5c-1-.3-1.1-1 .2-1.5L20.5 2.9c.9-.3 1.6.2 1.4 1.4z"/></svg>',
    ig: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r=".8" fill="currentColor"/></svg>',
    gh: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2a10 10 0 0 0-3.2 19.5c.5.1.7-.2.7-.5v-1.7c-2.8.6-3.4-1.3-3.4-1.3-.4-1.2-1.1-1.5-1.1-1.5-.9-.6.1-.6.1-.6 1 .1 1.5 1 1.5 1 .9 1.6 2.4 1.1 3 .9.1-.7.4-1.1.6-1.4-2.2-.3-4.6-1.1-4.6-5 0-1.1.4-2 1-2.7-.1-.3-.4-1.3.1-2.7 0 0 .8-.3 2.8 1a9.6 9.6 0 0 1 5 0c1.9-1.3 2.8-1 2.8-1 .5 1.4.2 2.4.1 2.7.6.7 1 1.6 1 2.7 0 3.9-2.4 4.7-4.6 5 .4.3.7.9.7 1.9v2.8c0 .3.2.6.7.5A10 10 0 0 0 12 2z"/></svg>',
    mail: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3.5 6.5L12 13l8.5-6.5"/></svg>',
    corner: '<svg class="arrow" viewBox="0 0 18 18" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M5 13L13 5M6 5h7v7"/></svg>',
    /* услуги: один набор, обводка 1.5 */
    business: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 9h18M7 13h5M7 16h8"/></svg>',
    landing: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><rect x="5" y="2.5" width="14" height="19" rx="2"/><path d="M8 7h8M8 10h5M8 15h8v3H8z"/></svg>',
    corporate: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M4 21V5l8-2v18M12 8l8 2v11M3 21h18M7 8h2M7 12h2M7 16h2M15 13h2M15 17h2"/></svg>',
    ecommerce: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M3 4h2.5l2.2 11h10.6L20.5 7H7"/><circle cx="9.5" cy="19" r="1.4"/><circle cx="17" cy="19" r="1.4"/></svg>',
    portfolio: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><rect x="3" y="3" width="8" height="10" rx="1.5"/><rect x="13" y="3" width="8" height="6" rx="1.5"/><rect x="13" y="11" width="8" height="10" rx="1.5"/><rect x="3" y="15" width="8" height="6" rx="1.5"/></svg>',
    redesign: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M20 12a8 8 0 0 1-14.3 4.9M4 12A8 8 0 0 1 18.3 7.1"/><path d="M18.5 3v4.3h-4.3M5.5 21v-4.3h4.3"/></svg>',
    uiux: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M4 20l4-1 11-11-3-3L5 16z"/><path d="M14 7l3 3"/></svg>',
    custom: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M8 7l-5 5 5 5M16 7l5 5-5 5M13.5 4l-3 16"/></svg>'
  };

  const waLink = text => `https://wa.me/${C.whatsapp}?text=${encodeURIComponent(text)}`;

  /* ---------- применение текстов ---------- */
  function applyStatic() {
    document.documentElement.lang = lang;
    $$('[data-i18n]').forEach(n => { const v = t(n.dataset.i18n); if (typeof v === 'string') n.textContent = v; });
    $$('[data-i18n-ph]').forEach(n => { const v = t(n.dataset.i18nPh); if (v) n.placeholder = v; });
    $$('[data-i18n-aria]').forEach(n => { const v = t(n.dataset.i18nAria); if (v) n.setAttribute('aria-label', v); });
    $$('[data-lang]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.lang === lang)));
    const isCase = !!$('#case');
    if (!isCase) {
      document.title = t('meta.title');
      const d = $('meta[name="description"]'); if (d) d.content = t('meta.desc');
    }
  }

  function renderHome() {
    const tags = $('#heroTags');
    if (tags) tags.replaceChildren(...t('hero.tags').map(x => el('li', { class: 'chip', text: x })));

    /* работы */
    const wl = $('#worksList');
    if (wl) wl.replaceChildren(...P.map((p, i) => {
      const meta = el('div', { class: 'work-meta' }, [
        el('span', { class: 'chip', text: L(p.type) }),
        el('span', { class: 'chip', text: L(p.category) }),
        el('span', { class: 'chip', text: p.year }),
        p.concept ? el('span', { class: 'chip tag-concept', text: t('works.concept') }) : null
      ]);
      const media = el('a', { class: 'work-media', href: `case.html?p=${p.slug}`, 'aria-label': `${L(p.title)}: ${t('works.more')}` }, [
        el('div', { class: 'frame' }, [
          el('div', { class: 'frame-bar', 'aria-hidden': 'true' }, [el('i'), el('i'), el('i'), el('span', { text: p.url.replace(/^https?:\/\//, '') })]),
          el('img', { src: p.images.desk960, srcset: `${p.images.desk960} 960w, ${p.images.desk} 1440w`, sizes: '(max-width: 980px) 92vw, 720px', width: 1440, height: 900, alt: `${L(p.title)} — ${t('caseP.capDesk').toLowerCase()}`, loading: i ? 'lazy' : 'eager', decoding: 'async' })
        ]),
        p.images.phone ? el('div', { class: 'phone', 'aria-hidden': 'true' }, el('img', { src: p.images.phone, width: 600, height: 1077, alt: '', loading: 'lazy', decoding: 'async' })) : null
      ]);
      const body = el('div', {}, [
        meta,
        el('h3', { text: L(p.title) }),
        el('p', { text: L(p.short) }),
        el('ul', { class: 'tech', 'aria-label': t('caseP.tech') }, p.tech.map(x => el('li', { text: x }))),
        el('div', { class: 'work-cta' }, [
          el('a', { class: 'btn btn-primary', href: p.url, target: '_blank', rel: 'noopener' }, [el('span', { text: t('works.open') }), el('span', { html: ICON.ext, style: 'display:contents' })]),
          el('a', { class: 'btn btn-ghost', href: `case.html?p=${p.slug}` }, [el('span', { text: t('works.more') }), el('span', { html: ICON.arrow, style: 'display:contents' })])
        ])
      ]);
      return el('article', { class: 'work', 'aria-label': L(p.title) }, [media, body]);
    }));

    /* услуги: клик выбирает тип проекта в форме */
    const sl = $('#servicesList');
    if (sl) sl.replaceChildren(...t('services.items').map(s => el('li', {}, el('button', { class: 'svc', type: 'button', 'data-svc': s.id }, [
      el('span', { class: 'svc-ico', html: ICON[s.icon] }),
      el('span', { class: 'go', 'aria-hidden': 'true' }, [el('span', { text: t('services.pick') }), el('span', { html: ICON.arrow, style: 'display:contents' })]),
      el('h3', { text: s.name }),
      el('p', { text: s.text })
    ]))));

    /* обо мне */
    const al = $('#aboutLead'); if (al) al.textContent = t('about.lead');
    const at = $('#aboutText'); if (at) at.replaceChildren(...t('about.p').map(x => el('p', { text: x })));
    const af = $('#aboutFacts'); if (af) af.replaceChildren(...t('about.facts').map(x => el('li', {}, [el('span', { html: ICON.check, style: 'display:contents' }), el('span', { text: x })])));

    const sk = $('#skillsList');
    if (sk) sk.replaceChildren(...t('skills.groups').map(g => el('div', { class: 'skill' }, [el('h3', { text: g.name }), el('ul', {}, g.items.map(x => el('li', { text: x })))])));

    const st = $('#stepsList');
    if (st) st.replaceChildren(...t('process.steps').map(s => el('li', { class: 'step' }, [el('h3', { text: s.name }), el('p', { text: s.text })])));

    const wh = $('#whyList');
    if (wh) wh.replaceChildren(...t('why.items').map(s => el('li', {}, [el('h3', { text: s.name }), el('p', { text: s.text })])));

    renderContacts();
    renderFormOptions();
    syncMethod();
  }

  function contactItems() {
    const items = [
      { k: 'wa', name: 'WhatsApp', sub: '+7 702 806 9558', href: waLink(t('contact.quick')) },
      { k: 'tg', name: 'Telegram', sub: '@' + C.telegram, href: `https://t.me/${C.telegram}` }
    ];
    if (C.email) items.push({ k: 'mail', name: 'Email', sub: C.email, href: `mailto:${C.email}` });
    items.push({ k: 'ig', name: 'Instagram', sub: '@' + C.instagram, href: `https://instagram.com/${C.instagram}` });
    items.push({ k: 'gh', name: 'GitHub', sub: C.github.replace('https://', ''), href: C.github });
    return items;
  }
  function renderContacts() {
    const dl = $('#directList');
    if (dl) dl.replaceChildren(...contactItems().filter(x => x.k !== 'gh').map(x => el('li', {}, el('a', { href: x.href, target: x.k === 'mail' ? null : '_blank', rel: 'noopener' }, [
      el('span', { class: 'd-l' }, [el('span', { html: ICON[x.k], style: 'display:contents' }), el('span', {}, [el('b', { text: x.name }), el('small', { text: x.sub })])]),
      el('span', { html: ICON.corner, style: 'display:contents' })
    ]))));
    const fc = $('#footContacts');
    if (fc) fc.replaceChildren(...contactItems().map(x => el('li', {}, el('a', { href: x.href, target: x.k === 'mail' ? null : '_blank', rel: 'noopener', text: x.name }))));
  }

  /* ---------- форма ---------- */
  const form = $('#form');
  function renderFormOptions() {
    if (!form) return;
    const type = $('#f-type'), bud = $('#f-budget');
    const tv = type.value, bv = bud.value;
    type.replaceChildren(el('option', { value: '', text: t('contact.f.typePh') }), ...Object.entries(t('contact.f.types')).map(([v, n]) => el('option', { value: v, text: n })));
    bud.replaceChildren(...['b0', 'b1', 'b2', 'b3', 'b4'].map(v => el('option', { value: v === 'b0' ? '' : v, text: t('contact.f.budgets.' + v) })));
    type.value = tv; bud.value = bv;
    $('#submitLabel').textContent = C.web3formsKey ? t('contact.f.submit') : t('contact.f.submitWa');
    const note = $('#formNote');
    note.hidden = !!C.web3formsKey; note.textContent = t('contact.f.noteWa');
  }
  const method = () => (form && form.elements.method && form.elements.method.value) || 'whatsapp';
  function syncMethod() {
    if (!form) return;
    const m = method(), cf = $('#contactField'), ci = $('#f-contact');
    $('#l-email').textContent = m === 'email' ? t('contact.f.email') : t('contact.f.emailOpt');
    cf.hidden = m === 'email';
    $('#l-contact').textContent = m === 'telegram' ? t('contact.f.contactTg') : t('contact.f.contactWa');
    ci.placeholder = m === 'telegram' ? t('contact.f.contactTgPh') : t('contact.f.contactWaPh');
    ci.type = m === 'telegram' ? 'text' : 'tel';
    ci.autocomplete = m === 'telegram' ? 'off' : 'tel';
    ci.inputMode = m === 'telegram' ? 'text' : 'tel';
    // старые ошибки не относятся к новому способу связи
    ['email', 'contact'].forEach(f => setErr(f, ''));
  }

  function setErr(f, msg) {
    const box = form && form.querySelector(`[data-f="${f}"]`);
    if (!box) return;
    box.classList.toggle('has-err', !!msg);
    const e = box.querySelector('.f-err'); if (e) e.textContent = msg;
    const inp = box.querySelector('.inp'); if (inp) inp.setAttribute('aria-invalid', msg ? 'true' : 'false');
  }
  const emailOk = v => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v);
  function check(f) {
    const v = (form.elements[f] && form.elements[f].value || '').trim(), m = method();
    let msg = '';
    if (f === 'name' && v.length < 2) msg = t('contact.err.name');
    if (f === 'email') { if (m === 'email' && !v) msg = t('contact.err.emailReq'); else if (v && !emailOk(v)) msg = t('contact.err.email'); }
    if (f === 'contact' && m !== 'email') {
      if (m === 'whatsapp' && v.replace(/\D/g, '').length < 10) msg = t('contact.err.contact');
      if (m === 'telegram' && !/^@?[A-Za-z0-9_]{4,32}$/.test(v) && v.replace(/\D/g, '').length < 10) msg = t('contact.err.contactTg');
    }
    if (f === 'type' && !v) msg = t('contact.err.type');
    if (f === 'msg' && v.length < 10) msg = t('contact.err.msg');
    setErr(f, msg);
    return !msg;
  }
  const FIELDS = ['name', 'email', 'type', 'contact', 'msg'];

  function data() {
    const g = n => (form.elements[n].value || '').trim();
    const m = method();
    return {
      name: g('name'), email: g('email'), company: g('company'),
      type: g('type') ? t('contact.f.types.' + g('type')) : '',
      budget: g('budget') ? t('contact.f.budgets.' + g('budget')) : '',
      method: t('contact.f.methods.' + m),
      contact: m === 'email' ? g('email') : g('contact'),
      msg: g('msg')
    };
  }
  function waText(d) {
    const lb = t('contact.waLabels');
    const rows = [t('contact.waText'), '', `${lb.name}: ${d.name}`];
    if (d.company) rows.push(`${lb.company}: ${d.company}`);
    rows.push(`${lb.type}: ${d.type}`);
    if (d.budget) rows.push(`${lb.budget}: ${d.budget}`);
    rows.push(`${lb.method}: ${d.method}`, `${lb.contact}: ${d.contact}`);
    if (d.email && d.contact !== d.email) rows.push(`${lb.email}: ${d.email}`);
    rows.push('', `${lb.msg}: ${d.msg}`);
    return rows.join('\n');
  }

  function toast(msg, kind = 'ok') {
    const box = $('#toasts'); if (!box) return;
    [...box.children].forEach(o => { if (o.textContent === msg) o.remove(); });   // без повторов
    while (box.children.length >= 2) box.firstElementChild.remove();              // не больше двух
    const n = el('div', { class: `toast ${kind}`, role: kind === 'err' ? 'alert' : 'status' }, [el('span', { html: kind === 'ok' ? ICON.check : ICON.info, style: 'display:contents' }), el('span', { text: msg })]);
    box.append(n);
    setTimeout(() => { n.classList.add('out'); setTimeout(() => n.remove(), 300); }, 5000);
  }

  function busy(on) {
    const b = $('#submitBtn');
    b.disabled = on; b.setAttribute('aria-busy', String(on));
    b.replaceChildren(...(on ? [el('span', { class: 'spin', 'aria-hidden': 'true' }), el('span', { id: 'submitLabel', text: t('contact.f.sending') })]
      : [el('span', { id: 'submitLabel', text: C.web3formsKey ? t('contact.f.submit') : t('contact.f.submitWa') })]));
  }

  function showDone() {
    $('#formCard').classList.add('is-done');
    $('#done').focus({ preventScroll: true });
    $('#formCard').scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'center' });
  }

  if (form) {
    form.addEventListener('change', e => { if (e.target.name === 'method') syncMethod(); });
    FIELDS.forEach(f => {
      const n = form.elements[f]; if (!n) return;
      n.addEventListener('blur', () => { if (n.value.trim() || n.dataset.touched) check(f); n.dataset.touched = '1'; });
      n.addEventListener('input', () => { if (n.closest('.field').classList.contains('has-err')) check(f); });
    });
    $('#f-type').addEventListener('change', () => check('type'));
    $('#again').addEventListener('click', () => { form.reset(); syncMethod(); $('#formCard').classList.remove('is-done'); form.elements.name.focus(); });

    form.addEventListener('submit', async e => {
      e.preventDefault();
      $('#formAlert').classList.remove('show');
      $('#toasts')?.replaceChildren();                          // старые уведомления не висят рядом с новым результатом
      const bad = FIELDS.filter(f => !check(f));
      if (bad.length) { form.elements[bad[0]].focus(); toast(t('contact.err.form'), 'err'); return; }
      if (form.elements.botcheck.checked) return;               // бот
      const d = data(), text = waText(d);

      if (!C.web3formsKey) {                            // без ключа: честно открываем WhatsApp
        window.open(waLink(text), '_blank', 'noopener');
        toast(t('contact.waOpened'), 'ok');
        return;
      }
      busy(true);
      try {
        const res = await fetch('https://api.web3forms.com/submit', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({
            access_key: C.web3formsKey,
            subject: `Заявка с сайта Koveroz: ${d.type}`,
            from_name: 'koveroz.github.io',
            replyto: d.email || undefined,
            Имя: d.name, Компания: d.company || '—', 'Тип проекта': d.type, Бюджет: d.budget || '—',
            'Способ связи': d.method, Контакт: d.contact, Email: d.email || '—', Задача: d.msg, Язык: lang
          })
        });
        const j = await res.json().catch(() => ({}));
        if (!res.ok || j.success === false) throw new Error(j.message || res.status);
        busy(false); showDone();
      } catch (err) {
        busy(false);
        $('#alertWa').href = waLink(text);
        $('#formAlert').classList.add('show');
        toast(t('contact.fail'), 'err');
      }
    });
  }

  /* клик по услуге → тип проекта в форме */
  document.addEventListener('click', e => {
    const b = e.target.closest('[data-svc]'); if (!b || !form) return;
    const map = { business: 'business', landing: 'landing', corporate: 'corporate', ecommerce: 'ecommerce', portfolio: 'portfolio', redesign: 'redesign', uiux: 'other', custom: 'webapp' };
    $('#f-type').value = map[b.dataset.svc] || 'other'; check('type');
    $('#contact').scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' });
    setTimeout(() => form.elements.name.focus({ preventScroll: true }), reduce ? 0 : 650);
  });

  /* ---------- страница кейса ---------- */
  function renderCase() {
    const root = $('#case'); if (!root) return;
    const slug = new URLSearchParams(location.search).get('p') || P[0].slug;
    const p = P.find(x => x.slug === slug);
    if (!p) { root.replaceChildren(el('div', { class: 'wrap case-hero' }, [el('h1', { text: t('caseP.notFound') }), el('a', { class: 'back', href: 'index.html#works', text: t('caseP.back') })])); return; }
    document.title = `${L(p.title)} — Koveroz`;
    const d = $('meta[name="description"]'); if (d) d.content = L(p.short);
    $('#caseBack').href = `index.html${lang === 'en' ? '?lang=en' : ''}#works`;
    $('#caseTitle').textContent = L(p.title);
    $('#caseLead').textContent = L(p.short);
    $('#caseMeta').replaceChildren(
      el('div', {}, [el('dt', { text: t('caseP.type') }), el('dd', { text: L(p.type) + (p.concept ? ` (${t('works.concept')})` : '') })]),
      el('div', {}, [el('dt', { text: t('caseP.year') }), el('dd', { text: p.year })]),
      el('div', {}, [el('dt', { text: t('caseP.tech') }), el('dd', { text: p.tech.join(', ') })]),
      el('div', {}, [el('dt', { text: t('caseP.site') }), el('dd', {}, el('a', { href: p.url, target: '_blank', rel: 'noopener', text: p.url.replace(/^https?:\/\//, '').replace(/\/$/, '') }))])
    );
    $('#caseCover').replaceChildren(el('div', { class: 'frame' }, [
      el('div', { class: 'frame-bar', 'aria-hidden': 'true' }, [el('i'), el('i'), el('i'), el('span', { text: p.url.replace(/^https?:\/\//, '') })]),
      el('img', { src: p.images.desk, srcset: `${p.images.desk960} 960w, ${p.images.desk} 1440w`, sizes: '(max-width: 1280px) 94vw, 1180px', width: 1440, height: 900, alt: `${L(p.title)} — ${t('caseP.capDesk').toLowerCase()}`, fetchpriority: 'high' })
    ]));
    $('#caseTask').textContent = L(p.task);
    $('#caseDone').replaceChildren(...L(p.done).map(x => el('li', {}, [el('span', { html: ICON.check, style: 'display:contents' }), el('span', { text: x })])));
    const shots = [];
    if (p.images.calc) shots.push(el('figure', {}, [el('div', { class: 'frame' }, el('img', { src: p.images.calc960, srcset: `${p.images.calc960} 960w, ${p.images.calc} 1440w`, sizes: '(max-width: 980px) 94vw, 800px', width: 1440, height: 900, alt: t('caseP.capCalc'), loading: 'lazy', decoding: 'async' })), el('figcaption', { text: t('caseP.capCalc') })]));
    const phone = p.images.phone ? el('figure', {}, [el('div', { class: 'phone-solo' }, el('img', { src: p.images.phone, width: 600, height: 1298, alt: t('caseP.capPhone'), loading: 'lazy', decoding: 'async' })), el('figcaption', { text: t('caseP.capPhone') })]) : null;
    $('#caseShots').replaceChildren(el('div', { class: 'stack' }, shots), phone);
    $('#caseOpen').href = p.url;
  }

  /* ---------- навигация ---------- */
  const nav = $('#nav');
  const onScroll = () => nav && nav.classList.toggle('is-scrolled', scrollY > 8);
  addEventListener('scroll', onScroll, { passive: true }); onScroll();

  const links = $$('[data-nav]');
  if (links.length && 'IntersectionObserver' in window) {
    const secs = ['top', 'works', 'services', 'about', 'contact'].map(id => document.getElementById(id)).filter(Boolean);
    const extra = { skills: 'about', process: 'about', why: 'about' };
    Object.keys(extra).forEach(id => { const s = document.getElementById(id); if (s) secs.push(s); });
    const io = new IntersectionObserver(es => {
      es.forEach(en => {
        if (!en.isIntersecting) return;
        const id = extra[en.target.id] || en.target.id;
        links.forEach(a => a.setAttribute('aria-current', String(a.dataset.nav === id)));
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    secs.forEach(s => io.observe(s));
  }

  /* мобильное меню */
  const sheet = $('#sheet'), burger = $('#burger');
  let lastFocus = null;
  function openSheet() {
    lastFocus = document.activeElement;
    sheet.hidden = false; requestAnimationFrame(() => sheet.classList.add('is-open'));
    burger.setAttribute('aria-expanded', 'true'); document.body.classList.add('no-scroll');
    setTimeout(() => $('#sheetClose').focus(), 50);
  }
  function closeSheet(focusBack = true) {
    sheet.classList.remove('is-open'); burger.setAttribute('aria-expanded', 'false'); document.body.classList.remove('no-scroll');
    setTimeout(() => { sheet.hidden = true; }, 320);
    if (focusBack && lastFocus) lastFocus.focus();
  }
  if (sheet && burger) {
    burger.addEventListener('click', openSheet);
    $('#sheetClose').addEventListener('click', () => closeSheet());
    $$('a', sheet).forEach(a => a.addEventListener('click', () => closeSheet(false)));
    sheet.addEventListener('keydown', e => {
      if (e.key === 'Escape') closeSheet();
      if (e.key === 'Tab') {                    // фокус не уходит за пределы меню
        const f = $$('a, button', sheet).filter(n => n.offsetParent !== null);
        if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); f[f.length - 1].focus(); }
        else if (!e.shiftKey && document.activeElement === f[f.length - 1]) { e.preventDefault(); f[0].focus(); }
      }
    });
    matchMedia('(min-width: 981px)').addEventListener('change', m => { if (m.matches && sheet.classList.contains('is-open')) closeSheet(false); });
  }

  /* переключение языка */
  document.addEventListener('click', e => {
    const b = e.target.closest('[data-lang]'); if (!b || b.dataset.lang === lang) return;
    lang = b.dataset.lang;
    try { localStorage.setItem('kv_lang', lang); } catch (err) {}
    const u = new URL(location.href); u.searchParams.delete('lang'); history.replaceState(null, '', u);
    render();
  });

  /* ---------- движение ---------- */
  if (fine && !reduce) {
    const mark = $('#mark'), svg = $('#ksvg'), hero = $('#top');
    if (mark && hero) {
      let raf = 0;
      hero.addEventListener('pointermove', e => {
        cancelAnimationFrame(raf);
        raf = requestAnimationFrame(() => {
          const r = mark.getBoundingClientRect();
          const x = (e.clientX - (r.left + r.width / 2)) / innerWidth, y = (e.clientY - (r.top + r.height / 2)) / innerHeight;
          svg.style.transform = `rotateY(${x * 16}deg) rotateX(${-y * 16}deg)`;
        });
      });
      hero.addEventListener('pointerleave', () => { svg.style.transform = ''; });
    }
    /* «магнитные» кнопки: лёгкое притяжение к курсору */
    document.addEventListener('pointermove', e => {
      const b = e.target.closest && e.target.closest('.magnetic');
      $$('.magnetic.is-mag').forEach(m => { if (m !== b) { m.classList.remove('is-mag'); m.style.transform = ''; } });
      if (!b || b.disabled) return;
      const r = b.getBoundingClientRect();
      b.classList.add('is-mag');
      b.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * .18}px, ${(e.clientY - r.top - r.height / 2) * .28}px)`;
    }, { passive: true });
  }

  /* появление заголовков секций */
  const rv = $$('.reveal');
  if (rv.length && 'IntersectionObserver' in window && !reduce) {
    const io2 = new IntersectionObserver(es => es.forEach(en => { if (en.isIntersecting) { en.target.classList.add('in'); io2.unobserve(en.target); } }), { rootMargin: '0px 0px -10% 0px' });
    rv.forEach(n => io2.observe(n));
  } else rv.forEach(n => n.classList.add('in'));

  /* ---------- запуск ---------- */
  function render() { applyStatic(); renderHome(); renderCase(); }
  const y = $('#year'); if (y) y.textContent = new Date().getFullYear();
  render();
  // после стартовой анимации снимаем класс, чтобы перерисовка языка не запускала её заново
  setTimeout(() => document.documentElement.classList.remove('intro'), 2200);
})();
