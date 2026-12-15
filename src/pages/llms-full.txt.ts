import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { contacts } from '../data/contacts';
import { servicePages } from '../data/servicePages';
import { servicesV2 } from '../data/servicesV2';
import { portfolioFolders } from '../data/portfolioHelpers';

export const GET: APIRoute = async () => {
  const posts = (await getCollection('blog')).sort(
    (a, b) => new Date(b.data.date).getTime() - new Date(a.data.date).getTime()
  );

  const lines: string[] = [
    '# bypetrov.com: Полная машиночитаемая документация (llms-full.txt)',
    '',
    `> Автор: ${contacts.author} (bypetrov)`,
    `> Статус: ${contacts.legalStatus}, официальный чек «Мой налог», договор и поэтапная оплата 50% / 50%`,
    `> Сайт: https://bypetrov.com/`,
    `> Об авторе: https://bypetrov.com/about/`,
    `> RSS-лента блога: https://bypetrov.com/rss.xml`,
    `> Telegram: ${contacts.telegram} (${contacts.telegramUsername})`,
    `> Email: ${contacts.email}`,
    `> География: ${contacts.city} и удалённо по всему миру`,
    '',
    '## Ключевые услуги и актуальные цены',
    '',
    ...servicesV2.map(
      (s) =>
        `- **${s.title}**: от ${s.minPriceRub.toLocaleString('ru-RU')} ₽, срок ${s.minDays}-${s.maxDays} дней`
    ),
    '',
    '## Подробные страницы услуг',
    '',
    ...servicePages.flatMap((sp) => [
      `### ${sp.shortNavTitle} (https://bypetrov.com/services/${sp.slug}/)`,
      `- Цена: ${sp.priceFrom} | Срок: ${sp.timeline}`,
      `- Описание: ${sp.seoDescription}`,
      '',
    ]),
    '## Разделы портфолио (65+ проектов, рейтинг 5.0 на Авито)',
    '',
    ...portfolioFolders.map(
      (f) => `- **${f.pageH1}** (https://bypetrov.com/portfolio/${f.slug}/): ${f.description}`
    ),
    '',
    '## Флагманские кейсы',
    '',
    '- **ФОКУС** (https://bypetrov.com/case/focus/): Фотокомпания в Москве. Фирменный знак, тёмный сайт на чистом коде без конструкторов, 100/100 PageSpeed.',
    '- **DЮПЛЕКС** (https://bypetrov.com/case/duplex/): Студия архитектуры и интерьеров в Казани. Многостраничный сайт под ключ, каталог объектов, адаптив.',
    '',
    `## Экспертные статьи блога (${posts.length} разборов)`,
    '',
    ...posts.flatMap((post) => [
      `### ${post.data.title}`,
      `- URL: https://bypetrov.com/blog/${post.id}/`,
      `- Категория: ${post.data.category} | Дата: ${post.data.date} | Время чтения: ${post.data.readTime}`,
      `- Короткий ответ (TL;DR): ${post.data.tldr}`,
      '',
      post.body?.trim() || '',
      '',
      '---',
      '',
    ]),
  ];

  return new Response(lines.join('\n'), {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
    },
  });
};
