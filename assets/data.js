/* =====================================================================
   KOVEROZ — все тексты и контакты сайта в одном месте.
   CONFIG — контакты и форма
   I18N   — тексты на русском и английском (ключи одинаковые)
   ===================================================================== */

window.CONFIG = {
  siteUrl: 'https://koveroz.github.io/',
  whatsapp: '77028069558',          // только цифры, без +
  telegram: 'Koveroz',              // без @
  instagram: 'koverozz',
  // Ключ Web3Forms (публичный). Пусто = форма открывает WhatsApp с готовым текстом заявки.
  web3formsKey: '56362a0e-edeb-4214-b459-0c15afae2c94'
};

window.I18N = {
  ru: {
    meta: {
      title: 'Koveroz — создаю сайты',
      desc: 'Веб-разработчик Koveroz. Сайты для бизнеса, брендов и личных проектов: пишу код сам, без конструкторов. Демо — бесплатно.'
    },
    skip: 'Перейти к содержанию',
    nav: { what: 'Что делаю', how: 'Как работаю', contact: 'Контакты', cta: 'Написать' },
    hero: {
      l1: 'Создаю', l2: 'сайты.',
      sub: 'Для бизнеса, брендов и личных проектов. Пишу код сам, поэтому сайт получается быстрым и не похожим на шаблон.',
      cta: 'Обсудить проект', wa: 'Написать в WhatsApp'
    },
    what: {
      h: 'Что делаю',
      lead: 'Нажмите на строку — она подставится в заявку.',
      items: [
        ['business', 'Сайт для бизнеса', 'Услуги, цены, фото, контакты и заявки сразу в WhatsApp.'],
        ['landing', 'Лендинг', 'Одна страница под одну цель: запуск, акция или запись.'],
        ['catalog', 'Каталог или меню', 'Товары и блюда с ценами, которые легко обновлять.'],
        ['interactive', 'Интерактив', 'Калькулятор стоимости, квиз, 3D-просмотр товара.'],
        ['redesign', 'Редизайн', 'Беру старый сайт и делаю его современным и удобным на телефоне.'],
        ['support', 'Поддержка', 'Правки, новые страницы и обновление цен после запуска.']
      ]
    },
    why: {
      h: 'Почему со мной просто',
      items: [
        ['Пишу код сам', 'Без Tilda и Wix. Сайт лёгкий, открывается быстро и не похож на тысячи других.'],
        ['Сайт принадлежит вам', 'Адрес и все файлы оформляются на вас. Не нужно каждый месяц платить за конструктор.'],
        ['Сначала показываю', 'Демо вашего сайта делаю бесплатно. Не понравится — вы ничего не должны.'],
        ['Всегда на связи', 'Отвечаю в течение дня. Нужно поменять цены или фото — просто напишите.']
      ]
    },
    how: {
      h: 'Как это происходит',
      items: [
        ['Вы пишете', 'Пара сообщений о задаче. Ссылки на Instagram или старый сайт достаточно.'],
        ['Я делаю демо', 'За 1–3 дня собираю первую версию на ваших фото и текстах. Это бесплатно.'],
        ['Доводим до идеала', 'Меняем тексты, фото и цвета, пока всё не станет так, как нужно.'],
        ['Запускаем', 'Сайт на вашем адресе, заявки приходят в WhatsApp или на почту.']
      ]
    },
    contact: {
      h: 'Напишите мне',
      say: 'Расскажите о задаче — отвечу в течение дня и предложу, как может выглядеть ваш сайт.',
      name: 'Имя', namePh: 'Как к вам обращаться',
      reach: 'Как с вами связаться', reachPh: 'Телефон, Telegram или почта',
      type: 'Что нужно',
      types: { business: 'Сайт для бизнеса', landing: 'Лендинг', catalog: 'Каталог', interactive: 'Интерактив', redesign: 'Редизайн', support: 'Поддержка', other: 'Другое' },
      msg: 'О проекте', msgPh: 'Пара слов о задаче, ссылка на Instagram или сайт',
      optional: 'необязательно',
      send: 'Отправить заявку', sending: 'Отправляю…',
      note: 'Отвечу в течение дня. Данные нужны только чтобы связаться с вами.',
      errName: 'Напишите, как к вам обращаться',
      errReach: 'Оставьте телефон, Telegram или почту',
      errType: 'Выберите, что нужно',
      doneH: 'Заявка отправлена', doneP: 'Спасибо! Напишу вам в течение дня.', again: 'Отправить ещё одну',
      fail: 'Не получилось отправить. Отправьте заявку в WhatsApp — текст уже готов.', failBtn: 'Открыть WhatsApp',
      waOpened: 'Открыл WhatsApp с текстом заявки — осталось нажать «Отправить».',
      direct: 'Или напрямую',
      waWrite: 'Написать',
      waHello: 'Здравствуйте! Хочу сайт.',
      waLabels: { head: 'Заявка с сайта Koveroz', name: 'Имя', reach: 'Связь', type: 'Нужно', msg: 'О проекте' }
    },
    dock: 'Написать в WhatsApp',
    foot: { top: 'Наверх', made: 'Сайт написан вручную.' }
  },

  en: {
    meta: {
      title: 'Koveroz — I build websites',
      desc: 'Koveroz, web developer. Websites for businesses, brands and personal projects, hand-coded without site builders. The demo is free.'
    },
    skip: 'Skip to content',
    nav: { what: 'Services', how: 'Process', contact: 'Contact', cta: 'Get in touch' },
    hero: {
      l1: 'I build', l2: 'websites.',
      sub: 'For businesses, brands and personal projects. I write the code myself, so the site is fast and doesn’t look like a template.',
      cta: 'Discuss a project', wa: 'Message on WhatsApp'
    },
    what: {
      h: 'What I do',
      lead: 'Click a row and it goes straight into the enquiry.',
      items: [
        ['business', 'Business website', 'Services, prices, photos, contacts and enquiries straight to WhatsApp.'],
        ['landing', 'Landing page', 'One page, one goal: a launch, an offer or bookings.'],
        ['catalog', 'Catalogue or menu', 'Products or dishes with prices that are easy to update.'],
        ['interactive', 'Interactive', 'Price calculators, quizzes, 3D product views.'],
        ['redesign', 'Redesign', 'I take an old site and make it modern and easy to use on a phone.'],
        ['support', 'Support', 'Edits, new pages and price updates after launch.']
      ]
    },
    why: {
      h: 'Why it’s easy with me',
      items: [
        ['I write the code', 'No Tilda or Wix. The site is light, loads fast and doesn’t look like thousands of others.'],
        ['The site is yours', 'The domain and all files are in your name. No monthly site-builder fees.'],
        ['I show first', 'I make a demo of your site for free. Don’t like it — you owe nothing.'],
        ['Always in touch', 'I reply within a day. Need new prices or photos — just message me.']
      ]
    },
    how: {
      h: 'How it works',
      items: [
        ['You write to me', 'A couple of messages about the task. A link to your Instagram or current site is enough.'],
        ['I make a demo', 'In 1–3 days I build a first version with your photos and texts. It’s free.'],
        ['We polish it', 'We change texts, photos and colours until everything is right.'],
        ['We launch', 'The site goes live on your domain; enquiries arrive in WhatsApp or by email.']
      ]
    },
    contact: {
      h: 'Write to me',
      say: 'Tell me about the task — I’ll reply within a day and show how your site could look.',
      name: 'Name', namePh: 'What should I call you',
      reach: 'How to reach you', reachPh: 'Phone, Telegram or email',
      type: 'What you need',
      types: { business: 'Business website', landing: 'Landing page', catalog: 'Catalogue', interactive: 'Interactive', redesign: 'Redesign', support: 'Support', other: 'Other' },
      msg: 'About the project', msgPh: 'A few words about the task, a link to Instagram or a site',
      optional: 'optional',
      send: 'Send enquiry', sending: 'Sending…',
      note: 'I reply within a day. Your details are used only to contact you.',
      errName: 'Tell me what to call you',
      errReach: 'Leave a phone, Telegram or email',
      errType: 'Choose what you need',
      doneH: 'Enquiry sent', doneP: 'Thank you! I’ll get back to you within a day.', again: 'Send another',
      fail: 'Couldn’t send it. Send the enquiry on WhatsApp — the text is ready.', failBtn: 'Open WhatsApp',
      waOpened: 'WhatsApp is open with your enquiry — just press “Send”.',
      direct: 'Or directly',
      waWrite: 'Message',
      waHello: 'Hello! I’d like a website.',
      waLabels: { head: 'Enquiry from the Koveroz site', name: 'Name', reach: 'Contact', type: 'Needs', msg: 'About' }
    },
    dock: 'Message on WhatsApp',
    foot: { top: 'Back to top', made: 'Hand-coded.' }
  }
};
