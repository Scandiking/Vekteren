import type { APIRoute } from 'astro';
import { cardTags, getSortedArticles } from '../../lib/articles';

/** Markdown body reduced to plain words, so search can match the article text. */
function plainText(markdown: string): string {
  return markdown
    .replace(/```[\s\S]*?```/g, ' ')          // code blocks
    .replace(/!\[[^\]]*\]\([^)]*\)/g, ' ')       // images
    .replace(/\[([^\]]*)\]\([^)]*\)/g, '$1')     // links → link text
    .replace(/https?:\/\/\S+/g, ' ')            // bare URLs (sources)
    .replace(/<[^>]+>/g, ' ')                  // HTML
    .replace(/[#>*_`|~-]+/g, ' ')              // markdown punctuation
    .replace(/\s+/g, ' ')
    .trim();
}

// Compact index of every article, fetched by the archive page only when the
// reader searches or picks a tag, so filtering works across all pages without
// shipping every card in the archive HTML.
export const GET: APIRoute = async () => {
  const artikler = await getSortedArticles();
  const index = artikler.map(a => ({
    slug: a.slug,
    title: a.data.title,
    description: a.data.description,
    tags: a.data.tags,
    cardTags: cardTags(a.data.tags),
    text: plainText(a.body ?? ''),
    date: a.data.publishDate.toISOString(),
    image: a.data.image ? { src: a.data.image.src, alt: a.data.image.alt } : null,
  }));
  return new Response(JSON.stringify(index), {
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
  });
};
