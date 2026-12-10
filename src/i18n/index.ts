import enMessages from '../../messages/en.json';
import {
  SITE_ORIGIN,
  SUPPORTED_LANGS,
  RTL_LANGS,
  LANG_LABELS,
  STATIC_VIEWS,
  TOOL_SLUGS,
  CORE_FEATURE_TOOL_SLUGS,
  ALL_VIEWS,
  ROUTE_SLUGS,
  buildLocalizedPath,
  buildAbsoluteUrl,
  buildBlogArticlePath,
  buildBlogArticleAbsoluteUrl,
  parseLocalizedRoute,
} from '../routeManifest.mjs';

export type SupportedLang =
  | 'en'
  | 'hi'
  | 'es'
  | 'pt'
  | 'fr'
  | 'de'
  | 'ru'
  | 'ja'
  | 'ko'
  | 'zh-CN'
  | 'zh-TW'
  | 'ar'
  | 'it'
  | 'tr'
  | 'id'
  | 'vi'
  | 'th'
  | 'pl'
  | 'nl'
  | 'uk'
  | 'fa'
  | 'bn'
  | 'mr'
  | 'ta';

export type StaticPageKey =
  | 'features'
  | 'pricing'
  | 'api-pricing'
  | 'blog'
  | 'about'
  | 'contact'
  | 'privacy'
  | 'terms';

export type ToolPageSlug =
  | 'passport-photo-blue'
  | 'bulk-background-remover'
  | 'ecommerce-background-remover'
  | 'logo-background-remover'
  | 'car-background-remover'
  | 'signature-background-remover';

export type CanonicalView = 'home' | StaticPageKey | ToolPageSlug;
export type LocaleMessages = typeof enMessages;

export {
  SITE_ORIGIN,
  SUPPORTED_LANGS,
  RTL_LANGS,
  LANG_LABELS,
  STATIC_VIEWS,
  TOOL_SLUGS,
  CORE_FEATURE_TOOL_SLUGS,
  ALL_VIEWS,
  ROUTE_SLUGS,
  buildLocalizedPath,
  buildAbsoluteUrl,
  buildBlogArticlePath,
  buildBlogArticleAbsoluteUrl,
  parseLocalizedRoute,
};

const messageModules = import.meta.glob<{ default: LocaleMessages }>('../../messages/*.json');
const messageCache = new Map<SupportedLang, LocaleMessages>([['en', enMessages]]);

export const LANG_COOKIE_NAME = 'tveezal_lang';
export const COOKIE_CONSENT_NAME = 'tveezal_cookie_consent';

export function isSupportedLang(code: string): code is SupportedLang {
  return (SUPPORTED_LANGS as string[]).includes(code);
}

export function isRtlLanguage(code: string): boolean {
  return (RTL_LANGS as string[]).includes(code);
}

export function getLangMeta(lang: SupportedLang) {
  return LANG_LABELS[lang] || LANG_LABELS.en;
}

export async function loadLocaleMessages(lang: SupportedLang): Promise<LocaleMessages> {
  const safeLang: SupportedLang = isSupportedLang(lang) ? lang : 'en';
  const cached = messageCache.get(safeLang);
  if (cached) return cached;

  const loader = messageModules[`../../messages/${safeLang}.json`];
  if (!loader) {
    return enMessages;
  }

  const mod = await loader();
  const data = (mod && 'default' in mod ? mod.default : mod) as LocaleMessages;
  messageCache.set(safeLang, data);
  return data;
}

export function getCachedMessages(lang: SupportedLang): LocaleMessages {
  return messageCache.get(lang) || enMessages;
}

export function applyDocumentLocale(lang: SupportedLang): void {
  if (typeof document === 'undefined') return;
  const meta = getLangMeta(lang);
  document.documentElement.lang = meta.htmlLang;
  document.documentElement.dir = meta.rtl ? 'rtl' : 'ltr';

  // Load only the Google Font stylesheet matching this locale's active script
  const linkId = 'tveezal-locale-font';
  let fontLink = document.getElementById(linkId) as HTMLLinkElement | null;
  if (!fontLink) {
    fontLink = document.createElement('link');
    fontLink.id = linkId;
    fontLink.rel = 'stylesheet';
    document.head.appendChild(fontLink);
  }
  if (fontLink.href !== meta.fontUrl) {
    fontLink.href = meta.fontUrl;
  }
  document.body.style.fontFamily = meta.fontFamily;
}

export function getCookieValue(name: string): string | null {
  if (typeof document === 'undefined') return null;
  const prefix = `${encodeURIComponent(name)}=`;
  const parts = document.cookie.split(';');
  for (const part of parts) {
    const trimmed = part.trim();
    if (trimmed.startsWith(prefix)) {
      return decodeURIComponent(trimmed.slice(prefix.length));
    }
  }
  return null;
}

export function setCookieValue(name: string, value: string, maxAgeDays = 365): void {
  if (typeof document === 'undefined') return;
  const maxAgeSeconds = maxAgeDays * 24 * 60 * 60;
  document.cookie = `${encodeURIComponent(name)}=${encodeURIComponent(value)}; Max-Age=${maxAgeSeconds}; Path=/; SameSite=Lax`;
}

export function getSavedLanguageCookie(): SupportedLang | null {
  const raw = getCookieValue(LANG_COOKIE_NAME);
  if (raw && isSupportedLang(raw)) return raw;
  return null;
}

export function setLanguageCookie(lang: SupportedLang): void {
  setCookieValue(LANG_COOKIE_NAME, lang, 365);
}

export interface CookieConsentPreferences {
  essential: true;
  analytics: boolean;
  ads: boolean;
  mode: 'all' | 'essential' | 'custom';
}

const COOKIE_PREFS_STORAGE_KEY = 'tveezal_cookie_prefs_v1';

export function getCookieConsent(): CookieConsentPreferences | null {
  if (typeof window !== 'undefined') {
    try {
      const raw = window.localStorage.getItem(COOKIE_PREFS_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as Partial<CookieConsentPreferences>;
        if (typeof parsed.analytics === 'boolean' && typeof parsed.ads === 'boolean') {
          return {
            essential: true,
            analytics: parsed.analytics,
            ads: parsed.ads,
            mode:
              parsed.mode === 'all' || parsed.mode === 'essential' || parsed.mode === 'custom'
                ? parsed.mode
                : parsed.analytics && parsed.ads
                ? 'all'
                : !parsed.analytics && !parsed.ads
                ? 'essential'
                : 'custom',
          };
        }
      }
    } catch {
      // Ignore storage access errors in restricted iframes/private windows
    }
  }
  const cookieVal = getCookieValue(COOKIE_CONSENT_NAME);
  if (cookieVal === 'all' || cookieVal === 'accepted') {
    return { essential: true, analytics: true, ads: true, mode: 'all' };
  }
  if (cookieVal === 'essential') {
    return { essential: true, analytics: false, ads: false, mode: 'essential' };
  }
  if (cookieVal === 'custom') {
    return { essential: true, analytics: false, ads: false, mode: 'custom' };
  }
  return null;
}

export function hasCookieConsent(): boolean {
  return getCookieConsent() !== null;
}

export function saveCookieConsent(prefs: { analytics: boolean; ads: boolean; mode?: 'all' | 'essential' | 'custom' }): void {
  const mode: 'all' | 'essential' | 'custom' =
    prefs.mode ?? (prefs.analytics && prefs.ads ? 'all' : !prefs.analytics && !prefs.ads ? 'essential' : 'custom');
  const payload: CookieConsentPreferences = {
    essential: true,
    analytics: prefs.analytics,
    ads: prefs.ads,
    mode,
  };
  setCookieValue(COOKIE_CONSENT_NAME, mode, 365);
  if (typeof window !== 'undefined') {
    try {
      window.localStorage.setItem(COOKIE_PREFS_STORAGE_KEY, JSON.stringify(payload));
    } catch {
      // Ignore storage quota/privacy mode errors
    }
    try {
      window.dispatchEvent(new CustomEvent('tveezal:consent-updated', { detail: payload }));
    } catch {
      // Ignore event dispatch failures
    }
  }
}

export function acceptCookieConsent(): void {
  saveCookieConsent({ analytics: true, ads: true, mode: 'all' });
}

export function formatLocaleNumber(lang: SupportedLang, value: number): string {
  const htmlLang = getLangMeta(lang).htmlLang;
  try {
    return new Intl.NumberFormat(htmlLang).format(value);
  } catch {
    return String(value);
  }
}

export function formatLocaleDate(lang: SupportedLang, isoDate: string): string {
  const htmlLang = getLangMeta(lang).htmlLang;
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

export function formatLocaleCurrency(
  lang: SupportedLang,
  amount: number,
  currencyCode: 'INR' | 'USD'
): string {
  const htmlLang = getLangMeta(lang).htmlLang;
  const hasDecimals = currencyCode === 'USD' && Math.round(amount) !== amount;
  try {
    return new Intl.NumberFormat(htmlLang, {
      style: 'currency',
      currency: currencyCode,
      minimumFractionDigits: hasDecimals ? 2 : 0,
      maximumFractionDigits: hasDecimals ? 2 : 0,
    }).format(amount);
  } catch {
    return currencyCode === 'INR' ? `₹${amount}` : `$${amount.toFixed(2)}`;
  }
}

function parsePluralCases(body: string): Record<string, string> {
  const cases: Record<string, string> = {};
  let i = 0;
  const len = body.length;

  while (i < len) {
    while (i < len && /\s/.test(body[i])) i++;
    if (i >= len) break;

    let keyStart = i;
    while (i < len && !/\s|\{/.test(body[i])) i++;
    const key = body.slice(keyStart, i).trim();

    while (i < len && /\s/.test(body[i])) i++;
    if (body[i] !== '{') break;

    let depth = 1;
    i++;
    const contentStart = i;
    while (i < len && depth > 0) {
      if (body[i] === '{') depth++;
      else if (body[i] === '}') depth--;
      i++;
    }
    const content = body.slice(contentStart, i - 1);
    if (key) cases[key] = content;
  }

  return cases;
}

function resolvePluralBlocks(
  template: string,
  lang: SupportedLang,
  params: Record<string, string | number>
): string {
  const htmlLang = getLangMeta(lang).htmlLang;
  let result = '';
  let i = 0;

  while (i < template.length) {
    const startIdx = template.indexOf('{', i);
    if (startIdx === -1) {
      result += template.slice(i);
      break;
    }

    result += template.slice(i, startIdx);

    let depth = 1;
    let j = startIdx + 1;
    while (j < template.length && depth > 0) {
      if (template[j] === '{') depth++;
      else if (template[j] === '}') depth--;
      j++;
    }

    if (depth !== 0) {
      result += template.slice(startIdx);
      break;
    }

    const inner = template.slice(startIdx + 1, j - 1);
    const pluralMatch = inner.match(/^([a-zA-Z0-9_]+)\s*,\s*plural\s*,\s*([\s\S]+)$/);

    if (pluralMatch) {
      const varName = pluralMatch[1];
      const count = Number(params[varName] ?? 0);
      const cases = parsePluralCases(pluralMatch[2]);
      const exactKey = `=${count}`;
      let selected = cases[exactKey];

      if (selected === undefined) {
        let rule: Intl.LDMLPluralRule = 'other';
        try {
          rule = new Intl.PluralRules(htmlLang).select(count);
        } catch {
          rule = count === 1 ? 'one' : 'other';
        }
        selected = cases[rule] ?? cases.other ?? cases.one ?? '';
      }

      const formattedCount = formatLocaleNumber(lang, count);
      result += selected.replace(/#/g, formattedCount);
    } else {
      result += `{${inner}}`;
    }

    i = j;
  }

  return result;
}

export function formatMessage(
  template: string,
  lang: SupportedLang,
  params: Record<string, string | number> = {}
): string {
  if (!template) return '';
  const pluralResolved = resolvePluralBlocks(template, lang, params);
  return pluralResolved.replace(/\{([a-zA-Z0-9_]+)\}/g, (_, key: string) => {
    const val = params[key];
    return val !== undefined ? String(val) : `{${key}}`;
  });
}
