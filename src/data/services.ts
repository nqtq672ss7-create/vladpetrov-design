export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  tag: string;
  description: string;
  prices: { name: string; price: string }[];
  timeline: string;
}

export const services: ServiceItem[] = [
  {
    id: "infographics",
    number: "01",
    title: "Инфографика для маркетплейсов",
    tag: "Хит продаж",
    description: "Дизайн карточек для Wildberries и Ozon, который помогает выделить товар в поисковой выдаче и последовательно раскрыть его ключевые преимущества.",
    prices: [
      { name: "Главный слайд", price: "1 500 ₽" },
      { name: "Дополнительный слайд", price: "800 ₽" },
      { name: "Пакет от 6 слайдов", price: "Выгодно" },
      { name: "Rich-контент (блок)", price: "600 ₽" },
    ],
    timeline: "3–7 дней",
  },
  {
    id: "websites",
    number: "02",
    title: "Сайты & Фирменный стиль",
    tag: "Premium",
    description: "Создание премиальных конверсионных лендингов под ключ и разработка запоминающегося фирменного стиля бренда.",
    prices: [
      { name: "Создание сайтов", price: "от 15 000 ₽" },
      { name: "Логотип классика", price: "от 4 990 ₽" },
      { name: "Логотип-маскот", price: "от 7 990 ₽" },
    ],
    timeline: "от 7 дней",
  },
  {
    id: "social",
    number: "03",
    title: "Оформление соцсетей",
    tag: "Упаковка",
    description: "Комплексная упаковка сообществ ВКонтакте, оформление Telegram-каналов и кликабельных обложек для YouTube.",
    prices: [
      { name: "Оформление ВК", price: "от 6 490 ₽" },
      { name: "Посты для соцсетей", price: "от 1 490 ₽" },
      { name: "Превью YouTube", price: "от 1 490 ₽" },
    ],
    timeline: "3–7 дней",
  },
  {
    id: "ads",
    number: "04",
    title: "Реклама & Креативы",
    tag: "Конверсия",
    description: "Создание сочных баннеров и моушн-анимации для таргетированной рекламы, снижающих цену целевого клика.",
    prices: [
      { name: "Статичные баннеры", price: "от 1 490 ₽" },
      { name: "2D анимация", price: "от 3 490 ₽" },
    ],
    timeline: "3–7 дней",
  },
];
