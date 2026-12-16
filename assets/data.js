/* =====================================================================
   KOVEROZ — все данные сайта в одном месте.
   CONFIG    — контакты и форма
   PROJECTS  — работы (новая работа = ещё один объект в массиве)
   I18N      — все тексты на русском и английском
   ===================================================================== */

window.CONFIG = {
  siteUrl: 'https://koveroz.github.io/',
  whatsapp: '77028069558',          // только цифры, без +
  telegram: 'Koveroz',              // без @
  instagram: 'koverozz',
  github: 'https://github.com/koveroz',
  email: '',                        // публичная почта для заказчиков. Пусто = кнопка Email скрыта
  // Ключ Web3Forms (web3forms.com → Create Access Key). Ключ публичный, его можно хранить на сайте.
  // Пусто = форма открывает WhatsApp с готовым текстом заявки.
  web3formsKey: '56362a0e-edeb-4214-b459-0c15afae2c94'
};

window.PROJECTS = [
  {
    slug: 'altyn-sapa',
    title: { ru: 'Алтын Сапа', en: 'Altyn Sapa' },
    concept: false,
    type: { ru: 'Сайт компании', en: 'Company website' },
    category: { ru: 'Натяжные потолки, Шымкент', en: 'Stretch ceilings, Shymkent' },
    year: '2026',
    url: 'https://koveroz.github.io/altyn-sapa/',
    short: {
      ru: 'Сайт компании по натяжным потолкам. Потолок собирается в 3D, цена считается сразу и одним нажатием уходит заявкой в WhatsApp.',
      en: 'A website for a stretch ceiling company. Visitors build their ceiling in 3D, see the price instantly and send it to WhatsApp in one tap.'
    },
    tech: ['HTML', 'CSS', 'JavaScript', 'three.js'],
    images: {
      desk: 'assets/img/altyn-desk.webp',
      desk960: 'assets/img/altyn-desk-960.webp',
      calc: 'assets/img/altyn-calc.webp',
      calc960: 'assets/img/altyn-calc-960.webp',
      phone: 'assets/img/altyn-phone.webp'
    },
    task: {
      ru: 'Почти каждый клиент начинает с вопроса «сколько будет стоить мой потолок?». Нужно было отвечать на него прямо на сайте и сразу показывать, как потолок будет выглядеть в комнате.',
      en: 'Almost every customer starts with “how much will my ceiling cost?”. The site had to answer that on the spot and show what the ceiling would look like in the room.'
    },
    done: {
      ru: [
        '3D-комната: фактура (матовый, сатин, глянец), цвет, светильники, световые линии, режимы «день» и «вечер»',
        'Калькулятор на несколько комнат с расшифровкой суммы и рассрочкой Kaspi',
        'Отправка расчёта в WhatsApp компании одним нажатием',
        'Версии на русском и казахском языках',
        'Галерея работ с фильтрами и просмотром фото',
        'Мобильная версия: липкая 3D-сцена и крупные элементы под палец',
        'Автотесты в Playwright: расчёт, языки, экраны от 320 px'
      ],
      en: [
        '3D room: finish (matte, satin, gloss), colour, spotlights, light lines, day and evening modes',
        'Multi-room calculator with a price breakdown and Kaspi instalments',
        'One-tap sending of the estimate to the company’s WhatsApp',
        'Russian and Kazakh versions',
        'Work gallery with filters and a photo viewer',
        'Mobile version with a sticky 3D scene and thumb-sized controls',
        'Playwright tests: pricing, languages, screens from 320 px'
      ]
    }
  }
];

window.I18N = {
  ru: {
    meta: {
      title: 'Koveroz — веб-разработчик. Сайты для бизнеса и брендов',
      desc: 'Koveroz проектирует и разрабатывает современные сайты для компаний, брендов и личных проектов: от первой идеи до запуска.'
    },
    skip: 'Перейти к содержанию',
    nav: { home: 'Главная', works: 'Работы', services: 'Услуги', about: 'Обо мне', contact: 'Контакты', cta: 'Обсудить проект', menu: 'Меню', close: 'Закрыть меню', lang: 'Язык сайта' },
    hero: {
      status: 'Открыт для новых проектов',
      title: 'Создаю сайты, которые выделяют ваш бизнес.',
      sub: 'Разрабатываю современные сайты для бизнеса, брендов и амбициозных проектов. От первой идеи до полноценного запуска.',
      cta1: 'Смотреть работы',
      cta2: 'Начать проект',
      tags: ['Веб-разработка', 'UI/UX-дизайн', 'Интерактив и 3D']
    },
    works: {
      title: 'Избранные работы',
      lead: 'Каждый сайт собираю с нуля под задачу компании. Проекты ниже можно открыть и попробовать.',
      open: 'Открыть сайт',
      more: 'Подробнее о проекте',
      concept: 'Концепт',
      nextTitle: 'Здесь может быть ваш проект',
      nextText: 'Расскажите, что нужно, и я предложу структуру, сроки и стоимость.',
      nextBtn: 'Обсудить проект'
    },
    services: {
      title: 'Что я делаю',
      lead: 'Сайты для компаний из любой сферы: медицина, строительство, торговля, образование, услуги, технологии и личные бренды.',
      pick: 'Обсудить',
      items: [
        { id: 'business', icon: 'business', name: 'Сайт для бизнеса', text: 'Несколько страниц об услугах, ценах и контактах. Заявки приходят в WhatsApp или на почту.' },
        { id: 'landing', icon: 'landing', name: 'Лендинг', text: 'Одна страница под продукт или акцию: понятное предложение и короткий путь до заявки.' },
        { id: 'corporate', icon: 'corporate', name: 'Корпоративный сайт', text: 'Разделы о компании, проектах, документах и вакансиях. Версии на нескольких языках.' },
        { id: 'ecommerce', icon: 'ecommerce', name: 'Интернет-магазин', text: 'Каталог с фильтрами, карточки товаров и удобное оформление заказа.' },
        { id: 'portfolio', icon: 'portfolio', name: 'Сайт-портфолио', text: 'Для специалистов, студий и творческих людей: работы крупно, ничего лишнего.' },
        { id: 'redesign', icon: 'redesign', name: 'Редизайн', text: 'Обновляю устаревший сайт: новый дизайн, скорость и мобильная версия без потери содержания.' },
        { id: 'uiux', icon: 'uiux', name: 'UI/UX-дизайн', text: 'Структура страниц, сценарии и интерфейс, удобный на телефоне и компьютере.' },
        { id: 'custom', icon: 'custom', name: 'Разработка под задачу', text: 'Калькуляторы, 3D-конфигураторы, формы и интеграции, которых нет в шаблонах.' }
      ]
    },
    about: {
      title: 'Обо мне',
      lead: 'Я Koveroz, независимый веб-разработчик. Делаю сайты сам: от первого наброска до запуска.',
      p: [
        'Мне важно, чтобы сайт не просто красиво выглядел, а помогал: человек за минуту понимает, что вы предлагаете, сколько это стоит и как с вами связаться.',
        'Пишу код вручную, без конструкторов. Поэтому сайт быстро открывается, не похож на шаблон и полностью принадлежит вам.',
        'Слежу за мелочами: шрифтами, отступами, тем, как кнопка ведёт себя под пальцем. Каждую версию проверяю на телефоне и компьютере.'
      ],
      facts: ['Код без конструкторов', 'Интерфейсы на русском, казахском и английском', 'Проверка на телефоне и ПК перед сдачей', 'Исходники и домен остаются у вас']
    },
    skills: {
      title: 'Навыки и инструменты',
      groups: [
        { name: 'Frontend', items: ['HTML', 'CSS', 'JavaScript', 'three.js / WebGL', 'Адаптивная вёрстка', 'Доступность (a11y)'] },
        { name: 'Дизайн', items: ['Типографика и сетки', 'Дизайн-системы и токены', 'Интерфейсы для мобильных', 'Подготовка изображений'] },
        { name: 'Инструменты', items: ['Git и GitHub', 'GitHub Pages', 'Playwright (автотесты)', 'Lighthouse', 'Python'] }
      ]
    },
    process: {
      title: 'Как я работаю',
      steps: [
        { name: 'Знакомство', text: 'Обсуждаем задачу, аудиторию и что должен делать сайт. Собираю материалы: тексты, фото, цены.' },
        { name: 'Дизайн', text: 'Предлагаю направление и структуру. Сначала показываю первый экран, чтобы вы сразу увидели стиль.' },
        { name: 'Разработка', text: 'Верстаю, подключаю заявки и интерактив, проверяю на разных экранах и в разных браузерах.' },
        { name: 'Запуск', text: 'Тестирую, размещаю на вашем домене, передаю доступы и показываю, как обновлять сайт.' }
      ]
    },
    why: {
      title: 'Почему со мной удобно',
      items: [
        { name: 'Свой дизайн', text: 'Не беру готовые шаблоны: внешний вид вырастает из вашего бизнеса.' },
        { name: 'Внимание к деталям', text: 'Шрифты, отступы, состояния кнопок и маленькие экраны продуманы заранее.' },
        { name: 'Адаптивность', text: 'Сайт одинаково удобен на телефоне, планшете и большом мониторе.' },
        { name: 'Понятная связь', text: 'Отвечаю в течение дня и показываю промежуточные результаты.' },
        { name: 'Подход под задачу', text: 'Предлагаю решения под вашу ситуацию, а не стандартный пакет.' },
        { name: 'Скорость', text: 'Лёгкий код и сжатые картинки: страницы открываются быстро.' }
      ]
    },
    contact: {
      title: 'Расскажите о проекте',
      lead: 'Опишите задачу в паре предложений. Отвечу в течение дня и предложу следующий шаг.',
      direct: 'Или напишите напрямую',
      f: {
        name: 'Имя', namePh: 'Как к вам обращаться',
        email: 'Email', emailOpt: 'Email (необязательно)', emailPh: 'you@company.com',
        company: 'Компания или проект', opt: 'необязательно', companyPh: 'Название',
        type: 'Тип проекта', typePh: 'Выберите тип',
        budget: 'Бюджет', budgetPh: 'Пока не знаю',
        method: 'Как с вами связаться',
        contactWa: 'Номер WhatsApp', contactTg: 'Telegram', contactWaPh: '+7 700 000 00 00', contactTgPh: '@username',
        msg: 'Описание проекта', msgPh: 'Чем занимается компания, что должен уметь сайт, есть ли примеры, которые нравятся',
        submit: 'Отправить заявку', submitWa: 'Отправить через WhatsApp', sending: 'Отправляем…',
        noteWa: 'После нажатия откроется WhatsApp с готовым текстом заявки.',
        types: { business: 'Сайт для бизнеса', landing: 'Лендинг', ecommerce: 'Интернет-магазин', corporate: 'Корпоративный сайт', portfolio: 'Портфолио', redesign: 'Редизайн сайта', webapp: 'Веб-приложение', other: 'Другое' },
        budgets: { b1: 'до 100 000 ₸', b2: '100 000 – 200 000 ₸', b3: '200 000 – 400 000 ₸', b4: 'от 400 000 ₸', b0: 'Пока не знаю' },
        methods: { whatsapp: 'WhatsApp', telegram: 'Telegram', email: 'Email' }
      },
      err: {
        name: 'Укажите имя',
        email: 'Проверьте email: похоже, в нём ошибка',
        emailReq: 'Укажите email: вы выбрали связь по почте',
        contact: 'Укажите номер WhatsApp',
        contactTg: 'Укажите Telegram, например @username',
        type: 'Выберите тип проекта',
        msg: 'Опишите проект хотя бы парой предложений',
        form: 'Проверьте отмеченные поля'
      },
      ok: { title: 'Заявка отправлена', text: 'Спасибо! Отвечу в течение дня выбранным способом.', again: 'Отправить ещё одну' },
      fail: 'Не получилось отправить заявку. Попробуйте ещё раз или отправьте её в WhatsApp.',
      failBtn: 'Отправить в WhatsApp',
      waOpened: 'Открыли WhatsApp с текстом заявки. Осталось нажать «Отправить» в чате.',
      waText: 'Здравствуйте! Заявка с сайта koveroz.github.io',
      waLabels: { name: 'Имя', company: 'Компания', type: 'Тип проекта', budget: 'Бюджет', method: 'Связь', contact: 'Контакт', email: 'Email', msg: 'Задача' },
      quick: 'Здравствуйте! Хочу обсудить сайт.'
    },
    footer: {
      desc: 'Независимый веб-разработчик. Сайты для бизнеса, брендов и личных проектов.',
      nav: 'Разделы', contacts: 'Связь', top: 'Наверх', rights: 'Все работы сделаны вручную.'
    },
    caseP: {
      back: 'Все работы', task: 'Задача', done: 'Что сделано', tech: 'Технологии', type: 'Тип', year: 'Год',
      site: 'Сайт', open: 'Открыть сайт', shots: 'Как это выглядит',
      capDesk: 'Первый экран на компьютере', capCalc: '3D-комната и калькулятор', capPhone: 'Мобильная версия',
      nextTitle: 'Нужен похожий сайт?', nextText: 'Расскажите о задаче, и я предложу решение под вашу компанию.', nextBtn: 'Обсудить проект',
      notFound: 'Проект не найден'
    }
  },

  en: {
    meta: {
      title: 'Koveroz — web developer. Websites for businesses and brands',
      desc: 'Koveroz designs and builds modern websites for companies, brands and personal projects — from the first idea to launch.'
    },
    skip: 'Skip to content',
    nav: { home: 'Home', works: 'Works', services: 'Services', about: 'About', contact: 'Contact', cta: 'Let’s talk', menu: 'Menu', close: 'Close menu', lang: 'Site language' },
    hero: {
      status: 'Available for new projects',
      title: 'Digital experiences built to make an impact.',
      sub: 'Designing and developing modern websites for businesses, brands, and ambitious ideas. From concept to launch.',
      cta1: 'Explore projects',
      cta2: 'Start a project',
      tags: ['Web development', 'UI/UX design', 'Interactive & 3D']
    },
    works: {
      title: 'Selected works',
      lead: 'Every site is built from scratch around the company’s goal. The projects below are live — open them and try.',
      open: 'View project',
      more: 'Read the case',
      concept: 'Concept project',
      nextTitle: 'Your project could be here',
      nextText: 'Tell me what you need, and I’ll suggest a structure, timeline and price.',
      nextBtn: 'Start a project'
    },
    services: {
      title: 'What I do',
      lead: 'Websites for companies in any field: healthcare, construction, retail, education, services, tech and personal brands.',
      pick: 'Discuss',
      items: [
        { id: 'business', icon: 'business', name: 'Business websites', text: 'A few pages about your services, prices and contacts. Enquiries arrive in WhatsApp or email.' },
        { id: 'landing', icon: 'landing', name: 'Landing pages', text: 'One page for one product or offer: a clear message and a short path to an enquiry.' },
        { id: 'corporate', icon: 'corporate', name: 'Corporate websites', text: 'Sections on the company, projects, documents and careers. Multilingual by design.' },
        { id: 'ecommerce', icon: 'ecommerce', name: 'E-commerce', text: 'Catalogue with filters, product pages and a smooth checkout.' },
        { id: 'portfolio', icon: 'portfolio', name: 'Portfolio websites', text: 'For specialists, studios and creatives: work shown big, nothing extra.' },
        { id: 'redesign', icon: 'redesign', name: 'Website redesign', text: 'Refreshing outdated sites: new design, speed and a mobile version, content intact.' },
        { id: 'uiux', icon: 'uiux', name: 'UI/UX design', text: 'Page structure, user flows and an interface that works on phone and desktop.' },
        { id: 'custom', icon: 'custom', name: 'Custom development', text: 'Calculators, 3D configurators, forms and integrations that templates don’t have.' }
      ]
    },
    about: {
      title: 'About',
      lead: 'I’m Koveroz, an independent web developer. I build websites myself, from the first sketch to launch.',
      p: [
        'I care that a website doesn’t just look good but actually helps: within a minute a visitor understands what you offer, what it costs and how to reach you.',
        'I write the code by hand, without site builders. That keeps the site fast, unlike any template, and fully yours.',
        'I pay attention to the small things: type, spacing, how a button feels under a thumb. Every version is checked on phone and desktop.'
      ],
      facts: ['Hand-written code, no builders', 'Interfaces in Russian, Kazakh and English', 'Tested on phone and desktop before handover', 'Source files and domain stay yours']
    },
    skills: {
      title: 'Capabilities & tools',
      groups: [
        { name: 'Frontend', items: ['HTML', 'CSS', 'JavaScript', 'three.js / WebGL', 'Responsive layout', 'Accessibility (a11y)'] },
        { name: 'Design', items: ['Typography & grids', 'Design systems & tokens', 'Mobile interfaces', 'Image preparation'] },
        { name: 'Tools & workflow', items: ['Git & GitHub', 'GitHub Pages', 'Playwright (testing)', 'Lighthouse', 'Python'] }
      ]
    },
    process: {
      title: 'How I work',
      steps: [
        { name: 'Discovery', text: 'We discuss the goal, the audience and what the site must do. I gather texts, photos and prices.' },
        { name: 'Design', text: 'I propose the direction and structure, starting with the first screen so you see the style early.' },
        { name: 'Development', text: 'I build the site, wire up enquiries and interactions, and test across screens and browsers.' },
        { name: 'Launch', text: 'Final testing, deployment to your domain, handover of access and a walkthrough on updates.' }
      ]
    },
    why: {
      title: 'Why work with me',
      items: [
        { name: 'Custom design', text: 'No ready-made templates: the look grows out of your business.' },
        { name: 'Attention to detail', text: 'Type, spacing, button states and small screens are thought through upfront.' },
        { name: 'Responsive', text: 'Equally comfortable on phone, tablet and a large monitor.' },
        { name: 'Clear communication', text: 'Replies within a day and regular progress previews.' },
        { name: 'Individual approach', text: 'Solutions for your situation, not a standard package.' },
        { name: 'Performance', text: 'Lean code and compressed images keep pages fast.' }
      ]
    },
    contact: {
      title: 'Tell me about your project',
      lead: 'Describe the task in a couple of sentences. I’ll reply within a day with the next step.',
      direct: 'Or message me directly',
      f: {
        name: 'Name', namePh: 'How should I call you',
        email: 'Email', emailOpt: 'Email (optional)', emailPh: 'you@company.com',
        company: 'Company or project', opt: 'optional', companyPh: 'Name',
        type: 'Type of project', typePh: 'Choose a type',
        budget: 'Estimated budget', budgetPh: 'Not sure yet',
        method: 'Preferred contact method',
        contactWa: 'WhatsApp number', contactTg: 'Telegram', contactWaPh: '+7 700 000 00 00', contactTgPh: '@username',
        msg: 'Project description', msgPh: 'What the company does, what the site should do, any examples you like',
        submit: 'Send enquiry', submitWa: 'Send via WhatsApp', sending: 'Sending…',
        noteWa: 'WhatsApp will open with your enquiry ready to send.',
        types: { business: 'Business website', landing: 'Landing page', ecommerce: 'E-commerce', corporate: 'Corporate website', portfolio: 'Portfolio', redesign: 'Website redesign', webapp: 'Web application', other: 'Other' },
        budgets: { b1: 'under 100,000 ₸', b2: '100,000 – 200,000 ₸', b3: '200,000 – 400,000 ₸', b4: '400,000 ₸ and up', b0: 'Not sure yet' },
        methods: { whatsapp: 'WhatsApp', telegram: 'Telegram', email: 'Email' }
      },
      err: {
        name: 'Please enter your name',
        email: 'This email looks incorrect',
        emailReq: 'Please enter your email — you chose email as the contact method',
        contact: 'Please enter your WhatsApp number',
        contactTg: 'Please enter your Telegram, e.g. @username',
        type: 'Please choose a project type',
        msg: 'Please describe the project in a couple of sentences',
        form: 'Please check the highlighted fields'
      },
      ok: { title: 'Enquiry sent', text: 'Thank you! I’ll reply within a day using the method you chose.', again: 'Send another one' },
      fail: 'The enquiry couldn’t be sent. Try again or send it via WhatsApp.',
      failBtn: 'Send via WhatsApp',
      waOpened: 'WhatsApp is open with your enquiry. Just press “Send” in the chat.',
      waText: 'Hello! Enquiry from koveroz.github.io',
      waLabels: { name: 'Name', company: 'Company', type: 'Project type', budget: 'Budget', method: 'Contact via', contact: 'Contact', email: 'Email', msg: 'Task' },
      quick: 'Hello! I’d like to discuss a website.'
    },
    footer: {
      desc: 'Independent web developer. Websites for businesses, brands and personal projects.',
      nav: 'Navigation', contacts: 'Contact', top: 'Back to top', rights: 'Everything hand-built.'
    },
    caseP: {
      back: 'All works', task: 'The task', done: 'What was built', tech: 'Technologies', type: 'Type', year: 'Year',
      site: 'Website', open: 'View project', shots: 'How it looks',
      capDesk: 'First screen on desktop', capCalc: '3D room and calculator', capPhone: 'Mobile version',
      nextTitle: 'Need something similar?', nextText: 'Tell me about your task and I’ll propose a solution for your company.', nextBtn: 'Start a project',
      notFound: 'Project not found'
    }
  }
};
