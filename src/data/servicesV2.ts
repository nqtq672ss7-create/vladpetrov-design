export interface ServiceV2 {
  id: string;
  title: string;
  shortTitle: string;
  tagline: string;
  timeline: string;
  priceFrom: string;
  minPriceRub: number;
  minDays: number;
  maxDays: number;
  deliverables: string[];
  accentTag: string;
  serviceLinks?: { href: string; label: string }[];
}

export const servicesV2: ServiceV2[] = [
  {
    id: 'web',
    title: 'Сайты под ключ',
    shortTitle: 'Сайт под ключ',
    tagline: 'Дизайн в Figma и разработка на чистом коде без конструкторов. Лендинги, многостраничные сайты, адаптив и базовое SEO.',
    timeline: 'от 7 дней',
    priceFrom: 'от 15 000 ₽',
    minPriceRub: 15000,
    minDays: 7,
    maxDays: 12,
    deliverables: [
      'Прототип, структура смыслов и внятные тексты',
      'Индивидуальный дизайн в Figma под десктоп и мобилку',
      'Чистый быстрый код без Tilda и ежемесячной аренды',
      'Привязка домена, SSL, заявки в Telegram и базовое SEO',
    ],
    accentTag: 'Figma + Код',
    serviceLinks: [
      { href: '/services/web/', label: 'Тарифы: сайты и лендинги' },
    ],
  },
  {
    id: 'ecommerce',
    title: 'Интернет-магазины',
    shortTitle: 'Интернет-магазин',
    tagline: 'Интернет-магазин на чистом коде: каталог с фильтрами, корзина, админка, личный кабинет и онлайн-оплата.',
    timeline: 'от 14 дней',
    priceFrom: 'от 35 000 ₽',
    minPriceRub: 35000,
    minDays: 14,
    maxDays: 21,
    deliverables: [
      'Каталог с фильтрами, поиском и удобной корзиной',
      'Админ-панель и личный кабинет покупателя',
      'Онлайн-оплата (ЮKassa, Т-Банк, Mir Pay, СБП) и заявки в Telegram',
      'Скорость загрузки на мобильном и готовность к SEO',
    ],
    accentTag: 'E-Commerce',
    serviceLinks: [
      { href: '/services/ecommerce/', label: 'Тарифы: интернет-магазины' },
    ],
  },
  {
    id: 'tgbot',
    title: 'Telegram-боты и Mini Apps',
    shortTitle: 'Telegram-бот / Mini App',
    tagline: 'Боты и мини-приложения внутри Telegram: приём заявок и оплат, каталог товаров, автоответы, рассылки и интеграция с CRM.',
    timeline: 'от 5 дней',
    priceFrom: 'от 12 000 ₽',
    minPriceRub: 12000,
    minDays: 5,
    maxDays: 9,
    deliverables: [
      'Проектирование сценариев бота или Mini App',
      'Приём заявок, оплат и уведомления менеджерам',
      'Интеграция с сайтом, Google Sheets или CRM',
      'Запуск на сервере и передача исходного кода',
    ],
    accentTag: 'Автоматизация',
  },
  {
    id: 'mobile',
    title: 'Мобильные приложения',
    shortTitle: 'Мобильное приложение',
    tagline: 'UX/UI в Figma и разработка мобильных приложений для iOS и Android: личный кабинет, push-уведомления, оплата и публикация в сторы.',
    timeline: 'от 21 дня',
    priceFrom: 'от 60 000 ₽',
    minPriceRub: 60000,
    minDays: 21,
    maxDays: 35,
    deliverables: [
      'Проектирование всех экранов и UI-кит в Figma',
      'Разработка под iOS и Android с личным кабинетом и push',
      'Подключение оплат, аналитики и бэкенд-API',
      'Сборка и помощь с публикацией в App Store и Google Play',
    ],
    accentTag: 'iOS · Android',
  },
  {
    id: 'seo',
    title: 'SEO-продвижение',
    shortTitle: 'SEO-оптимизация',
    tagline: 'Технический аудит, сбор семантики, мета-теги, микроразметка Schema.org, ускорение загрузки и вывод сайта в топ Яндекса и Google.',
    timeline: 'от 14 дней',
    priceFrom: 'от 15 000 ₽',
    minPriceRub: 15000,
    minDays: 14,
    maxDays: 21,
    deliverables: [
      'Технический аудит и сбор целевой семантики',
      'Настройка мета-тегов, sitemap, robots и Schema.org',
      'Ускорение Core Web Vitals и мобильной версии',
      'Подключение Яндекс.Вебмастера, Метрики и отчёт по росту',
    ],
    accentTag: 'SEO',
    serviceLinks: [
      { href: '/services/web/', label: 'Тарифы: сайты и SEO' },
    ],
  },
  {
    id: 'logo',
    title: 'Логотип и айдентика',
    shortTitle: 'Логотип',
    tagline: 'Знак, за который не стыдно ни в мелкой аватарке, ни на вывеске. 2–3 концепции и все исходники в векторе.',
    timeline: '3–5 дней',
    priceFrom: 'от 4 990 ₽',
    minPriceRub: 4990,
    minDays: 3,
    maxDays: 5,
    deliverables: [
      '2–3 разных направления на выбор',
      'Все исходники в векторе и растре (SVG, PDF, PNG без фона)',
      'Рабочая пара шрифтов и фирменные цвета',
      'Короткий гайд, как всем этим пользоваться',
    ],
    accentTag: 'Брендинг',
    serviceLinks: [
      { href: '/services/logo/', label: 'Тарифы: логотипы' },
    ],
  },
  {
    id: 'info',
    title: 'Карточки WB / Ozon',
    shortTitle: 'Карточки WB / Ozon',
    tagline: 'Продающая инфографика для маркетплейсов: анализ конкурентов, цепляющий главный слайд под CTR и ретушь.',
    timeline: '2–4 дня',
    priceFrom: 'от 1 500 ₽ / слайд',
    minPriceRub: 1500,
    minDays: 2,
    maxDays: 4,
    deliverables: [
      'Разбор выдачи: смотрим, чем давят конкуренты',
      'Цепляющий первый слайд под клик (CTR)',
      'Понятные следующие слайды про плюсы товара',
      'Готовые файлы точно под требования WB и Ozon',
    ],
    accentTag: 'Маркетплейсы',
    serviceLinks: [
      { href: '/services/wb-ozon/', label: 'Тарифы: WB и Ozon' },
    ],
  },
  {
    id: 'rich',
    title: 'Rich-контент',
    shortTitle: 'Rich-контент',
    tagline: 'Вертикальный мини-лендинг внутри карточки товара: показываю детали крупно, чтобы дожать сомневающегося покупателя.',
    timeline: '3–5 дней',
    priceFrom: 'от 600 ₽ / блок',
    minPriceRub: 3000,
    minDays: 3,
    maxDays: 5,
    deliverables: [
      'Логика и раскадровка всех блоков сверху вниз',
      'Крупная графика и аккуратная ретушь с акцентами',
      'Удобное чтение с телефона в приложении',
      'Нарезка готовых модулей под загрузку',
    ],
    accentTag: 'E-Commerce',
    serviceLinks: [
      { href: '/services/wb-ozon/', label: 'Тарифы: WB и Ozon' },
    ],
  },
  {
    id: 'ads',
    title: 'Креативы и соцсети',
    shortTitle: 'Креативы & SMM',
    tagline: 'Упаковка Telegram, ВК, YouTube и Rutube плюс рекламные баннеры с исходниками в Figma.',
    timeline: '2–4 дня',
    priceFrom: 'от 1 490 ₽',
    minPriceRub: 1490,
    minDays: 2,
    maxDays: 4,
    deliverables: [
      'Оформление шапки, аватара и обложек в едином стиле',
      'Шаблоны постов и кликабельные превью YouTube',
      'Баннеры под рекламу (статика и простая анимация)',
      'Исходники в Figma, чтобы менять тексты самому',
    ],
    accentTag: 'Соцсети & Реклама',
  },
];
