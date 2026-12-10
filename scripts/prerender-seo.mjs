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
  buildBlogArticlePath,
  buildBlogArticleAbsoluteUrl,
} from '../src/routeManifest.mjs';
import { BLOG_ARTICLES } from '../src/data/blogArticles.mjs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '..');
const distDir = path.join(rootDir, 'dist');
const messagesDir = path.join(rootDir, 'messages');

const LEGAL_DATE_ISO = '2026-12-06';
const OG_IMAGE_URL = 'https://tveezalbg.vercel.app/tveezal-bg-og-preview.png';
const SOFTWARE_APP_ID = 'https://tveezalbg.vercel.app/#software';
const FORMSPREE_URL = 'https://formspree.io/f/mbgyjyev';

const GALLERY_MEDIA = [
  {
    before: '/assets/media/tveezal-bg-people-before.webp',
    after: '/assets/media/tveezal-bg-people-after.webp',
    w: 1920,
    h: 1280,
  },
  {
    before: '/assets/media/tveezal-bg-product-before.webp',
    after: '/assets/media/tveezal-bg-product-after.webp',
    w: 1600,
    h: 1600,
  },
  {
    before: '/assets/media/tveezal-bg-car-before.webp',
    after: '/assets/media/tveezal-bg-car-after.webp',
    w: 1920,
    h: 1280,
  },
  {
    before: '/assets/media/tveezal-bg-object-before.webp',
    after: '/assets/media/tveezal-bg-object-after.webp',
    w: 1920,
    h: 1280,
  },
  {
    before: '/assets/media/tveezal-bg-logo-before.webp',
    after: '/assets/media/tveezal-bg-logo-cutout.webp',
    w: 1600,
    h: 1600,
  },
];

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

  if (view === 'home') {
    payloads.push({
      '@context': 'https://schema.org',
      '@type': 'SoftwareApplication',
      '@id': SOFTWARE_APP_ID,
      name: msg.common.brandName,
      operatingSystem: 'Web, Android, iOS, Windows, macOS',
      applicationCategory: 'MultimediaApplication',
      url: canonicalUrl,
      image: OG_IMAGE_URL,
      inLanguage: langMeta.htmlLang,
      description: metaEntry.metaDescription,
      offers: {
        '@type': 'Offer',
        price: '0',
        priceCurrency: 'INR',
      },
    });
  }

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
  } else if (view === 'api-pricing') {
    payloads.push({
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      inLanguage: langMeta.htmlLang,
      mainEntity: msg.apiPricing.faqs.map((item) => ({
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

function resolveActiveView(slug) {
  return ALL_VIEWS.includes(slug) ? slug : 'home';
}

function buildFeaturesMainHtml(lang, msg) {
  const f = msg.features;
  const p = msg.pricing;

  const comparisonRowsHtml = f.comparisonRows
    .map(
      (row) => `<tr>
            <th scope="row">${escapeHtml(row.cap)}</th>
            <td>${escapeHtml(row.free)}</td>
            <td>${escapeHtml(row.basic)}</td>
            <td>${escapeHtml(row.plus)}</td>
            <td>${escapeHtml(row.pro)}</td>
          </tr>`
    )
    .join('\n          ');

  const formatsRowsHtml = f.formatsRows
    .map(
      (row) => `<tr>
            <th scope="row">${escapeHtml(row.spec)}</th>
            <td>${escapeHtml(row.std)}</td>
            <td>${escapeHtml(row.note)}</td>
          </tr>`
    )
    .join('\n          ');

  const passportCardsHtml = f.passportPresets
    .map(
      (preset) => `<article>
          <span>${escapeHtml(preset.dims)}</span>
          <h3>${escapeHtml(preset.country)}</h3>
          <p>${escapeHtml(preset.bg)}</p>
          <p>${escapeHtml(preset.note)}</p>
          <a href="${escapeHtml(buildLocalizedPath('home', lang))}">${escapeHtml(f.passportUseCta)}</a>
        </article>`
    )
    .join('\n        ');

  const marketplaceCardsHtml = f.marketplacePresets
    .map(
      (mp) => `<article>
          <span>${escapeHtml(mp.spec)}</span>
          <h3>${escapeHtml(mp.platform)}</h3>
          <p>${escapeHtml(mp.desc)}</p>
          <a href="${escapeHtml(buildLocalizedPath(resolveActiveView(mp.slug), lang))}">${escapeHtml(mp.cta)}</a>
        </article>`
    )
    .join('\n        ');

  const galleryHtml = f.galleryPairs
    .map((pair, idx) => {
      const media = GALLERY_MEDIA[idx] || GALLERY_MEDIA[0];
      return `<article>
          <h3>${escapeHtml(pair.title)}</h3>
          <img src="${escapeHtml(media.before)}" alt="${escapeHtml(`${pair.title} ${f.galleryAltBeforeSuffix}`)}" width="${media.w}" height="${media.h}" loading="lazy" />
          <img src="${escapeHtml(media.after)}" alt="${escapeHtml(`${pair.title} ${f.galleryAltAfterSuffix}`)}" width="${media.w}" height="${media.h}" loading="lazy" />
        </article>`;
    })
    .join('\n        ');

  const guideStepsHtml = f.guideSteps
    .map(
      (step, idx) => `<article>
          <span>${idx + 1}</span>
          <h3>${escapeHtml(step.title)}</h3>
          <p>${escapeHtml(step.p1)}</p>
          <p>${escapeHtml(step.p2)}</p>
        </article>`
    )
    .join('\n        ');

  const builtForHtml = f.builtForCards
    .map((card) => {
      const href = buildLocalizedPath(resolveActiveView(card.slug), lang);
      return `<article>
          <h3><a href="${escapeHtml(href)}">${escapeHtml(card.title)}</a></h3>
          <p>${escapeHtml(card.p1)}</p>
          <p>${escapeHtml(card.p2)}</p>
          <a href="${escapeHtml(href)}">${escapeHtml(card.cta)}</a>
        </article>`;
    })
    .join('\n        ');

  const faqsHtml = f.faqs
    .map(
      (item) => `          <dt>${escapeHtml(item.q)}</dt>
          <dd>${escapeHtml(item.a)}</dd>`
    )
    .join('\n');

  const testimonialsHtml = msg.home.testimonials
    .map(
      (item) => `<article>
          <p>${escapeHtml(item.quote)}</p>
          <p><strong>${escapeHtml(item.name)}</strong> — ${escapeHtml(item.role)}</p>
        </article>`
    )
    .join('\n        ');

  return `<main>
        <section>
          <span>${escapeHtml(f.badge)}</span>
          <h1>${escapeHtml(f.h1)}</h1>
          <p>${escapeHtml(f.oldSubtitle)}</p>
          <p>${escapeHtml(f.description)}</p>
        </section>

        <section aria-label="${escapeHtml(f.keyFeaturesHeading)}">
          <h2>${escapeHtml(f.keyFeaturesHeading)}</h2>

          <article>
            <img src="/assets/media/tveezal-bg-portrait-hair-cutout.webp" alt="${escapeHtml(f.block1Alt)}" width="1264" height="1632" loading="lazy" />
            <span>${escapeHtml(f.block1Badge)}</span>
            <h3>${escapeHtml(f.block1Title)}</h3>
            <p>${escapeHtml(f.block1P1)}</p>
            <p>${escapeHtml(f.block1P2)}</p>
            <ul>
              ${f.block1Bullets.map((b) => `<li>${escapeHtml(b)}</li>`).join('\n              ')}
            </ul>
            <a href="${escapeHtml(buildLocalizedPath('home', lang))}">${escapeHtml(f.block1CtaPrimary)}</a>
          </article>

          <article>
            <img src="/assets/media/tveezal-bg-product-ecommerce-cutout.webp" alt="${escapeHtml(f.block2Alt)}" width="1920" height="1280" loading="lazy" />
            <span>${escapeHtml(f.block2Badge)}</span>
            <h3>${escapeHtml(f.block2Title)}</h3>
            <p>${escapeHtml(f.block2P1)}</p>
            <p>${escapeHtml(f.block2P2)}</p>
            <ul>
              ${f.block2Bullets.map((b) => `<li>${escapeHtml(b)}</li>`).join('\n              ')}
            </ul>
            <a href="${escapeHtml(buildLocalizedPath('home', lang))}">${escapeHtml(f.block2CtaPrimary)}</a>
          </article>

          <article>
            <img src="/assets/media/tveezal-bg-hd-batch-showcase.webp" alt="${escapeHtml(f.block3Alt)}" width="1920" height="1280" loading="lazy" />
            <span>${escapeHtml(f.block3Badge)}</span>
            <h3>${escapeHtml(f.block3Title)}</h3>
            <p>${escapeHtml(f.block3P1)}</p>
            <p>${escapeHtml(f.block3P2)}</p>
            <ul>
              ${f.block3Bullets.map((b) => `<li>${escapeHtml(b)}</li>`).join('\n              ')}
            </ul>
            <a href="${escapeHtml(buildLocalizedPath('bulk-background-remover', lang))}">${escapeHtml(f.block3Cta)}</a>
          </article>
        </section>

        <section aria-label="${escapeHtml(f.comparisonHeading)}">
          <h2>${escapeHtml(f.comparisonHeading)}</h2>
          <p>${escapeHtml(f.comparisonSub)}</p>
          <table>
            <thead>
              <tr>
                <th scope="col">${escapeHtml(f.comparisonCol1)}</th>
                <th scope="col">${escapeHtml(f.comparisonCol2)}</th>
                <th scope="col">${escapeHtml(p.basicName)}</th>
                <th scope="col">${escapeHtml(p.plusName)}</th>
                <th scope="col">${escapeHtml(p.proName)}</th>
              </tr>
            </thead>
            <tbody>
              ${comparisonRowsHtml}
            </tbody>
          </table>
        </section>

        <section aria-label="${escapeHtml(f.formatsHeading)}">
          <h2>${escapeHtml(f.formatsHeading)}</h2>
          <p>${escapeHtml(f.formatsSub)}</p>
          <table>
            <thead>
              <tr>
                <th scope="col">${escapeHtml(f.formatsCol1)}</th>
                <th scope="col">${escapeHtml(f.formatsCol2)}</th>
                <th scope="col">${escapeHtml(f.formatsCol3)}</th>
              </tr>
            </thead>
            <tbody>
              ${formatsRowsHtml}
            </tbody>
          </table>
        </section>

        <section aria-label="${escapeHtml(f.passportHeading)}">
          <h2>${escapeHtml(f.passportHeading)}</h2>
          <p>${escapeHtml(f.passportSub)}</p>
          ${passportCardsHtml}
        </section>

        <section aria-label="${escapeHtml(f.marketplaceHeading)}">
          <h2>${escapeHtml(f.marketplaceHeading)}</h2>
          <p>${escapeHtml(f.marketplaceSub)}</p>
          ${marketplaceCardsHtml}
        </section>

        <section aria-label="${escapeHtml(f.galleryHeading)}">
          <h2>${escapeHtml(f.galleryHeading)}</h2>
          <p>${escapeHtml(f.gallerySub)}</p>
          ${galleryHtml}
        </section>

        <section aria-label="${escapeHtml(f.guideHeading)}">
          <span>${escapeHtml(f.guideBadge)}</span>
          <h2>${escapeHtml(f.guideHeading)}</h2>
          <p>${escapeHtml(f.guideSub)}</p>
          ${guideStepsHtml}
        </section>

        <section aria-label="${escapeHtml(f.builtForHeading)}">
          <span>${escapeHtml(f.builtForBadge)}</span>
          <h2>${escapeHtml(f.builtForHeading)}</h2>
          <p>${escapeHtml(f.builtForSub)}</p>
          ${builtForHtml}
        </section>

        <section aria-label="${escapeHtml(f.faqHeading)}">
          <h2>${escapeHtml(f.faqHeading)}</h2>
          <p>${escapeHtml(f.faqSub)}</p>
          <dl>
${faqsHtml}
          </dl>
        </section>

        <section aria-label="${escapeHtml(f.privacyHeading)}">
          <span>${escapeHtml(f.privacyBadge)}</span>
          <h2>${escapeHtml(f.privacyHeading)}</h2>
          <p>${escapeHtml(f.privacySub)}</p>
          <ul>
            <li>${escapeHtml(f.privacyPill1)}</li>
            <li>${escapeHtml(f.privacyPill2)}</li>
            <li>${escapeHtml(f.privacyPill3)}</li>
          </ul>
          <a href="${escapeHtml(buildLocalizedPath('privacy', lang))}">${escapeHtml(f.privacyCta)}</a>
        </section>

        <section aria-label="${escapeHtml(f.apiHeading)}">
          <article>
            <span>${escapeHtml(f.apiBadge)}</span>
            <h2>${escapeHtml(f.apiHeading)}</h2>
            <p>${escapeHtml(f.apiSub)}</p>
            <form action="${FORMSPREE_URL}" method="POST">
              <input type="hidden" name="type" value="API Waitlist" />
              <input type="email" name="email" required placeholder="${escapeHtml(f.apiEmailPh)}" />
              <button type="submit">${escapeHtml(f.waitlistBtn)}</button>
            </form>
          </article>
        </section>

        <section aria-label="${escapeHtml(f.testimonialsHeading)}">
          <h2>${escapeHtml(f.testimonialsHeading)}</h2>
          <p>${escapeHtml(f.testimonialsSub)}</p>
          ${testimonialsHtml}
        </section>
      </main>`;
}

function buildStaticBodyFallback(view, lang, msg) {
  const metaEntry = msg.meta[view];
  const langMeta = LANG_LABELS[lang];
  const currentYear = String(new Date().getUTCFullYear());
  const formattedLegalDate = formatLocaleDate(lang, LEGAL_DATE_ISO);
  const copyrightText = msg.common.copyright.replace(/\{year\}/g, currentYear);

  const navLinksHtml = ['home', 'features', 'pricing', 'api-pricing', 'blog', 'about', 'contact']
    .map(
      (navView) =>
        `<a href="${escapeHtml(buildLocalizedPath(navView, lang))}">${escapeHtml(
          navView === 'home'
            ? msg.nav.removeBackground
            : navView === 'api-pricing'
            ? msg.nav.apiPlans
            : msg.meta[navView].breadcrumbLabel
        )}</a>`
    )
    .join(' | ');

  const langSwitcherHtml = SUPPORTED_LANGS.map((l) => {
    const info = LANG_LABELS[l];
    return `<a href="${escapeHtml(buildLocalizedPath(view, l))}" hreflang="${escapeHtml(l)}">${escapeHtml(
      info.short
    )}</a>`;
  }).join(' · ');

  let mainHtml = '';
  if (view === 'features') {
    mainHtml = buildFeaturesMainHtml(lang, msg);
  } else {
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
    } else if (view === 'pricing') {
      h1Text = msg.pricing.h1;
      subtitleText = msg.pricing.subtitle;
      paragraphs.push(
        `${msg.pricing.basicName}: ${msg.pricing.basicQuota}`,
        `${msg.pricing.plusName}: ${msg.pricing.plusQuota}`,
        `${msg.pricing.proName}: ${msg.pricing.proQuota}`
      );
      faqs = msg.pricing.faqs;
    } else if (view === 'api-pricing') {
      h1Text = msg.apiPricing.h1;
      subtitleText = msg.apiPricing.subtitle;
      paragraphs.push(
        `${msg.apiPricing.starterName}: ${msg.apiPricing.starterQuota} (${msg.apiPricing.starterRpm})`,
        `${msg.apiPricing.growthName}: ${msg.apiPricing.growthQuota} (${msg.apiPricing.growthRpm})`,
        `${msg.apiPricing.scaleName}: ${msg.apiPricing.scaleQuota} (${msg.apiPricing.scaleRpm})`,
        msg.apiPricing.rule1Desc,
        msg.apiPricing.rule2Desc,
        msg.apiPricing.rule3Desc
      );
      faqs = msg.apiPricing.faqs;
    } else if (view === 'blog') {
      h1Text = msg.blog.h1;
      subtitleText = msg.blog.subtitle;
      for (const article of BLOG_ARTICLES) {
        paragraphs.push(`${article.title} — ${article.summary}`);
      }
    } else if (view === 'about') {
      h1Text = msg.about.h1;
      subtitleText = msg.about.p1;
      paragraphs.push(
        `${msg.about.sec1Title}: ${msg.about.sec1Body}`,
        `${msg.about.sec2Title}: ${msg.about.sec2Body}`,
        `${msg.about.sec3Title}: ${msg.about.sec3Body}`,
        `${msg.about.sec4Title}: ${msg.about.sec4Body}`,
        msg.about.emotchNote
      );
    } else if (view === 'contact') {
      h1Text = msg.contact.h1;
      subtitleText = msg.contact.subtitle;
      paragraphs.push(msg.contact.formSub);
    } else if (view === 'privacy') {
      h1Text = msg.privacy.h1;
      subtitleText = msg.privacy.updatedLabel.replace(/\{date\}/g, formattedLegalDate);
      paragraphs.push(
        msg.privacy.intro,
        `${msg.privacy.sec1Title}: ${msg.privacy.sec1Body}`,
        `${msg.privacy.sec2Title}: ${msg.privacy.sec2Body}`,
        `${msg.privacy.sec3Title}: ${msg.privacy.sec3Body}`,
        msg.privacy.autoDeleteHighlight,
        `${msg.privacy.sec4Title}: ${msg.privacy.sec4Body}`,
        `${msg.privacy.sec5Title}: ${msg.privacy.sec5Body}`,
        `${msg.privacy.sec6Title}: ${msg.privacy.sec6Body}`,
        `${msg.privacy.sec7Title}: ${msg.privacy.sec7Body}`,
        `${msg.privacy.sec8Title}: ${msg.privacy.sec8Body}`
      );
    } else if (view === 'terms') {
      h1Text = msg.terms.h1;
      subtitleText = msg.terms.updatedLabel.replace(/\{date\}/g, formattedLegalDate);
      paragraphs.push(
        msg.terms.intro,
        `${msg.terms.sec1Title}: ${msg.terms.sec1Body}`,
        `${msg.terms.sec2Title}: ${msg.terms.sec2Body}`,
        `${msg.terms.sec3Title}: ${msg.terms.sec3Body}`,
        `${msg.terms.sec4Title}: ${msg.terms.sec4Body}`,
        `${msg.terms.sec5Title}: ${msg.terms.sec5Body}`,
        `${msg.terms.sec6Title}: ${msg.terms.sec6Body}`,
        `${msg.terms.sec7Title}: ${msg.terms.sec7Body}`,
        `${msg.terms.sec8Title}: ${msg.terms.sec8Body}`,
        `${msg.terms.sec9Title}: ${msg.terms.sec9Body}`,
        `${msg.terms.sec10Title}: ${msg.terms.sec10Body}`,
        `${msg.terms.sec11Title}: ${msg.terms.sec11Body}`,
        `${msg.terms.sec12Title}: ${msg.terms.sec12Body}`,
        `${msg.terms.sec13Title}: ${msg.terms.sec13Body}`,
        `${msg.terms.sec14Title}: ${msg.terms.sec14Body}`,
        `${msg.terms.sec15Title}: ${msg.terms.sec15Body}`,
        `${msg.terms.sec16Title}: ${msg.terms.sec16Body}`,
        `${msg.terms.sec17Title}: ${msg.terms.sec17Body}`,
        `${msg.terms.sec18Title}: ${msg.terms.sec18Body}`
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

    mainHtml = `<main>
        <h1>${escapeHtml(h1Text)}</h1>
        <p>${escapeHtml(subtitleText)}</p>
        ${paragraphsHtml}
        ${faqHtml}
      </main>`;
  }

  const brandFirstWord = (msg.common.brandName || 'Tveezal BG').split(' ')[0] || 'Tveezal';

  return `<div dir="${langMeta.rtl ? 'rtl' : 'ltr'}" style="position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0,0,0,0);white-space:nowrap;border:0;">
      <header>
        <a href="${escapeHtml(buildLocalizedPath('home', lang))}"><strong><span>${escapeHtml(
          brandFirstWord
        )}</span> <span style="color:#FBBF24">${escapeHtml(msg.common.badgeBg)}</span></strong></a>
        <nav aria-label="${escapeHtml(msg.common.navPagesTitle)}">${navLinksHtml}</nav>
      </header>
      ${mainHtml}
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
    /<meta\s+property="og:image"\s+content="[^"]*"\s*\/?>/i,
    `<meta property="og:image" content="${OG_IMAGE_URL}" />`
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
    /<meta\s+name="twitter:image"\s+content="[^"]*"\s*\/?>/i,
    `<meta name="twitter:image" content="${OG_IMAGE_URL}" />`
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

function buildBlogArticleHtmlPage(templateHtml, article, lang, msg) {
  const langMeta = LANG_LABELS[lang];
  const canonicalUrl = buildBlogArticleAbsoluteUrl(article.slug, lang);
  const titleEsc = escapeHtml(article.metaTitle);
  const descEsc = escapeHtml(article.metaDescription);
  const dir = langMeta.rtl ? 'rtl' : 'ltr';

  const alternateLinks = SUPPORTED_LANGS.map(
    (altLang) =>
      `<link rel="alternate" hreflang="${altLang}" href="${escapeHtml(buildBlogArticleAbsoluteUrl(article.slug, altLang))}" />`
  );
  alternateLinks.push(
    `<link rel="alternate" hreflang="x-default" href="${escapeHtml(buildBlogArticleAbsoluteUrl(article.slug, 'en'))}" />`
  );

  const ogAlternates = SUPPORTED_LANGS.filter((alt) => alt !== lang).map(
    (alt) => `<meta property="og:locale:alternate" content="${LANG_LABELS[alt].locale}" />`
  );

  const jsonLdScripts = [
    {
      '@context': 'https://schema.org',
      '@type': 'BlogPosting',
      headline: article.title,
      description: article.metaDescription,
      datePublished: article.publishedAt,
      dateModified: article.publishedAt,
      inLanguage: langMeta.htmlLang,
      url: canonicalUrl,
      mainEntityOfPage: canonicalUrl,
      image: OG_IMAGE_URL,
      keywords: article.keywords.join(', '),
      author: { '@type': 'Organization', name: msg.common.brandName },
      publisher: { '@type': 'Organization', name: msg.common.brandName },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        {
          '@type': 'ListItem',
          position: 1,
          name: msg.meta.home.breadcrumbLabel,
          item: buildAbsoluteUrl('home', lang),
        },
        {
          '@type': 'ListItem',
          position: 2,
          name: msg.meta.blog.breadcrumbLabel,
          item: buildAbsoluteUrl('blog', lang),
        },
        {
          '@type': 'ListItem',
          position: 3,
          name: article.title,
          item: canonicalUrl,
        },
      ],
    },
  ]
    .map((payload) => `<script type="application/ld+json">${JSON.stringify(payload)}</script>`)
    .join('\n    ');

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
    /<meta\s+property="og:image"\s+content="[^"]*"\s*\/?>/i,
    `<meta property="og:image" content="${OG_IMAGE_URL}" />`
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
    /<meta\s+name="twitter:image"\s+content="[^"]*"\s*\/?>/i,
    `<meta name="twitter:image" content="${OG_IMAGE_URL}" />`
  );
  html = html.replace(
    /<link\s+id="tveezal-locale-font"\s+href="[^"]*"\s+rel="stylesheet"\s*\/?>/i,
    `<link id="tveezal-locale-font" href="${escapeHtml(langMeta.fontUrl)}" rel="stylesheet" />`
  );

  const headInject = `\n    <meta property="og:type" content="article" />\n    ${alternateLinks.join('\n    ')}\n    ${ogAlternates.join('\n    ')}\n    ${jsonLdScripts}\n  </head>`;
  html = html.replace(/<\/head>/i, headInject);

  const sectionsHtml = article.sections
    .map(
      (sec) =>
        `<section><h2>${escapeHtml(sec.heading)}</h2>${sec.paragraphs
          .map((p) => `<p>${escapeHtml(p)}</p>`)
          .join('')}${
          sec.steps
            ? `<ol>${sec.steps.map((s) => `<li>${escapeHtml(s)}</li>`).join('')}</ol>`
            : ''
        }</section>`
    )
    .join('\n');

  const staticFallback = `<div dir="${dir}" lang="${langMeta.htmlLang}" style="max-width:900px;margin:0 auto;padding:24px;">
      <p><a href="${escapeHtml(buildLocalizedPath('blog', lang))}">${escapeHtml(msg.blog.backToAll)}</a></p>
      <article>
        <h1>${escapeHtml(article.title)}</h1>
        <p>${escapeHtml(article.summary)}</p>
        ${sectionsHtml}
        <p><strong>${escapeHtml(msg.blog.keyTakeaway)}:</strong> ${escapeHtml(article.takeaway)}</p>
      </article>
      <p><a href="${escapeHtml(buildLocalizedPath('home', lang))}">${escapeHtml(msg.blog.ctaTryNow)}</a> · <a href="${escapeHtml(buildLocalizedPath('pricing', lang))}">${escapeHtml(msg.blog.ctaViewPricing)}</a></p>
    </div>`;

  html = html.replace(/<div id="root"><\/div>/i, `<div id="root">${staticFallback}</div>`);
  return html;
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

  // Prerender all 20 individual blog articles across all 24 locales
  let blogArticleCount = 0;
  for (const lang of SUPPORTED_LANGS) {
    const msg = allMessages[lang];
    const blogSlugSegment = ROUTE_SLUGS.blog[lang] ?? ROUTE_SLUGS.blog.en;
    for (const article of BLOG_ARTICLES) {
      const outPath =
        lang === 'en'
          ? path.join(distDir, blogSlugSegment, article.slug, 'index.html')
          : path.join(distDir, lang, blogSlugSegment, article.slug, 'index.html');
      fs.mkdirSync(path.dirname(outPath), { recursive: true });
      const html = buildBlogArticleHtmlPage(templateHtml, article, lang, msg);
      fs.writeFileSync(outPath, html, 'utf8');
      blogArticleCount++;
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
    `Prerendered ${renderedCount} canonical localized SEO HTML pages (${ALL_VIEWS.length} views x ${SUPPORTED_LANGS.length} locales) + ${blogArticleCount} blog article pages (${BLOG_ARTICLES.length} articles x ${SUPPORTED_LANGS.length} locales) + ${redirectStubsCount} /en redirect stubs into dist/ (origin: ${SITE_ORIGIN}).`
  );
}

prerenderAllRoutes();
