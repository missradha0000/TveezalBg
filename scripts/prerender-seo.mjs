import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  SITE_ORIGIN,
  SUPPORTED_LANGS,
  LANG_LABELS,
  ALL_VIEWS,
  TOOL_SLUGS,
  ROUTE_SLUGS,
  buildLocalizedPath,
  buildAbsoluteUrl,
} from '../src/routeManifest.mjs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '..');
const distDir = path.join(rootDir, 'dist');
const messagesDir = path.join(rootDir, 'messages');

const LEGAL_DATE_ISO = '2026-12-06';

function escapeHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function escapeJsonForScript(obj) {
  return JSON.stringify(obj).replace(/</g, '\\u003c');
}

function formatLocaleDate(lang, isoDate) {
  const htmlLang = LANG_LABELS[lang]?.htmlLang || 'en';
  try {
    const d = new Date(`${isoDate}T00:00:00Z`);
    return new Intl.DateTimeFormat(htmlLang, {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      timeZone: 'UTC',
    }).format(d);
  } catch {
    return isoDate;
  }
}

function loadAllMessages() {
  const map = {};
  for (const lang of SUPPORTED_LANGS) {
    const filePath = path.join(messagesDir, `${lang}.json`);
    map[lang] = JSON.parse(fs.readFileSync(filePath, 'utf8'));
  }
  return map;
}

function buildJsonLdScripts(view, lang, msg) {
  const metaEntry = msg.meta[view];
  const langMeta = LANG_LABELS[lang];
  const canonicalUrl = buildAbsoluteUrl(view, lang);
  const payloads = [];

  payloads.push({
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: msg.common.brandName,
    operatingSystem: 'Web, Android, iOS, Windows, macOS',
    applicationCategory: 'MultimediaApplication',
    url: canonicalUrl,
    inLanguage: langMeta.htmlLang,
    description: metaEntry.metaDescription,
    offers: {
      '@type': 'Offer',
      price: '0',
      priceCurrency: 'INR',
    },
  });

  const breadcrumbItems = [
    {
      '@type': 'ListItem',
      position: 1,
      name: msg.meta.home.breadcrumbLabel,
      item: buildAbsoluteUrl('home', lang),
    },
  ];

  if (view !== 'home') {
    if (TOOL_SLUGS.includes(view)) {
      breadcrumbItems.push({
        '@type': 'ListItem',
        position: 2,
        name: msg.meta.features.breadcrumbLabel,
        item: buildAbsoluteUrl('features', lang),
      });
      breadcrumbItems.push({
        '@type': 'ListItem',
        position: 3,
        name: metaEntry.breadcrumbLabel,
        item: canonicalUrl,
      });
    } else {
      breadcrumbItems.push({
        '@type': 'ListItem',
        position: 2,
        name: metaEntry.breadcrumbLabel,
        item: canonicalUrl,
      });
    }
  }

  payloads.push({
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: breadcrumbItems,
  });

  if (view === 'home') {
    payloads.push({
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      inLanguage: langMeta.htmlLang,
      mainEntity: msg.home.faqs.map((item) => ({
        '@type': 'Question',
        name: item.q.replace(/^\d+\.\s*/, ''),
        acceptedAnswer: {
          '@type': 'Answer',
          text: item.a,
        },
      })),
    });
  } else if (view === 'features') {
    payloads.push({
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      inLanguage: langMeta.htmlLang,
      mainEntity: msg.features.faqs.map((item) => ({
        '@type': 'Question',
        name: item.q.replace(/^\d+\.\s*/, ''),
        acceptedAnswer: {
          '@type': 'Answer',
          text: item.a,
        },
      })),
    });
  } else if (view === 'pricing') {
    payloads.push({
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      inLanguage: langMeta.htmlLang,
      mainEntity: msg.pricing.faqs.map((item) => ({
        '@type': 'Question',
        name: item.q.replace(/^\d+\.\s*/, ''),
        acceptedAnswer: {
          '@type': 'Answer',
          text: item.a,
        },
      })),
    });
  } else if (TOOL_SLUGS.includes(view)) {
    const toolCopy = msg.tools[view];
    payloads.push({
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      inLanguage: langMeta.htmlLang,
      mainEntity: toolCopy.faqs.map((item) => ({
        '@type': 'Question',
        name: item.q,
        acceptedAnswer: {
          '@type': 'Answer',
          text: item.a,
        },
      })),
    });
  }

  return payloads
    .map((p) => `<script type="application/ld+json">${escapeJsonForScript(p)}</script>`)
    .join('\n    ');
}

function buildStaticBodyFallback(view, lang, msg) {
  const metaEntry = msg.meta[view];
  const langMeta = LANG_LABELS[lang];
  const currentYear = String(new Date().getUTCFullYear());
  const formattedLegalDate = formatLocaleDate(lang, LEGAL_DATE_ISO);
  const copyrightText = msg.common.copyright.replace(/\{year\}/g, currentYear);

  let h1Text = metaEntry.title;
  let subtitleText = metaEntry.metaDescription;
  const paragraphs = [];
  let faqs = [];

  if (view === 'home') {
    h1Text = msg.home.heroH1;
    subtitleText = msg.home.heroSubtitle;
    paragraphs.push(
      msg.home.row1Body,
      msg.home.whyBody,
      msg.home.bulkBody
    );
    faqs = msg.home.faqs;
  } else if (view === 'features') {
    h1Text = msg.features.h1;
    subtitleText = msg.features.oldSubtitle;
    paragraphs.push(msg.features.description, msg.features.block1P1, msg.features.block2P1, msg.features.block3P1);
    faqs = msg.features.faqs;
  } else if (view === 'pricing') {
    h1Text = msg.pricing.h1;
    subtitleText = msg.pricing.subtitle;
    paragraphs.push(
      `${msg.pricing.basicName}: ${msg.pricing.basicQuota}`,
      `${msg.pricing.plusName}: ${msg.pricing.plusQuota}`,
      `${msg.pricing.proName}: ${msg.pricing.proQuota}`
    );
    faqs = msg.pricing.faqs;
  } else if (view === 'blog') {
    h1Text = msg.blog.h1;
    subtitleText = msg.blog.subtitle;
    paragraphs.push(msg.blog.post1Title, msg.blog.post1Body, msg.blog.post2Title, msg.blog.post2Body);
  } else if (view === 'about') {
    h1Text = msg.about.h1;
    subtitleText = msg.common.tagline;
    paragraphs.push(msg.about.p1, msg.about.p2);
  } else if (view === 'contact') {
    h1Text = msg.contact.h1;
    subtitleText = msg.contact.subtitle;
    paragraphs.push(msg.contact.formSub);
  } else if (view === 'privacy') {
    h1Text = msg.privacy.h1;
    subtitleText = msg.privacy.updatedLabel.replace(/\{date\}/g, formattedLegalDate);
    paragraphs.push(
      msg.privacy.intro,
      msg.privacy.sec1Body,
      msg.privacy.sec2Body,
      msg.privacy.sec3Body,
      msg.privacy.sec4Body,
      msg.privacy.sec5Body
    );
  } else if (view === 'terms') {
    h1Text = msg.terms.h1;
    subtitleText = msg.terms.updatedLabel.replace(/\{date\}/g, formattedLegalDate);
    paragraphs.push(
      msg.terms.intro,
      msg.terms.sec1Body,
      msg.terms.sec2Body,
      msg.terms.sec3Body,
      msg.terms.sec4Body,
      msg.terms.sec5Body
    );
  } else if (TOOL_SLUGS.includes(view)) {
    const tool = msg.tools[view];
    h1Text = tool.h1;
    subtitleText = tool.subtitle;
    for (const p of tool.longCopy || []) {
      paragraphs.push(p);
    }
    faqs = tool.faqs || [];
  }

  const navLinksHtml = ['home', 'features', 'pricing', 'blog', 'about', 'contact']
    .map(
      (navView) =>
        `<a href="${escapeHtml(buildLocalizedPath(navView, lang))}">${escapeHtml(
          msg.meta[navView].breadcrumbLabel
        )}</a>`
    )
    .join(' | ');

  const langSwitcherHtml = SUPPORTED_LANGS.map((l) => {
    const info = LANG_LABELS[l];
    return `<a href="${escapeHtml(buildLocalizedPath(view, l))}" hreflang="${escapeHtml(l)}">${escapeHtml(
      info.short
    )}</a>`;
  }).join(' · ');

  const paragraphsHtml = paragraphs
    .filter(Boolean)
    .map((p) => `<p>${escapeHtml(p)}</p>`)
    .join('\n        ');

  const faqHtml =
    faqs.length > 0
      ? `<section aria-label="${escapeHtml(msg.toolPageCommon.faqHeading)}">
        <h2>${escapeHtml(
          view === 'home'
            ? msg.home.faqHeading
            : view === 'features'
            ? msg.features.faqHeading
            : view === 'pricing'
            ? msg.pricing.faqHeading
            : msg.toolPageCommon.faqHeading
        )}</h2>
        <dl>
${faqs
  .map(
    (item) =>
      `          <dt>${escapeHtml(item.q)}</dt>\n          <dd>${escapeHtml(item.a)}</dd>`
  )
  .join('\n')}
        </dl>
      </section>`
      : '';

  return `<div dir="${langMeta.rtl ? 'rtl' : 'ltr'}" style="font-family:${escapeHtml(langMeta.fontFamily)};background:#FFFBEB;color:#18181B;padding:24px;">
      <header>
        <a href="${escapeHtml(buildLocalizedPath('home', lang))}"><strong>${escapeHtml(
          msg.common.brandName
        )}</strong></a>
        <nav aria-label="${escapeHtml(msg.common.navPagesTitle)}">${navLinksHtml}</nav>
      </header>
      <main>
        <h1>${escapeHtml(h1Text)}</h1>
        <p>${escapeHtml(subtitleText)}</p>
        ${paragraphsHtml}
        ${faqHtml}
      </main>
      <footer>
        <p>${escapeHtml(copyrightText)}</p>
        <nav aria-label="${escapeHtml(msg.common.languagesListAria)}">${langSwitcherHtml}</nav>
      </footer>
    </div>`;
}

function getOutputHtmlPath(view, lang) {
  const slug = ROUTE_SLUGS[view][lang] ?? ROUTE_SLUGS[view].en;
  if (lang === 'en') {
    if (!slug) return path.join(distDir, 'index.html');
    return path.join(distDir, slug, 'index.html');
  }
  if (!slug) return path.join(distDir, lang, 'index.html');
  return path.join(distDir, lang, slug, 'index.html');
}

function buildLocalizedHtmlPage(templateHtml, view, lang, msg) {
  const langMeta = LANG_LABELS[lang];
  const metaEntry = msg.meta[view];
  const canonicalUrl = buildAbsoluteUrl(view, lang);
  const titleEsc = escapeHtml(metaEntry.title);
  const descEsc = escapeHtml(metaEntry.metaDescription);
  const dir = langMeta.rtl ? 'rtl' : 'ltr';

  const alternateLinks = SUPPORTED_LANGS.map(
    (altLang) =>
      `<link rel="alternate" hreflang="${altLang}" href="${escapeHtml(buildAbsoluteUrl(view, altLang))}" />`
  );
  alternateLinks.push(
    `<link rel="alternate" hreflang="x-default" href="${escapeHtml(buildAbsoluteUrl(view, 'en'))}" />`
  );

  const ogAlternates = SUPPORTED_LANGS.filter((alt) => alt !== lang).map(
    (alt) => `<meta property="og:locale:alternate" content="${LANG_LABELS[alt].locale}" />`
  );

  const jsonLdScripts = buildJsonLdScripts(view, lang, msg);

  let html = templateHtml;

  html = html.replace(/<html\b[^>]*>/i, `<html lang="${langMeta.htmlLang}" dir="${dir}">`);
  html = html.replace(/<title>[\s\S]*?<\/title>/i, `<title>${titleEsc}</title>`);
  html = html.replace(
    /<meta\s+name="description"\s+content="[^"]*"\s*\/?>/i,
    `<meta name="description" content="${descEsc}" />`
  );
  html = html.replace(
    /<link\s+rel="canonical"\s+href="[^"]*"\s*\/?>/i,
    `<link rel="canonical" href="${escapeHtml(canonicalUrl)}" />`
  );
  html = html.replace(
    /<meta\s+property="og:locale"\s+content="[^"]*"\s*\/?>/i,
    `<meta property="og:locale" content="${langMeta.locale}" />`
  );
  html = html.replace(
    /<meta\s+property="og:url"\s+content="[^"]*"\s*\/?>/i,
    `<meta property="og:url" content="${escapeHtml(canonicalUrl)}" />`
  );
  html = html.replace(
    /<meta\s+property="og:title"\s+content="[^"]*"\s*\/?>/i,
    `<meta property="og:title" content="${titleEsc}" />`
  );
  html = html.replace(
    /<meta\s+property="og:description"\s+content="[^"]*"\s*\/?>/i,
    `<meta property="og:description" content="${descEsc}" />`
  );
  html = html.replace(
    /<meta\s+name="twitter:title"\s+content="[^"]*"\s*\/?>/i,
    `<meta name="twitter:title" content="${titleEsc}" />`
  );
  html = html.replace(
    /<meta\s+name="twitter:description"\s+content="[^"]*"\s*\/?>/i,
    `<meta name="twitter:description" content="${descEsc}" />`
  );
  html = html.replace(
    /<link\s+id="tveezal-locale-font"\s+href="[^"]*"\s+rel="stylesheet"\s*\/?>/i,
    `<link id="tveezal-locale-font" href="${escapeHtml(langMeta.fontUrl)}" rel="stylesheet" />`
  );

  const headInject = `\n    ${alternateLinks.join('\n    ')}\n    ${ogAlternates.join('\n    ')}\n    ${jsonLdScripts}\n  </head>`;
  html = html.replace(/<\/head>/i, headInject);

  const staticFallback = buildStaticBodyFallback(view, lang, msg);
  html = html.replace(/<div id="root"><\/div>/i, `<div id="root">${staticFallback}</div>`);

  return html;
}

function buildEnRedirectStub(view, enMsg) {
  const targetPath = buildLocalizedPath(view, 'en');
  const targetAbs = buildAbsoluteUrl(view, 'en');
  const title = escapeHtml(enMsg.meta[view].title);
  return `<!doctype html>
<html lang="en" dir="ltr">
  <head>
    <meta charset="UTF-8" />
    <title>${title}</title>
    <link rel="canonical" href="${escapeHtml(targetAbs)}" />
    <meta http-equiv="refresh" content="0;url=${escapeHtml(targetPath)}" />
    <script>window.location.replace(${JSON.stringify(targetPath)});</script>
  </head>
  <body>
    <a href="${escapeHtml(targetPath)}">${title}</a>
  </body>
</html>
`;
}

function prerenderAllRoutes() {
  const baseTemplatePath = path.join(distDir, 'index.html');
  if (!fs.existsSync(baseTemplatePath)) {
    throw new Error(`Missing built dist/index.html at ${baseTemplatePath}. Run vite build first.`);
  }

  const templateHtml = fs.readFileSync(baseTemplatePath, 'utf8');
  const allMessages = loadAllMessages();

  let renderedCount = 0;
  for (const lang of SUPPORTED_LANGS) {
    const msg = allMessages[lang];
    for (const view of ALL_VIEWS) {
      const outPath = getOutputHtmlPath(view, lang);
      fs.mkdirSync(path.dirname(outPath), { recursive: true });
      const html = buildLocalizedHtmlPage(templateHtml, view, lang, msg);
      fs.writeFileSync(outPath, html, 'utf8');
      renderedCount++;
    }
  }

  // Emit static /en/... redirect stubs pointing canonically to /...
  let redirectStubsCount = 0;
  const enMsg = allMessages.en;
  for (const view of ALL_VIEWS) {
    const slug = ROUTE_SLUGS[view].en;
    const enStubPath = slug
      ? path.join(distDir, 'en', slug, 'index.html')
      : path.join(distDir, 'en', 'index.html');
    fs.mkdirSync(path.dirname(enStubPath), { recursive: true });
    fs.writeFileSync(enStubPath, buildEnRedirectStub(view, enMsg), 'utf8');
    redirectStubsCount++;
  }

  console.log(
    `Prerendered ${renderedCount} canonical localized SEO HTML pages (${ALL_VIEWS.length} views x ${SUPPORTED_LANGS.length} locales) + ${redirectStubsCount} /en redirect stubs into dist/ (origin: ${SITE_ORIGIN}).`
  );
}

prerenderAllRoutes();
