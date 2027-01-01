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
    title: 'Сайты и лендинги',
    shortTitle: 'Сайт или лендинг',
    tagline: 'Дизайн в Figma и разработка на чистом коде Astro без конструкторов. Лендинги, многостраничные сайты, адаптив и SEO/GEO.',
    timeline: 'от 7 дней',
    priceFrom: 'от 65 000 ₽',
    minPriceRub: 65000,
    minDays: 7,
    maxDays: 12,
    deliverables: [
      'Прототип, структура смыслов и внятные тексты',
      'Индивидуальный дизайн в Figma под десктоп и мобилку',
      'Чистый быстрый код на Astro без конструкторов',
      'Привязка домена, SSL, заявки в Telegram и SEO/GEO',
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
    tagline: 'Интернет-магазин на чистом коде: каталог с фильтрами, корзина, админка, онлайн-оплата (ЮKassa, Т-Банк, СБП) и чеки 54-ФЗ.',
    timeline: 'от 14 дней',
    priceFrom: 'от 120 000 ₽',
    minPriceRub: 120000,
    minDays: 14,
    maxDays: 24,
    deliverables: [
      'Каталог с фильтрами, поиском и удобной корзиной',
      'Админ-панель и личный кабинет покупателя',
      'Онлайн-оплата (ЮKassa, Т-Банк, СБП), 54-ФЗ и заявки в Telegram',
      'YML-фид, SEO категорий и загрузка 95+ на мобильном',
    ],
    accentTag: 'E-Commerce',
    serviceLinks: [
      { href: '/services/ecommerce/', label: 'Тарифы: интернет-магазины' },
    ],
  },
  {
    id: 'tgbot',
    title: 'Telegram-боты и Mini Apps',
    shortTitle: 'Telegram Mini App',
    tagline: 'Простые боты для заявок (от 15 000 ₽) и полноценные Telegram Mini Apps с витриной, записью и оплатой внутри мессенджера (от 75 000 ₽).',
    timeline: 'от 10 дней',
    priceFrom: 'от 75 000 ₽',
    minPriceRub: 75000,
    minDays: 10,
    maxDays: 18,
    deliverables: [
      'Интерфейс каталога или онлайн-записи внутри Telegram',
      'Приём оплаты и статусы заказов без выхода в браузер',
      'Автонапоминания и интеграция с CRM или Google Таблицами',
      'Запуск на сервере и передача исходного кода',
    ],
    accentTag: 'Telegram',
    serviceLinks: [
      { href: '/services/telegram-mini-apps/', label: 'Тарифы: Telegram Mini Apps' },
    ],
  },
  {
    id: 'brand',
    title: 'Брендинг и логотип',
    shortTitle: 'Брендинг',
    tagline: 'Векторный логотип (SVG, PDF, EPS, PNG), цветовая палитра, шрифтовая пара и шаблоны носителей для сайта и соцсетей.',
    timeline: 'от 10 дней',
    priceFrom: 'от 60 000 ₽',
    minPriceRub: 60000,
    minDays: 10,
    maxDays: 14,
    deliverables: [
      '2-3 разных направления на выбор с защитой смысла',
      'Все исходники в векторе и растре (SVG, PDF, EPS, PNG)',
      'Рабочая пара шрифтов и фирменные цвета',
      'Лаконичный гайдлайн и шаблоны под соцсети',
    ],
    accentTag: 'Брендинг',
    serviceLinks: [
      { href: '/services/logo/', label: 'Тарифы: брендинг и логотипы' },
    ],
  },
  {
    id: 'ai',
    title: 'ИИ и автоматизация',
    shortTitle: 'ИИ и автоматизация',
    tagline: 'ИИ-ассистенты на базе ваших прайсов и регламентов, первичная квалификация лидов 24/7 и интеграция с CRM и Telegram.',
    timeline: 'от 7 дней',
    priceFrom: 'от 80 000 ₽',
    minPriceRub: 80000,
    minDays: 7,
    maxDays: 14,
    deliverables: [
      'ИИ-ассистент, обученный на ваших прайсах и базе знаний',
      'Квалификация обращений 24/7 и передача в CRM или Telegram',
      'Ограничения против выдумок и перевод на менеджера',
      'Логи диалогов, аналитика и документация запуска',
    ],
    accentTag: 'AI & Automation',
    serviceLinks: [
      { href: '/services/ai/', label: 'Тарифы: ИИ и автоматизация' },
    ],
  },
  {
    id: 'info',
    title: 'Карточки WB и Ozon',
    shortTitle: 'Карточки WB / Ozon',
    tagline: 'Продающая инфографика и Rich-контент для маркетплейсов: анализ выдачи, главный слайд под CTR и ретушь.',
    timeline: '2-4 дня',
    priceFrom: 'от 1 500 ₽ / слайд',
    minPriceRub: 1500,
    minDays: 2,
    maxDays: 4,
    deliverables: [
      'Разбор выдачи и отстройка от конкурентов',
      'Главный слайд под высокий CTR и логичная воронка слайдов',
      'Чистая типографика и цветокоррекция товара',
      'Готовые файлы под требования Wildberries и Ozon',
    ],
    accentTag: 'Маркетплейсы',
    serviceLinks: [
      { href: '/services/wb-ozon/', label: 'Тарифы: WB и Ozon' },
    ],
  },
];
