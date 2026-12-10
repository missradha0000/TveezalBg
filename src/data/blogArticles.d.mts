export type BlogCategoryId = 'how-to' | 'ecommerce' | 'creators' | 'api-plans';

export interface BlogArticleSection {
  heading: string;
  paragraphs: string[];
  steps?: string[];
  codeSnippet?: string;
}

export interface BlogArticle {
  id: number;
  slug: string;
  category: BlogCategoryId;
  title: string;
  metaTitle: string;
  metaDescription: string;
  summary: string;
  readTimeMinutes: number;
  publishedAt: string;
  keywords: string[];
  sections: BlogArticleSection[];
  takeaway: string;
  ctaType: 'home' | 'pricing' | 'api-pricing';
}

export declare const BLOG_CATEGORY_IDS: readonly BlogCategoryId[];
export declare const BLOG_ARTICLES: readonly BlogArticle[];
export declare function getBlogArticleBySlug(slug: string | null | undefined): BlogArticle | undefined;
