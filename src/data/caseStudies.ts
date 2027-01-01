export interface BiText {
  ru: string;
  en: string;
}

export interface CaseMetric {
  label: BiText;
  value: BiText;
}

export interface CasePaletteSwatch {
  hex: string;
  name: BiText;
  lightText?: boolean;
}

export interface CaseChapter {
  id: string;
  tag: BiText;
  heading: BiText;
  lead: BiText;
  bullets: BiText[];
  image?: string;
  imageAlt?: BiText;
  imageCaption?: BiText;
}

export interface CaseStudy {
  slug: string;
  index: string;
  title: string;
  domain: string;
  liveUrl: string;
  year: string;
  category: BiText;
  tagline: BiText;
  summary: BiText;
  heroVideo?: string;
  heroPoster: string;
  meta: {
    role: BiText;
    client: BiText;
    stack: BiText;
    languages: BiText;
  };
  challenge: {
    heading: BiText;
    body: BiText;
    painPoints: BiText[];
  };
  designSystem: {
    fontName: string;
    fontSample: BiText;
    fontNote: BiText;
    palette: CasePaletteSwatch[];
  };
  chapters: CaseChapter[];
  mobileShowcase: {
    heading: BiText;
    note: BiText;
    screens: { src: string; caption: BiText }[];
  };
  outcome: {
    heading: BiText;
    summary: BiText;
    facts: CaseMetric[];
  };
  nextSlug: string;
}

export const caseStudies: CaseStudy[] = [
  {
    slug: 'focus',
    index: '01',
    title: 'ФОКУС',
    domain: 'focus-photocompany.ru',
    liveUrl: 'https://focus-photocompany.ru',
    year: '2026',
    category: {
      ru: 'Сайт под ключ / Продакшн',
      en: 'Turnkey Website / Production',
    },
    tagline: {
      ru: 'Интерьерная фотокомпания для отелей, вилл и коммерческих пространств',
      en: 'Interior & architectural photography studio for hotels, villas, and commercial spaces',
    },
    summary: {
      ru: 'Собрал тёмную кинематографичную витрину с контрастным белым мудбордом для NDA-проектов и интерактивным калькулятором сметы, который сразу переводит клиента в расчёт и Telegram.',
      en: 'Built a dark cinematic showcase paired with a high-contrast white NDA moodboard and an interactive shoot estimator that routes leads directly into Telegram.',
    },
    heroVideo: '/portfolio/web/focus-photocompany.mp4',
    heroPoster: '/cases/focus/desktop-01-hero.webp',
    meta: {
      role: {
        ru: 'Дизайн, UX-архитектура, код',
        en: 'Art Direction, UX, Frontend',
      },
      client: {
        ru: 'Фотокомпания «ФОКУС» (Анапа / РФ)',
        en: 'FOCUS Photo Company (Hospitality / RU)',
      },
      stack: {
        ru: 'Кастомный код, видео-превью, калькулятор сметы',
        en: 'Custom Code, Video Hero, Live Estimator',
      },
      languages: {
        ru: 'RU / EN',
        en: 'RU / EN',
      },
    },
    challenge: {
      heading: {
        ru: 'Показать уровень съёмки для отелей, когда часть портфолио под NDA',
        en: 'Prove luxury hospitality craft when real client shoots are under NDA',
      },
      body: {
        ru: 'Команда снимает отели, виллы, рестораны и клиники на Черноморском побережье и по РФ. Главная проблема: в премиальном сегменте многие объекты закрыты NDA, а клиенты приходят с вопросом «сколько стоит и чем вы лучше частного фотографа?». Сайт должен был продавать уровень продакшна с первой секунды и снимать ценовой барьер до созвона.',
        en: 'The studio shoots hotels, villas, restaurants, and commercial venues. In hospitality, many flagship properties sit under strict NDA while decision-makers immediately ask for scope and pricing. The site had to prove production scale on frame one and answer pricing before a single call.',
      },
      painPoints: [
        {
          ru: 'Отделить большую команду со студийным светом Profoto от частных фотографов без выездного оборудования.',
          en: 'Separate a full production crew with Profoto studio lighting from solo freelancers.',
        },
        {
          ru: 'Показать вкус, свет и колористику без нарушения NDA по закрытым объектам.',
          en: 'Demonstrate lighting, framing, and color taste without breaching client NDAs.',
        },
        {
          ru: 'Заменить бесконечную переписку «а сколько стоит 40 кадров в Геленджике?» на прозрачный расчёт.',
          en: 'Replace repetitive pricing back-and-forth with an instant, structured estimator.',
        },
      ],
    },
    designSystem: {
      fontName: 'Manrope',
      fontSample: {
        ru: 'ВЫДЕЛЯЕМ ГЛАВНОЕ. СОЗДАЁМ ТО, ЧТО ХОЧЕТСЯ РАССМАТРИВАТЬ.',
        en: 'HIGHLIGHTING WHAT MATTERS. CRAFTING FRAMES WORTH EXPLORING.',
      },
      fontNote: {
        ru: 'Плотный геометрический гротеск: монументальные заголовки в верхнем регистре держат контраст с воздухом фотографий, а чистые начертания делают калькулятор и тарифы мгновенно читаемыми.',
        en: 'Tight geometric sans-serif: bold uppercase display headlines frame photography while clean UI weights keep the estimator and packages effortlessly scannable.',
      },
      palette: [
        { hex: '#000000', name: { ru: 'Обсидиан фона', en: 'Obsidian Canvas' }, lightText: true },
        { hex: '#FFFFFF', name: { ru: 'Галерейный белый', en: 'Gallery White' }, lightText: false },
        { hex: '#C8FF00', name: { ru: 'Фокус-лайм', en: 'Focus Acid Lime' }, lightText: false },
        { hex: '#F4F1E9', name: { ru: 'Тёплый текст', en: 'Warm Ivory' }, lightText: false },
      ],
    },
    chapters: [
      {
        id: 'architecture',
        tag: { ru: 'ХОД 01 / КОНТРАСТ', en: 'MOVE 01 / CONTRAST' },
        heading: {
          ru: 'Тёмный кинозал для продакшна, белый лист для мудборда',
          en: 'Dark cinema for production, white gallery sheet for the moodboard',
        },
        lead: {
          ru: 'Вместо однотонной ленты сайт резко меняет температуру поверхности: тёмные экраны фокусируют взгляд на видео и услугах, а раздел «Примеры стиля & Референсы» раскрывается белым галерейным листом с фильтрами по категориям.',
          en: 'Instead of a flat dark scroll, the layout shifts surface temperature deliberately: dark obsidian frames video and services, then opens into a crisp white gallery sheet for categorized style references.',
        },
        bullets: [
          {
            ru: 'Фильтры по 4 направлениям (Интерьеры, Отели & Lifestyle, Видео & Reels, Мероприятия) без перезагрузки.',
            en: 'Instant category filters across Interiors, Hotels & Lifestyle, Video & Reels, and Events.',
          },
          {
            ru: 'Прямое объяснение политики NDA и кнопка запроса закрытого портфолио под конкретный тип объекта.',
            en: 'Transparent NDA framing paired with a tailored private-portfolio request card.',
          },
        ],
        image: '/cases/focus/desktop-02-section.webp',
        imageAlt: {
          ru: 'Секция услуг и белый галерейный мудборд сайта ФОКУС',
          en: 'Services and white gallery moodboard section of FOCUS website',
        },
        imageCaption: {
          ru: 'Переход от тёмной витрины форматов съёмки к белому разделу мудборда с живыми фильтрами.',
          en: 'Transition from dark service cards into the bright gallery moodboard with instant filters.',
        },
      },
      {
        id: 'calculator',
        tag: { ru: 'ХОД 02 / КОНВЕРСИЯ', en: 'MOVE 02 / CONVERSION' },
        heading: {
          ru: 'Интерактивный калькулятор сметы вместо пустой формы «Оставьте номер»',
          en: 'Interactive shoot estimator instead of a generic contact form',
        },
        lead: {
          ru: 'Клиент сам собирает параметры съёмки за 30 секунд: тип объекта, объём кадров, пакет освещения (Базовый или Премиум с Profoto) и город выезда. Справа сразу формируется понятная смета и кнопка отправки в Telegram.',
          en: 'Clients configure their shoot in 30 seconds: property type, frame count, lighting tier (Base vs Premium Profoto), and city logistics. The live summary compiles an estimate ready to send straight to Telegram.',
        },
        bullets: [
          {
            ru: 'Прозрачное сравнение пакетов объясняет ценность Премиум-съёмки без давления менеджера.',
            en: 'Side-by-side package breakdown justifies the Premium studio tier without sales pressure.',
          },
          {
            ru: 'Встроенная логистика по городам (Анапа, Новороссийск, Геленджик, выезд по РФ) и согласие по 152-ФЗ.',
            en: 'Built-in regional travel pricing and 152-FZ privacy compliance right inside the checkout flow.',
          },
        ],
        image: '/cases/focus/desktop-03-section.webp',
        imageAlt: {
          ru: 'Интерактивный калькулятор расчёта сметы на сайте ФОКУС',
          en: 'Interactive shoot estimator on the FOCUS website',
        },
        imageCaption: {
          ru: 'Выбор пакета съёмки, локации и мгновенная отправка готового расчёта менеджеру.',
          en: 'Package tier selection, location logistics, and direct Telegram handoff.',
        },
      },
    ],
    mobileShowcase: {
      heading: {
        ru: 'Мобильная версия как основной канал отельеров',
        en: 'Mobile-first flow for busy hospitality owners',
      },
      note: {
        ru: 'Владельцы отелей и дизайнеры открывают ссылку прямо из Telegram или Instagram. На 390px сохранена вся иерархия: быстрый вход в расчёт, читаемые карточки и плавающая кнопка связи.',
        en: 'Hotel owners and interior designers open links straight from Telegram. At 390px, the full hierarchy stays intact: immediate CTA access, scannable cards, and thumb-friendly controls.',
      },
      screens: [
        {
          src: '/cases/focus/mobile-01-hero.webp',
          caption: { ru: 'Первый экран 390px: логотип, оффер и два целевых действия', en: '390px Hero: mark, positioning, and dual CTAs' },
        },
        {
          src: '/cases/focus/mobile-02-mid.webp',
          caption: { ru: 'Карточки услуг и переход в расчёт на мобильном', en: 'Service cards and estimator entry on mobile' },
        },
      ],
    },
    outcome: {
      heading: {
        ru: 'Что получил проект в продакшне',
        en: 'What shipped to production',
      },
      summary: {
        ru: 'Живой двуязычный сайт на чистом коде, который сразу позиционирует ФОКУС как серьёзный интерьерный продакшн и автоматизирует первичный расчёт сметы.',
        en: 'A live bilingual custom-coded site that positions FOCUS as an editorial hospitality production house and automates initial shoot scoping.',
      },
      facts: [
        { label: { ru: 'Формат', en: 'Format' }, value: { ru: 'Чистый код', en: 'Custom Code' } },
        { label: { ru: 'Локализация', en: 'Languages' }, value: { ru: 'RU + EN', en: 'RU + EN' } },
        { label: { ru: 'Ключевой модуль', en: 'Core Feature' }, value: { ru: 'Калькулятор сметы', en: 'Live Estimator' } },
        { label: { ru: 'Статус', en: 'Status' }, value: { ru: 'В продакшне', en: 'Live in Prod' } },
      ],
    },
    nextSlug: 'duplex',
  },
  {
    slug: 'duplex',
    index: '02',
    title: 'DЮПЛЕКС',
    domain: 'duplexapartment.ru',
    liveUrl: 'https://duplexapartment.ru',
    year: '2026',
    category: {
      ru: 'Архитектура & Интерьеры / Веб',
      en: 'Architecture & Interiors / Web',
    },
    tagline: {
      ru: 'Комплексный подход к созданию архитектуры и интерьеров под ключ в Казани',
      en: 'Turnkey architecture and interior design studio based in Kazan',
    },
    summary: {
      ru: 'Швейцарская архитектурная подача без лишнего декора: полноэкранная витрина объектов, скролл-маска с фирменным знаком сердца команды и строгие редакционные разделы наград и публикаций.',
      en: 'Swiss architectural restraint with zero visual clutter: full-bleed project showcase, a scroll-driven brand heart mask revealing the team, and editorial awards and press indices.',
    },
    heroPoster: '/cases/duplex/desktop-01-hero.webp',
    meta: {
      role: {
        ru: 'Веб-дизайн, моушн-режиссура, код',
        en: 'Web Design, Motion Direction, Code',
      },
      client: {
        ru: 'Архитектурное бюро «Дюплекс» (Казань)',
        en: 'Duplex Architecture Studio (Kazan)',
      },
      stack: {
        ru: 'Кастомный код, скролл-маски, швейцарская сетка',
        en: 'Custom Code, Scroll Masks, Swiss Grid',
      },
      languages: {
        ru: 'RU / EN',
        en: 'RU / EN',
      },
    },
    challenge: {
      heading: {
        ru: 'Упаковать большое архитектурное бюро так, чтобы интерфейс не спорил с архитектурой',
        en: 'Frame a full-scale architecture studio without UI competing with the spaces',
      },
      body: {
        ru: 'У бюро Дюплекс масштабные общественные и частные проекты (от гастрокомплекса на набережной Казанки до частных резиденций), большая команда, профильные награды и публикации. Задача: сделать сайт-галерею, где архитектура дышит, а масштаб студии чувствуется через ритм сетки и живые микровзаимодействия.',
        en: 'Duplex delivers large public venues and turnkey private interiors with a sizeable multidisciplinary team, industry awards, and press features. The goal was a gallery-grade site where architecture breathes and studio scale comes through grid discipline and tactile motion.',
      },
      painPoints: [
        {
          ru: 'Убрать визуальный шум и шаблонные «дизайнерские» украшательства, которые удешевляют архитектуру.',
          en: 'Eliminate decorative UI clutter that cheapens architectural photography.',
        },
        {
          ru: 'Органично вплести живую команду в строгий минималистичный сайт, чтобы за бетоном чувствовались люди.',
          en: 'Weave the real team into a strict minimalist aesthetic so clients feel the people behind the work.',
        },
        {
          ru: 'Структурировать награды, публикации и проекты в быструю, сканируемую систему для девелоперов и частных заказчиков.',
          en: 'Organize projects, awards, and press into a fast, scannable index for developers and private clients.',
        },
      ],
    },
    designSystem: {
      fontName: 'RF Dewi',
      fontSample: {
        ru: 'МЫ СОЗДАЁМ ПРОСТРАНСТВА, КОТОРЫЕ НАДЁЖНО СЛУЖАТ И НЕСУТ СМЫСЛ',
        en: 'WE CRAFT SPACES THAT ENDURE, CARRY MEANING, AND MOVE PEOPLE',
      },
      fontNote: {
        ru: 'Чистый современный гротеск с широкими пропорциями и строгой геометрией: поддерживает характер архитектурных чертежей и безупречно читается в верхнем регистре.',
        en: 'Crisp contemporary grotesque with wide proportions and blueprint-grade geometry that commands uppercase display headers and tight captions alike.',
      },
      palette: [
        { hex: '#FFFFFF', name: { ru: 'Архитектурный белый', en: 'Architectural White' }, lightText: false },
        { hex: '#111111', name: { ru: 'Чёрная тушь', en: 'Drafting Ink' }, lightText: true },
        { hex: '#161616', name: { ru: 'Графит текста', en: 'Graphite Copy' }, lightText: true },
        { hex: '#E5E5E5', name: { ru: 'Линия сетки', en: 'Grid Hairline' }, lightText: false },
      ],
    },
    chapters: [
      {
        id: 'heart-reveal',
        tag: { ru: 'ХОД 01 / РЕЖИССУРА', en: 'MOVE 01 / DIRECTION' },
        heading: {
          ru: 'Фирменный знак как живое окно в команду',
          en: 'The brand mark as a scroll-driven window into the team',
        },
        lead: {
          ru: 'После полноэкранной витрины объектов сайт переключается в глубокий чёрный зал: манифест «Наше сердце в Казани» сопровождается скролл-маской в форме фирменного знака, которая плавно раскрывается в панорамный портрет всей команды на набережной.',
          en: 'After the full-bleed project slider, the page drops into a pitch-black manifesto chamber: the studio heart emblem acts as a scroll-linked mask that expands smoothly into a panoramic portrait of the entire team.',
        },
        bullets: [
          {
            ru: 'Синхронизация раскрытия маски со скроллом создаёт запоминающийся момент без тяжёлых 3D-сцен.',
            en: 'Scroll-linked mask expansion delivers a memorable editorial beat without heavy 3D overhead.',
          },
          {
            ru: 'Работает на эмоцию доверия: сразу видно реальный масштаб команды, а не «студию из одного человека».',
            en: 'Instantly builds client trust by showcasing the real headcount and energy of the studio.',
          },
        ],
        image: '/cases/duplex/desktop-02-section.webp',
        imageAlt: {
          ru: 'Тёмная глава с маской в форме сердца на сайте DЮПЛЕКС',
          en: 'Dark chapter with brand heart mask reveal on DUPLEX website',
        },
        imageCaption: {
          ru: 'Скролл-глава «Наше сердце в Казани»: фирменный знак раскрывает фотографию команды.',
          en: 'Scroll chapter: the studio emblem frames and reveals the team portrait.',
        },
      },
      {
        id: 'authority',
        tag: { ru: 'ХОД 02 / ДОВЕРИЕ', en: 'MOVE 02 / AUTHORITY' },
        heading: {
          ru: 'Редакционный индекс наград и публикаций',
          en: 'Editorial index of awards and press features',
        },
        lead: {
          ru: 'Вместо пестрых логотипов-картинок регалии студии оформлены как чистая швейцарская таблица с годами, объектами и прямой навигацией. Такой формат считывается как музейный каталог и сразу поднимает воспринимаемый статус бюро.',
          en: 'Rather than noisy badge walls, studio credentials are typeset as a clean Swiss table with years, projects, and razor-sharp hierarchy, reading like an architectural monograph.',
        },
        bullets: [
          {
            ru: 'Жёсткая модульная сетка с тонкими разделителями и предсказуемым ритмом отступов.',
            en: 'Strict modular grid with hairline dividers and disciplined typographic rhythm.',
          },
          {
            ru: 'Прямой выход на Telegram и форму брифа с любого экрана через фиксированную шапку.',
            en: 'Direct Telegram and project inquiry access anchored cleanly in the minimal header.',
          },
        ],
        image: '/cases/duplex/desktop-03-section.webp',
        imageAlt: {
          ru: 'Раздел наград и публикаций на сайте DЮПЛЕКС',
          en: 'Awards and publications index on the DUPLEX website',
        },
        imageCaption: {
          ru: 'Строгая типографическая таблица наград и публикаций без визуального шума.',
          en: 'Swiss typographic awards and press table with zero visual noise.',
        },
      },
    ],
    mobileShowcase: {
      heading: {
        ru: 'Чистый журнальный ритм на экране смартфона',
        en: 'Clean editorial rhythm on mobile screens',
      },
      note: {
        ru: 'Полноэкранная архитектура на 390px не теряет масштаба: лаконичная шапка «DЮПЛЕКС + МЕНЮ», крупный заголовок объекта поверх фото и аккуратная адаптация всех таблиц.',
        en: 'Full-bleed architecture keeps its presence at 390px: minimal header, confident project title over imagery, and clean responsive stacking across every index.',
      },
      screens: [
        {
          src: '/cases/duplex/mobile-01-hero.webp',
          caption: { ru: 'Первый экран 390px: полноэкранная витрина объекта', en: '390px Hero: full-bleed project showcase' },
        },
        {
          src: '/cases/duplex/mobile-02-mid.webp',
          caption: { ru: 'Адаптивная сетка разделов и контактов', en: 'Responsive sections and contact cadence' },
        },
      ],
    },
    outcome: {
      heading: {
        ru: 'Что получил проект в продакшне',
        en: 'What shipped to production',
      },
      summary: {
        ru: 'Цельный двуязычный сайт-монография для архитектурного бюро: сильное первое впечатление, живая подача команды и безупречная чистота интерфейса.',
        en: 'A cohesive bilingual monograph website for an architecture studio: commanding first impression, memorable team storytelling, and disciplined Swiss UI.',
      },
      facts: [
        { label: { ru: 'Стиль', en: 'Direction' }, value: { ru: 'Швейцарская сетка', en: 'Swiss Editorial' } },
        { label: { ru: 'Локализация', en: 'Languages' }, value: { ru: 'RU + EN', en: 'RU + EN' } },
        { label: { ru: 'Фишка', en: 'Signature' }, value: { ru: 'Скролл-маска знака', en: 'Scroll Mask Reveal' } },
        { label: { ru: 'Статус', en: 'Status' }, value: { ru: 'В продакшне', en: 'Live in Prod' } },
      ],
    },
    nextSlug: 'kinishop',
  },
  {
    slug: 'kinishop',
    index: '03',
    title: 'KINI',
    domain: 'kinishop.ru',
    liveUrl: 'https://kinishop.ru',
    year: '2026',
    category: {
      ru: 'E-commerce / Интернет-магазин',
      en: 'E-commerce / Online Store',
    },
    tagline: {
      ru: 'Интернет-магазин бренда купальников с фильтрами, избранным и оплатой «Долями»',
      en: 'Swimwear brand online store with price/color filtering, wishlist, and split checkout',
    },
    summary: {
      ru: 'Спроектировал дизайн-систему и UX/UI интернет-магазина бренда купальников: лукбук-подача на первом экране, фильтрация по категории, цене и цвету, избранное, быстрый поиск и сценарий оплаты картой или «Долями». Текущая сборка на домене поддерживается на стороне клиента.',
      en: 'Designed the editorial swimwear e-commerce UX/UI system pairing lookbook hero visuals with category, price, and color filters, wishlist, catalog search, and card + split installment checkout. Production build is maintained client-side.',
    },
    heroPoster: '/cases/kinishop/desktop-01-hero.webp',
    meta: {
      role: {
        ru: 'UX/UI дизайн и арт-дирекшн (продакшн на стороне клиента)',
        en: 'UX/UI Design & Art Direction (client-side build)',
      },
      client: {
        ru: 'Бренд купальников KINI (kinishop.ru)',
        en: 'KINI Swimwear Brand (kinishop.ru)',
      },
      stack: {
        ru: 'Figma, UX-архитектура каталога, адаптив 390px',
        en: 'Figma, E-commerce UX Architecture, 390px Mobile',
      },
      languages: {
        ru: 'RU',
        en: 'RU',
      },
    },
    challenge: {
      heading: {
        ru: 'Соединить фэшн-витрину с быстрым подбором моделей и размеров',
        en: 'Pair editorial fashion imagery with frictionless product filtering',
      },
      body: {
        ru: 'Покупатели купальников выбирают глазами по посадке и цвету, а затем отсеивают модели по фасону (слитные, раздельные, отдельный верх/низ) и бюджету. Нужно было уйти от перегруженных карточек и дать чистую сетку с фильтрами без лишних шагов до корзины.',
        en: 'Swimwear shoppers browse visually by fit and color, then narrow down by silhouette (one-piece, separates, tops/bottoms) and price. The storefront needed editorial breathing room alongside crisp catalog filters.',
      },
      painPoints: [
        {
          ru: 'Удобный подбор раздельных комплектов (верх и низ продаются как отдельные позиции в разных оттенках).',
          en: 'Seamless mixing and matching of separates across colors and price points.',
        },
        {
          ru: 'Быстрая фильтрация по диапазону цен, цвету и категориям без перезагрузки страницы.',
          en: 'Instant filtering by price slider, color swatches, and categories without page reloads.',
        },
        {
          ru: 'Понятный блок оплаты, доставки и возврата с поддержкой рассрочки «Долями».',
          en: 'Clear payment, shipping, and return flows supporting cards and installment checkout.',
        },
      ],
    },
    designSystem: {
      fontName: 'Grotesk & Display',
      fontSample: {
        ru: 'СЛИТНЫЕ И РАЗДЕЛЬНЫЕ КУПАЛЬНИКИ С БЫСТРЫМ ПОДБОРОМ ПО ЦВЕТУ',
        en: 'ONE-PIECE AND SEPARATE SWIMWEAR WITH INSTANT COLOR FILTERING',
      },
      fontNote: {
        ru: 'Воздушная журнальная типографика на чистом белом фоне: весь фокус остаётся на цвете ткани, силуэте и крупных фотографиях коллекции.',
        en: 'Airy editorial grotesque over pure white canvas keeping full visual priority on fabric tones and collection photography.',
      },
      palette: [
        { hex: '#FFFFFF', name: { ru: 'Чистый белый фон', en: 'Gallery White' }, lightText: false },
        { hex: '#111111', name: { ru: 'Контрастный чёрный', en: 'Ink Black' }, lightText: true },
        { hex: '#E6332A', name: { ru: 'Коралловый акцент', en: 'Coral Accent' }, lightText: true },
        { hex: '#EAEAEA', name: { ru: 'Сетка и рамки', en: 'Grid Border' }, lightText: false },
      ],
    },
    chapters: [
      {
        id: 'catalog-filters',
        tag: { ru: 'РЕШЕНИЕ 01 / КАТАЛОГ', en: 'MOVE 01 / CATALOG' },
        heading: {
          ru: 'Фильтры по фасону, цене и цвету в один клик',
          en: 'Category, price range, and color swatch filters',
        },
        lead: {
          ru: 'В левой колонке каталога собраны разделы («Слитный купальник», «Раздельный купальник», «Подарочный сертификат»), ползунок цены и кружки оттенков. Понравившиеся модели сразу сохраняются в «Избранное» через иконку сердца.',
          en: 'The left catalog rail combines category switches, a price slider, and color circles, while heart icons save favorites directly across product cards.',
        },
        bullets: [
          {
            ru: 'Карточки с чётким отображением текущей и старой цены (акции и сезонные скидки).',
            en: 'Clear sale vs. regular pricing directly on each product card.',
          },
          {
            ru: 'В шапке закреплены быстрый поиск, избранное и счётчик корзины.',
            en: 'Persistent header triggers for catalog search, wishlist, and cart.',
          },
        ],
        image: '/cases/kinishop/desktop-02-section.webp',
        imageAlt: {
          ru: 'Каталог магазина KINI с фильтрами по цене и цвету',
          en: 'KINI store catalog with price and color filters',
        },
        imageCaption: {
          ru: 'Каталог kinishop.ru: категории, слайдер цены, фильтр по цвету и избранное.',
          en: 'kinishop.ru catalog: category rail, price slider, color swatches, and wishlist.',
        },
      },
      {
        id: 'lookbook-split',
        tag: { ru: 'РЕШЕНИЕ 02 / ВИТРИНА', en: 'MOVE 02 / STOREFRONT' },
        heading: {
          ru: 'Крупная лукбук-навигация и прозрачный чекаут',
          en: 'Lookbook category banners and transparent checkout',
        },
        lead: {
          ru: 'Главная страница сразу разводит трафик в слитные и раздельные модели через крупные фото-блоки, а отдельный раздел «Информация» закрывает частые вопросы по оплате картой, сервисом «Долями», доставке и возврату.',
          en: 'Home banners route shoppers straight into key silhouettes while the dedicated information hub explains card payments, split installments, shipping, and returns.',
        },
        bullets: [
          {
            ru: 'Оплата банковской картой онлайн и рассрочкой «Долями».',
            en: 'Online card checkout and split installment support.',
          },
          {
            ru: 'Адаптация каталога и выдвижных фильтров под мобильный экран 390px.',
            en: 'Mobile drawer filters and responsive 2-column grid on 390px.',
          },
        ],
        image: '/cases/kinishop/desktop-03-section.webp',
        imageAlt: {
          ru: 'Витрина категорий купальников на главной kinishop.ru',
          en: 'Lookbook category navigation on kinishop.ru',
        },
        imageCaption: {
          ru: 'Крупные входные блоки категорий на главной странице магазина KINI.',
          en: 'Editorial category entry points on the KINI home page.',
        },
      },
    ],
    mobileShowcase: {
      heading: {
        ru: 'Мобильный шопинг в 2 касания',
        en: 'Two-tap mobile shopping flow',
      },
      note: {
        ru: 'На смартфоне фильтры убраны в компактную панель сверху, сохранены поиск, сердце избранного и корзина в шапке, а карточки выстраиваются в плотную 2-колоночную сетку.',
        en: 'On mobile, filters collapse into a clean top trigger while search, wishlist, and cart stay accessible in the sticky header above a two-column product grid.',
      },
      screens: [
        {
          src: '/cases/kinishop/mobile-01-hero.webp',
          caption: { ru: 'Мобильный первый экран kinishop.ru', en: 'Mobile lookbook hero' },
        },
        {
          src: '/cases/kinishop/mobile-02-mid.webp',
          caption: { ru: 'Каталог и сетка товаров на 390px', en: '390px catalog filters and 2-col grid' },
        },
      ],
    },
    outcome: {
      heading: {
        ru: 'Что получил бренд на выходе',
        en: 'Delivered store capabilities',
      },
      summary: {
        ru: 'Работающий интернет-магазин купальников с лукбук-подачей, фильтрацией по цвету и бюджету, избранным и оплатой картой или «Долями».',
        en: 'Production swimwear storefront pairing editorial presentation with filtering, wishlist, and card + installment checkout.',
      },
      facts: [
        { label: { ru: 'Тип', en: 'Format' }, value: { ru: 'E-commerce', en: 'Online Store' } },
        { label: { ru: 'Функции', en: 'Features' }, value: { ru: 'Фильтры + Избранное', en: 'Filters + Wishlist' } },
        { label: { ru: 'Оплата', en: 'Checkout' }, value: { ru: 'Карта / Долями', en: 'Card / Split Pay' } },
        { label: { ru: 'Статус', en: 'Status' }, value: { ru: 'В продакшне', en: 'Live in Prod' } },
      ],
    },
    nextSlug: 'cocos',
  },
  {
    slug: 'cocos',
    index: '04',
    title: 'COCOS BEAUTY',
    domain: 'cocosbeauty.shop',
    liveUrl: 'https://cocosbeauty.shop',
    year: '2026',
    category: {
      ru: 'E-commerce / Брендовый магазин',
      en: 'E-commerce / Brand Storefront',
    },
    tagline: {
      ru: 'Интернет-магазин уходовой косметики с корзиной и двуязычной витриной',
      en: 'Skincare & cosmetics online store with instant cart flow and bilingual interface',
    },
    summary: {
      ru: 'Атмосферный тёмный интернет-магазин косметики с акцентом на визуал флаконов и текстур: навигация по зонам ухода, карусель новинок, добавление в корзину в один клик (/korzina) и переключение языка RU/EN.',
      en: 'Dark luxury botanical cosmetics storefront highlighting product packaging and active ingredients with instant cart actions (/korzina), category navigation, and RU/EN language switching.',
    },
    heroPoster: '/cases/cocos/desktop-01-hero.webp',
    meta: {
      role: {
        ru: 'Дизайн витрины, UX каталога, вёрстка',
        en: 'Storefront Design, Catalog UX, Frontend',
      },
      client: {
        ru: 'Бренд косметики COCOS BEAUTY',
        en: 'COCOS BEAUTY Skincare Brand',
      },
      stack: {
        ru: 'Каталог, корзина, адаптив, RU/EN',
        en: 'Catalog, Cart Flow, Responsive, RU/EN',
      },
      languages: {
        ru: 'RU / EN',
        en: 'RU / EN',
      },
    },
    challenge: {
      heading: {
        ru: 'Выделиться среди однотипных белых магазинов косметики и упростить покупку',
        en: 'Stand out from generic white skincare templates while keeping checkout fast',
      },
      body: {
        ru: 'Рынок уходовой косметики перегружен шаблонными светлыми витринами. Для COCOS BEAUTY нужна была смелая тёмная эстетика с контрастным ягодным акцентом, понятная разбивка по зонам ухода и быстрое добавление позиций в корзину без утомительных переходов.',
        en: 'Beauty e-commerce is crowded with look-alike white templates. COCOS BEAUTY called for a bold dark botanical identity paired with clear care categories and one-click add-to-cart actions.',
      },
      painPoints: [
        {
          ru: 'Быстрая навигация по категориям («Для ванной», «Для тела», «Для рук», «Для бровей», «Для душа»).',
          en: 'Direct top-bar navigation across body, bath, hand, brow, and shower care lines.',
        },
        {
          ru: 'Визуальное раскрытие активных компонентов каждой линейки прямо в карточке презентации продукта.',
          en: 'Visual breakdown of active botanical ingredients right alongside the product showcase.',
        },
        {
          ru: 'Мгновенное добавление товара в корзину (/korzina) и двуязычная поддержка RU/EN.',
          en: 'Instant add-to-cart action (/korzina) and built-in RU/EN storefront toggle.',
        },
      ],
    },
    designSystem: {
      fontName: 'Montserrat',
      fontSample: {
        ru: 'LOVE. COCOS. BEAUTY. УХОДОВАЯ КОСМЕТИКА С ДОСТАВКОЙ',
        en: 'LOVE. COCOS. BEAUTY. BOTANICAL SKINCARE STOREFRONT',
      },
      fontNote: {
        ru: 'Геометрический гротеск на глубоком чёрном фоне с чёткими ценами и крупным акцентом кнопок покупки.',
        en: 'Clean geometric grotesque set over deep obsidian with crisp tabular pricing and high-contrast purchase buttons.',
      },
      palette: [
        { hex: '#000000', name: { ru: 'Глубокий чёрный', en: 'Obsidian Base' }, lightText: true },
        { hex: '#E6005A', name: { ru: 'Ягодный акцент', en: 'Berry Pink' }, lightText: true },
        { hex: '#2D2D2D', name: { ru: 'Карточка товара', en: 'Product Surface' }, lightText: true },
        { hex: '#FFFFFF', name: { ru: 'Белая типографика', en: 'Pure White' }, lightText: false },
      ],
    },
    chapters: [
      {
        id: 'product-carousel',
        tag: { ru: 'РЕШЕНИЕ 01 / КАТАЛОГ', en: 'MOVE 01 / CATALOG' },
        heading: {
          ru: 'Линейка новинок и добавление в корзину в 1 клик',
          en: 'Featured launches and one-click cart flow',
        },
        lead: {
          ru: 'Сразу под главным экраном расположена лента новинок: крупное превью упаковки, короткое назначение, цена в рублях и заметная кнопка «Купить», которая сразу отправляет позицию в корзину (/korzina).',
          en: 'Directly beneath the botanical hero sits the launches carousel with crisp bottle imagery, short product usage notes, ruble pricing, and prominent purchase buttons wired to /korzina.',
        },
        bullets: [
          {
            ru: 'Карточки с чёткими ценами и маркировкой новых позиций.',
            en: 'Clean SKU cards highlighting pricing and new releases.',
          },
          {
            ru: 'Быстрая корзина (/korzina) и ссылки на соцсети бренда прямо в первом экране.',
            en: 'Dedicated cart (/korzina) and brand social channels anchored in the viewport.',
          },
        ],
        image: '/cases/cocos/desktop-02-section.webp',
        imageAlt: {
          ru: 'Лента товаров и карточки интернет-магазина COCOS BEAUTY',
          en: 'COCOS BEAUTY product carousel and SKU cards',
        },
        imageCaption: {
          ru: 'Каталог новинок cocosbeauty.shop с ценами и кнопками быстрого добавления в корзину.',
          en: 'cocosbeauty.shop catalog cards with ruble pricing and direct add-to-cart buttons.',
        },
      },
      {
        id: 'ingredients-story',
        tag: { ru: 'РЕШЕНИЕ 02 / ПРОДУКТ', en: 'MOVE 02 / STORY' },
        heading: {
          ru: 'Наглядный разбор состава, который продаёт без длинных текстов',
          en: 'Visual active-ingredient breakdown that builds trust',
        },
        lead: {
          ru: 'Вместо сухих простыней текста ключевые компоненты (кокосовая стружка, масла ши и миндаля, рисовая пудра, витамин Е) показаны предметно рядом с продуктом — покупатель сразу понимает состав и эффект.',
          en: 'Instead of walls of copy, key ingredients are presented visually next to the product jar so shoppers grasp formula benefits at a glance.',
        },
        bullets: [
          {
            ru: 'Предметная композиция удерживает внимание и снимает сомнения перед покупкой.',
            en: 'Product photography combined with ingredient callouts reduces pre-purchase hesitation.',
          },
          {
            ru: 'Двуязычный переключатель RU/EN в верхней панели магазина.',
            en: 'RU/EN language switcher integrated in the store header.',
          },
        ],
        image: '/cases/cocos/desktop-03-section.webp',
        imageAlt: {
          ru: 'Блок активных компонентов скраба на сайте COCOS BEAUTY',
          en: 'Active ingredients breakdown on COCOS BEAUTY storefront',
        },
        imageCaption: {
          ru: 'Продуктовая глава cocosbeauty.shop: разбор компонентов рядом с упаковкой.',
          en: 'cocosbeauty.shop product story pairing packaging with ingredient benefits.',
        },
      },
    ],
    mobileShowcase: {
      heading: {
        ru: 'Удобная витрина и карточки на мобильном 390px',
        en: 'Clean storefront and SKU cards on 390px mobile',
      },
      note: {
        ru: 'На телефоне товары перестраиваются в аккуратную 2-колоночную карусель с крупными кнопками «Купить», а раздел состава выстраивается вертикально без потери читаемости.',
        en: 'On smartphones, launches adapt cleanly into a 2-column carousel with full-contrast purchase buttons, followed by vertical ingredient blocks.',
      },
      screens: [
        {
          src: '/cases/cocos/mobile-01-hero.webp',
          caption: { ru: 'Первый экран и новинки на 390px', en: '390px hero and product cards' },
        },
        {
          src: '/cases/cocos/mobile-02-mid.webp',
          caption: { ru: 'Блок состава и уходовых преимуществ', en: 'Mobile ingredient breakdown' },
        },
      ],
    },
    outcome: {
      heading: {
        ru: 'Результат работы витрины',
        en: 'Live storefront outcome',
      },
      summary: {
        ru: 'Живой брендовый магазин косметики в узнаваемой тёмной эстетике с разбивкой по категориям, корзиной и RU/EN версиями.',
        en: 'Distinctive dark botanical cosmetics store with category browsing, cart checkout, and bilingual RU/EN access.',
      },
      facts: [
        { label: { ru: 'Ниша', en: 'Industry' }, value: { ru: 'Beauty / Уход', en: 'Beauty / Skincare' } },
        { label: { ru: 'Языки', en: 'Languages' }, value: { ru: 'RU + EN', en: 'RU + EN' } },
        { label: { ru: 'Покупка', en: 'Cart Flow' }, value: { ru: 'Корзина 1 клик', en: '1-Click Cart' } },
        { label: { ru: 'Статус', en: 'Status' }, value: { ru: 'В продакшне', en: 'Live in Prod' } },
      ],
    },
    nextSlug: 'focus',
  },
];

export function getCaseStudyBySlug(slug: string): CaseStudy | undefined {
  return caseStudies.find((c) => c.slug === slug);
}
