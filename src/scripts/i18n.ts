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
  'ПРОДАЖНО': 'CONVERTS',
  'ТРИ': 'THREE',
  'ИЗ': 'OF',
  'ТРЁХ': 'THREE',
  'Один человек вместо трёх подрядчиков.': 'One designer-developer instead of three contractors.',
  'Дизайн, код и лого в одних руках.': 'Design, clean code, and branding in one pair of hands.',
  'Сайт сразу работает на заявки.': 'A site built to convert from day one.',
  'Смотреть работы': 'View work',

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
  'Делаю сайт целиком: от первого наброска в Figma до быстрого кода. Без тормозных конструкторов и испорченного телефона.':
    'End-to-end websites: from first Figma draft to fast production code. No sluggish builders or lost-in-translation handoffs.',
  'от 7 дней': 'from 7 days',
  'Figma + Код': 'Figma + Code',
  'Продуманная структура и живые тексты без воды': 'Clear structure and sharp, no-fluff copy',
  'Дизайн в Figma с нуля, без чужих шаблонов': 'Custom Figma design from scratch, zero templates',
  'Чистый код, адаптив под любой экран и анимации': 'Clean code, responsive layout, and smooth motion',
  'Привязка домена, заявки в Telegram и базовая SEO-настройка': 'Domain setup, Telegram leads, and core SEO',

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
  'Индивидуально': 'Custom quote',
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

  // Contact Section
  'Кликни по синему фону, чтобы поставить штамп': 'Click anywhere on the blue backdrop to drop a stamp',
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

function translateDynamicString(norm: string): string | null {
  if (RU_TO_EN[norm]) return RU_TO_EN[norm];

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
    observer.observe(document.body, { childList: true, subtree: true });
  }

  setLanguage(saved, false);
}
