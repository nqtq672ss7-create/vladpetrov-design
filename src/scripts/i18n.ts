export type Lang = 'ru' | 'en';

const STORAGE_KEY = 'vp_lang';

const RU_TO_EN: Record<string, string> = {
  // Header & Nav
  'Портфолио': 'Portfolio',
  'Услуги': 'Services',
  'Контакты': 'Contact',
  'Написать': 'Contact',
  'Меню': 'Menu',
  'Закрыть': 'Close',
  'Папки портфолио': 'Portfolio folders',

  // Hero
  'КРАСИВО,': 'SHARP,',
  'Красиво,': 'Sharp,',
  'ПРОДАЖНО': 'CONVERTS',
  'продажно': 'converts',
  'ТРИ': 'THREE',
  'Три': 'Three',
  'ИЗ': 'OF',
  'из': 'of',
  'ТРЁХ': 'THREE',
  'трёх': 'three',
  'Один человек вместо трёх подрядчиков.': 'One designer-developer instead of three contractors.',
  'Дизайн, код и лого в одних руках.': 'Design, clean code, and branding in one pair of hands.',
  'Сайт сразу работает на заявки.': 'A site built to convert from day one.',
  'Смотреть работы': 'View work',
  'Обсудить проект': 'Discuss project',

  // Portfolio Section & Showcase
  'РАБОТЫ': 'WORK',
  'Наведи на папку или кликай сразу: откроется страница раздела.':
    'Hover a folder or click straight in to open the full category.',
  'Смотреть все сайты': 'All websites',
  'Смотреть все логотипы': 'All logos',
  'Логотипы и айдентика': 'Logos & Brand Identity',
  'Открыть галерею': 'Open gallery',
  'Открыть': 'Open',
  'Все папки': 'All folders',

  // Folders
  'Сайты на коде': 'Coded Websites',
  'Сайты': 'Websites',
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
  'от 7 дней': 'from 7 days',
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
  'Брендинг': 'Branding',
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

  'Креативы и соцсети': 'Creatives & Social',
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
  'от 15 000 ₽': 'from 15 000 RUB',
  'от 4 990 ₽': 'from 4 990 RUB',
  'от 1 500 ₽ / слайд': 'from 1 500 RUB / slide',
  'от 600 ₽ / блок': 'from 600 RUB / block',
  'от 1 490 ₽': 'from 1 490 RUB',
  'от 15 000 ₽ · от 7 дней': 'from 15 000 RUB · 7+ days',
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
  'Инфографика для маркетплейсов · дизайн соцсетей': 'Marketplace infographics · social design',
  'Дизайн · инфографика · логотипы': 'Design · infographics · logos',
  'Графический дизайн · инфографика · логотипы': 'Graphic design · infographics · logos',
  'Графический дизайн · креативы · инфографика': 'Graphic design · creatives · infographics',

  // Review Authors
  'Артур Альфизович': 'Artur Alfizovich',
  'Юрий Клюев': 'Yury Klyuev',
  'Никита': 'Nikita',
  'Юлия': 'Julia',
  'Галина Кондратьева': 'Galina Kondratyeva',
  'Владимир': 'Vladimir',
  'Грузоперевозки по всей России 24': 'Russia Freight 24',
  'Анна Вадимовна': 'Anna Vadimovna',
  'Светлана': 'Svetlana',
  'Патрик': 'Patrick',
  'Артур Янг': 'Arthur Young',
  'Анастасия Фролова': 'Anastasia Frolova',
  'Евгений Клюшкин': 'Evgeny Klyushkin',
  'Женя Ивченко': 'Zhenya Ivchenko',
  'Сергей Лапин': 'Sergey Lapin',
  'Оксана Ильючик': 'Oksana Ilyuchik',
  'Пётр Нестеров': 'Pyotr Nesterov',
  'Данил Пилипенко': 'Danil Pilipenko',
  'Владислав Житов': 'Vladislav Zhitov',
  'Матвей Гуськов': 'Matvey Guskov',

  // Review Quotes (all 20 verified Avito reviews)
  '«Попросил сделать инфографику для своих услуг — репетитор по информатике, результат превзошёл мои ожидания. Все правки выполнялись сразу. Также Влад помогал мне с идеями, придумал мне даже один слайд, приложу в фото) Советую»':
    '"Ordered infographics for my CS tutoring services and the result exceeded expectations. Every revision was handled right away. Vlad also helped with concepts and even came up with a whole slide on his own. Highly recommend!"',
  '«Какой же ты гений визуала, это просто пушка, это просто бомба. Спасибо за упаковку ВК, Рутуба, постов. Всё сочно, стильно, в тему, рвём конкурентов. Продолжаем работу. Круто, что тебя встретил, спасибо, что всё сделал без гемора и понял меня, что я хотел 🙂👊🤝💪 Рекомендую всем!»':
    '"Absolute visual genius, pure fire! Thanks for packaging our VK, Rutube, and social posts. Everything looks punchy, stylish, and right on point. We are crushing competitors and keeping the work going. Glad I found you, zero hassle and nailed my vision on the first try! Recommend to everyone."',
  '«Парень может в дизайне 👍🏽 Всё быстро и профессионально.»':
    '"This guy really knows design. Fast and professional."',
  '«Прекрасная работа, терпелив, вежлив, выполняет всё в срок. Работа прекрасная, сделал именно то, что и хотели. Однозначно профессионал своего дела 👌 Сразу всё рассчитал, скинул свои работы, сроки — рекомендую.»':
    '"Great work: patient, polite, and always on time. Delivered exactly what we wanted. A true pro who immediately gave an estimate, shared his portfolio and timeline. Highly recommend."',
  '«Владислав отличный специалист, профессионал своего дела. Мы с ним согласовали все мои пожелания по оформлению и дизайну визиток. Он всё понял с первого раза и внёс свои предложения, за что я ему благодарна. Владислав сделал всё быстро и отлично. Мне всё очень понравилось. Спасибо, Владислав, Вам за скорость, креативность, профессионализм. Рекомендую Владислава всем как специалиста своего дела. Владислав, Вы супер!!!»':
    '"Vladislav is a top specialist and a true pro. We aligned on all my requirements for business card design, he understood everything on the first try and offered great ideas of his own. Fast, creative, and super clean result. Highly recommend!"',
  '«Отличная работа! Из всех, кому я писал, данный специалист ответил более дружелюбно и понятно)»':
    '"Great job! Out of everyone I messaged, he replied in the most friendly and clear way."',
  '«Очень понравился подход к делу, видно руку профессионала сразу, буду обращаться ещё и рекомендовать!»':
    '"Loved his approach to the project, you can spot a professional immediately. Will definitely order again and recommend!"',
  '«Всё быстро, ясно и по делу. Прислушался к пожеланиям и крайне корректно дошёл до нужного результата. Я в восторге. Обращалась к огромному количеству исполнителей, было отказано. Владислав, Вы мастер своего дела) Желаю больших успехов!»':
    '"Fast, clear, and straight to the point. Listened carefully to my requests and nailed the exact result. I am thrilled, especially after so many other designers turned the task down. A real master of his craft!"',
  '«Отличный дизайнер! Учёл все мои пожелания, сделал заказ очень быстро 👌 Понял меня с первого раза 👍🤩 Всегда на связи! Недорого, качественно, советую однозначно‼️ Спасибо, Влад 🔥 Вы мастер своего дела! Буду сотрудничать с вами ещё 👌»':
    '"Awesome designer! Took every detail into account and delivered super fast. Understood me on the first try and stayed responsive throughout. Great value and top quality, will definitely work together again!"',
  '«Я заказал афишу для вечеринки в ночном клубе. Всё было сделано быстро и именно так, как я хотел. Влад общался со мной и был вежлив. Просто лучший в своём деле. Он также быстро отвечает. Я полностью рекомендую его.»':
    '"Ordered a poster for a nightclub party. Done fast and exactly how I pictured it. Polite communication, super quick replies, simply the best at what he does. Fully recommend."',
  '«Заказывал оформление для ВК и Ютуба, итоговая работа очень порадовала. Из преимуществ и того, что мне понравилось, хочу выделить: вежливость админа, быстрые сроки выполнения работы, возможность вносить корректировки и правки в работу. От себя рекомендую 💚»':
    '"Ordered channel branding for VK and YouTube and loved the final result. Standout points: polite communication, fast turnaround, and smooth revisions. Definitely recommend."',
  '«Влад, спасибо тебе большое за работу! Знаю, что со мной работать непросто. Но ты справился 😅 каждый раз переделывая и идя мне навстречу! Спасибо ещё раз 🙏»':
    '"Vlad, thank you so much for your work! I know I can be a demanding client, yet you handled every revision with patience and always met me halfway. Thanks again!"',
  '«10/10, сделал всё быстро, качественно!!! Надёжный человек 👍»':
    '"10/10, fast and high quality! Super reliable person."',
  '«Всё круто!!! Мастер своего дела!!! Работой довольны на 100%.»':
    '"Everything is awesome! True master of his craft, 100% happy with the result."',
  '«Сделали всё достаточно быстро, очень понравилась работа, всем советую)»':
    '"Delivered really quickly, loved the result, recommend to everyone!"',
  '«Благодарю Владислава, в короткие сроки сделал классный баннер для моей странички) Осталась очень довольна, большое спасибо, успехов 👍»':
    '"Big thanks to Vladislav for making a great banner for my page on a tight deadline. Very happy with the result!"',
  '«Купил уже второй раз оформление для группы, всё сделал быстро и качественно. Советую этого дизайнера!»':
    '"Ordered community branding for the second time now. Fast and clean work as always. Recommend this designer!"',
  '«Заказываю работу уже не в первый раз, и что же могу сказать? Работу сделал быстро. Я думал, что будет подольше, но всё же он молодец, ведь справился буквально за сутки. Что же насчёт работы? Она вышла просто идеальная, цена низкая, качество на высоте. За это ему респект. Мы быстро разобрали все мои пожелания, а после он приступил к работе. Мои идеи дополнил своими, после чего работа вышла в разы лучше. Качество, скорость, отзывчивость — всё на высоте, рекомендую.»':
    '"Not my first order with Vlad. Delivered in literally 24 hours, way faster than I expected. The result came out spotless: great price, top quality, and he elevated my initial ideas with his own. Quality, speed, and responsiveness are all top-notch."',
  '«Сделал работу качественно, учитывая каждую погрешность)»':
    '"High-quality work with attention to every tiny detail."',
  '«Сделал пушку и довольно быстро, за такие деньги это лучший дизайн! Если есть деньги, то советую заказать, очень топовый дизайнер.»':
    '"Delivered pure fire and fast, best design you can get for the budget. Truly top-tier designer, recommend ordering!"',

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

  // Review date + source like "2 июня 2025 · Авито"
  const dateMatch = norm.match(/^(\d{1,2})\s+([а-яё]+)\s+(\d{4})\s*·\s*Авито$/i);
  if (dateMatch) {
    const mon = MONTHS_RU_TO_EN[dateMatch[2].toLowerCase()];
    if (mon) return `${dateMatch[1]} ${mon} ${dateMatch[3]} · Avito`;
  }

  // Dynamic day ranges like "7-12 дней", "3-5 дня", "от 7 дней"
  const rangeMatch = norm.match(/^(\d+(?:-\d+)?)\s*(дн(?:я|ей)|день)$/i);
  if (rangeMatch) {
    return `${rangeMatch[1]} days`;
  }
  const fromMatch = norm.match(/^от\s+(\d+)\s*дн(?:я|ей)$/i);
  if (fromMatch) {
    return `from ${fromMatch[1]} days`;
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
