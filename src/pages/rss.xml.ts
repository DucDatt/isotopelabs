import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { getAnnouncements, getPosts } from '../lib/content';
import { site } from '../site';

export async function GET(context: APIContext) {
  const [posts, notices] = await Promise.all([getPosts(), getAnnouncements()]);
  return rss({
    title: site.name,
    description: site.description,
    site: context.site!,
    items: [
      ...posts.map((p) => ({ title: p.data.title, description: p.data.summary, pubDate: p.data.date, link: `/posts/${p.id}/` })),
      ...notices.map((n) => ({ title: n.data.title, pubDate: n.data.date, link: `/announcements/${n.id}/` })),
    ].sort((a, b) => b.pubDate.getTime() - a.pubDate.getTime()),
    customData: '<language>en</language>',
  });
}
