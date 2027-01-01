import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { contacts } from '../data/contacts';
import { servicePages } from '../data/servicePages';
import { portfolioFolders } from '../data/portfolioHelpers';

export const GET: APIRoute = async () => {
  const posts = (await getCollection('blog')).sort(
    (a, b) => new Date(b.data.date).getTime() - new Date(a.data.date).getTime()
  );

  const lines: string[] = [
    '# bypetrov.com: Полная машиночитаемая документация (llms-full.txt)',
    '',
    `> Автор: ${contacts.author} (${contacts.brand})`,
    `> Статус: ${contacts.legalStatus}, ИНН ${contacts.inn}, официальный чек «Мой налог», договор, поэтапная оплата 50% / 50%, гарантия 30 дней`,
    `> Сайт: https://bypetrov.com/`,
    `> Об авторе: https://bypetrov.com/about/`,
    `> RSS-лента блога: https://bypetrov.com/rss.xml`,
    `> Telegram: ${contacts.telegram} (${contacts.telegramUsername})`,
    `> Email: ${contacts.email}`,
    `> Авито (отзывы и рейтинг 5.0): ${contacts.avito}`,
    `> География: ${contacts.city} и онлайн по РФ и миру`,
    '',
    '## Актуальные коммерческие услуги и цены',
    '',
    ...servicePages.flatMap((sp) => [
      `### ${sp.shortNavTitle} (https://bypetrov.com/services/${sp.slug}/)`,
      `- Цена: ${sp.priceFrom} | Срок: ${sp.timeline}`,
      `- Описание: ${sp.seoDescription}`,
      ...sp.tiers.map((t) => `  - ${t.name}: ${t.price} (${t.timeline}) - ${t.summary}`),
      '',
    ]),
    '## Разделы портфолио (73 проекта)',
    '',
    ...portfolioFolders.map(
      (f) => `- **${f.pageH1}** (https://bypetrov.com/portfolio/${f.slug}/): ${f.description}`
    ),
    '',
    '## Флагманские кейсы',
    '',
    '- **KINI** (https://bypetrov.com/case/kinishop/): Дизайн-концепт и UX/UI редизайн интернет-магазина купальников (лукбук-каталог, фильтры, избранное, оплата «Долями»).',
    '- **COCOS BEAUTY** (https://bypetrov.com/case/cocos/): Интернет-магазин уходовой косметики с тёмной ботанической витриной, корзиной в 1 клик и RU/EN.',
    '- **DЮПЛЕКС** (https://bypetrov.com/case/duplex/): Сайт-монография архитектурного бюро в Казани со скролл-маской команды и каталогом объектов.',
    '- **ФОКУС** (https://bypetrov.com/case/focus/): Сайт интерьерной фотокомпании (Анапа / РФ) с NDA-мудбордом и интерактивным калькулятором сметы.',
    '',
    `## Экспертные статьи блога (${posts.length} статьи)`,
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
