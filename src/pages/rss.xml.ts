import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { getCollection } from 'astro:content';
import { SITE_CONFIG } from '../data/site-config';

export async function GET(context: APIContext) {
  const articles = await getCollection('articles', ({ data }) => !data.draft);
  const guides = await getCollection('guides', ({ data }) => !data.draft);
  const reviews = await getCollection('reviews', ({ data }) => !data.draft);
  const comparisons = await getCollection('comparisons', ({ data }) => !data.draft);

  const items = [
    ...articles.map((a) => ({
      title: a.data.title,
      description: a.data.description,
      pubDate: new Date(a.data.pubDate),
      link: `/articles/${a.data.slug ?? a.id}/`,
    })),
    ...guides.map((g) => ({
      title: g.data.title,
      description: g.data.description,
      pubDate: new Date(g.data.pubDate),
      link: `/guides/${g.data.slug ?? g.id}/`,
    })),
    ...reviews.map((r) => ({
      title: r.data.title,
      description: r.data.description,
      pubDate: new Date(r.data.pubDate),
      link: `/reviews/${r.data.slug ?? r.id}/`,
    })),
    ...comparisons.map((c) => ({
      title: c.data.title,
      description: c.data.description,
      pubDate: new Date(c.data.pubDate),
      link: `/compare/${c.data.slug ?? c.id}/`,
    })),
  ].sort((a, b) => b.pubDate.getTime() - a.pubDate.getTime());

  return rss({
    title: `${SITE_CONFIG.brandZh}（${SITE_CONFIG.brandEn}）`,
    description: SITE_CONFIG.description,
    site: context.site ?? SITE_CONFIG.url,
    items,
    customData: '<language>zh-CN</language>',
  });
}
