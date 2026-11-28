import projectsRaw from './projects.json';

export type FolderSlug = 'web' | 'logo' | 'info' | 'rich' | 'ads';

export interface ProjectItem {
  id: string;
  category: FolderSlug;
  title?: string;
  subtitle?: string;
  image: string;
  video?: string;
  link?: string;
  alt?: string;
  caption?: string;
}

export interface FolderConfig {
  slug: FolderSlug;
  num: string;
  title: string;
  shortTitle: string;
  subtitle: string;
  description: string;
  sheets: [string, string, string];
}

export const portfolioFolders: FolderConfig[] = [
  {
    slug: 'web',
    num: '01',
    title: 'Сайты на коде',
    shortTitle: 'Сайты',
    subtitle: 'Figma + Чистый код',
    description: 'Сайты под ключ от прототипа и дизайна в Figma до быстрой адаптивной вёрстки и запуска.',
    sheets: ['FIGMA', 'ASTRO', 'LIVE ↗'],
  },
  {
    slug: 'logo',
    num: '02',
    title: 'Логотипы',
    shortTitle: 'Логотипы',
    subtitle: 'Айдентика & Знаки',
    description: 'Запоминающиеся логотипы, шрифтовые знаки и базовая визуальная айдентика для брендов.',
    sheets: ['MARK', 'TYPE', 'BRAND'],
  },
  {
    slug: 'info',
    num: '03',
    title: 'WB / Ozon',
    shortTitle: 'WB / Ozon',
    subtitle: 'Инфографика карточек',
    description: 'Продающие карточки товаров для маркетплейсов с акцентом на CTR и конверсию в заказ.',
    sheets: ['CTR+', 'SLIDE', 'OZON'],
  },
  {
    slug: 'rich',
    num: '04',
    title: 'Rich-контент',
    shortTitle: 'Rich',
    subtitle: 'Лендинги внутри карточки',
    description: 'Визуальные блоки расширенного описания товара, которые закрывают возражения покупателя.',
    sheets: ['STORY', 'BLOCK', 'RICH'],
  },
  {
    slug: 'ads',
    num: '05',
    title: 'Креативы & SMM',
    shortTitle: 'Креативы',
    subtitle: 'Реклама & Соцсети',
    description: 'Баннеры, обложки YouTube, упаковка Telegram и ВКонтакте для таргета и органики.',
    sheets: ['ADS', 'TG/VK', 'COVER'],
  },
];

export const allProjects = projectsRaw as ProjectItem[];

export function getProjectsByFolder(slug: FolderSlug): ProjectItem[] {
  return allProjects.filter((p) => p.category === slug);
}
