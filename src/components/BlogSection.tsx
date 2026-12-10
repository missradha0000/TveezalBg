import React, { useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Clock,
  Code2,
  Search,
  Sparkles,
  X,
} from 'lucide-react';
import {
  BLOG_ARTICLES,
  BlogArticle,
  BlogCategoryId,
  getBlogArticleBySlug,
} from '../data/blogArticles.mjs';
import {
  buildBlogArticlePath,
  buildLocalizedPath,
  formatLocaleDate,
  formatLocaleNumber,
  formatMessage,
  LocaleMessages,
  SupportedLang,
} from '../i18n';

type CategoryFilter = 'all' | BlogCategoryId;

interface BlogSectionProps {
  lang: SupportedLang;
  blog: LocaleMessages['blog'];
  activeArticleSlug: string | null;
  onOpenArticle: (slug: string) => void;
  onBackToAllBlogs: () => void;
  onNavigateHome: () => void;
  onNavigatePricing: () => void;
  onNavigateApiPricing: () => void;
}

const CATEGORY_BADGE_STYLES: Record<BlogCategoryId, string> = {
  'how-to': 'bg-amber-50 text-amber-800 border-amber-200/80',
  ecommerce: 'bg-emerald-50 text-emerald-800 border-emerald-200/80',
  creators: 'bg-purple-50 text-purple-800 border-purple-200/80',
  'api-plans': 'bg-sky-50 text-sky-800 border-sky-200/80',
};

export const BlogSection: React.FC<BlogSectionProps> = ({
  lang,
  blog,
  activeArticleSlug,
  onOpenArticle,
  onBackToAllBlogs,
  onNavigateHome,
  onNavigatePricing,
  onNavigateApiPricing,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<CategoryFilter>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const categoryLabels: Record<CategoryFilter, string> = {
    all: blog.catAll,
    'how-to': blog.catHowTo,
    ecommerce: blog.catEcommerce,
    creators: blog.catCreators,
    'api-plans': blog.catApiPlans,
  };

  const categoryCounts = useMemo(() => {
    const counts: Record<CategoryFilter, number> = {
      all: BLOG_ARTICLES.length,
      'how-to': 0,
      ecommerce: 0,
      creators: 0,
      'api-plans': 0,
    };
    for (const article of BLOG_ARTICLES) {
      counts[article.category] += 1;
    }
    return counts;
  }, []);

  const activeArticle: BlogArticle | undefined = useMemo(
    () => (activeArticleSlug ? getBlogArticleBySlug(activeArticleSlug) : undefined),
    [activeArticleSlug]
  );

  const filteredArticles = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return BLOG_ARTICLES.filter((article) => {
      if (selectedCategory !== 'all' && article.category !== selectedCategory) {
        return false;
      }
      if (!q) return true;
      const haystack = [
        article.title,
        article.summary,
        article.metaDescription,
        categoryLabels[article.category],
        ...article.keywords,
        ...article.sections.map((s) => s.heading),
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [selectedCategory, searchQuery, blog]);

  const relatedArticles = useMemo(() => {
    if (!activeArticle) return [];
    const sameCategory = BLOG_ARTICLES.filter(
      (a) => a.category === activeArticle.category && a.slug !== activeArticle.slug
    );
    return sameCategory.slice(0, 3);
  }, [activeArticle]);

  // ---------------- FULL ARTICLE READER VIEW ----------------
  if (activeArticle) {
    const articleDate = formatLocaleDate(lang, activeArticle.publishedAt);
    const readTimeText = formatMessage(blog.readTime, lang, {
      minutes: activeArticle.readTimeMinutes,
    });

    return (
      <div className="py-6 sm:py-10 space-y-8 max-w-4xl mx-auto">
        {/* Top Back Navigation */}
        <div className="flex items-center justify-between gap-3">
          <a
            href={buildLocalizedPath('blog', lang)}
            onClick={(e) => {
              e.preventDefault();
              onBackToAllBlogs();
            }}
            className="min-h-[42px] inline-flex items-center gap-2 bg-white hover:bg-[#FEFCE8] text-[#18181B] px-4 py-2 rounded-xl text-xs sm:text-sm font-bold border border-black/10 shadow-xs transition"
          >
            <ArrowLeft className="w-4 h-4 rtl:rotate-180 shrink-0" aria-hidden="true" />
            <span>{blog.backToAll}</span>
          </a>
        </div>

        {/* Full Article White Card */}
        <article className="bg-white rounded-3xl p-6 sm:p-11 shadow-sm border border-black/10 space-y-7">
          <header className="space-y-4 border-b border-zinc-100 pb-6">
            <div className="flex flex-wrap items-center gap-2.5">
              <span
                className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-extrabold border ${CATEGORY_BADGE_STYLES[activeArticle.category]}`}
              >
                {categoryLabels[activeArticle.category]}
              </span>
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-zinc-500">
                <Clock className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>{readTimeText}</span>
              </span>
              <span className="text-zinc-300" aria-hidden="true">
                •
              </span>
              <time
                dateTime={activeArticle.publishedAt}
                className="text-xs font-semibold text-zinc-500"
              >
                {articleDate}
              </time>
            </div>

            <h1 className="text-2xl sm:text-4xl font-extrabold text-[#18181B] tracking-tight leading-tight text-balance">
              {activeArticle.title}
            </h1>

            <p className="text-sm sm:text-base text-zinc-600 font-medium leading-relaxed">
              {activeArticle.summary}
            </p>
          </header>

          {/* Structured Sections */}
          <div className="space-y-7">
            {activeArticle.sections.map((section, sectionIdx) => (
              <section key={sectionIdx} className="space-y-3.5">
                <h2 className="text-lg sm:text-2xl font-extrabold text-[#18181B] tracking-tight leading-snug">
                  {section.heading}
                </h2>

                {section.paragraphs.map((para, pIdx) => (
                  <p
                    key={pIdx}
                    className="text-sm sm:text-[15px] text-zinc-700 font-medium leading-relaxed"
                  >
                    {para}
                  </p>
                ))}

                {section.steps && section.steps.length > 0 && (
                  <ol className="space-y-2.5 pt-1">
                    {section.steps.map((step, sIdx) => (
                      <li
                        key={sIdx}
                        className="flex items-start gap-3 bg-zinc-50/90 border border-zinc-200/70 rounded-2xl p-3.5 sm:p-4"
                      >
                        <span className="w-6 h-6 rounded-lg bg-[#FEFCE8] border border-[#FBBF24]/80 text-[#18181B] text-xs font-extrabold flex items-center justify-center shrink-0 mt-0.5 tabular-nums">
                          {sIdx + 1}
                        </span>
                        <span className="text-xs sm:text-sm text-zinc-700 font-medium leading-relaxed">
                          {step}
                        </span>
                      </li>
                    ))}
                  </ol>
                )}

                {section.codeSnippet && (
                  <pre className="bg-[#18181B] text-amber-100 rounded-2xl p-4 sm:p-5 overflow-x-auto text-xs sm:text-[13px] leading-relaxed font-mono border border-black/15">
                    <code>{section.codeSnippet}</code>
                  </pre>
                )}
              </section>
            ))}
          </div>

          {/* Key Takeaway Callout */}
          <div className="bg-[#FEFCE8] border border-[#FBBF24]/70 rounded-2xl p-5 flex items-start gap-3.5">
            <div className="w-9 h-9 rounded-xl bg-white border border-[#FBBF24]/80 flex items-center justify-center shrink-0 mt-0.5">
              <CheckCircle2 className="w-4 h-4 text-amber-700" aria-hidden="true" />
            </div>
            <div className="space-y-1">
              <p className="text-xs font-extrabold tracking-wide text-amber-800">
                {blog.keyTakeaway}
              </p>
              <p className="text-xs sm:text-sm text-[#18181B] font-semibold leading-relaxed">
                {activeArticle.takeaway}
              </p>
            </div>
          </div>
        </article>

        {/* Action CTA Card */}
        <section className="bg-white rounded-3xl p-6 sm:p-8 shadow-sm border border-black/10 space-y-5">
          <div className="space-y-2">
            <h2 className="text-xl sm:text-2xl font-extrabold text-[#18181B] tracking-tight">
              {blog.ctaCardTitle}
            </h2>
            <p className="text-xs sm:text-sm text-zinc-600 font-medium leading-relaxed max-w-2xl">
              {blog.ctaCardDesc}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <a
              href={buildLocalizedPath('home', lang)}
              onClick={(e) => {
                e.preventDefault();
                onNavigateHome();
              }}
              className={`min-h-[44px] inline-flex items-center gap-2 px-5 py-2.5 rounded-xl font-bold text-xs sm:text-sm transition ${
                activeArticle.ctaType === 'home'
                  ? 'bg-[#18181B] hover:bg-black text-white shadow-xs'
                  : 'bg-[#FEFCE8] hover:bg-amber-100 text-[#18181B] border border-[#FBBF24]/70'
              }`}
            >
              <Sparkles className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>{blog.ctaTryNow}</span>
            </a>

            <a
              href={buildLocalizedPath('pricing', lang)}
              onClick={(e) => {
                e.preventDefault();
                onNavigatePricing();
              }}
              className={`min-h-[44px] inline-flex items-center gap-2 px-5 py-2.5 rounded-xl font-bold text-xs sm:text-sm transition ${
                activeArticle.ctaType === 'pricing'
                  ? 'bg-[#18181B] hover:bg-black text-white shadow-xs'
                  : 'bg-zinc-50 hover:bg-zinc-100 text-[#18181B] border border-zinc-200'
              }`}
            >
              <span>{blog.ctaViewPricing}</span>
              <ArrowRight className="w-3.5 h-3.5 rtl:rotate-180 shrink-0" aria-hidden="true" />
            </a>

            <a
              href={buildLocalizedPath('api-pricing', lang)}
              onClick={(e) => {
                e.preventDefault();
                onNavigateApiPricing();
              }}
              className={`min-h-[44px] inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl font-bold text-xs sm:text-sm transition ${
                activeArticle.ctaType === 'api-pricing'
                  ? 'bg-[#18181B] hover:bg-black text-white shadow-xs'
                  : 'bg-zinc-50 hover:bg-zinc-100 text-[#18181B] border border-zinc-200'
              }`}
            >
              <Code2 className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>{blog.ctaViewApi}</span>
            </a>
          </div>
        </section>

        {/* Related Articles */}
        {relatedArticles.length > 0 && (
          <section className="space-y-4">
            <div className="flex items-center justify-between gap-3">
              <h2 className="text-lg sm:text-xl font-extrabold text-[#18181B] tracking-tight">
                {blog.relatedTitle}
              </h2>
              <a
                href={buildLocalizedPath('blog', lang)}
                onClick={(e) => {
                  e.preventDefault();
                  onBackToAllBlogs();
                }}
                className="text-xs font-bold text-[#18181B] hover:underline inline-flex items-center gap-1"
              >
                <span>{blog.backToAll}</span>
                <ArrowRight className="w-3.5 h-3.5 rtl:rotate-180" aria-hidden="true" />
              </a>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {relatedArticles.map((rel) => (
                <a
                  key={rel.slug}
                  href={buildBlogArticlePath(rel.slug, lang)}
                  onClick={(e) => {
                    e.preventDefault();
                    onOpenArticle(rel.slug);
                  }}
                  className="group bg-white rounded-2xl p-5 shadow-sm border border-black/10 hover:border-[#FBBF24] hover:shadow-md transition flex flex-col justify-between gap-3"
                >
                  <div className="space-y-2.5">
                    <span
                      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-extrabold border ${CATEGORY_BADGE_STYLES[rel.category]}`}
                    >
                      {categoryLabels[rel.category]}
                    </span>
                    <h3 className="text-sm font-extrabold text-[#18181B] group-hover:text-amber-700 transition leading-snug">
                      {rel.title}
                    </h3>
                  </div>
                  <span className="inline-flex items-center gap-1 text-xs font-bold text-[#18181B]">
                    <span>{blog.readArticle}</span>
                    <ArrowRight
                      className="w-3.5 h-3.5 rtl:rotate-180 transition-transform group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </span>
                </a>
              ))}
            </div>
          </section>
        )}
      </div>
    );
  }

  // ---------------- MAIN BLOG LIST VIEW ----------------
  const filterOrder: CategoryFilter[] = ['all', 'how-to', 'ecommerce', 'creators', 'api-plans'];

  return (
    <div className="py-6 sm:py-10 space-y-8 max-w-5xl mx-auto">
      {/* Page Header */}
      <header className="text-center space-y-4 max-w-3xl mx-auto">
        <div className="inline-flex items-center gap-2 bg-[#FBBF24]/20 border border-[#FBBF24] px-4 py-1.5 rounded-full text-xs font-extrabold text-[#18181B]">
          <BookOpen className="w-4 h-4 text-[#18181B]" aria-hidden="true" />
          <span>{blog.badge}</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-extrabold text-[#18181B] tracking-tight leading-tight text-balance">
          {blog.h1}
        </h1>
        <p className="text-zinc-700 text-sm sm:text-base font-medium leading-relaxed">
          {blog.subtitle}
        </p>
      </header>

      {/* Category Filter Tabs + Search Box Card */}
      <section className="bg-white rounded-3xl p-4 sm:p-5 shadow-sm border border-black/10 space-y-4">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          {/* Category Tabs */}
          <div className="flex flex-wrap items-center gap-2" role="tablist">
            {filterOrder.map((catId) => {
              const isActive = selectedCategory === catId;
              return (
                <button
                  key={catId}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setSelectedCategory(catId)}
                  className={`min-h-[38px] inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-extrabold transition cursor-pointer ${
                    isActive
                      ? 'bg-[#18181B] text-white shadow-xs'
                      : 'bg-zinc-50 hover:bg-[#FEFCE8] text-zinc-700 border border-zinc-200/90'
                  }`}
                >
                  <span>{categoryLabels[catId]}</span>
                  <span
                    className={`px-1.5 py-0.5 rounded-md text-[10px] font-extrabold tabular-nums ${
                      isActive ? 'bg-white/15 text-amber-200' : 'bg-white text-zinc-600 border border-zinc-200/80'
                    }`}
                  >
                    {formatLocaleNumber(lang, categoryCounts[catId])}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Search Input */}
          <div className="relative w-full lg:w-80 shrink-0">
            <Search
              className="w-4 h-4 text-zinc-400 absolute start-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={blog.searchPlaceholder}
              aria-label={blog.searchAriaLabel}
              className="w-full min-h-[42px] ps-10 pe-9 py-2 rounded-xl bg-zinc-50 border border-zinc-200 text-xs sm:text-sm font-medium text-[#18181B] placeholder:text-zinc-400 focus:outline-none focus:bg-white focus:border-[#18181B] transition"
            />
            {searchQuery.length > 0 && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label={blog.clearSearch}
                className="w-7 h-7 rounded-lg hover:bg-zinc-200/70 text-zinc-500 hover:text-[#18181B] flex items-center justify-center absolute end-1.5 top-1/2 -translate-y-1/2 transition cursor-pointer"
              >
                <X className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            )}
          </div>
        </div>

        <div className="flex items-center justify-between text-xs font-semibold text-zinc-500 pt-1 border-t border-zinc-100">
          <span>
            {formatMessage(blog.showingCount, lang, {
              count: filteredArticles.length,
              total: BLOG_ARTICLES.length,
            })}
          </span>
          {(selectedCategory !== 'all' || searchQuery.trim().length > 0) && (
            <button
              type="button"
              onClick={() => {
                setSelectedCategory('all');
                setSearchQuery('');
              }}
              className="text-xs font-extrabold text-amber-700 hover:text-[#18181B] transition cursor-pointer"
            >
              {blog.resetFilters}
            </button>
          )}
        </div>
      </section>

      {/* Article Cards Grid */}
      {filteredArticles.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredArticles.map((article) => {
            const readTimeText = formatMessage(blog.readTime, lang, {
              minutes: article.readTimeMinutes,
            });
            return (
              <a
                key={article.slug}
                href={buildBlogArticlePath(article.slug, lang)}
                onClick={(e) => {
                  e.preventDefault();
                  onOpenArticle(article.slug);
                }}
                className="group bg-white rounded-3xl p-6 sm:p-7 shadow-sm border border-black/10 hover:border-[#FBBF24] hover:shadow-md transition flex flex-col justify-between gap-5 cursor-pointer"
              >
                <div className="space-y-3.5">
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`inline-flex items-center px-3 py-1 rounded-full text-[11px] font-extrabold border ${CATEGORY_BADGE_STYLES[article.category]}`}
                    >
                      {categoryLabels[article.category]}
                    </span>
                    <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-zinc-500">
                      <Clock className="w-3 h-3 shrink-0" aria-hidden="true" />
                      <span>{readTimeText}</span>
                    </span>
                  </div>

                  <h2 className="text-lg sm:text-xl font-extrabold text-[#18181B] group-hover:text-amber-700 transition tracking-tight leading-snug">
                    {article.title}
                  </h2>

                  <p className="text-xs sm:text-sm text-zinc-600 font-medium leading-relaxed">
                    {article.summary}
                  </p>
                </div>

                <div className="flex items-center justify-between pt-3 border-t border-zinc-100">
                  <span className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-extrabold text-[#18181B] group-hover:text-amber-700 transition">
                    <span>{blog.readArticle}</span>
                    <ArrowRight
                      className="w-3.5 h-3.5 rtl:rotate-180 transition-transform group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </span>
                  <time
                    dateTime={article.publishedAt}
                    className="text-[11px] font-semibold text-zinc-400"
                  >
                    {formatLocaleDate(lang, article.publishedAt)}
                  </time>
                </div>
              </a>
            );
          })}
        </div>
      ) : (
        <div className="bg-white rounded-3xl p-10 text-center shadow-sm border border-black/10 space-y-4">
          <div className="w-12 h-12 rounded-2xl bg-[#FEFCE8] border border-[#FBBF24]/70 flex items-center justify-center mx-auto">
            <Search className="w-5 h-5 text-[#18181B]" aria-hidden="true" />
          </div>
          <div className="space-y-1.5 max-w-md mx-auto">
            <h2 className="text-lg font-extrabold text-[#18181B]">{blog.noResultsTitle}</h2>
            <p className="text-xs sm:text-sm text-zinc-600 font-medium">{blog.noResultsDesc}</p>
          </div>
          <button
            type="button"
            onClick={() => {
              setSelectedCategory('all');
              setSearchQuery('');
            }}
            className="min-h-[42px] inline-flex items-center gap-2 bg-[#18181B] hover:bg-black text-white px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition cursor-pointer"
          >
            {blog.resetFilters}
          </button>
        </div>
      )}
    </div>
  );
};
