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
    title: 'Сайты и магазины',
    shortTitle: 'Сайт / магазин',
    tagline: 'Делаю сайты и интернет-магазины на чистом коде: макет в Figma, адаптив, админка и онлайн-оплата. Без тормозных конструкторов.',
    timeline: 'от 7 дней',
    priceFrom: 'от 15 000 ₽',
    minPriceRub: 15000,
    minDays: 7,
    maxDays: 12,
    deliverables: [
      'Структура, каталог, корзина и внятные тексты',
      'Макет в Figma без чужих шаблонов',
      'Чистый код, админ-панель, личный кабинет и адаптив под любой экран',
      'Привязка домена и SEO, заявки в Telegram, онлайн-оплата (ЮKassa, Т-Банк, Mir Pay и СБП)',
    ],
    accentTag: 'Figma + Код',
    serviceLinks: [
      { href: '/services/web/', label: 'Тарифы: лендинги и сайты →' },
      { href: '/services/ecommerce/', label: 'Тарифы: интернет-магазины →' },
    ],
  },
  {
    id: 'logo',
    title: 'Логотип и айдентика',
    shortTitle: 'Логотип',
    tagline: 'Нарисую знак, за который не стыдно ни в мелкой аватарке, ни на вывеске. Отдам все исходники в векторе.',
    timeline: '3-5 дней',
    priceFrom: 'от 4 990 ₽',
    minPriceRub: 4990,
    minDays: 3,
    maxDays: 5,
    deliverables: [
      '2-3 разных направления на выбор',
      'Все исходники в векторе и растре (SVG, AI, PDF, PNG на прозрачном фоне)',
      'Рабочая пара шрифтов и фирменные цвета',
      'Короткий гайд, как всем этим пользоваться',
    ],
    accentTag: 'Брендинг',
    serviceLinks: [
      { href: '/services/logo/', label: 'Тарифы: логотипы и айдентика →' },
    ],
  },
  {
    id: 'info',
    title: 'Карточки WB / Ozon',
    shortTitle: 'WB / Ozon',
    tagline: 'Соберу карточку так, чтобы на неё реально тыкали в выдаче, а не пролистывали мимо конкурентов.',
    timeline: '2-4 дня',
    priceFrom: 'от 1 500 ₽ / слайд',
    minPriceRub: 1500,
    minDays: 2,
    maxDays: 4,
    deliverables: [
      'Разбор выдачи: смотрим, чем давят конкуренты',
      'Цепляющий первый слайд под клик (CTR)',
      'Понятные следующие слайды про плюсы товара',
      'Готовые картинки точно под требования WB и Ozon',
    ],
    accentTag: 'Маркетплейсы',
    serviceLinks: [
      { href: '/services/wb-ozon/', label: 'Тарифы: инфографика WB и Ozon →' },
    ],
  },
  {
    id: 'rich',
    title: 'Rich-контент',
    shortTitle: 'Rich-контент',
    tagline: 'Длинная визуальная история внутри карточки товара: показываю детали крупно, чтобы дожать сомневающегося покупателя.',
    timeline: '3-5 дней',
    priceFrom: 'от 600 ₽ / блок',
    minPriceRub: 600,
    minDays: 3,
    maxDays: 5,
    deliverables: [
      'Логика и раскадровка всех блоков сверху вниз',
      'Крупная графика и аккуратная ретушь с акцентами на главном',
      'Удобное чтение с телефона в приложении',
      'Нарезка готовых модулей под загрузку',
    ],
    accentTag: 'E-Commerce',
    serviceLinks: [
      { href: '/services/wb-ozon/', label: 'Тарифы: инфографика WB и Ozon →' },
    ],
  },
  {
    id: 'ads',
    title: 'Креативы и соцсети',
    shortTitle: 'Креативы & SMM',
    tagline: 'Упакую Telegram, ВК, YouTube и Rutube, чтобы канал выглядел как живой бренд, а не как паблик из 2015-го.',
    timeline: '2-4 дня',
    priceFrom: 'от 1 490 ₽',
    minPriceRub: 1490,
    minDays: 2,
    maxDays: 4,
    deliverables: [
      'Оформление шапки и аватара с обложками в едином характере',
      'Шаблоны постов и кликабельные превью YouTube',
      'Баннеры под рекламу (статика и простая анимация)',
      'Исходники в Figma, чтобы можно было менять тексты самому',
    ],
    accentTag: 'Соцсети & Реклама',
  },
];
