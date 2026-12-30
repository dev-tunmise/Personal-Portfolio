import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { NAV } from '../config';

// Lists every public page. New blog posts are added automatically; drafts are left out.
export const GET: APIRoute = async ({ site }) => {
  const base = new URL(site!).origin;
  const posts = await getCollection('blog', ({ data }) => !data.draft);
  const day = (d: Date) => d.toISOString().slice(0, 10);

  const urls = [
    ...NAV.map((link) => ({ loc: base + link.href, lastmod: undefined as string | undefined })),
    ...posts.map((post) => ({ loc: `${base}/blog/${post.id}`, lastmod: day(post.data.date) })),
  ];

  const body = urls
    .map((u) => `  <url>\n    <loc>${u.loc}</loc>${u.lastmod ? `\n    <lastmod>${u.lastmod}</lastmod>` : ''}\n  </url>`)
    .join('\n');

  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${body}\n</urlset>\n`,
    { headers: { 'Content-Type': 'application/xml; charset=utf-8' } }
  );
};
