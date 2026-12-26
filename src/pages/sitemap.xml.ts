// Mapa do site para os buscadores. Entram a página inicial e os textos legais que podem ser indexados, com a data
// da última mudança do texto ("updated" no topo do .md). /apoie/ e /anuncio/ têm noindex e ficam fora.
import type { APIRoute } from 'astro';

interface Legal { frontmatter: { noindex?: boolean; updated?: string }; url?: string }
const legal = Object.values(import.meta.glob<Legal>('./*.md', { eager: true }));

export const GET: APIRoute = ({ site }) => {
  const pages = [
    { path: '/', updated: undefined },
    ...legal
      .filter((page) => page.frontmatter.noindex === false)
      .map((page) => ({ path: `${page.url?.replace(/\/$/, '')}/`, updated: page.frontmatter.updated }))
      .sort((a, b) => a.path.localeCompare(b.path)),
  ];
  const urls = pages.map(({ path, updated }) => {
    const lastmod = updated ? `<lastmod>${updated}</lastmod>` : '';
    return `  <url><loc>${new URL(path, site)}</loc>${lastmod}</url>`;
  });
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join('\n')}\n</urlset>\n`;
  return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
