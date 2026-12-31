import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';

// 新着記事のRSS。Zapier が新しい item を検知して Facebook ページへ投稿する（2026-12-31〜）
const esc = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

export const GET: APIRoute = async ({ site }) => {
  const base = (site ?? new URL('https://hojokin.ciza.co.jp')).href.replace(/\/$/, '');
  const posts = (await getCollection('blog'))
    .filter((post) => !post.data.draft)
    .sort((a, b) => b.data.publishedAt.valueOf() - a.data.publishedAt.valueOf());
  const items = posts
    .map((post) => {
      const url = `${base}/blog/${post.id}/`;
      return `<item><title>${esc(post.data.title)}</title><link>${url}</link><guid isPermaLink="true">${url}</guid><pubDate>${post.data.publishedAt.toUTCString()}</pubDate><description>${esc(post.data.description)}</description></item>`;
    })
    .join('\n');
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0"><channel>
<title>CIZA 補助金・支援制度ナビ</title>
<link>${base}/</link>
<description>株式会社シザコンサルティングの補助金・支援制度に関する記事</description>
<language>ja</language>
${items}
</channel></rss>`;
  return new Response(xml, { headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' } });
};
