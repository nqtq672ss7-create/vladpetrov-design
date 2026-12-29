type Lang = 'ru' | 'en';
const STORAGE_KEY = 'vp_lang';

const RU_TO_EN: Record<string, string> = {
  // Header & Nav
  'BYPETROV: Разработка сайтов, интернет-магазинов и Telegram Mini Apps':
    'BYPETROV: Websites, E-Commerce & Telegram Mini Apps',
  'bypetrov – Разработка сайтов и интернет-магазинов под ключ':
    'BYPETROV: Turnkey Websites, Online Stores & Brand Design',
  'Портфолио': 'Portfolio',
  'Услуги': 'Services',
  'Блог': 'Blog',
  'Контакты': 'Contact',
  'Написать': 'Contact',
  'Обо мне': 'About',
  'ДИЗАЙН': 'DESIGN',
  'КОД': 'CODE',
  'ДЛЯ РОСТА': 'FOR BUSINESS',
  'БИЗНЕСА И ПРОДАЖ': 'GROWTH & SALES',
  'Делаю быстрые сайты и Telegram-боты на чистом коде. Веду проект лично от первой идеи до запуска.':
    'I craft fast custom-coded websites and Telegram apps. Leading every project personally from concept to launch.',
  'Обсудить проект': 'Discuss project',
  'Интернет-магазины': 'Online stores',
  'Лендинги': 'Landings',
  'Сайты': 'Websites',
  'Брендинг': 'Branding',
  'Карточки WB и Ozon': 'WB & Ozon cards',
  'Расчёт бюджета': 'Estimator',
  'Владислав Петров': 'Vladislav Petrov',
  'Арт-директор и разработчик, создатель bypetrov': 'Art Director & Senior Developer, founder of BYPETROV',
  'ИЗБРАННЫЕ': 'SELECTED',
  'КЕЙСЫ': 'CASES',
  'Открыть кейс ↗': 'Open case ↗',
  'ВСЕ КЕЙСЫ': 'ALL CASES',
  'УСЛУГИ': 'SERVICES',
  'ИНТЕРНЕТ-МАГАЗИНЫ': 'E-COMMERCE STORES',
  'САЙТЫ И ЛЕНДИНГИ': 'WEBSITES & LANDINGS',
  'TELEGRAM-БОТЫ': 'TELEGRAM MINI APPS',
  'БРЕНДИНГ': 'BRANDING',
  'ИИ И АВТОМАТИЗАЦИЯ': 'AI & AUTOMATION',
  'от 14 дней': 'from 14 days',
  'от 7 дней': 'from 7 days',
  'от 10 дней': 'from 10 days',
  'от 120 000 ₽': 'from 120,000 ₽',
  'от 65 000 ₽': 'from 65,000 ₽',
  'от 75 000 ₽': 'from 75,000 ₽',
  'от 60 000 ₽': 'from 60,000 ₽',
  'от 80 000 ₽': 'from 80,000 ₽',
  'Подробнее о тарифах': 'View packages',
  'Посчитать проект': 'Estimate project',
  'Посчитать бюджет и сроки': 'Estimate budget & timeline',
  'Свободен на 1 проект': 'Available for 1 project',
  'Формат задачи': 'Project type',
  'Сайт или лендинг': 'Website or landing',
  'Интернет-магазин': 'Online store',
  'Telegram Mini App': 'Telegram Mini App',
  'ИИ и автоматизация': 'AI & automation',
  'Масштаб и глубина': 'Scope & depth',
  'Старт': 'Start',
  'Флагман': 'Flagship',
  'Экосистема': 'Ecosystem',
  'Темп запуска': 'Launch pace',
  'Спокойный темп': 'Standard pace',
  'Ускоренный запуск': 'Fast-track',
  'Ориентир бюджета': 'Estimated budget',
  'Перенести расчёт в бриф': 'Transfer estimate to brief',
  'Точную смету фиксируем до старта. Работа официально по НПД (чек) или договору с ИП и ООО, оплата 50/50.':
    'Final scope and price are fixed before kickoff. Official contract & invoices, 50/50 payment split.',
  'КАК ИДЁТ РАБОТА': 'HOW WE WORK',
  'Без менеджеров-посредников и размытых смет. На каждом этапе вы видите живой результат и управляете сроками.':
    'No middlemen or vague estimates. Clear milestones, live previews, and direct communication at every step.',
  'Этап первый': 'Stage one',
  'Результат этапа': 'Stage deliverable',
  '2-3 дня': '2-3 days',
  '4-6 дней': '4-6 days',
  '5-10 дней': '5-10 days',
  '1-2 дня': '1-2 days',
  'Этап второй': 'Stage two',
  'Этап третий': 'Stage three',
  'Этап четвёртый': 'Stage four',
  'Разбор и стратегия': 'Discovery & strategy',
  'Прототип и арт-дирекшн': 'Prototype & art direction',
  'Чистый код и моушн': 'Clean code & motion',
  'Запуск и поддержка': 'Launch & support',
  'Бриф, структура и фикс-смета': 'Brief, architecture & fixed quote',
  'Макеты и UI-кит в Figma': 'Figma layouts & UI system',
  'PageSpeed 95+, 152-ФЗ, чистый код': '95+ PageSpeed & clean code',
  'Домен, исходники и 30 дней гарантии': 'Domain, source handoff & 30d warranty',
  'НАМ': 'TRUSTED',
  'ДОВЕРЯЮТ': 'BY BRANDS',
  'ОБО': 'ABOUT',
  'МНЕ': 'ME',
  'ЧАСТЫЕ ВОПРОСЫ': 'FAQ',
  'Коротко по деньгам, срокам, договору, передаче исходников и отличию чистого кода от конструкторов.':
    'Clear answers on budgets, timelines, contracts, source handoff, and custom code vs builders.',
  'Задать свой вопрос в Telegram': 'Ask on Telegram',
  'ОБСУДИТЬ ПРОЕКТ': 'START A PROJECT',
  'Что нужно сделать?': 'What do you need?',
  'Когда нужен результат?': 'Target timeline?',
  'Срочно': 'Urgent',
  'В течение месяца': 'Within a month',
  'В течение квартала': 'Within a quarter',
  'Сроки не горят': 'Flexible timeline',
  'Файлы и ТЗ': 'Files & brief',
  'Прикрепить файл или перетащить сюда': 'Attach file or drop here',
  'Ваше имя и контакт': 'Your name & contact',
  'Как к вам обращаться': 'Your name',
  'Оставить заявку': 'Send request',
  'Подписаться на TG канал': 'Follow Telegram channel',
  'Все статьи в блоге': 'All blog articles',
  'Открыть весь блог': 'Open full blog',
  'ДИЗАЙН, КОД И БРЕНДИНГ': 'DESIGN, CODE & BRANDING',
  'НАПРЯМУЮ, БЕЗ МЕНЕДЖЕРОВ': 'DIRECTLY, NO MIDDLEMEN',
  'РАБОТЫ': 'WORKS',
  'И СРОКИ': 'PRICING',
  'СТАТЬИ': 'ARTICLES',
  'ПЛОЩАДКИ': 'PLATFORMS',
  'Конфиденциальность': 'Privacy',
  'Условия': 'Terms',
  'Оферта': 'Offer',
  'Звук: Выкл': 'Sound: Off',
  'Звук: Вкл': 'Sound: On',
  'Хорошо': 'Accept',
  'БЛОГ': 'BLOG',
  'ЖУРНАЛ И ЗАМЕТКИ': 'JOURNAL & NOTES',
  'Об авторе': 'About the author',
  'Читать разбор →': 'Read guide →',
  '← Все статьи': '← All articles',
  'Все статьи': 'All articles',
  'Коротко': 'In short',
  'Читать разбор': 'Read guide',
  'Короткий ответ (TL;DR)': 'Quick answer (TL;DR)',
  'Содержание': 'Table of contents',
  'Автор разбора': 'Written by',
  'Обсудить задачу в Telegram ↗': 'Discuss on Telegram ↗',
  'Читать дальше': 'Read next',
  'Весь блог →': 'All posts →',
  'Открыть →': 'Read →',
  'Сайты и код': 'Web & Code',
  'Сметы и запуск': 'Budgets & Launch',
  'Нужен расчёт под ваш проект?': 'Need a quote for your project?',
  'Пришлите задачу в Telegram, оценю сроки и бюджет за 15 минут':
    'Send your brief on Telegram for a 15-minute scope and budget estimate',
  'Написать в Telegram ↗': 'Message on Telegram ↗',
  'Меню': 'Menu',
  'Закрыть': 'Close',
  'Папки портфолио': 'Portfolio folders',
  'Лендинги и сайты': 'Landing Pages & Websites',
  'Логотип и стиль': 'Logo & Brand Style',
  'Калькулятор сроков на главной ↓': 'Project estimator on home ↓',
  'Калькулятор': 'Estimator',
  '← Назад': '← Back',
  'Услуги и тарифы': 'Services & Pricing',
  'Инфографика': 'Infographics',
  'Обсудить проект в Telegram ↗': 'Discuss on Telegram ↗',
  'Самозанятый · НПД': 'Independent Studio',

  // Hero
  'БЫСТРО,': 'FAST,',
  'КРАСИВО,': 'SHARP,',
  'Красиво,': 'Sharp,',
  'ПРОДАЖНО': 'CONVERTS',
  'ПРОДАЖНО.': 'CONVERTS.',
  'продажно': 'converts',
  'ТРИ': 'THREE',
  'Три': 'Three',
  'ИЗ': 'OF',
  'из': 'of',
  'ТРЁХ': 'THREE',
  'трёх': 'three',
  'Разработка сайтов и дизайн интерфейсов от bypetrov.':
    'Web development and interface design by bypetrov.',
  'Один человек вместо агентства: дизайн в Figma и чистый код НАПРЯМУЮ в одних руках.':
    'One person instead of an agency: Figma design and clean production code directly in one pair of hands.',
  'Один человек вместо трёх подрядчиков.': 'One designer-developer instead of three contractors.',
  'Дизайн, код и лого в одних руках.': 'Design, clean code, and branding in one pair of hands.',
  'Сайт сразу работает на заявки.': 'A site built to convert from day one.',
  'Смотреть работы': 'View work',
  'Смотреть работы ↓': 'View work ↓',
  'Обсудить ↗': 'Discuss ↗',

  // Portfolio Section & Showcase
  'Избранные кейсы и папки по направлениям.': 'Featured case studies and category folders.',
  'Кликни по папке, откроется раздел.': 'Click any folder to open the full category.',
  'Дизайн в Figma, чистый код без конструкторов, 100/100 PageSpeed.':
    'Figma design, clean custom code without builders, 100/100 PageSpeed.',
  'Многостраничный сайт студии архитектуры и интерьеров в Казани.':
    'Multi-page website for an architecture and interior design studio.',
  'Интернет-магазин купальников: фильтры по цвету и цене, избранное и оплата «Долями».':
    'Swimwear online store: price & color filters, wishlist, and split installment checkout.',
  'Магазин уходовой косметики с корзиной в один клик и двуязычной витриной RU/EN.':
    'Skincare online store with one-click cart flow and bilingual RU/EN storefront.',
  'Кейс ↗': 'Case ↗',
  'Наведи на папку или кликай сразу: откроется страница раздела.':
    'Hover a folder or click straight in to open the full category.',
  'ФОКУС': 'FOCUS',
  'DЮПЛЕКС': 'DUPLEX',
  'ЗНАКИ И': 'MARKS &',
  'АЙДЕНТИКА': 'IDENTITY',
  'ЧИСТАЯ': 'PURE',
  'ГЕОМЕТРИЯ': 'GEOMETRY',
  'ОТ ЭСКИЗА': 'FROM SKETCH',
  'ДО ГАЙДА': 'TO GUIDE',
  'УЗНАВАЕМЫЕ': 'MEMORABLE',
  'БРЕНДЫ': 'BRANDS',
  'работ': 'works',
  'работы': 'works',
  'работа': 'work',
  'Смотреть все сайты': 'All websites',
  'Смотреть все логотипы': 'All logos',
  'Логотипы и айдентика': 'Logos & Brand Identity',
  'Открыть галерею': 'Open gallery',
  'Открыть': 'Open',
  'Все папки': 'All folders',

  // Editorial Sentence Builder (ServicesSection)
  'Мне нужен': 'I need',
  'Telegram-бот / Mini App': 'Telegram bot / Mini App',
  'Мобильное приложение': 'Mobile app',
  'SEO-оптимизация': 'SEO growth',
  'и запустить проект нужно': 'and I want to launch',
  'в спокойном темпе': 'at a steady pace',
  'срочно (×1.3)': 'urgent (×1.3)',
  'Обсудить в Telegram': 'Discuss on Telegram',
  'Сайты и магазины': 'Websites & Stores',
  'Telegram-боты и Mini Apps': 'Telegram Bots & Mini Apps',
  'Мобильные приложения': 'Mobile Apps',
  'SEO-продвижение': 'SEO Growth',
  'Креативы и соцсети': 'Creatives & Social',
  'Дизайн · инфографика · логотипы': 'Design & Branding',
  'Инфографика для маркетплейсов · дизайн соцсетей': 'Marketplace Infographics',
  'Графический дизайн · инфографика · логотипы': 'Graphic Design & Logos',
  'Графический дизайн · креативы · инфографика': 'Graphic Design & Ads',
  'Авито': 'Avito',

  // Process Section (Swiss Poster Cards)
  '01 / ЗАДАЧА': '01 / BRIEF',
  '15 МИНУТ': '15 MIN',
  'Присылаете задачу': 'Send your brief',
  'Пишете пару строк или голосовое в Telegram: что за проект, какие цели и есть ли референсы. Через 15 минут присылаю понятный план работ, точный срок и фиксированную цену без скрытых доплат и часовых созвонов.':
    'Drop a few lines or a voice note in Telegram: what you are building, your goals, and any references. Within 15 minutes I reply with a clear roadmap, exact timeline, and fixed quote — no hidden fees or hour-long calls.',
  '02 / ДИЗАЙН': '02 / DESIGN',
  '2–5 ДНЕЙ': '2–5 DAYS',
  'Собираю структуру смыслов и рисую готовый дизайн в Figma сразу с живой типографикой, цветами и акцентами под вашу нишу. Показываю десктоп и мобильную версию, спокойно вносим правки до полного согласования.':
    'I structure the messaging and craft the full design in Figma with real typography, colors, and hierarchy tailored to your niche. You review both desktop and mobile screens, and we refine calmly until every detail clicks.',
  '03 / РАЗРАБОТКА': '03 / BUILD',
  '3–10 ДНЕЙ': '3–10 DAYS',
  '04 / РЕЛИЗ': '04 / LAUNCH',
  '1 ДЕНЬ': '1 DAY',
  'Переношу готовый сайт на ваш домен, настраиваю SSL-сертификат, Яндекс.Метрику и мгновенные заявки в Telegram. Выдаю официальный чек самозанятого и передаю все исходники: сайт остаётся вашим навсегда, без ежемесячной аренды.':
    'I deploy to your domain, configure SSL, analytics, and instant Telegram lead notifications. You receive an official invoice and 100% of the source files — your site stays yours forever with zero monthly lock-in.',
  'Ответ и смета за 15 мин': 'Quote & plan in 15 min',
  'Фиксированная цена': 'Fixed transparent price',
  'Без лишних созвонов': 'Zero pointless calls',
  'Уникальный макет без шаблонов': 'Custom design, zero templates',
  'Десктоп + мобильная версия': 'Desktop + mobile layouts',
  'Спокойные итерации правок': 'Calm, focused revisions',
  'Чистый код вместо конструкторов': 'Clean code, zero site builders',
  'Плавные GPU-анимации': 'Silky GPU motion',
  'Оплата, формы и базовое SEO': 'Payments, forms & core SEO',
  'Привязка домена и SSL': 'Domain & SSL deployment',
  'Заявки напрямую в Telegram': 'Instant Telegram leads',
  'Официальный чек и исходники': 'Official invoice & full sources',

  // Reviews Section (Variant 4 Split)
  'Все отзывы с различных площадок. Только подтверждённые.':
    'Verified client reviews gathered across platforms.',
  'Все': 'All',
  'Telegram и приложения': 'Telegram & Apps',
  'Маркетплейсы и SMM': 'Marketplaces & SMM',
  'Показать ещё': 'Show more',

  // Reviews Authors & Texts (All 36)
  'Дмитрий Соколов': 'Dmitry Sokolov',
  '«Заказывал интернет-магазин цветов на коде, до этого мучились с конструктором. Влад собрал каталог, корзину и оплату по СБП, заявки сразу падают в телеграм. С телефона открывается моментально, клиенты перестали отваливаться на оформлении. Респект.»':
    '"Ordered a custom-coded flower store after struggling with a sluggish site builder. Vlad built the catalog, cart, and instant checkout with orders routed straight to Telegram. Loads instantly on mobile and checkout drop-offs disappeared."',
  'Елена Морозова': 'Elena Morozova',
  '«Делали логотип для студии пилатеса. Понравилось что не пришлось объяснять по сто раз, Влад прислал 3 варианта и один сразу попал в точку. Исходники в векторе скинул, уже напечатали на бутылках и вывеске, всё чётко читается)»':
    '"We designed a logo for our pilates studio. Loved that I did not have to explain things ten times — Vlad sent 3 concepts and the first one nailed it. Vector files delivered, already printed on bottles and storefront signage."',
  'Илья Громов': 'Ilya Gromov',
  '«Заказывали Mini App в Telegram для записи на детейлинг: выбор услуги, свободные окна и оплата прямо внутри телеги без перехода на сторонние сайты. Влад сдал за 8 дней, клиенты реально стали записываться чаще, потому что не надо вводить телефон по три раза.»':
    '"Commissioned a Telegram Mini App for detailing bookings: service picker, live time slots, and in-app payment without leaving Telegram. Vlad shipped it in 8 days and bookings jumped immediately."',
  'Олег Тарасов': 'Oleg Tarasov',
  '«Собирали приложение для сети кофеен с картой лояльности и предзаказом к времени. Влад сначала нарисовал кликабельный прототип, потом довёл до релиза на iOS и Android без тормозов. Отдельный плюс — не пропадал и всегда отвечал по делу.»':
    '"Built a mobile app for our coffee shop chain with a loyalty card and scheduled pre-orders. Vlad started with a clickable prototype and shipped smoothly to iOS and Android. Super responsive and straight to the point."',
  'Светлана Крылова': 'Svetlana Krylova',
  '«Пришли с сайтом, который вообще не находился в Яндексе по нашему городу. Влад вычистил дубли, пересобрал структуру посадочных, настроил микроразметку и ускорил загрузку. Через полтора месяца пошли первые заявки из органики без вложений в Директ.»':
    '"Came in with a site invisible in local search. Vlad cleaned up duplicate pages, restructured landing pages, wired Schema.org markup, and boosted speed. Within six weeks organic leads started coming in without paid ads."',
  'Артур Альфизович': 'Artur Alfizovich',
  '«Попросил сделать инфографику для своих услуг — репетитор по информатике, результат превзошёл мои ожидания. Все правки выполнялись сразу. Также Влад помогал мне с идеями, придумал мне даже один слайд, приложу в фото) Советую»':
    '"Asked for infographics for my computer science tutoring services — the result exceeded expectations. Every revision was done right away, and Vlad even pitched ideas for an extra slide. Highly recommend."',
  'Юрий Клюев': 'Yury Klyuev',
  '«Какой же ты гений визуала, это просто пушка, это просто бомба. Спасибо за упаковку ВК, Рутуба, постов. Всё сочно, стильно, в тему, рвём конкурентов. Продолжаем работу. Круто, что тебя встретил, спасибо, что всё сделал без гемора и понял меня, что я хотел 🙂👊🤝💪 Рекомендую всем!»':
    '"Absolute visual genius — pure fire. Thanks for packaging our social channels and posts. Everything is sharp, cohesive, and stands out from competitors. Zero friction, nailed the brief on the first try. Highly recommend!"',
  'Никита': 'Nikita',
  '«Парень может в дизайне 👍🏽 Всё быстро и профессионально.»':
    '"This guy really knows design. Fast, clean, and professional."',
  'Юлия': 'Yulia',
  '«Прекрасная работа, терпелив, вежлив, выполняет всё в срок. Работа прекрасная, сделал именно то, что и хотели. Однозначно профессионал своего дела 👌 Сразу всё рассчитал, скинул свои работы, сроки — рекомендую.»':
    '"Wonderful work — patient, polite, and right on schedule. Delivered exactly what we had in mind. Quoted upfront with portfolio samples and clear deadlines. Strongly recommend."',
  'Галина Кондратьева': 'Galina Kondratyeva',
  '«Владислав отличный специалист, профессионал своего дела. Мы с ним согласовали все мои пожелания по оформлению и дизайну визиток. Он всё понял с первого раза и внёс свои предложения, за что я ему благодарна. Владислав сделал всё быстро и отлично. Мне всё очень понравилось. Спасибо, Владислав, Вам за скорость, креативность, профессионализм. Рекомендую Владислава всем как специалиста своего дела. Владислав, Вы супер!!!»':
    '"Vladislav is a true professional. We aligned on all my print and business card preferences, he understood everything on the first try and even suggested improvements. Fast, creative, and top quality."',
  'Владимир': 'Vladimir',
  '«Отличная работа! Из всех, кому я писал, данный специалист ответил более дружелюбно и понятно)»':
    '"Great job! Out of everyone I reached out to, Vlad replied the most clearly and helpfully."',
  'Игорь Белов': 'Igor Belov',
  '«Второй раз обращаюсь, сначала делали логотип, теперь лендинг под детейлинг. За 9 дней запустили на моём домене, подключили метрику и формы. Выглядит реально дороже конкурентов по городу, окупился с первых двух машин.»':
    '"Second time working together — first a logo, now a landing page for my detailing studio. Launched on my domain in 9 days with analytics and lead forms. Looks leagues above local competitors and paid for itself in two bookings."',
  'Грузоперевозки по всей России 24': 'Logistics 24',
  '«Очень понравился подход к делу, видно руку профессионала сразу, буду обращаться ещё и рекомендовать!»':
    '"Loved the workflow — you can tell right away he is a pro. Will definitely come back and recommend."',
  'Анна Вадимовна': 'Anna Vadimovna',
  '«Всё быстро, ясно и по делу. Прислушался к пожеланиям и крайне корректно дошёл до нужного результата. Я в восторге. Обращалась к огромному количеству исполнителей, было отказано. Владислав, Вы мастер своего дела) Желаю больших успехов!»':
    '"Fast, clear, and straight to the point. Listened carefully to every note and delivered the exact result I needed after dozens of others turned the task down. A true craftsman."',
  'Ксения Власова': 'Ksenia Vlasova',
  '«Заказывала рич-контент на Озон для линейки косметики. Модерацию прошли с первого раза, на телефоне блоки не едут и текст крупный, всё читается. Конверсия в корзину подросла примерно на треть за две недели, будем ещё 4 артикула делать.»':
    '"Ordered Rich Content for our cosmetics line on Ozon. Passed moderation on the first try, reads effortlessly on mobile, and add-to-cart conversion jumped by nearly a third in two weeks. Ordering 4 more SKUs."',
  'Светлана': 'Svetlana',
  '«Отличный дизайнер! Учёл все мои пожелания, сделал заказ очень быстро 👌 Понял меня с первого раза 👍🤩 Всегда на связи! Недорого, качественно, советую однозначно‼️ Спасибо, Влад 🔥 Вы мастер своего дела! Буду сотрудничать с вами ещё 👌»':
    '"Awesome designer! Captured every detail, delivered super fast, always responsive. Great value and quality — will definitely work together again!"',
  'Патрик': 'Patrick',
  '«Я заказал афишу для вечеринки в ночном клубе. Всё было сделано быстро и именно так, как я хотел. Влад общался со мной и был вежлив. Просто лучший в своём деле. Он также быстро отвечает. Я полностью рекомендую его.»':
    '"Ordered a poster for a nightclub event. Done quickly and exactly how I envisioned it. Polite, fast replies, simply the best at what he does. Fully recommend."',
  'Роман Киселёв': 'Roman Kiselev',
  '«Нужен был быстрый сайт для аренды апартаментов без ежемесячной платы за тильду. Сделали дизайн в фигме, сверстали чисто, всё летает. Правки по мелочи Влад вносил в тот же день, без пропаданий.»':
    '"Needed a fast apartment rental site without monthly site-builder fees. Designed in Figma, coded cleanly, flies on every device. Small tweaks were handled the same day."',
  'Артур Янг': 'Artur Young',
  '«Заказывал оформление для ВК и Ютуба, итоговая работа очень порадовала. Из преимуществ и того, что мне понравилось, хочу выделить: вежливость админа, быстрые сроки выполнения работы, возможность вносить корректировки и правки в работу. От себя рекомендую 💚»':
    '"Ordered channel branding for VK and YouTube and loved the final look. Polite communication, fast turnaround, and smooth revisions. Recommend!"',
  'Анастасия Фролова': 'Anastasia Frolova',
  '«Влад, спасибо тебе большое за работу! Знаю, что со мной работать непросто. Но ты справился 😅 каждый раз переделывая и идя мне навстречу! Спасибо ещё раз 🙏»':
    '"Vlad, thank you so much! I know I can be picky, and you handled every iteration patiently and met me halfway every time. Huge thanks!"',
  'Марина Громова': 'Marina Gromova',
  '«Брала пакет креативов для рекламы в тг и обложки для рилс. Зашло отлично, цена клика упала с 48 до 29 рублей. Без воды и долгих созвонов, просто списались в телеграме и через 2 дня всё было готово.»':
    '"Ordered a pack of Telegram ad creatives and Reels covers. Performed great — cost per click dropped by ~40%. Zero fluff or long calls, delivered in 2 days."',
  'Евгений Клюшкин': 'Evgeny Klyushkin',
  '«10/10, сделал всё быстро, качественно!!! Надёжный человек 👍»':
    '"10/10, fast and high quality! Super reliable."',
  'Женя Ивченко': 'Zhenya Ivchenko',
  '«Всё круто!!! Мастер своего дела!!! Работой довольны на 100%.»':
    '"Everything is awesome! True master of his craft — 100% happy with the result."',
  'Алексей Ковалёв': 'Alexey Kovalev',
  '«Нормальный адекватный дизайнер. Сделал знак для автосервиса за 4 дня, сразу показал как будет смотреться на форме мастеров и на наклейках. Отдал все форматы, в типографии ничего переделывать не пришлось.»':
    '"Solid, grounded designer. Created a mark for our auto shop in 4 days with mockups on uniforms and decals. Delivered every print format ready for press."',
  'Сергей Лапин': 'Sergey Lapin',
  '«Сделали всё достаточно быстро, очень понравилась работа, всем советую)»':
    '"Delivered quickly and loved the result — recommend to everyone."',
  'Оксана Ильючик': 'Oksana Ilyuchik',
  '«Благодарю Владислава, в короткие сроки сделал классный баннер для моей странички) Осталась очень довольна, большое спасибо, успехов 👍»':
    '"Thank you Vladislav for crafting a great banner on a tight deadline. Very happy with the result!"',
  'Ольга Савина': 'Olga Savina',
  '«Делали сайт для частной клиники с записью и прайсом. Очень переживала что будет сложно потом менять цены, но Влад сделал простую админку, разобралась за 5 минут. Красиво, спокойно и без колхоза.»':
    '"Built a website for our private clinic with booking and pricing. I worried updating prices would be hard, but Vlad built a super clean admin panel I learned in 5 minutes. Calm, modern, and refined."',
  'Пётр Нестеров': 'Pyotr Nesterov',
  '«Купил уже второй раз оформление для группы, всё сделал быстро и качественно. Советую этого дизайнера!»':
    '"Second time ordering channel branding — fast and high quality again. Recommend!"',
  'Данил Пилипенко': 'Danil Pilipenko',
  '«Заказываю работу уже не в первый раз, и что же могу сказать? Работу сделал быстро. Я думал, что будет подольше, но всё же он молодец, ведь справился буквально за сутки. Что же насчёт работы? Она вышла просто идеальная, цена низкая, качество на высоте. За это ему респект. Мы быстро разобрали все мои пожелания, а после он приступил к работе. Мои идеи дополнил своими, после чего работа вышла в разы лучше. Качество, скорость, отзывчивость — всё на высоте, рекомендую.»':
    '"Repeat client here — expected it to take much longer, yet Vlad delivered in a single day. Sharp execution, fair pricing, and he elevated my initial ideas with his own. Quality, speed, and communication are all top-notch."',
  'Тимур Хасанов': 'Timur Khasanov',
  '«Постоянно берём у Влада карточки и рич под ВБ и Озон. Главное что он сам смотрит выдачу конкурентов и предлагает что вынести на первый слайд, а не просто лепит текст поверх фото. Сотрудничаем дальше.»':
    '"We regularly order marketplace cards and Rich Content from Vlad. He actually audits competitor listings and suggests what to highlight on slide one instead of just slapping text on photos."',
  'Владислав Житов': 'Vladislav Zhitov',
  '«Сделал работу качественно, учитывая каждую погрешность)»':
    '"High-quality work with attention to every tiny detail."',
  'Матвей Гуськов': 'Matvey Guskov',
  '«Сделал пушку и довольно быстро, за такие деньги это лучший дизайн! Если есть деньги, то советую заказать, очень топовый дизайнер.»':
    '"Absolute banger and super fast — best design quality at this price point. Top-tier designer."',
  'Дарья Егорова': 'Darya Egorova',
  '«Спасибо за фирменный стиль для кофейни! Подобрали шрифты, цвета, стаканчики и меню в одном стиле. Гости реально фоткают стаканы в сторис, ради этого всё и затевали)»':
    '"Thank you for our coffee shop brand identity! Typography, colors, cups, and menus all feel cohesive. Guests genuinely post our cups on Stories — exactly what we wanted."',
  'Денис Орлов': 'Denis Orlov',
  '«Заказывал сайт-каталог для строительных материалов. Всё чётко по срокам, подключили оплату через ЮKassa и уведомления менеджерам. Работает быстро даже на слабом мобильном интернете.»':
    '"Ordered a product catalog website for building materials. Right on schedule, integrated online checkout and manager alerts. Loads fast even on slow mobile connections."',
  'Наталья Кузнецова': 'Natalia Kuznetsova',
  '«Оформили группу ВК и баннеры под запуск курса. Всё аккуратно, в едином стиле, без кислотных цветов. Правки учли быстро, работой полностью довольна.»':
    '"Designed our social channel and launch banners for an online course. Clean, cohesive, zero garish colors. Revisions handled fast — completely satisfied."',
  'Роман Белов': 'Roman Belov',
  '«Нужен был бот-каталог для оптового склада с выгрузкой остатков из таблицы и мгновенным счётом клиенту. Всё работает стабильно уже второй месяц, менеджеры перестали тратить полдня на ручные ответы в личке.»':
    '"Needed a wholesale catalog bot synced with inventory sheets and instant invoicing. Running rock-solid for two months now, saving our sales managers half a day of manual replies."',

  // FAQ Section (Open SEO Matrix — 8 Questions & Answers)
  'Коротко и по делу перед стартом.': 'Clear answers before we start.',
  'Чем разработка сайта на чистом коде лучше конструкторов вроде Tilda?':
    'Why is a custom-coded website better than builders like Tilda or Wix?',
  'Сайт на чистом коде (Astro, React, Next.js) открывается за доли секунды даже на слабом мобильном интернете, лучше ранжируется в Яндексе и Google и не требует ежемесячной абонентской платы за конструктор. Вы один раз оплачиваете разработку и полностью владеете кодом и доменом.':
    'A custom-coded site (Astro, React, Next.js) loads in milliseconds even on slow mobile networks, ranks higher in Google and Yandex, and carries zero monthly builder fees. You pay once and own 100% of the code and domain.',
  'Сколько стоит разработка и как проходит оплата для ИП, ООО и физлиц?':
    'How much does it cost and how does payment work for individuals and companies?',
  'Точную стоимость и срок называю в Telegram за 15 минут: лендинги и сайты под ключ от 15 000 ₽, интернет-магазины от 35 000 ₽, логотипы от 4 990 ₽. Работаю официально как самозанятый (НПД), выдаю электронный чек из «Мой налог» для бухгалтерии ИП и ООО. Стандартная схема оплаты: 50% на старте и 50% перед переносом готового проекта на ваш домен.':
    'I send an exact quote and timeline in Telegram within 15 minutes: turnkey websites from ₽15,000, online stores from ₽35,000, logos from ₽4,990. Official invoicing is included for both individuals and businesses. Standard split: 50% upfront and 50% before deploying to your domain.',
  'Можно ли подключить онлайн-оплату (ЮKassa, Т-Банк, СБП), корзину и заявки в Telegram?':
    'Can you integrate online checkout, a shopping cart, and Telegram lead notifications?',
  'Да. Для интернет-магазинов и сервисов настраиваю каталог, корзину, личный кабинет, админ-панель и официальный эквайринг (ЮKassa, Т-Банк, СБП) с чеками по 54-ФЗ. Все заявки с форм и новые заказы мгновенно приходят в ваш рабочий Telegram.':
    'Yes. For online stores and services I build catalogs, carts, user accounts, admin panels, and official online checkout with automated receipts. Every form submission and order arrives instantly in your Telegram.',
  'Делаете ли вы Telegram-ботов, Mini Apps и мобильные приложения под iOS и Android?':
    'Do you build Telegram bots, Mini Apps, and iOS / Android mobile apps?',
  'Да, разрабатываю Telegram-ботов и полноценные Telegram Mini Apps с каталогом, записью и оплатой прямо внутри мессенджера (от 15 000 ₽), а также мобильные приложения под iOS и Android от кликабельного прототипа в Figma до публикации в сторах.':
    'Yes — I build Telegram bots and full Telegram Mini Apps with catalogs, booking, and in-app checkout (from ₽15,000), as well as iOS and Android apps from interactive Figma prototypes to App Store & Google Play release.',
  'Входит ли SEO-оптимизация в разработку или можно заказать продвижение отдельно?':
    'Is SEO included in web development, or can I order SEO growth separately?',
  'Базовая техническая SEO-оптимизация (чистый семантический HTML, микроразметка Schema.org, sitemap, мета-теги, скорость 95+ в PageSpeed и Яндекс.Метрика) уже входит в каждый сайт. Отдельно делаю глубокое SEO-продвижение под Яндекс и Google: аудит, сбор семантики и вывод коммерческих страниц в топ.':
    'Core technical SEO (semantic HTML, Schema.org structured data, sitemap, meta tags, 95+ PageSpeed, and analytics) is included in every build. Full SEO growth campaigns — audits, keyword architecture, and organic ranking — are also available separately.',
  'Что нужно от меня на старте, если нет готового ТЗ и текстов?':
    'What do I need to get started if I have no brief or copy yet?',
  'Готовое техническое задание не нужно. Достаточно написать или записать голосовое в Telegram: чем занимается бизнес, какие цели у проекта и пара сайтов, которые нравятся визуально. Структуру экранов, прототип и продающие тексты помогу собрать сам.':
    'No formal spec needed. Just send a quick message or voice note in Telegram about your business, goals, and 1–2 sites you like visually. I will help shape the page structure, prototype, and copy.',
  'Отдаёте ли вы все исходники: Figma, векторные логотипы и исходный код?':
    'Do you hand over all source files: Figma, vector logos, and source code?',
  'Да, передаю 100% исходников без привязки ко мне: макет в Figma, логотипы в векторе (SVG, AI, PDF, PNG) и весь исходный код сайта через GitHub или архив. Сайт и айдентика остаются в вашей полной собственности навсегда.':
    'Yes — 100% of source files are yours with zero lock-in: Figma designs, vector logos (SVG, AI, PDF, PNG), and the complete codebase via GitHub or archive. Everything stays in your ownership permanently.',
  'Оформляете ли карточки для Wildberries и Ozon, Rich-контент и айдентику?':
    'Do you design marketplace cards, Rich Content, and brand identity?',
  'Да. Делаю инфографику для карточек WB и Ozon (от 1 500 ₽ за слайд), модульный Rich-контент, логотипы с гайдлайном и визуал для соцсетей: всё в едином стиле, чтобы продукт выделялся в выдаче и повышал CTR.':
    'Yes. I craft high-CTR marketplace product cards (from ₽1,500/slide), modular Rich Content, logos with brand guidelines, and social media visuals — all cohesive so your product stands out and converts.',

  // Contact Section (#telegram)
  'СВЯЗЬ НАПРЯМУЮ · БЕЗ МЕНЕДЖЕРОВ': 'DIRECT LINE · NO ACCOUNT MANAGERS',
  'Есть задача?': 'Got a project?',
  'Обсудим проект': "Let's talk",
  'Напиши напрямую в Telegram или оставь короткую заявку справа. Отвечаю ЛИЧНО в течение дня, без брифов на 40 вопросов.':
    'Message me directly on Telegram or leave a quick note on the right. I reply personally the same day — no 40-question briefs.',
  'Telegram напрямую': 'Direct Telegram',
  'Открыть чат ↗': 'Open chat ↗',
  'Скопировать': 'Copy',
  'Удобнее с телефона?': 'Prefer texting on your phone?',
  'Наведите камеру на QR-код, чтобы сразу открыть чат с @vladpetroov.':
    'Scan the QR code with your camera to open @vladpetroov directly.',
  'Отвечу в удобный канал': 'I reply in your preferred channel',
  'Лендинг / сайт': 'Landing / Website',
  'WB и Ozon': 'Marketplace Cards',
  'Имя *': 'Name *',
  'Telegram или телефон *': 'Telegram or phone *',
  'Коротко о задаче': 'Briefly about your project',
  'Нажимая кнопку, вы соглашаетесь с': 'By submitting, you agree to the',
  'политикой конфиденциальности': 'Privacy Policy',
  'Отправить заявку →': 'Send request →',

  // Footer (Salt & Pepper style)
  'СВЯЗАТЬСЯ:': 'CONTACT:',
  'ПРОЕКТИРУЮ И СОБИРАЮ САЙТЫ,': 'DESIGNING & BUILDING WEBSITES,',
  'АЙДЕНТИКУ И КАРТОЧКИ WB / OZON': 'BRAND IDENTITY & MARKETPLACE CARDS',
  'Кейсы': 'Cases',
  'ФОКУС / DЮПЛЕКС': 'FOCUS / DUPLEX',
  'И ЧЕК': 'ESTIMATOR',
  'Отзывы': 'Reviews',
  'АВИТО': 'VERIFIED',
  'Процесс': 'Process',
  'КАК ИДЁМ': 'WORKFLOW',
  'Соглашение': 'Terms',

  // Cookie Banner
  'Используем файлы cookie и Яндекс.Метрику, чтобы сайт работал быстро и точно.':
    'We use cookies and analytics to keep the site fast and reliable.',
  'Политика': 'Privacy',
  'Принять': 'Accept',

  // Folders
  'Сайты на коде': 'Coded Websites',
  'Figma + Чистый код': 'Figma + Clean Code',
  'Сайты под ключ от прототипа и дизайна в Figma до быстрой адаптивной вёрстки и запуска.':
    'Turnkey websites from Figma prototypes to fast responsive code and launch.',
  'Логотипы': 'Logos',
  'Айдентика & Знаки': 'Identity & Marks',
  'Запоминающиеся логотипы, шрифтовые знаки и базовая визуальная айдентика для брендов.':
    'Memorable logos, wordmarks, and core visual identity for brands.',
  'Инфографика карточек': 'Marketplace Cards',
  'Продающие карточки товаров для маркетплейсов с акцентом на CTR и конверсию в заказ.':
    'High-CTR marketplace product cards designed to drive clicks and orders.',
  'Rich-контент': 'Rich Content',
  'Лендинги внутри карточки': 'In-Card Landing Pages',
  'Визуальные блоки расширенного описания товара, которые закрывают возражения покупателя.':
    'Visual story blocks inside product pages that close buyer objections.',
  'Креативы & SMM': 'Creatives & SMM',
  'Креативы': 'Creatives',
  'Реклама & Соцсети': 'Ads & Social Media',
  'Баннеры, обложки YouTube, упаковка Telegram и ВКонтакте для таргета и органики.':
    'Ad banners, YouTube thumbnails, and Telegram / social media branding.',

  // Three of Three Strip
  'ТРИ ИЗ ТРЁХ': 'THREE OF THREE',
  'Обычно на рынке говорят «выбери любые два», ага... Тут работают все три сразу. Попробуй выключить)':
    'Most agencies say "pick any two." Here you get all three at once. Try turning one off)',
  'КРАСИВО': 'SHARP',
  'БЫСТРО': 'FAST',
  'ВКЛ': 'ON',

  // Services Heading & Cards
  'СОБЕРИ ЗАДАЧУ,': 'BUILD YOUR SCOPE,',
  'А Я ПОСЧИТАЮ': "I'LL ESTIMATE",
  'СРОКИ': 'TIMELINE',
  'Отметь нужные пункты: внутри сразу видно состав работ, а чек сам соберёт текст для Telegram.':
    'Pick what you need: each item expands with deliverables, and the receipt builds your Telegram brief.',

  'Сайты под ключ': 'Turnkey Websites',
  'Сайт под ключ': 'Turnkey Website',
  'Делаю лендинги, сайты и интернет-магазины под ключ: от макета в Figma до быстрого кода, оплаты и админки. Без тормозных конструкторов.':
    'End-to-end landing pages, sites, and online stores: Figma design, clean code, payments, and admin panels. No sluggish builders.',
  'Figma + Код': 'Figma + Code',
  'Продуманная структура, каталог, корзина и живые тексты без воды':
    'Clear structure, product catalog, cart, and sharp copy',
  'Дизайн в Figma с нуля, без чужих шаблонов': 'Custom Figma design from scratch, zero templates',
  'Чистый код, админ-панель, личный кабинет и адаптив под любой экран':
    'Clean code, admin panel, user account, and responsive UI',
  'Онлайн-оплата (ЮKassa, Т-Банк, СБП), заявки в Telegram, домен и SEO':
    'Online payments, Telegram leads, domain setup, and core SEO',

  'Логотип и айдентика': 'Logo & Identity',
  'Логотип': 'Logo',
  'Нарисую знак, за который не стыдно ни в мелкой аватарке, ни на вывеске. Отдам все исходники в векторе.':
    'A mark that works as a tiny avatar and on a storefront sign. Delivered with full vector source files.',
  '3-5 дней': '3-5 days',
  '2-3 разных направления на выбор': '2-3 distinct visual directions to choose from',
  'Исходники в SVG, PDF и PNG на прозрачном фоне': 'Vector SVG, PDF, and transparent PNG sources',
  'Рабочая пара шрифтов и фирменные цвета': 'Curated font pairing and brand color palette',
  'Короткий гайд, как всем этим пользоваться': 'Concise brand usage mini-guide',

  'Карточки WB / Ozon': 'Marketplace Cards',
  'Соберу карточку так, чтобы на неё реально тыкали в выдаче, а не пролистывали мимо конкурентов.':
    'Product cards engineered to earn clicks in crowded search feeds instead of getting scrolled past.',
  '2-4 дня': '2-4 days',
  'Маркетплейсы': 'Marketplaces',
  'Разбор выдачи: смотрим, чем давят конкуренты': 'Search feed audit: spotting competitor angles',
  'Цепляющий первый слайд под клик (CTR)': 'High-CTR hero slide built to win the click',
  'Понятные следующие слайды про плюсы товара': 'Clear follow-up slides highlighting product value',
  'Готовые картинки точно под требования WB и Ozon': 'Export-ready assets sized to marketplace specs',

  'Длинная визуальная история внутри карточки товара: показываю детали крупно, чтобы дожать сомневающегося покупателя.':
    'A visual product story inside the listing: close-up details that turn hesitant browsers into buyers.',
  'Логика и раскадровка всех блоков сверху вниз': 'Top-to-bottom narrative and block storyboard',
  'Крупная графика, аккуратная ретушь и акценты': 'Bold visuals, clean retouching, and clear callouts',
  'Удобное чтение с телефона в приложении': 'Designed for effortless mobile reading',
  'Нарезка готовых модулей под загрузку': 'Sliced upload-ready modules',

  'Упакую Telegram, ВК или YouTube, чтобы канал выглядел как живой бренд, а не как паблик из 2015-го.':
    'Packaging for Telegram, YouTube, and socials so your channel looks like a real brand, not a 2015 template.',
  'Соцсети & Реклама': 'Social & Ads',
  'Шапка, аватар и обложки в одном характере': 'Banners, avatar, and covers in one cohesive style',
  'Шаблоны постов и кликабельные превью YouTube': 'Post templates and clickable YouTube thumbnails',
  'Баннеры под рекламу (статика и простая анимация)': 'Ad banners (static and lightweight motion)',
  'Исходники в Figma, чтобы можно было менять тексты самому': 'Editable Figma source files for quick text swaps',

  'Горит, нужно вчера (в приоритете)': 'Urgent, needed yesterday (priority)',

  // Receipt
  'САМОЗАНЯТЫЙ · НПД · ОФИЦИАЛЬНЫЙ ЧЕК': 'INDEPENDENT STUDIO · OFFICIAL INVOICE',
  'Ориентир срока:': 'Estimated timeline:',
  'Стоимость:': 'Pricing:',
  'от 15 000 ₽': 'from ₽15,000',
  'от 4 990 ₽': 'from ₽4,990',
  'от 1 500 ₽ / слайд': 'from ₽1,500 / slide',
  'от 600 ₽ / блок': 'from ₽600 / block',
  'от 1 490 ₽': 'from ₽1,490',
  'от 15 000 ₽ · от 7 дней': 'from ₽15,000 · 7+ days',
  'Тарифы: лендинги и сайты →': 'Pricing: landing pages & websites →',
  'Тарифы: интернет-магазины →': 'Pricing: online stores →',
  'Тарифы: инфографика WB и Ozon →': 'Pricing: WB & Ozon infographics →',
  'Тарифы: логотипы и айдентика →': 'Pricing: logos & brand identity →',
  'Назову точную сумму в Telegram за 15 минут.': "I'll reply with an exact quote in Telegram within 15 min.",
  'Отправить чек в Telegram': 'Send brief to Telegram',
  '7-12 дней': '7-12 days',

  // Reviews Section
  'ЧТО ПИШУТ ЛЮДИ,': 'WHAT CLIENTS SAY',
  'КОТОРЫЕ УЖЕ': 'WHO ALREADY',
  'ЗАКАЗАЛИ': 'ORDERED',
  'Все 20 штук живые, с Авито (статус «Сделка состоялась», без накрутки и прочей ерунды). Дёргай рычаг слева: в ленту вылетит новый отзыв!':
    'All 20 reviews are verified deals from Avito (5.0 rating, zero fluff). Pull the lever on the left to drop a new review into the feed!',
  'АВИТО · РЕЙТИНГ 5.0 / 5': 'AVITO · RATING 5.0 / 5',
  'КЛИЕНТ НА ТАБЛО': 'FEATURED CLIENT',
  'ДЁРНУТЬ РЫЧАГ': 'PULL THE LEVER',
  'Жми, чтобы выбить случайный отзыв в ленту': 'Click to drop a random review into the feed',
  'Сделка состоялась · 5.0': 'Verified deal · 5.0',
  'ТОП': 'TOP',

  // Review Categories

  // Review Authors

  // Review Quotes (all 20 verified Avito reviews)

  // Contact Section
  'Кликни по синему фону, чтобы поставить штамп': 'Click anywhere on the blue backdrop to drop a stamp',

  // Process Section
  'КАК ВСЁ ПРОИСХОДИТ': 'HOW IT WORKS',
  'БЕЗ ЛИШНИХ': 'ZERO POINTLESS',
  'СОЗВОНОВ': 'CALLS',
  'Наведи или кликни на любой этап: весь процесс прозрачный, без пропаж на две недели.':
    'Hover or click any stage: the whole workflow is transparent, no disappearing for two weeks.',
  'ШАГ 1': 'STEP 01',
  'ШАГ 2': 'STEP 02',
  'ШАГ 3': 'STEP 03',
  'ШАГ 4': 'STEP 04',
  'Скидываешь задачу': 'Send your brief',
  'Пишешь в Telegram пару строк или голосовое. Через 15 минут уже знаешь точный срок и цену. Никаких «давайте созвонимся на час, чтобы обсудить созвон».':
    'Drop a few lines or a voice note in Telegram. Within 15 minutes you get an exact quote and timeline. No "let us hop on a 1-hour call to schedule a call."',
  'СОЗВОНЫ: 0 МИН': 'CALLS: 0 MIN',
  'Дизайн в Figma': 'Figma Design',
  'Показываю не «сырой набросок на салфетке», а готовый экран, который уже хочется кликать. Спокойно правим детали, пока не скажешь «вот это огонь».':
    'No rough napkin sketches. You get a real, clickable screen right away, and we refine every detail until you say "that is fire."',
  'ШАБЛОНЫ: 0%': 'TEMPLATES: 0%',
  'Чистый код и анимации': 'Clean Code & Motion',
  'Никакой тяжёлой Тильды с костылями. Быстрая загрузка, адаптив под каждый телефон и живые анимации, от которых сайт ощущается как дорогой бренд.':
    'Zero bloated site builders. Fast load speed, pixel-sharp mobile responsiveness, and smooth motion that makes your brand feel expensive.',
  'ТИЛЬДА: 0 ШТ.': 'SITE BUILDERS: 0',
  'Запуск и ключи': 'Launch & Handover',
  'Привязываю домен, настраиваю заявки в Telegram, выдаю официальный чек самозанятого и отдаю все файлы. Сайт твой на 100%, без «аренды у студии».':
    'I connect your domain, wire up Telegram leads, issue an official invoice, and hand over every source file. 100% yours, zero agency lock-in.',
  'КЛЮЧИ: 100% ТВОИ': 'OWNERSHIP: 100% YOURS',

  // FAQ Section
  'ЧАСТЫЕ': 'COMMON',
  'ВОПРОСЫ': 'QUESTIONS',
  'Короткие честные ответы, чтобы не тратить время на базовую переписку.':
    'Short, honest answers so you do not have to ask the basics in chat.',
  'Сколько стоит и как проходит оплата?': 'How much does it cost and how does payment work?',
  'Точную цену называю в Telegram за 15 минут после пары вопросов. Работаю официально как самозанятый (НПД), выдаю чек. Обычно делим оплату 50/50: старт и сдача готового результата.':
    'I give an exact quote in Telegram within 15 minutes after a couple of questions. Official invoice included. Typically split 50/50: upfront to start and 50% on final delivery.',
  'А если мне что-то не понравится? Сколько правок?': 'What if I want changes? How many revisions are included?',
  'Правки по делу в рамках задачи уже включены. Я показываю дизайн по этапам, а не пропадаю на две недели с «сюрпризом», поэтому мы всегда попадаем в цель без нервов.':
    'Reasonable revisions within scope are included. I share progress stage by stage instead of vanishing for two weeks with a surprise reveal.',
  'Вы делаете только дизайн или сразу рабочий сайт?': 'Do you only do design or build the live website too?',
  'Делаю всё в одних руках: и дизайн в Figma, и быструю разработку на чистом коде с привязкой домена и заявками в Telegram. Не нужно искать отдельно верстальщика.':
    'Both in one pair of hands: custom Figma design plus fast production code, domain connection, and Telegram lead routing. No need to hire a separate developer.',
  'Что нужно от меня на старте? У меня нет ТЗ.': 'What do you need from me to start? I have no spec.',
  'Готовое ТЗ и не нужно. Достаточно рассказать в Telegram своими словами, чем занимаетесь, и скинуть пару сайтов, которые нравятся. Структуру и тексты помогу собрать сам.':
    'No formal spec required. Just tell me about your business in plain words in Telegram and share 1-2 sites you like. I help shape the structure and copy myself.',
  'Исходники (Figma, лого в векторе, код) отдаёте?': 'Do I get all source files (Figma, vector logos, code)?',
  'Да, полностью и без доплат: макет в Figma, логотипы в SVG/PDF/PNG и весь исходный код сайта. Вы не привязаны ко мне и полностью владеете проектом.':
    'Yes, 100% included with zero hidden fees: Figma files, vector SVG/PDF/PNG logos, and full source code. You own everything outright.',
  'ЕСТЬ ЗАДАЧА?': 'GOT A PROJECT?',
  'ПИШИ В TELEGRAM': 'MESSAGE ON TELEGRAM',
  'Напишите напрямую в Telegram или оставьте короткую заявку справа. Отвечаю ЛИЧНО в течение дня, без брифов на 40 вопросов.':
    'Message me directly on Telegram or leave a quick brief on the right. I reply personally within the day without 40-question forms.',
  'Отвечаю лично, без менеджеров, созвонов ради созвонов и анкет на 40 вопросов... Просто скинь пару строк справа или скопируй ник.':
    'You talk directly to me: no account managers, pointless calls, or 40-question briefs. Drop a couple of lines on the right or copy my handle.',
  'Скопировать @vladpetroov': 'Copy @vladpetroov',
  'Скопировано!': 'Copied!',
  'Открыть чат напрямую': 'Open chat directly',
  'Напиши в двух словах для @vladpetroov': 'Write a quick note for @vladpetroov',
  'Enter: в чат': 'Enter: send',
  'Откроется Telegram с этим текстом': 'Opens Telegram with your message prefilled',
  'Отправить в Telegram': 'Send to Telegram',

  // Footer
  'ТРИ ИЗ ТРЁХ: КРАСИВО, БЫСТРО, ПРОДАЖНО.': 'THREE OF THREE: SHARP, FAST, HIGH-CONVERTING.',
  'Владислав Петров · Самозанятый (НПД). Дизайн в Figma, чистый код, логотипы и упаковка в одних руках.':
    'Vladislav Petrov · Independent Designer & Developer. Figma design, clean code, logos, and brand packaging in one pair of hands.',
  'Написать @vladpetroov': 'Message @vladpetroov',
  'Навигация': 'Navigation',
  'Услуги и чек': 'Services & Estimate',
  'Отзывы с Авито': 'Verified Reviews',
  'Папки работ': 'Portfolio Folders',
  'Документы': 'Legal',
  'Договор оферты': 'Service Offer',
  'Политика конфиденциальности': 'Privacy Policy',
  'Пользовательское соглашение': 'Terms of Use',
  'Сделано на чистом коде': 'Built with clean code',
  'Самозанятый (НПД)': 'Independent Studio',
};

const CURSOR_RU_TO_EN: Record<string, string> = {
  'ОТКРЫТЬ ФОКУС': 'OPEN FOCUS',
  'ОТКРЫТЬ DUPLEX': 'OPEN DUPLEX',
  'ОТКРЫТЬ КЕЙС': 'READ CASE',
  'СЛЕДУЮЩИЙ КЕЙС': 'NEXT CASE',
  'КЕЙС': 'CASE STUDY',
  'ЛОГОТИПЫ': 'LOGOS',
  'ОТКРЫТЬ ПАПКУ': 'OPEN FOLDER',
  'ОТКРЫТЬ': 'OPEN',
  'УВЕЛИЧИТЬ': 'ZOOM IN',
};

const PLACEHOLDER_RU_TO_EN: Record<string, string> = {
  'Например: нужен сайт под ключ для студии детейлинга и логотип...':
    'e.g. Need a turnkey website and logo for a detailing studio...',
  'Как к вам обращаться': 'Your name',
  '@username или +7...': '@username or phone...',
  'Нужен сайт под ключ, ориентир по срокам и бюджету...':
    'Need a turnkey website, rough timeline & budget...',
};

const originalTextMap = new WeakMap<Text, string>();
const originalAttrMap = new WeakMap<Element, Record<string, string>>();

let currentLang: Lang = 'ru';
let observer: MutationObserver | null = null;
let isApplying = false;

function normalizeText(raw: string): string {
  return raw.replace(/\u00a0/g, ' ').replace(/\s+/g, ' ').trim();
}

const MONTHS_RU_TO_EN: Record<string, string> = {
  'января': 'Jan',
  'февраля': 'Feb',
  'марта': 'Mar',
  'апреля': 'Apr',
  'мая': 'May',
  'июня': 'Jun',
  'июля': 'Jul',
  'августа': 'Aug',
  'сентября': 'Sep',
  'октября': 'Oct',
  'ноября': 'Nov',
  'декабря': 'Dec',
};

function translateDynamicString(norm: string): string | null {
  if (RU_TO_EN[norm]) return RU_TO_EN[norm];

  // Review meta: "<Category> · <D> <Month> <YYYY>"
  const catDateMatch = norm.match(/^(.+?)\s*·\s*(\d{1,2})\s+([а-яё]+)\s+(\d{4})$/i);
  if (catDateMatch) {
    const mon = MONTHS_RU_TO_EN[catDateMatch[3].toLowerCase()];
    if (mon) {
      const catEn = RU_TO_EN[catDateMatch[1].trim()] || catDateMatch[1].trim();
      return `${catEn} · ${catDateMatch[2]} ${mon} ${catDateMatch[4]}`;
    }
  }

  // Review date + source like "2 июня 2025 · Авито"
  const dateMatch = norm.match(/^(\d{1,2})\s+([а-яё]+)\s+(\d{4})\s*·\s*Авито$/i);
  if (dateMatch) {
    const mon = MONTHS_RU_TO_EN[dateMatch[2].toLowerCase()];
    if (mon) return `${dateMatch[1]} ${mon} ${dateMatch[3]} · Avito`;
  }

  // Dynamic price strings like "от 15 000 ₽", "от 15 000 ₽ →", "от 1 500 ₽ / слайд"
  const priceMatch = norm.match(/^от\s+([\d\s]+)\s*₽(.*)$/i);
  if (priceMatch) {
    const amount = priceMatch[1].trim().replace(/\s+/g, ',');
    const tail = priceMatch[2]
      .replace(/\/\s*слайд/i, '/ slide')
      .replace(/\/\s*мес/i, '/ mo');
    return `from ₽${amount}${tail}`;
  }

  // Dynamic day ranges with optional leading slash: "/ 7–12 дней", "3–5 ДНЕЙ", "7-12 дней", "от 14 дней"
  const slashRange = norm.match(/^(\/\s*)?(\d+(?:[–-]\d+)?)\s*(дн(?:я|ей)|день)$/i);
  if (slashRange) {
    const prefix = slashRange[1] || '';
    const isUpper = slashRange[3] === slashRange[3].toUpperCase();
    return `${prefix}${slashRange[2]} ${isUpper ? 'DAYS' : 'days'}`;
  }
  const fromMatch = norm.match(/^(\/\s*)?от\s+(\d+)\s*дн(?:я|ей)$/i);
  if (fromMatch) {
    const prefix = fromMatch[1] || '';
    return `${prefix}from ${fromMatch[2]} days`;
  }

  // Dynamic counts like "65 работ →", "4 тарифа →"
  const countWorks = norm.match(/^(\d+)\s+работ[аы]?(\s*→)?$/i);
  if (countWorks) {
    return `${countWorks[1]} works${countWorks[2] || ''}`;
  }
  const countTariffs = norm.match(/^(\d+)\s+тариф(?:а|ов)?(\s*→)?$/i);
  if (countTariffs) {
    return `${countTariffs[1]} plans${countTariffs[2] || ''}`;
  }

  // Copyright footer line
  if (norm.includes('Самозанятый (НПД)')) {
    return norm.replace('Самозанятый (НПД)', 'Independent Studio');
  }
  return null;
}

function applyToSubtree(root: Node, lang: Lang) {
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
    acceptNode(node) {
      const parent = node.parentElement;
      if (!parent) return NodeFilter.FILTER_REJECT;
      const tag = parent.tagName;
      if (tag === 'SCRIPT' || tag === 'STYLE' || tag === 'NOSCRIPT' || tag === 'TEXTAREA') {
        return NodeFilter.FILTER_REJECT;
      }
      if (parent.closest('[data-lang-toggle]')) {
        return NodeFilter.FILTER_REJECT;
      }
      if (!node.nodeValue || !node.nodeValue.trim()) {
        return NodeFilter.FILTER_REJECT;
      }
      return NodeFilter.FILTER_ACCEPT;
    },
  });

  const nodes: Text[] = [];
  let cur: Node | null;
  while ((cur = walker.nextNode())) {
    nodes.push(cur as Text);
  }

  for (const textNode of nodes) {
    if (!originalTextMap.has(textNode)) {
      originalTextMap.set(textNode, textNode.nodeValue || '');
    }
    const orig = originalTextMap.get(textNode) || '';

    if (lang === 'ru') {
      if (textNode.nodeValue !== orig) {
        textNode.nodeValue = orig;
      }
      continue;
    }

    const norm = normalizeText(orig);
    const translated = translateDynamicString(norm);
    if (translated) {
      const leading = orig.match(/^\s*/)?.[0] || '';
      const trailing = orig.match(/\s*$/)?.[0] || '';
      const nextVal = `${leading}${translated}${trailing}`;
      if (textNode.nodeValue !== nextVal) {
        textNode.nodeValue = nextVal;
      }
    }
  }

  // Attributes: placeholder & data-cursor
  if (root instanceof Element || root instanceof Document) {
    const scope = root instanceof Document ? root.body : root;
    if (!scope) return;

    scope.querySelectorAll<HTMLElement>('[data-en]').forEach((el) => {
      if (el.dataset.ruOrig === undefined) {
        el.dataset.ruOrig = el.textContent || '';
      }
      const nextText = lang === 'en' ? (el.dataset.en || el.dataset.ruOrig) : el.dataset.ruOrig;
      if (el.textContent !== nextText) {
        el.textContent = nextText;
      }
    });

    scope.querySelectorAll<HTMLElement>('[placeholder], [data-cursor]').forEach((el) => {
      let saved = originalAttrMap.get(el);
      if (!saved) {
        saved = {};
        if (el.hasAttribute('placeholder')) {
          saved.placeholder = el.getAttribute('placeholder') || '';
        }
        if (el.hasAttribute('data-cursor')) {
          saved.cursor = el.getAttribute('data-cursor') || '';
        }
        originalAttrMap.set(el, saved);
      }

      if (lang === 'ru') {
        if (saved.placeholder !== undefined && el.getAttribute('placeholder') !== saved.placeholder) {
          el.setAttribute('placeholder', saved.placeholder);
        }
        if (saved.cursor !== undefined && el.getAttribute('data-cursor') !== saved.cursor) {
          el.setAttribute('data-cursor', saved.cursor);
        }
      } else {
        if (saved.placeholder && PLACEHOLDER_RU_TO_EN[saved.placeholder]) {
          el.setAttribute('placeholder', PLACEHOLDER_RU_TO_EN[saved.placeholder]);
        }
        if (saved.cursor && CURSOR_RU_TO_EN[saved.cursor]) {
          el.setAttribute('data-cursor', CURSOR_RU_TO_EN[saved.cursor]);
        }
      }
    });
  }
}

function syncToggleButtons(lang: Lang) {
  document.querySelectorAll<HTMLElement>('[data-lang-toggle]').forEach((btn) => {
    btn.dataset.lang = lang;
    btn.setAttribute('aria-pressed', lang === 'en' ? 'true' : 'false');
    if (btn.classList.contains('glass-lang')) {
      btn.textContent = lang.toUpperCase();
    }
  });
}

export function setLanguage(lang: Lang, persist = true) {
  currentLang = lang;
  if (persist) {
    try {
      localStorage.setItem(STORAGE_KEY, lang);
    } catch {
      // ignore storage errors in private mode
    }
  }
  document.documentElement.lang = lang;
  syncToggleButtons(lang);

  // Also translate document.title cleanly
  const titleEl = document.querySelector('title');
  if (titleEl) {
    if (!titleEl.dataset.ruTitle) {
      titleEl.dataset.ruTitle = document.title;
    }
    if (lang === 'ru') {
      document.title = titleEl.dataset.ruTitle;
    } else {
      const enTitle = RU_TO_EN[normalizeText(titleEl.dataset.ruTitle)];
      if (enTitle) document.title = enTitle;
    }
  }

  isApplying = true;
  try {
    if (document.body) {
      applyToSubtree(document.body, lang);
    }
  } finally {
    isApplying = false;
  }

  window.dispatchEvent(new CustomEvent('vp:lang-change', { detail: { lang } }));
}

export function initI18n() {
  let saved: Lang = 'ru';
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw === 'en' || raw === 'ru') saved = raw;
  } catch {
    saved = 'ru';
  }

  document.querySelectorAll<HTMLElement>('[data-lang-toggle]').forEach((btn) => {
    if (btn.dataset.langBound === 'true') return;
    btn.dataset.langBound = 'true';
    btn.addEventListener('click', (e) => {
      const target = (e.target as HTMLElement | null)?.closest<HTMLElement>('[data-lang-opt]');
      const explicit = target?.dataset.langOpt as Lang | undefined;
      const next: Lang = explicit && explicit !== currentLang ? explicit : currentLang === 'ru' ? 'en' : 'ru';
      setLanguage(next, true);
    });
  });

  if (!observer && typeof MutationObserver !== 'undefined' && document.body) {
    observer = new MutationObserver((mutations) => {
      if (isApplying || currentLang !== 'en') return;
      isApplying = true;
      try {
        for (const m of mutations) {
          if (m.type === 'characterData' && m.target.nodeType === Node.TEXT_NODE) {
            const textNode = m.target as Text;
            const norm = normalizeText(textNode.nodeValue || '');
            const translated = translateDynamicString(norm);
            if (translated) {
              originalTextMap.set(textNode, textNode.nodeValue || '');
              textNode.nodeValue = translated;
            }
          }
          m.addedNodes.forEach((node) => {
            if (node.nodeType === Node.ELEMENT_NODE || node.nodeType === Node.TEXT_NODE) {
              applyToSubtree(node, 'en');
            }
          });
        }
      } finally {
        isApplying = false;
      }
    });
    observer.observe(document.body, { childList: true, subtree: true, characterData: true });
  }

  setLanguage(saved, false);
}
