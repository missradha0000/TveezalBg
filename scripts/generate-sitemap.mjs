import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  SITE_ORIGIN,
  SUPPORTED_LANGS,
  ALL_VIEWS,
  buildAbsoluteUrl,
  buildBlogArticleAbsoluteUrl,
} from '../src/routeManifest.mjs';
import { BLOG_ARTICLES } from '../src/data/blogArticles.mjs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const publicDir = path.resolve(__dirname, '..', 'public');
const MAX_URLS_PER_SITEMAP = 50000;

function escapeXml(str) {
  return str
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function getPriority(view, lang) {
  if (view === 'home') return lang === 'en' ? '1.0' : '0.95';
  if (view === 'features' || view === 'pricing') return '0.9';
  if (
    [
      'passport-photo-blue',
      'bulk-background-remover',
    ].includes(view)
  ) {
    return '0.85';
  }
  if (view === 'privacy' || view === 'terms') return '0.5';
  return '0.8';
}

function getChangeFreq(view) {
  if (view === 'home' || view === 'features' || view === 'blog') return 'weekly';
  if (view === 'privacy' || view === 'terms') return 'yearly';
  return 'monthly';
}

function wrapUrlset(entries) {
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:xhtml="http://www.w3.org/1999/xhtml">
${entries.join('\n')}
</urlset>
`;
}

export function generateSeoFiles() {
  if (!fs.existsSync(publicDir)) {
    fs.mkdirSync(publicDir, { recursive: true });
  }

  const today = new Date().toISOString().split('T')[0];
  const urlEntries = [];

  for (const view of ALL_VIEWS) {
    const alternates = SUPPORTED_LANGS.map((altLang) => ({
      hreflang: altLang,
      href: buildAbsoluteUrl(view, altLang),
    }));
    alternates.push({
      hreflang: 'x-default',
      href: buildAbsoluteUrl(view, 'en'),
    });

    for (const lang of SUPPORTED_LANGS) {
      const loc = buildAbsoluteUrl(view, lang);
      const linksXml = alternates
        .map(
          (alt) =>
            `    <xhtml:link rel="alternate" hreflang="${alt.hreflang}" href="${escapeXml(alt.href)}" />`
        )
        .join('\n');

      urlEntries.push(`  <url>
    <loc>${escapeXml(loc)}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>${getChangeFreq(view)}</changefreq>
    <priority>${getPriority(view, lang)}</priority>
${linksXml}
  </url>`);
    }
  }

  for (const article of BLOG_ARTICLES) {
    const alternates = SUPPORTED_LANGS.map((altLang) => ({
      hreflang: altLang,
      href: buildBlogArticleAbsoluteUrl(article.slug, altLang),
    }));
    alternates.push({
      hreflang: 'x-default',
      href: buildBlogArticleAbsoluteUrl(article.slug, 'en'),
    });

    for (const lang of SUPPORTED_LANGS) {
      const loc = buildBlogArticleAbsoluteUrl(article.slug, lang);
      const linksXml = alternates
        .map(
          (alt) =>
            `    <xhtml:link rel="alternate" hreflang="${alt.hreflang}" href="${escapeXml(alt.href)}" />`
        )
        .join('\n');

      urlEntries.push(`  <url>
    <loc>${escapeXml(loc)}</loc>
    <lastmod>${article.publishedAt || today}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.75</priority>
${linksXml}
  </url>`);
    }
  }

  if (urlEntries.length <= MAX_URLS_PER_SITEMAP) {
    fs.writeFileSync(path.join(publicDir, 'sitemap.xml'), wrapUrlset(urlEntries), 'utf8');
    const robotsTxt = `User-agent: *
Allow: /

Sitemap: ${SITE_ORIGIN}/sitemap.xml
`;
    fs.writeFileSync(path.join(publicDir, 'robots.txt'), robotsTxt, 'utf8');
    console.log(
      `Generated public/sitemap.xml (${urlEntries.length} URLs across ${SUPPORTED_LANGS.length} locales x ${ALL_VIEWS.length} views + ${BLOG_ARTICLES.length} blog articles) and public/robots.txt`
    );
  } else {
    const chunkFiles = [];
    for (let i = 0; i < urlEntries.length; i += MAX_URLS_PER_SITEMAP) {
      const chunk = urlEntries.slice(i, i + MAX_URLS_PER_SITEMAP);
      const filename = `sitemap-${chunkFiles.length + 1}.xml`;
      fs.writeFileSync(path.join(publicDir, filename), wrapUrlset(chunk), 'utf8');
      chunkFiles.push(filename);
    }

    const indexXml = `<?xml version="1.0" encoding="UTF-8"?>
<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${chunkFiles
  .map(
    (fname) => `  <sitemap>
    <loc>${escapeXml(`${SITE_ORIGIN}/${fname}`)}</loc>
    <lastmod>${today}</lastmod>
  </sitemap>`
  )
  .join('\n')}
</sitemapindex>
`;
    fs.writeFileSync(path.join(publicDir, 'sitemap-index.xml'), indexXml, 'utf8');
    fs.writeFileSync(path.join(publicDir, 'sitemap.xml'), indexXml, 'utf8');

    const robotsTxt = `User-agent: *
Allow: /

Sitemap: ${SITE_ORIGIN}/sitemap-index.xml
`;
    fs.writeFileSync(path.join(publicDir, 'robots.txt'), robotsTxt, 'utf8');
    console.log(
      `Generated public/sitemap-index.xml (${chunkFiles.length} parts, ${urlEntries.length} URLs) and public/robots.txt`
    );
  }
}

generateSeoFiles();
