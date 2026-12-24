import { writeFileSync, mkdirSync } from 'node:fs';
import { resolve } from 'node:path';
import { execSync } from 'node:child_process';

// Strip TypeScript types on the fly, then import the compiled article list.
const tmpDir = resolve(process.cwd(), 'node_modules/.tmp-sitemap');
execSync(`npx esbuild src/content/index.ts --bundle --format=esm --outfile=${tmpDir}/content.mjs`, { stdio: 'inherit' });

const { articles } = await import(tmpDir + '/content.mjs');

const SITE_URL = 'https://ramutisklimanskis.lt';

const staticPages = [
  { path: '/', lastmod: '2026-12-20', priority: '1.0', changefreq: 'weekly' },
  { path: '/poru-terapija', lastmod: '2026-12-20', priority: '0.9', changefreq: 'monthly' },
  { path: '/individuali-terapija', lastmod: '2026-12-20', priority: '0.9', changefreq: 'monthly' },
  { path: '/artumas-ir-seksualumas', lastmod: '2026-12-20', priority: '0.8', changefreq: 'monthly' },
  { path: '/tekstai', lastmod: '2026-12-20', priority: '0.8', changefreq: 'weekly' },
  { path: '/apie-mane', lastmod: '2026-12-20', priority: '0.7', changefreq: 'monthly' },
  { path: '/kontaktai', lastmod: '2026-12-20', priority: '0.9', changefreq: 'monthly' },
];

function escapeXml(value) {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

const articleEntries = articles
  .slice()
  .sort((a, b) => (a.publishedAt < b.publishedAt ? 1 : -1))
  .flatMap((article) => {
    const slugEn = article.slugEn ?? article.slug;
    const lastmod = article.publishedAt;
    const hrefEn = `${SITE_URL}/en/writings/${slugEn}/`;
    const hrefLt = `${SITE_URL}/tekstai/${article.slug}/`;
    const alternates = `\n    <xhtml:link rel="alternate" hreflang="lt" href="${escapeXml(hrefLt)}"/>\n    <xhtml:link rel="alternate" hreflang="en" href="${escapeXml(hrefEn)}"/>\n    <xhtml:link rel="alternate" hreflang="x-default" href="${escapeXml(hrefLt)}"/>`;
    return [
      { path: `/tekstai/${article.slug}`, lastmod, alternates },
      { path: `/en/writings/${slugEn}`, lastmod, alternates },
    ];
  });

// Netlify serves every route with a trailing slash (Pretty URLs): the
// trailing-slash form is the one that returns 200 directly, so the sitemap
// must list exactly those final URLs to avoid "Page with redirect" reports.
const urls = [...staticPages, ...articleEntries]
  .map(
    (entry) =>
      `  <url>\n    <loc>${escapeXml(entry.path === '/' ? `${SITE_URL}/` : `${SITE_URL}${entry.path}/`)}</loc>${entry.alternates || ''}\n    <lastmod>${entry.lastmod}</lastmod>\n    <changefreq>${entry.changefreq}</changefreq>\n    <priority>${entry.priority}</priority>\n  </url>`
  )
  .join('\n');

const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls}
</urlset>
`;

const outDir = resolve(process.cwd(), 'dist');
mkdirSync(outDir, { recursive: true });
writeFileSync(resolve(outDir, 'sitemap.xml'), xml);
console.log(`sitemap.xml written with ${staticPages.length + articleEntries.length} URLs`);
