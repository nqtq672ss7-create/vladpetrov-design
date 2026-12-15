import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';

const escapeXml = (str: string) =>
  str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');

export const GET: APIRoute = async () => {
  const site = 'https://bypetrov.com';
  const posts = (await getCollection('blog')).sort(
    (a, b) => new Date(b.data.date).getTime() - new Date(a.data.date).getTime()
  );

  const itemsXml = posts
    .map((post) => {
      const link = `${site}/blog/${post.id}/`;
      const pubDate = new Date(`${post.data.date}T09:00:00Z`).toUTCString();
      return [
        '    <item>',
        `      <title>${escapeXml(post.data.title)}</title>`,
        `      <link>${link}</link>`,
        `      <guid isPermaLink="true">${link}</guid>`,
        `      <pubDate>${pubDate}</pubDate>`,
        `      <category>${escapeXml(post.data.category)}</category>`,
        `      <description>${escapeXml(post.data.tldr || post.data.description)}</description>`,
        '    </item>',
      ].join('\n');
    })
    .join('\n');

  const rss = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">',
    '  <channel>',
    '    <title>Блог bypetrov: сайты на чистом коде, дизайн и маркетплейсы</title>',
    `    <link>${site}/blog/</link>`,
    `    <atom:link href="${site}/rss.xml" rel="self" type="application/rss+xml" />`,
    '    <description>Практические разборы Владислава Петрова (bypetrov) по разработке сайтов, интернет-магазинов, Telegram Mini Apps и карточек WB / Ozon.</description>',
    '    <language>ru-RU</language>',
    `    <lastBuildDate>${new Date().toUTCString()}</lastBuildDate>`,
    itemsXml,
    '  </channel>',
    '</rss>',
  ].join('\n');

  return new Response(rss, {
    headers: {
      'Content-Type': 'application/rss+xml; charset=utf-8',
    },
  });
};
