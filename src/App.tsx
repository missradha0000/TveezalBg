/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Check,
  CheckCircle2,
  ChevronDown,
  Copy,
  CreditCard,
  Crown,
  Download,
  ExternalLink,
  Eye,
  HelpCircle,
  Image as ImageIcon,
  Layers,
  Lock,
  LogOut,
  Menu,
  RefreshCw,
  Send,
  Share2,
  ShieldCheck,
  Sliders,
  Sparkles,
  Star,
  Upload,
  X,
} from 'lucide-react';
import studioWhitePassportImg from './assets/images/tveezal-bg-passport-blue-studio.webp';
import bulk10GridImg from './assets/images/tveezal-bg-bulk-10-grid.webp';
import { Logo } from './components/Logo';
import { TOOL_MEDIA_CONFIG } from './toolLandingPages';
import {
  acceptCookieConsent,
  applyDocumentLocale,
  buildAbsoluteUrl,
  buildLocalizedPath,
  CanonicalView,
  CORE_FEATURE_TOOL_SLUGS,
  formatLocaleCurrency,
  formatLocaleDate,
  formatLocaleNumber,
  formatMessage,
  getCachedMessages,
  getLangMeta,
  hasCookieConsent,
  isRtlLanguage,
  LANG_LABELS,
  loadLocaleMessages,
  LocaleMessages,
  parseLocalizedRoute,
  setLanguageCookie,
  SITE_ORIGIN,
  SUPPORTED_LANGS,
  SupportedLang,
  TOOL_SLUGS,
  ToolPageSlug,
} from './i18n';
import {
  LanguageDropdown,
  WorldLanguageCode,
} from './components/LanguageDropdown';

export const CONFIG = {
  BACKEND_API_URL: (import.meta.env.VITE_BACKEND_API_URL || '').trim().replace(/\/+$/, ''),
  GOOGLE_CLIENT_ID: (import.meta.env.VITE_GOOGLE_CLIENT_ID || '').trim(),
  TELEGRAM_BOT_USERNAME: (import.meta.env.VITE_TELEGRAM_BOT_USERNAME || 'TveezalBgBot').trim(),
  RAZORPAY_KEY_ID: (import.meta.env.VITE_RAZORPAY_KEY_ID || '').trim(),
  PAYPAL_CLIENT_ID: (import.meta.env.VITE_PAYPAL_CLIENT_ID || '').trim(),
  FORMSPREE_URL: (import.meta.env.VITE_FORMSPREE_URL || 'https://formspree.io/f/mbgyjyev').trim(),
};

const FILE_INPUT_ACCEPT = 'image/jpeg,image/png,image/webp';
const ALLOWED_IMAGE_MIME_TYPES = new Set(['image/jpeg', 'image/png', 'image/webp']);
const ALLOWED_IMAGE_EXTENSIONS = /\.(jpe?g|png|webp)$/i;
const MAX_IMAGE_BYTES = 15 * 1024 * 1024;
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function sanitizeTextInput(value: string, maxLength = 500): string {
  return value
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '')
    .replace(/[<>]/g, '')
    .trim()
    .slice(0, maxLength);
}

function isValidEmail(email: string): boolean {
  return EMAIL_PATTERN.test(email) && email.length <= 254;
}

function isConfiguredUrl(url: string): boolean {
  if (!url || /^YOUR_/i.test(url)) return false;
  try {
    const parsed = new URL(url);
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
}

function isConfiguredKey(key: string): boolean {
  return Boolean(key) && !/^YOUR_/i.test(key);
}

function validateImageFile(file: File): 'ok' | 'type' | 'size' {
  const validMime = ALLOWED_IMAGE_MIME_TYPES.has(file.type.toLowerCase());
  const validExt = file.name ? ALLOWED_IMAGE_EXTENSIONS.test(file.name) : validMime;
  if (!validMime || !validExt) return 'type';
  if (file.size <= 0 || file.size > MAX_IMAGE_BYTES) return 'size';
  return 'ok';
}

type AppView = CanonicalView;

interface UserProfile {
  name: string;
  email: string;
  avatar: string;
  isVip: boolean;
  planTier: 'free' | 'basic' | 'plus' | 'pro';
  credits: number;
  walletBalance: number;
  referralCount: number;
  referralCode?: string;
  hasJoinedChannel: boolean;
  claimedDailyBonus: boolean;
}

interface ExternalSdkWindow extends Window {
  google?: {
    accounts?: {
      id?: {
        initialize: (cfg: {
          client_id: string;
          callback: (resp: { credential?: string }) => void;
        }) => void;
        prompt: () => void;
      };
    };
  };
  Telegram?: {
    Login?: {
      auth: (
        options: { bot_id: string; request_access?: string },
        callback: (data: Record<string, unknown> | false) => void
      ) => void;
    };
  };
  Razorpay?: new (options: Record<string, unknown>) => { open: () => void };
}

interface AppProps {
  initialView?: AppView;
  initialLang?: SupportedLang;
  initialMessages?: LocaleMessages;
}

const PRICING_AMOUNTS = {
  basic: {
    INR: { monthly: 69, quarterly: 176, yearly: 580 },
    USD: { monthly: 1.49, quarterly: 3.8, yearly: 12.52 },
    credits: '1000',
  },
  plus: {
    INR: { monthly: 119, quarterly: 303, yearly: 1000 },
    USD: { monthly: 2.49, quarterly: 6.35, yearly: 20.92 },
    credits: '2500',
  },
  pro: {
    INR: { monthly: 199, quarterly: 507, yearly: 1672 },
    USD: { monthly: 3.99, quarterly: 10.17, yearly: 33.52 },
    credits: '5000',
  },
} as const;

const PASSPORT_SWATCHES = ['#FFFFFF', '#F8FAFC', '#E2E8F0', '#DBEAFE'] as const;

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
] as const;

const BUILT_FOR_ICONS = ['🛍️', '📸', '🎬', '🎨', '🚗', '👤'] as const;
const DESKTOP_NAV_VIEWS = ['home', 'features', 'pricing', 'contact'] as const;

function isToolSlug(view: AppView): view is ToolPageSlug {
  return (TOOL_SLUGS as string[]).includes(view);
}

export default function App({
  initialView,
  initialLang,
  initialMessages,
}: AppProps) {
  const fallbackRoute =
    typeof window !== 'undefined'
      ? parseLocalizedRoute(window.location.pathname)
      : { view: 'home' as AppView, lang: 'en' as SupportedLang, wasEnPrefix: false };

  const startView = initialView ?? (fallbackRoute.view as AppView);
  const startLang = initialLang ?? (fallbackRoute.lang as SupportedLang);

  // Navigation / Views & Language
  const [currentView, setCurrentView] = useState<AppView>(startView);
  const [lang, setLang] = useState<SupportedLang>(startLang);
  const [messages, setMessages] = useState<LocaleMessages>(
    () => initialMessages ?? getCachedMessages(startLang)
  );
  const [selectedWorldLang, setSelectedWorldLang] = useState<WorldLanguageCode>(startLang);
  const isRtl = isRtlLanguage(lang);
  const m = messages;
  const t = m.home;
  const fui = m.features;

  const [cookieAccepted, setCookieAccepted] = useState<boolean>(() => hasCookieConsent());

  const applyAndSwitchLocale = async (nextView: AppView, nextLang: SupportedLang, persistCookie = false) => {
    const loaded = await loadLocaleMessages(nextLang);
    applyDocumentLocale(nextLang);
    if (persistCookie) {
      setLanguageCookie(nextLang);
    }
    setMessages(loaded);
    setLang(nextLang);
    setSelectedWorldLang(nextLang);
    setCurrentView(nextView);
  };

  const navigateTo = async (nextView: AppView, nextLang: SupportedLang = lang, persistCookie = false) => {
    if (typeof window !== 'undefined') {
      const targetPath = buildLocalizedPath(nextView, nextLang);
      if (window.location.pathname !== targetPath) {
        window.history.pushState({}, '', targetPath);
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
    await applyAndSwitchLocale(nextView, nextLang, persistCookie);
  };

  const handleSelectWorldLanguage = async (code: WorldLanguageCode) => {
    await navigateTo(currentView, code, true);
  };

  useEffect(() => {
    let active = true;
    loadLocaleMessages(lang).then((loaded) => {
      if (active) {
        setMessages(loaded);
        applyDocumentLocale(lang);
      }
    });
    return () => {
      active = false;
    };
  }, [lang]);

  useEffect(() => {
    const onPopState = async () => {
      const parsed = parseLocalizedRoute(window.location.pathname);
      const nextView = parsed.view as AppView;
      const nextLang = parsed.lang as SupportedLang;
      if (parsed.wasEnPrefix) {
        window.history.replaceState({}, '', buildLocalizedPath(nextView, 'en'));
      }
      await applyAndSwitchLocale(nextView, nextLang, false);
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  // Smart Auto-Hide Navbar (Headroom Behavior)
  const [showNavbar, setShowNavbar] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      if (currentScrollY > lastScrollY && currentScrollY > 80) {
        setShowNavbar(false);
      } else {
        setShowNavbar(true);
      }
      setLastScrollY(currentScrollY);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [lastScrollY]);

  const [user, setUser] = useState<UserProfile | null>(null);
  const [authToken, setAuthToken] = useState<string | null>(null);

  const [showLoginModal, setShowLoginModal] = useState(false);
  const [showVipModal, setShowVipModal] = useState(false);
  const [showReferralModal, setShowReferralModal] = useState(false);
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [showProfileDropdown, setShowProfileDropdown] = useState(false);
  const [showMenu, setShowMenu] = useState(false);

  useEffect(() => {
    setShowMenu(false);
  }, [currentView, lang]);

  useEffect(() => {
    if (!showMenu) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setShowMenu(false);
      }
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [showMenu]);
  const [contactName, setContactName] = useState('');
  const [contactEmail, setContactEmail] = useState('');
  const [contactCategoryIndex, setContactCategoryIndex] = useState(0);
  const [companyName, setCompanyName] = useState('');
  const [contactSubject, setContactSubject] = useState(() => m.contact.categories[0]);
  const [contactMessage, setContactMessage] = useState('');
  const [subscribeEmail, setSubscribeEmail] = useState('');
  const [isSubscribing, setIsSubscribing] = useState(false);
  const [subscribeSuccess, setSubscribeSuccess] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    setContactSubject(m.contact.categories[contactCategoryIndex] || m.contact.categories[0]);
  }, [m, contactCategoryIndex]);

  const [currentImage, setCurrentImage] = useState<string | null>(null);
  const [originalImage, setOriginalImage] = useState<string | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);

  // Studio Editor State
  const [bgColor, setBgColor] = useState<string>('transparent');
  const [customColor, setCustomColor] = useState<string>('#4F46E5');
  const [blurIntensity, setBlurIntensity] = useState<number>(0);
  const [hasDropShadow, setHasDropShadow] = useState<boolean>(false);
  const [isComparing, setIsComparing] = useState<boolean>(false);
  const [activeTab, setActiveTab] = useState<'background' | 'blur'>('background');

  // Pricing & Billing State
  const [billingCycle, setBillingCycle] = useState<'monthly' | 'quarterly' | 'yearly'>('monthly');
  const [currency, setCurrency] = useState<'INR' | 'USD'>('INR');
  const [selectedPlanForPayment, setSelectedPlanForPayment] = useState<{
    tier: 'basic' | 'plus' | 'pro';
    name: string;
    priceINR: string;
    priceUSD: string;
    credits: string;
  } | null>(null);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(null);
  const [openPricingFaqIndex, setOpenPricingFaqIndex] = useState<number | null>(null);
  const [openHomeFaqIndex, setOpenHomeFaqIndex] = useState<number | null>(null);
  const [openToolFaqIndex, setOpenToolFaqIndex] = useState<number | null>(0);
  const [apiWaitlistEmail, setApiWaitlistEmail] = useState('');
  const [apiWaitlistJoined, setApiWaitlistJoined] = useState(false);
  const [videoWaitlistEmail, setVideoWaitlistEmail] = useState('');
  const [videoWaitlistJoined, setVideoWaitlistJoined] = useState(false);
  const [activeShowcaseCategory, setActiveShowcaseCategory] = useState<
    'people' | 'products' | 'cars' | 'objects' | 'logos'
  >('people');
  const [scanPhase, setScanPhase] = useState<'before' | 'scanning' | 'after'>('before');
  const [replayNonce, setReplayNonce] = useState<number>(0);

  const sampleImages = [
    {
      id: 'portrait',
      title: t.samples.portraitTitle,
      description: t.samples.portraitDesc,
      url: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=800&q=80&fm=webp',
    },
    {
      id: 'product',
      title: t.samples.productTitle,
      description: t.samples.productDesc,
      url: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=800&q=80&fm=webp',
    },
    {
      id: 'car',
      title: t.samples.carTitle,
      description: t.samples.carDesc,
      url: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=800&q=80&fm=webp',
    },
    {
      id: 'dog',
      title: t.samples.dogTitle,
      description: t.samples.dogDesc,
      url: 'https://images.unsplash.com/photo-1543466835-00a7907e9de1?auto=format&fit=crop&w=800&q=80&fm=webp',
    },
  ];

  // Smooth 1.0-second automatic laser-scan wipe loop for Category Showcase
  useEffect(() => {
    if (currentView !== 'home' || currentImage !== null || isProcessing) return;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) {
      setScanPhase('after');
      return;
    }

    setScanPhase('before');
    const startTimer = window.setTimeout(() => {
      setScanPhase('scanning');
    }, 420);
    const finishTimer = window.setTimeout(() => {
      setScanPhase('after');
    }, 1450);
    const loopTimer = window.setTimeout(() => {
      setReplayNonce((n) => n + 1);
    }, 4600);

    return () => {
      window.clearTimeout(startTimer);
      window.clearTimeout(finishTimer);
      window.clearTimeout(loopTimer);
    };
  }, [activeShowcaseCategory, replayNonce, currentView, currentImage, isProcessing]);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 3500);
  };

  // Sync <title>, meta description, OG tags, canonical, all 24 hreflang + x-default, and localized JSON-LD
  useEffect(() => {
    const metaEntry = m.meta[currentView] || m.meta.home;
    const pageTitle = metaEntry.title;
    const pageDesc = metaEntry.metaDescription;
    const canonicalUrl = buildAbsoluteUrl(currentView, lang);
    const langMeta = getLangMeta(lang);

    applyDocumentLocale(lang);
    document.title = pageTitle;

    const upsertMeta = (attr: 'name' | 'property', key: string, content: string) => {
      let el = document.head.querySelector(`meta[${attr}="${key}"]`) as HTMLMetaElement | null;
      if (!el) {
        el = document.createElement('meta');
        el.setAttribute(attr, key);
        document.head.appendChild(el);
      }
      el.setAttribute('content', content);
    };

    const upsertLink = (selector: string, rel: string, href: string, hreflang?: string) => {
      let el = document.head.querySelector(selector) as HTMLLinkElement | null;
      if (!el) {
        el = document.createElement('link');
        el.rel = rel;
        if (hreflang) el.hreflang = hreflang;
        document.head.appendChild(el);
      }
      el.href = href;
    };

    const ogImageUrl = `${SITE_ORIGIN}/tveezal-bg-og-preview.png`;
    const softwareAppId = `${SITE_ORIGIN}/#software`;

    upsertMeta('name', 'description', pageDesc);
    upsertMeta('property', 'og:title', pageTitle);
    upsertMeta('property', 'og:description', pageDesc);
    upsertMeta('property', 'og:url', canonicalUrl);
    upsertMeta('property', 'og:locale', langMeta.locale);
    upsertMeta('property', 'og:image', ogImageUrl);
    upsertMeta('property', 'og:image:width', '1200');
    upsertMeta('property', 'og:image:height', '630');
    upsertMeta('name', 'twitter:title', pageTitle);
    upsertMeta('name', 'twitter:description', pageDesc);
    upsertMeta('name', 'twitter:image', ogImageUrl);

    document.head
      .querySelectorAll('meta[property="og:locale:alternate"]')
      .forEach((node) => node.remove());
    (SUPPORTED_LANGS as SupportedLang[]).forEach((altLang) => {
      if (altLang !== lang) {
        const altMeta = document.createElement('meta');
        altMeta.setAttribute('property', 'og:locale:alternate');
        altMeta.setAttribute('content', getLangMeta(altLang).locale);
        document.head.appendChild(altMeta);
      }
    });

    upsertLink('link[rel="canonical"]', 'canonical', canonicalUrl);
    (SUPPORTED_LANGS as SupportedLang[]).forEach((altLang) => {
      upsertLink(
        `link[rel="alternate"][hreflang="${altLang}"]`,
        'alternate',
        buildAbsoluteUrl(currentView, altLang),
        altLang
      );
    });
    upsertLink(
      'link[rel="alternate"][hreflang="x-default"]',
      'alternate',
      buildAbsoluteUrl(currentView, 'en'),
      'x-default'
    );

    document.head.querySelectorAll('script[type="application/ld+json"]').forEach((s) => s.remove());

    const appendJsonLd = (payload: Record<string, unknown>) => {
      const s = document.createElement('script');
      s.type = 'application/ld+json';
      s.textContent = JSON.stringify(payload);
      document.head.appendChild(s);
    };

    if (currentView === 'home') {
      appendJsonLd({
        '@context': 'https://schema.org',
        '@type': 'SoftwareApplication',
        '@id': softwareAppId,
        name: m.common.brandName,
        operatingSystem: 'Web, Android, iOS, Windows, macOS',
        applicationCategory: 'MultimediaApplication',
        url: canonicalUrl,
        image: ogImageUrl,
        inLanguage: langMeta.htmlLang,
        description: pageDesc,
        offers: {
          '@type': 'Offer',
          price: '0',
          priceCurrency: 'INR',
        },
      });
    }

    const homeLabel = m.meta.home.breadcrumbLabel;
    const breadcrumbItems: Array<{ '@type': 'ListItem'; position: number; name: string; item: string }> = [
      {
        '@type': 'ListItem',
        position: 1,
        name: homeLabel,
        item: buildAbsoluteUrl('home', lang),
      },
    ];

    if (currentView !== 'home') {
      if (isToolSlug(currentView)) {
        breadcrumbItems.push({
          '@type': 'ListItem',
          position: 2,
          name: m.meta.features.breadcrumbLabel,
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

    appendJsonLd({
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: breadcrumbItems,
    });

    if (currentView === 'home') {
      appendJsonLd({
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        inLanguage: langMeta.htmlLang,
        mainEntity: m.home.faqs.map((item) => ({
          '@type': 'Question',
          name: item.q.replace(/^\d+\.\s*/, ''),
          acceptedAnswer: {
            '@type': 'Answer',
            text: item.a,
          },
        })),
      });
    } else if (currentView === 'features') {
      appendJsonLd({
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        inLanguage: langMeta.htmlLang,
        mainEntity: m.features.faqs.map((item) => ({
          '@type': 'Question',
          name: item.q.replace(/^\d+\.\s*/, ''),
          acceptedAnswer: {
            '@type': 'Answer',
            text: item.a,
          },
        })),
      });
    } else if (currentView === 'pricing') {
      appendJsonLd({
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        inLanguage: langMeta.htmlLang,
        mainEntity: m.pricing.faqs.map((item) => ({
          '@type': 'Question',
          name: item.q.replace(/^\d+\.\s*/, ''),
          acceptedAnswer: {
            '@type': 'Answer',
            text: item.a,
          },
        })),
      });
    } else if (isToolSlug(currentView)) {
      const toolCopy = m.tools[currentView];
      appendJsonLd({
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
  }, [currentView, lang, m]);

  useEffect(() => {
    const handlePaste = (e: ClipboardEvent) => {
      if (currentImage || (currentView !== 'home' && !isToolSlug(currentView))) return;
      const items = e.clipboardData?.items;
      if (!items) return;
      for (let i = 0; i < items.length; i++) {
        if (items[i].type.startsWith('image/')) {
          const pastedFile = items[i].getAsFile();
          if (pastedFile) {
            const preset = isToolSlug(currentView) ? TOOL_MEDIA_CONFIG[currentView].presetBg : undefined;
            if (isToolSlug(currentView)) navigateTo('home', lang);
            handleImageSelected(pastedFile, preset);
            return;
          }
        }
      }
    };
    window.addEventListener('paste', handlePaste);
    return () => window.removeEventListener('paste', handlePaste);
  }, [currentImage, currentView, lang, m]);

  const buildAuthHeaders = (): Record<string, string> =>
    authToken ? { Authorization: `Bearer ${authToken}` } : {};

  const handleImageSelected = async (source: File | string, presetBg?: string) => {
    let uploadBlob: Blob;
    let uploadFileName = 'upload.jpg';
    let previewUrl: string;

    if (source instanceof File) {
      const validation = validateImageFile(source);
      if (validation === 'type') {
        showToast(m.toasts.invalidFileType);
        return;
      }
      if (validation === 'size') {
        showToast(m.toasts.fileTooLarge);
        return;
      }
      uploadBlob = source;
      uploadFileName = source.name || 'upload.png';
      previewUrl = URL.createObjectURL(source);
    } else {
      previewUrl = source;
      if (!isConfiguredUrl(CONFIG.BACKEND_API_URL)) {
        showToast(m.toasts.processingServiceConnecting);
        return;
      }
      try {
        const res = await fetch(source);
        if (!res.ok) throw new Error('Failed to load image');
        uploadBlob = await res.blob();
        if (!ALLOWED_IMAGE_MIME_TYPES.has(uploadBlob.type.toLowerCase())) {
          showToast(m.toasts.invalidFileType);
          return;
        }
        if (uploadBlob.size > MAX_IMAGE_BYTES) {
          showToast(m.toasts.fileTooLarge);
          return;
        }
      } catch {
        showToast(m.toasts.processingFailed);
        return;
      }
    }

    if (!isConfiguredUrl(CONFIG.BACKEND_API_URL)) {
      if (source instanceof File) URL.revokeObjectURL(previewUrl);
      showToast(m.toasts.processingServiceConnecting);
      return;
    }

    setOriginalImage(previewUrl);
    setCurrentImage(null);
    setIsProcessing(true);
    setBgColor(presetBg || 'transparent');

    try {
      const formData = new FormData();
      formData.append('image', uploadBlob, uploadFileName);

      const apiResponse = await fetch(`${CONFIG.BACKEND_API_URL}/api/remove-bg`, {
        method: 'POST',
        headers: buildAuthHeaders(),
        credentials: 'include',
        body: formData,
      });

      if (!apiResponse.ok) throw new Error('Background removal failed');

      const resultBlob = await apiResponse.blob();
      const resultUrl = URL.createObjectURL(resultBlob);
      const remainingCreditsHeader = apiResponse.headers.get('X-Remaining-Credits');
      setCurrentImage(resultUrl);
      setIsProcessing(false);
      if (remainingCreditsHeader !== null) {
        const parsedCredits = Number.parseInt(remainingCreditsHeader, 10);
        if (Number.isFinite(parsedCredits) && parsedCredits >= 0) {
          setUser((prev) => (prev ? { ...prev, credits: parsedCredits } : null));
        }
      }
      showToast(m.toasts.bgRemovedSuccess);
    } catch {
      setIsProcessing(false);
      setOriginalImage(null);
      if (source instanceof File) URL.revokeObjectURL(previewUrl);
      showToast(m.toasts.processingFailed);
    }
  };

  const handleBatchUpload = async (fileList: FileList) => {
    if (!user?.isVip) {
      setShowVipModal(true);
      return;
    }
    if (!isConfiguredUrl(CONFIG.BACKEND_API_URL)) {
      showToast(m.toasts.processingServiceConnecting);
      return;
    }

    const selectedFiles = Array.from(fileList).slice(0, 10);
    for (const file of selectedFiles) {
      const validation = validateImageFile(file);
      if (validation === 'type') {
        showToast(m.toasts.invalidFileType);
        return;
      }
      if (validation === 'size') {
        showToast(m.toasts.fileTooLarge);
        return;
      }
    }

    setIsProcessing(true);
    try {
      const formData = new FormData();
      selectedFiles.forEach((file) => formData.append('images', file, file.name));

      const apiResponse = await fetch(`${CONFIG.BACKEND_API_URL}/api/remove-bg-batch`, {
        method: 'POST',
        headers: buildAuthHeaders(),
        credentials: 'include',
        body: formData,
      });

      if (!apiResponse.ok) throw new Error('Batch processing failed');
      const data = await apiResponse.json().catch(() => null);
      if (data?.user) {
        setUser(data.user as UserProfile);
      }
      showToast(formatMessage(m.toasts.batchProcessed, lang, { count: selectedFiles.length }));
    } catch {
      showToast(m.toasts.processingFailed);
    } finally {
      setIsProcessing(false);
    }
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>, presetBg?: string) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    const file = files[0];
    e.target.value = '';
    if (currentView !== 'home') {
      navigateTo('home', lang);
    }
    handleImageSelected(file, presetBg);
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    const files = e.dataTransfer.files;
    if (files && files.length > 0) {
      handleImageSelected(files[0]);
    }
  };

  const getUserPlanLabel = (tier: 'free' | 'basic' | 'plus' | 'pro') => {
    if (tier === 'basic') return m.pricing.basicName;
    if (tier === 'plus') return m.pricing.plusName;
    if (tier === 'pro') return m.pricing.proName;
    return m.features.comparisonCol2;
  };

  const getNavLabel = (navView: 'home' | 'features' | 'pricing' | 'about' | 'contact' | 'blog') =>
    navView === 'home' ? m.nav.removeBackground : m.meta[navView].breadcrumbLabel;

  const copyShareFallback = async (urlToCopy: string) => {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(urlToCopy);
        showToast(m.toasts.linkCopied);
        return;
      }
    } catch {
      /* fallback below */
    }
    try {
      const tempInput = document.createElement('textarea');
      tempInput.value = urlToCopy;
      tempInput.setAttribute('readonly', '');
      tempInput.style.position = 'fixed';
      tempInput.style.opacity = '0';
      document.body.appendChild(tempInput);
      tempInput.select();
      document.execCommand('copy');
      document.body.removeChild(tempInput);
      showToast(m.toasts.linkCopied);
    } catch {
      showToast(m.toasts.linkCopied);
    }
  };

  const handleShareWebsite = async () => {
    if (typeof navigator !== 'undefined' && typeof navigator.share === 'function') {
      try {
        await navigator.share({
          title: m.common.shareTitle,
          url: window.location.origin,
        });
        return;
      } catch (err) {
        if (err instanceof DOMException && err.name === 'AbortError') {
          return;
        }
      }
    }
    await copyShareFallback(SITE_ORIGIN);
  };

  const handleGoogleLogin = async () => {
    if (!isConfiguredUrl(CONFIG.BACKEND_API_URL) || !isConfiguredKey(CONFIG.GOOGLE_CLIENT_ID)) {
      showToast(m.toasts.authServiceConnecting);
      return;
    }

    const sdkWin = window as ExternalSdkWindow;
    const googleId = sdkWin.google?.accounts?.id;
    if (!googleId) {
      showToast(m.toasts.authServiceConnecting);
      return;
    }

    googleId.initialize({
      client_id: CONFIG.GOOGLE_CLIENT_ID,
      callback: async (response) => {
        if (!response.credential) {
          showToast(m.toasts.authServiceConnecting);
          return;
        }
        try {
          const resp = await fetch(`${CONFIG.BACKEND_API_URL}/api/auth/google`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            credentials: 'include',
            body: JSON.stringify({ idToken: response.credential }),
          });
          if (!resp.ok) throw new Error('Google auth failed');
          const data = await resp.json();
          if (!data?.user) throw new Error('Invalid auth response');
          if (typeof data.token === 'string') setAuthToken(data.token);
          setUser(data.user as UserProfile);
          setShowLoginModal(false);
          setShowMenu(false);
          showToast(m.toasts.loggedInGoogle);
        } catch {
          showToast(m.toasts.authServiceConnecting);
        }
      },
    });
    googleId.prompt();
  };

  const handleTelegramLogin = async () => {
    if (!isConfiguredUrl(CONFIG.BACKEND_API_URL) || !isConfiguredKey(CONFIG.TELEGRAM_BOT_USERNAME)) {
      showToast(m.toasts.authServiceConnecting);
      return;
    }

    const sdkWin = window as ExternalSdkWindow;
    const tgAuth = sdkWin.Telegram?.Login?.auth;
    if (!tgAuth) {
      showToast(m.toasts.authServiceConnecting);
      return;
    }

    tgAuth({ bot_id: CONFIG.TELEGRAM_BOT_USERNAME, request_access: 'write' }, async (tgPayload) => {
      if (!tgPayload) return;
      try {
        const resp = await fetch(`${CONFIG.BACKEND_API_URL}/api/auth/telegram`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          credentials: 'include',
          body: JSON.stringify(tgPayload),
        });
        if (!resp.ok) throw new Error('Telegram auth failed');
        const data = await resp.json();
        if (!data?.user) throw new Error('Invalid auth response');
        if (typeof data.token === 'string') setAuthToken(data.token);
        setUser(data.user as UserProfile);
        setShowLoginModal(false);
        setShowMenu(false);
        showToast(m.toasts.loggedInTelegram);
      } catch {
        showToast(m.toasts.authServiceConnecting);
      }
    });
  };

  const handleStartCheckout = async () => {
    if (!selectedPlanForPayment) return;
    const activeGatewayKey = currency === 'INR' ? CONFIG.RAZORPAY_KEY_ID : CONFIG.PAYPAL_CLIENT_ID;
    if (!isConfiguredUrl(CONFIG.BACKEND_API_URL) || !isConfiguredKey(activeGatewayKey)) {
      showToast(m.toasts.paymentInitializing);
      return;
    }

    try {
      const resp = await fetch(`${CONFIG.BACKEND_API_URL}/api/payment/create-order`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          ...buildAuthHeaders(),
        },
        credentials: 'include',
        body: JSON.stringify({
          tier: selectedPlanForPayment.tier,
          billingCycle,
          currency,
        }),
      });
      if (!resp.ok) throw new Error('Order creation failed');
      const order = await resp.json();

      if (currency === 'INR') {
        const sdkWin = window as ExternalSdkWindow;
        if (!sdkWin.Razorpay || !order?.orderId) {
          showToast(m.toasts.paymentInitializing);
          return;
        }
        const checkout = new sdkWin.Razorpay({
          key: CONFIG.RAZORPAY_KEY_ID,
          order_id: order.orderId,
          amount: order.amount,
          currency: 'INR',
          name: m.common.brandName,
          description: selectedPlanForPayment.name,
          handler: async (paymentResult: Record<string, unknown>) => {
            const verifyResp = await fetch(`${CONFIG.BACKEND_API_URL}/api/payment/verify`, {
              method: 'POST',
              headers: {
                'Content-Type': 'application/json',
                ...buildAuthHeaders(),
              },
              credentials: 'include',
              body: JSON.stringify(paymentResult),
            });
            if (!verifyResp.ok) {
              showToast(m.toasts.paymentInitializing);
              return;
            }
            const verified = await verifyResp.json();
            if (verified?.user) {
              setUser(verified.user as UserProfile);
              setShowPaymentModal(false);
              showToast(m.toasts.paymentSuccess);
            }
          },
        });
        checkout.open();
      } else if (typeof order?.approvalUrl === 'string' && isConfiguredUrl(order.approvalUrl)) {
        window.location.assign(order.approvalUrl);
      } else {
        showToast(m.toasts.paymentInitializing);
      }
    } catch {
      showToast(m.toasts.paymentInitializing);
    }
  };

  const handleClaimChannelCredit = async () => {
    if (!user) {
      setShowLoginModal(true);
      return;
    }
    if (user.hasJoinedChannel) {
      showToast(m.toasts.channelAlreadyClaimed);
      return;
    }
    if (!isConfiguredUrl(CONFIG.BACKEND_API_URL)) {
      showToast(m.toasts.authServiceConnecting);
      return;
    }
    try {
      const resp = await fetch(`${CONFIG.BACKEND_API_URL}/api/rewards/claim-channel`, {
        method: 'POST',
        headers: buildAuthHeaders(),
        credentials: 'include',
      });
      if (!resp.ok) throw new Error('Claim failed');
      const data = await resp.json();
      if (data?.user) {
        setUser(data.user as UserProfile);
        showToast(m.toasts.channelClaimedToast);
      }
    } catch {
      showToast(m.toasts.authServiceConnecting);
    }
  };

  const handleDownloadHD = () => {
    if (!currentImage) return;
    const a = document.createElement('a');
    a.href = currentImage;
    a.download = `tveezal-bg-hd-${Date.now()}.png`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    showToast(m.toasts.downloadedHd);
  };

  const formatPlanPrice = (tier: 'basic' | 'plus' | 'pro', curr: 'INR' | 'USD' = currency) =>
    formatLocaleCurrency(lang, PRICING_AMOUNTS[tier][curr][billingCycle], curr);

  const periodLabel =
    billingCycle === 'monthly'
      ? m.pricing.periodMonthly
      : billingCycle === 'quarterly'
      ? m.pricing.periodQuarterly
      : m.pricing.periodYearly;

  const languageDropdownLabels = {
    selectLanguageAria: m.common.selectLanguageAria,
    searchLanguagePlaceholder: m.common.searchLanguagePlaceholder,
    languagesListAria: m.common.languagesListAria,
    noLanguageMatch: m.common.noLanguageMatch,
    rtlTag: m.common.rtlTag,
  };

  const formattedUpdatedDate = formatLocaleDate(lang, '2026-12-05');

  return (
    <div
      dir={isRtl ? 'rtl' : 'ltr'}
      className="min-h-screen flex flex-col text-[#18181B] bg-[#FACC15] selection:bg-[#18181B] selection:text-[#FACC15] relative overflow-x-hidden"
    >
      {/* Subtle matching warm ambient depth */}
      <div className="absolute top-0 start-1/3 w-96 h-96 bg-[#FBBF24]/25 rounded-full blur-3xl pointer-events-none z-0"></div>

      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-20 end-6 z-50 bg-[#18181B] text-[#FEFCE8] px-5 py-3 rounded-2xl shadow-2xl flex items-center gap-3 border border-[#FBBF24]/40 animate-bounce">
          <Sparkles className="w-5 h-5 text-[#FBBF24] shrink-0" />
          <span className="text-sm font-medium">{toastMessage}</span>
        </div>
      )}

      {/* NAVBAR */}
      {currentView !== 'contact' && (
        <header
          className={`fixed top-0 inset-x-0 z-40 h-[72px] bg-white border-b border-[#E5E7EB] flex items-center justify-between gap-2 px-4 lg:px-8 shadow-xs transition-transform duration-300 ${
            showNavbar ? 'translate-y-0' : '-translate-y-full'
          }`}
        >
          <a
            href={buildLocalizedPath('home', lang)}
            className="min-w-0 flex items-center cursor-pointer group rounded-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#18181B]"
            onClick={(e) => {
              e.preventDefault();
              navigateTo('home', lang);
              setCurrentImage(null);
              setOriginalImage(null);
            }}
          >
            <Logo brandName={m.common.brandName} badgeBg={m.common.badgeBg} size="header" eager />
          </a>

          <nav
            aria-label={m.common.navPagesTitle}
            className="hidden md:flex items-center gap-5 lg:gap-7 font-semibold text-xs lg:text-sm text-[#18181B] min-w-0"
          >
            {DESKTOP_NAV_VIEWS.map((navKey) => (
              <button
                key={navKey}
                type="button"
                onClick={() => {
                  navigateTo(navKey, lang);
                  if (navKey === 'home') {
                    setCurrentImage(null);
                    setOriginalImage(null);
                  }
                }}
                className={`whitespace-nowrap transition hover:text-black pb-1 relative rounded focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#18181B] ${
                  currentView === navKey
                    ? 'text-[#18181B] after:absolute after:bottom-0 after:inset-x-0 after:h-0.5 after:bg-[#FBBF24]'
                    : 'text-gray-600'
                }`}
              >
                {getNavLabel(navKey)}
              </button>
            ))}
          </nav>

          <div className="hidden md:flex items-center gap-2 lg:gap-3 shrink-0">
            {user && (
              <div className="flex items-center">
                <div className="relative">
                  <button
                    onClick={() => setShowProfileDropdown(!showProfileDropdown)}
                    className="flex items-center gap-2.5 bg-gray-100 hover:bg-gray-200 py-1.5 px-3 rounded-full transition border border-gray-200 text-[#18181B]"
                  >
                    <img
                      src={user.avatar}
                      alt={user.name}
                      width={150}
                      height={150}
                      loading="lazy"
                      className="w-8 h-8 rounded-full object-cover border border-[#FBBF24]"
                    />
                    <div className="text-start hidden sm:block">
                      <div className="text-xs font-bold text-[#18181B] flex items-center gap-1">
                        {user.name}
                        {user.isVip && <Crown className="w-3.5 h-3.5 text-[#FBBF24] fill-[#FBBF24]" />}
                      </div>
                      <div className="text-[10px] text-gray-500">
                        {formatMessage(m.auth.creditsLeft, lang, { count: user.credits })}
                      </div>
                    </div>
                    <ChevronDown className="w-4 h-4 text-gray-400" />
                  </button>

                  {showProfileDropdown && (
                    <div className="absolute end-0 mt-2 w-72 bg-white rounded-3xl shadow-2xl border border-gray-100 py-4 z-50 text-[#18181B]">
                      <div className="px-4 pb-3 border-b border-gray-100">
                        <p className="text-sm font-bold text-[#18181B]">{user.name}</p>
                        <p className="text-xs text-gray-500" dir="ltr">
                          {user.email}
                        </p>
                        <div className="mt-2 flex items-center justify-between bg-[#FEFCE8] p-2.5 rounded-2xl border border-[#FBBF24]/40">
                          <span className="text-xs font-medium text-gray-700">{m.auth.planLabel}</span>
                          <span className="text-xs font-bold text-[#18181B] bg-[#FBBF24] px-2.5 py-0.5 rounded-full">
                            {getUserPlanLabel(user.planTier)}
                          </span>
                        </div>
                      </div>
                      <div className="px-4 py-3 border-b border-gray-100 space-y-1.5">
                        <div className="flex justify-between text-xs py-0.5">
                          <span className="text-gray-500">{m.auth.hdCreditsLabel}</span>
                          <span className="font-bold text-[#18181B]">
                            {formatLocaleNumber(lang, user.credits)}
                          </span>
                        </div>
                        <div className="flex justify-between text-xs py-0.5">
                          <span className="text-gray-500">{m.auth.walletLabel}</span>
                          <span className="font-bold text-emerald-600">
                            {formatLocaleCurrency(lang, user.walletBalance, 'INR')}
                          </span>
                        </div>
                      </div>
                      <div className="px-4 py-2 border-b border-gray-100">
                        <button
                          onClick={handleClaimChannelCredit}
                          disabled={user.hasJoinedChannel}
                          className={`w-full py-2 px-3 rounded-2xl text-xs font-bold flex items-center justify-center gap-2 transition ${
                            user.hasJoinedChannel
                              ? 'bg-emerald-100 text-emerald-700 cursor-default'
                              : 'bg-blue-600 hover:bg-blue-700 text-white shadow-md'
                          }`}
                        >
                          <Send className="w-3.5 h-3.5" />
                          {user.hasJoinedChannel ? m.auth.channelClaimed : m.auth.joinChannelBtn}
                        </button>
                      </div>
                      <div className="p-2 space-y-1">
                        <button
                          onClick={() => {
                            setShowProfileDropdown(false);
                            setShowReferralModal(true);
                          }}
                          className="w-full text-start px-3 py-2 text-xs font-medium text-gray-700 hover:bg-gray-50 rounded-xl flex items-center gap-2"
                        >
                          <Share2 className="w-4 h-4 text-[#FBBF24]" /> {m.auth.referralsMenuBtn}
                        </button>
                        {!user.isVip && (
                          <button
                            onClick={() => {
                              setShowProfileDropdown(false);
                              navigateTo('pricing', lang);
                            }}
                            className="w-full text-start px-3 py-2 text-xs font-bold text-[#18181B] bg-[#FBBF24]/20 hover:bg-[#FBBF24]/30 rounded-xl flex items-center gap-2"
                          >
                            <Crown className="w-4 h-4 text-[#FBBF24]" /> {m.auth.upgradeVipBtn}
                          </button>
                        )}
                        <button
                          onClick={() => {
                            setUser(null);
                            setAuthToken(null);
                            setShowProfileDropdown(false);
                            showToast(m.toasts.loggedOut);
                          }}
                          className="w-full text-start px-3 py-2 text-xs font-medium text-red-600 hover:bg-red-50 rounded-xl flex items-center gap-2"
                        >
                          <LogOut className="w-4 h-4" /> {m.auth.logout}
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            )}

            <LanguageDropdown
              selectedCode={selectedWorldLang}
              onSelect={handleSelectWorldLanguage}
              variant="navbar"
              labels={languageDropdownLabels}
              getLocaleHref={(code) => buildLocalizedPath(currentView, code)}
            />

            <button
              type="button"
              onClick={() => void handleShareWebsite()}
              aria-label={m.common.shareWebsite}
              title={m.common.shareWebsite}
              className="hidden lg:inline-flex items-center gap-1.5 bg-gray-100 hover:bg-gray-200/80 text-[#18181B] border border-gray-200 px-3.5 py-1.5 rounded-full text-xs font-bold shadow-xs transition whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#18181B]"
            >
              <Share2 className="w-3.5 h-3.5 text-[#18181B] shrink-0" />
              <span>{m.common.shareBtn}</span>
            </button>

            <div className="flex items-center">
              <button
                type="button"
                onClick={() => setShowMenu((prev) => !prev)}
                className="w-10 h-10 bg-transparent border-none shadow-none flex items-center justify-center text-[#18181B] hover:bg-gray-100 transition rounded-xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#18181B]"
                title={showMenu ? m.common.closeMenuAria : m.common.openMenuAria}
                aria-label={showMenu ? m.common.closeMenuAria : m.common.openMenuAria}
                aria-expanded={showMenu}
                aria-controls="main-nav-menu"
              >
                {showMenu ? (
                  <X className="w-6 h-6" aria-hidden="true" />
                ) : (
                  <Menu className="w-6 h-6" aria-hidden="true" />
                )}
              </button>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setShowMenu((prev) => !prev)}
            aria-label={showMenu ? m.common.closeMenuAria : m.common.openMenuAria}
            aria-expanded={showMenu}
            aria-controls="main-nav-menu"
            className="md:hidden w-11 h-11 min-w-[44px] min-h-[44px] shrink-0 inline-flex items-center justify-center rounded-xl text-[#18181B] hover:bg-gray-100 transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#18181B]"
          >
            {showMenu ? <X className="w-6 h-6" aria-hidden="true" /> : <Menu className="w-6 h-6" aria-hidden="true" />}
          </button>
        </header>
      )}

      {showMenu && (
        <div
          onClick={() => setShowMenu(false)}
          className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex justify-end md:items-start md:p-4 md:pt-20"
        >
          <div
            id="main-nav-menu"
            role="dialog"
            aria-modal="true"
            aria-label={m.common.navPagesTitle}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-[320px] md:max-w-sm h-full md:h-auto md:max-h-[calc(100vh-6rem)] bg-white md:rounded-3xl shadow-2xl border-s md:border border-gray-100 p-5 md:p-6 z-50 text-[#18181B] space-y-5 overflow-y-auto animate-in slide-in-from-top-4 duration-200"
          >
            <div className="flex items-center justify-between gap-2 pb-3 border-b border-gray-100 md:border-b-0 md:pb-0">
              <a
                href={buildLocalizedPath('home', lang)}
                onClick={(e) => {
                  e.preventDefault();
                  navigateTo('home', lang);
                  setCurrentImage(null);
                  setOriginalImage(null);
                  setShowMenu(false);
                }}
                className="min-w-0 flex items-center rounded-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#18181B]"
              >
                <Logo brandName={m.common.brandName} badgeBg={m.common.badgeBg} size="sm" />
              </a>
              <button
                type="button"
                onClick={() => setShowMenu(false)}
                className="w-11 h-11 min-w-[44px] min-h-[44px] md:w-9 md:h-9 md:min-w-0 md:min-h-0 shrink-0 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center text-gray-700 transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#18181B]"
                aria-label={m.common.closeMenuAria}
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            {/* Soft-Yellow Sign-In Card */}
            {!user ? (
              <div className="bg-[#FEFCE8] border border-amber-200/80 rounded-2xl p-4 space-y-3">
                <p className="text-xs font-bold text-[#18181B] text-center">{m.auth.welcomeSignIn}</p>
                <div className="space-y-2.5">
                  <button
                    type="button"
                    onClick={handleGoogleLogin}
                    className="w-full bg-white hover:bg-gray-50 text-[#18181B] border border-gray-200 font-bold py-2.5 px-4 rounded-xl shadow-xs transition flex items-center justify-center gap-2.5 text-xs"
                  >
                    <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24" aria-hidden="true">
                      <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                      <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                      <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z" />
                      <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z" />
                    </svg>
                    {m.auth.continueGoogle}
                  </button>

                  <button
                    type="button"
                    onClick={handleTelegramLogin}
                    className="w-full bg-[#24A1DE] hover:bg-[#1d8ec7] text-white font-bold py-2.5 px-4 rounded-xl shadow-sm transition flex items-center justify-center gap-2.5 text-xs"
                  >
                    <svg className="w-4 h-4 fill-white shrink-0" viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm5.562 8.161c-.18 1.897-.962 6.502-1.359 8.622-.168.9-.5 1.201-.82 1.23-.697.064-1.226-.461-1.901-.903-1.056-.693-1.653-1.124-2.678-1.8-1.185-.781-.417-1.21.258-1.911.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.012-1.252-.242-1.865-.442-.752-.245-1.349-.375-1.297-.789.027-.216.324-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635.099-.002.321.023.465.14.12.098.153.228.166.32.016.108.032.353.017.545z" />
                    </svg>
                    {m.auth.continueTelegram}
                  </button>
                </div>
              </div>
            ) : (
              <div className="bg-[#FEFCE8] border border-amber-200/80 rounded-2xl p-4 flex items-center justify-between gap-3">
                <div className="flex items-center gap-3 min-w-0">
                  <img
                    src={user.avatar}
                    alt={user.name}
                    width={150}
                    height={150}
                    loading="lazy"
                    className="w-10 h-10 rounded-full object-cover border border-[#FBBF24]"
                  />
                  <div className="min-w-0">
                    <p className="text-xs font-extrabold text-[#18181B] truncate">{user.name}</p>
                    <p className="text-[11px] text-gray-600">
                      {formatMessage(m.auth.creditsLeft, lang, { count: user.credits })} •{' '}
                      {getUserPlanLabel(user.planTier)}
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setUser(null);
                    setAuthToken(null);
                    setShowMenu(false);
                    showToast(m.toasts.loggedOut);
                  }}
                  className="text-xs font-bold text-red-600 hover:bg-red-50 px-2.5 py-1.5 rounded-xl transition shrink-0"
                >
                  {m.auth.logout}
                </button>
              </div>
            )}

            {/* 24-Language Searchable Selector */}
            <div className="space-y-1.5">
              <p className="px-1 text-[11px] font-extrabold uppercase tracking-wider text-gray-500">
                {m.common.languageHeading}
              </p>
              <LanguageDropdown
                selectedCode={selectedWorldLang}
                onSelect={(code) => {
                  void handleSelectWorldLanguage(code);
                  setShowMenu(false);
                }}
                variant="drawer"
                labels={languageDropdownLabels}
                getLocaleHref={(code) => buildLocalizedPath(currentView, code)}
                nativeNamesOnly
              />
            </div>

            {/* All Pages Navigation */}
            <nav aria-label={m.common.navPagesTitle} className="space-y-1">
              {(
                ['home', 'features', 'pricing', 'about', 'contact', 'blog'] as const
              ).map((navKey) => {
                const isActive = currentView === navKey;
                return (
                  <a
                    key={navKey}
                    href={buildLocalizedPath(navKey, lang)}
                    aria-current={isActive ? 'page' : undefined}
                    onClick={(e) => {
                      e.preventDefault();
                      navigateTo(navKey, lang);
                      if (navKey === 'home') {
                        setCurrentImage(null);
                        setOriginalImage(null);
                      }
                      setShowMenu(false);
                    }}
                    className={`min-h-[44px] w-full text-start px-3.5 py-2.5 text-sm font-bold rounded-xl flex items-center justify-between transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#18181B] ${
                      isActive
                        ? 'bg-[#FEFCE8] text-[#18181B] border border-[#FBBF24]/60'
                        : 'text-[#18181B] hover:bg-gray-50'
                    }`}
                  >
                    <span>{getNavLabel(navKey)}</span>
                    <ArrowRight className="w-4 h-4 text-gray-400 rtl:rotate-180" aria-hidden="true" />
                  </a>
                );
              })}
            </nav>

            {/* Full-Width Blue Telegram Bot Button */}
            <a
              href={`https://t.me/${CONFIG.TELEGRAM_BOT_USERNAME}`}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full bg-[#24A1DE] hover:bg-[#1d8ec7] text-white font-bold py-3 px-4 rounded-2xl shadow-sm transition flex items-center justify-center gap-2 text-sm"
            >
              <Send className="w-4 h-4" aria-hidden="true" />
              <span>{m.common.navTelegramBot}</span>
              <ExternalLink className="w-3.5 h-3.5 opacity-80" aria-hidden="true" />
            </a>

            {/* Full-Width Share Tveezal BG Button */}
            <button
              type="button"
              onClick={() => {
                setShowMenu(false);
                void handleShareWebsite();
              }}
              className="w-full bg-[#FEFCE8] hover:bg-amber-100 text-[#18181B] border border-amber-200/80 font-bold py-3 px-4 rounded-2xl shadow-xs transition flex items-center justify-center gap-2 text-sm"
            >
              <Share2 className="w-4 h-4 text-[#18181B]" aria-hidden="true" />
              <span>{m.common.shareTveezal}</span>
            </button>

            {/* Legal Links */}
            <div className="pt-3 border-t border-gray-100 flex items-center justify-between px-2 text-xs font-semibold text-gray-500">
              <a
                href={buildLocalizedPath('privacy', lang)}
                onClick={(e) => {
                  e.preventDefault();
                  navigateTo('privacy', lang);
                  setShowMenu(false);
                }}
                className="hover:text-[#18181B] transition py-1"
              >
                {m.meta.privacy.breadcrumbLabel}
              </a>
              <a
                href={buildLocalizedPath('terms', lang)}
                onClick={(e) => {
                  e.preventDefault();
                  navigateTo('terms', lang);
                  setShowMenu(false);
                }}
                className="hover:text-[#18181B] transition py-1"
              >
                {m.meta.terms.breadcrumbLabel}
              </a>
            </div>
          </div>
        </div>
      )}

      {/* ---------------- VIEW 1: HOME HERO ---------------- */}
      {currentView === 'home' && currentImage === null && !isProcessing && (
        <div className="w-full relative overflow-hidden pt-28 pb-16 px-4 sm:px-8 bg-[#FACC15]">
          <div className="absolute inset-0 pointer-events-none overflow-hidden opacity-60">
            <svg className="absolute w-full h-full" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none" viewBox="0 0 1440 600">
              <path fill="none" stroke="rgba(234, 179, 8, 0.35)" strokeWidth="120" d="M-100 120 C 300 320, 900 -30, 1500 220" />
              <path fill="none" stroke="rgba(245, 158, 11, 0.2)" strokeWidth="180" d="M-50 420 C 400 620, 1000 220, 1500 520" />
            </svg>
          </div>

          <div className="max-w-6xl mx-auto space-y-10 relative z-10">
            <div className="text-center space-y-4 max-w-3xl mx-auto relative z-10">
              <div className="hidden md:inline-flex items-center gap-2 bg-[#FBBF24]/20 border border-[#FBBF24] px-4 py-1.5 rounded-full text-xs font-bold text-[#18181B]">
                <Sparkles className="w-3.5 h-3.5 text-[#18181B]" /> {t.heroBadge}
              </div>
              <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-[#18181B]">
                {t.heroH1}
              </h1>
              <p className="text-gray-800 text-base sm:text-lg font-medium leading-relaxed">
                {t.heroSubtitle}
              </p>
            </div>

            {/* 2-Column Split: Mobile Order Reversed */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch relative z-10">
              <div
                onDragOver={handleDragOver}
                onDrop={handleDrop}
                className="order-1 lg:order-2 lg:col-span-6 bg-white rounded-[24px] p-8 sm:p-12 shadow-[0_20px_50px_-12px_rgba(251,191,36,0.15)] border-2 border-dashed border-[#FBBF24]/50 text-center flex flex-col items-center justify-center space-y-6 transition-all duration-300 group min-h-[380px]"
              >
                <div className="space-y-3">
                  <p className="text-gray-600 font-medium text-base">
                    {t.dropHint} (
                    <kbd dir="ltr" className="bg-gray-100 px-2 py-0.5 rounded text-xs font-bold text-gray-700 inline-block">
                      {'Ctrl+V'}
                    </kbd>
                    )
                  </p>
                </div>

                <label className="block cursor-pointer w-full max-w-xs">
                  <input type="file" accept={FILE_INPUT_ACCEPT} onChange={handleFileUpload} className="hidden" />
                  <div className="w-full bg-[#7C3AED] hover:bg-[#6D28D9] text-white font-bold py-3.5 px-6 rounded-xl shadow-lg transition flex items-center justify-center gap-2 text-sm">
                    <Upload className="w-4 h-4 text-white" />
                    {t.uploadBtn}
                  </div>
                </label>

                <div className="pt-6 border-t border-gray-100 w-full text-center">
                  <button
                    onClick={handleClaimChannelCredit}
                    className="text-xs font-bold text-blue-600 hover:underline flex items-center justify-center gap-1.5 mx-auto"
                  >
                    <Send className="w-3.5 h-3.5" /> {t.telegramReward}
                  </button>
                </div>
              </div>

              {/* Hero Comparison Preview (keep pixel comparison container dir="ltr") */}
              <div
                dir="ltr"
                className="order-2 lg:order-1 lg:col-span-6 bg-white rounded-[24px] p-4 shadow-[0_20px_50px_-12px_rgba(251,191,36,0.15)] border border-gray-200 relative overflow-hidden flex flex-col items-center justify-center"
              >
                <div className="w-full aspect-[3/2] relative rounded-2xl overflow-hidden checkerboard-bg flex items-center justify-center">
                  <img
                    src="/assets/media/tveezal-bg-hero-before-after.webp"
                    alt={t.heroImageAlt}
                    width={1920}
                    height={1280}
                    loading="eager"
                    className="w-full h-full object-contain rounded-xl"
                  />
                  <span className="absolute bottom-3 left-3 bg-black/80 text-white text-[10px] font-bold px-2.5 py-1 rounded-md">
                    {t.originalLabel}
                  </span>
                  <span className="absolute bottom-3 right-3 bg-[#18181B] text-[#FBBF24] text-[10px] font-bold px-2.5 py-1 rounded-md z-10">
                    {t.removedLabel}
                  </span>
                </div>
              </div>
            </div>

            {/* Sample Thumbnails Row */}
            <div className="pt-4 relative z-10">
              <p className="text-xs font-bold text-gray-800 uppercase tracking-wider mb-4 text-center">
                {t.sampleHeading}
              </p>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-4xl mx-auto">
                {sampleImages.map((sample) => (
                  <button
                    key={sample.id}
                    onClick={() => handleImageSelected(sample.url)}
                    className="group relative rounded-2xl overflow-hidden aspect-video border-2 border-transparent hover:border-[#7C3AED] transition shadow-md"
                  >
                    <img
                      src={sample.url}
                      alt={`${sample.title} — ${sample.description}`}
                      width={800}
                      height={450}
                      loading="lazy"
                      className="w-full h-full object-cover group-hover:scale-110 transition duration-300"
                    />
                    <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition flex items-center justify-center">
                      <span className="text-xs text-white font-bold px-2 text-center">{sample.title}</span>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Trust Strip Under Hero */}
            <div className="max-w-4xl mx-auto bg-white/95 backdrop-blur-xs rounded-2xl border border-amber-200/80 shadow-sm px-5 py-3.5 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs font-bold text-[#18181B]">
              {t.trustItems.map((item) => (
                <div key={item.label} className="flex items-center gap-1.5">
                  {item.highlight ? (
                    <Sparkles className="w-4 h-4 text-[#7C3AED] shrink-0" />
                  ) : (
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                  )}
                  <span className={item.highlight ? 'text-[#7C3AED] font-extrabold' : ''}>
                    {item.label}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* MAIN CONTENT VIEW ROUTER */}
      <main
        className={`flex-1 max-w-7xl w-full mx-auto px-4 sm:px-8 py-8 relative z-10 ${
          currentView === 'contact'
            ? 'pt-8'
            : currentView === 'home' && currentImage === null && !isProcessing
            ? 'pt-2'
            : 'pt-32'
        }`}
      >
        {/* ---------------- VIEW 1: HOME STUDIO / SECTIONS ---------------- */}
        {currentView === 'home' && (
          <>
            {isProcessing ? (
              <div className="max-w-2xl mx-auto bg-white rounded-[32px] p-12 shadow-2xl text-center space-y-8 my-12 border border-gray-100">
                <div className="relative w-64 h-64 mx-auto rounded-3xl overflow-hidden shadow-xl checkerboard-bg">
                  {originalImage && (
                    <img
                      src={originalImage}
                      alt={m.editor.processingAlt}
                      className="w-full h-full object-cover filter grayscale"
                    />
                  )}
                  <div className="absolute inset-x-0 h-1.5 bg-[#7C3AED] shadow-[0_0_20px_#7C3AED] animate-[bounce_1.5s_infinite]"></div>
                </div>

                <div className="space-y-3">
                  <div className="flex items-center justify-center gap-2 text-[#7C3AED]">
                    <RefreshCw className="w-6 h-6 animate-spin text-[#18181B]" />
                    <h3 className="text-2xl font-extrabold text-[#18181B]">{m.editor.processingHeading}</h3>
                  </div>
                  <p className="text-sm font-medium text-gray-600">{m.editor.processingSub}</p>
                </div>
              </div>
            ) : null}

            {currentView === 'home' && currentImage !== null && (
              <div className="space-y-6">
                {/* Top Toolbar */}
                <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100 flex flex-wrap items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <button
                      onClick={() => {
                        setCurrentImage(null);
                        setOriginalImage(null);
                      }}
                      className="bg-[#18181B] hover:bg-black text-white text-xs font-bold px-4 py-2.5 rounded-xl transition flex items-center gap-2"
                    >
                      <Upload className="w-4 h-4 text-[#FBBF24]" /> {m.editor.uploadNewBtn}
                    </button>

                    <button
                      onMouseDown={() => setIsComparing(true)}
                      onMouseUp={() => setIsComparing(false)}
                      onTouchStart={() => setIsComparing(true)}
                      onTouchEnd={() => setIsComparing(false)}
                      className="bg-gray-100 hover:bg-gray-200 text-[#18181B] text-xs font-bold px-4 py-2.5 rounded-xl transition flex items-center gap-2 border border-gray-200"
                    >
                      <Eye className="w-4 h-4" />{' '}
                      {isComparing ? m.editor.showingOriginal : m.editor.holdToCompare}
                    </button>

                    <button
                      onClick={() => {
                        setBgColor('transparent');
                        setBlurIntensity(0);
                        setHasDropShadow(false);
                        showToast(m.toasts.editsReset);
                      }}
                      className="bg-gray-100 hover:bg-gray-200 text-gray-700 text-xs font-bold px-3 py-2.5 rounded-xl transition flex items-center gap-1.5"
                    >
                      <RefreshCw className="w-3.5 h-3.5" /> {m.editor.resetBtn}
                    </button>
                  </div>

                  <div className="flex items-center gap-3">
                    <span className="text-xs font-bold text-gray-500 bg-gray-100 px-3 py-1.5 rounded-xl">
                      {m.editor.remainingCredits}{' '}
                      <strong className="text-[#18181B]">
                        {formatLocaleNumber(lang, user ? user.credits : 5)}
                      </strong>
                    </span>

                    <button
                      onClick={handleDownloadHD}
                      className="bg-[#7C3AED] hover:bg-[#6D28D9] text-white font-extrabold px-6 py-2.5 rounded-xl shadow-lg transition flex items-center gap-2 text-sm"
                    >
                      <Download className="w-4 h-4" /> {m.editor.downloadHdBtn}
                    </button>
                  </div>
                </div>

                {/* Main Studio Editor 2-Column Grid */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                  <div className="lg:col-span-8 bg-white rounded-[32px] p-6 shadow-xl border border-gray-100 flex flex-col items-center justify-center min-h-[450px] relative overflow-hidden">
                    <div
                      className={`w-full h-[400px] sm:h-[500px] rounded-2xl flex items-center justify-center relative overflow-hidden transition-all duration-300 ${
                        bgColor === 'transparent' ? 'checkerboard-bg' : ''
                      }`}
                      style={{
                        backgroundColor: bgColor !== 'transparent' ? bgColor : undefined,
                        boxShadow: hasDropShadow ? '0 25px 50px -12px rgba(0, 0, 0, 0.4)' : 'none',
                      }}
                    >
                      <img
                        src={isComparing ? originalImage || '' : currentImage || ''}
                        alt={m.editor.cutoutPreviewAlt}
                        className="max-h-full max-w-full object-contain transition-all duration-300"
                        style={{
                          filter: blurIntensity > 0 ? `blur(${blurIntensity}px)` : 'none',
                        }}
                      />

                      <div className="absolute top-4 start-4 bg-black/70 text-white text-[10px] font-bold px-3 py-1 rounded-full backdrop-blur-md">
                        {isComparing ? m.editor.badgeOriginal : m.editor.badgeCutout}
                      </div>
                    </div>
                  </div>

                  <div className="lg:col-span-4 bg-white rounded-[32px] p-6 shadow-xl border border-gray-100 flex flex-col justify-between space-y-6">
                    <div>
                      <div className="flex bg-gray-100 p-1 rounded-2xl mb-6">
                        <button
                          onClick={() => setActiveTab('background')}
                          className={`flex-1 py-2 text-xs font-bold rounded-xl transition ${
                            activeTab === 'background'
                              ? 'bg-white text-[#18181B] shadow-sm'
                              : 'text-gray-500 hover:text-[#18181B]'
                          }`}
                        >
                          {m.editor.tabBackground}
                        </button>
                        <button
                          onClick={() => setActiveTab('blur')}
                          className={`flex-1 py-2 text-xs font-bold rounded-xl transition ${
                            activeTab === 'blur'
                              ? 'bg-white text-[#18181B] shadow-sm'
                              : 'text-gray-500 hover:text-[#18181B]'
                          }`}
                        >
                          {m.editor.tabBlurShadow}
                        </button>
                      </div>

                      {activeTab === 'background' ? (
                        <div className="space-y-4">
                          <h4 className="text-xs font-extrabold text-gray-500 uppercase tracking-wider">
                            {m.editor.chooseBgHeading}
                          </h4>

                          <div className="grid grid-cols-4 gap-3">
                            <button
                              onClick={() => setBgColor('transparent')}
                              className={`h-14 rounded-2xl checkerboard-bg border-2 flex items-center justify-center transition ${
                                bgColor === 'transparent'
                                  ? 'border-[#7C3AED] ring-2 ring-[#7C3AED]/30 scale-105'
                                  : 'border-gray-200'
                              }`}
                              title={m.editor.swatchTransparent}
                            >
                              {bgColor === 'transparent' && (
                                <Check className="w-4 h-4 text-[#18181B] drop-shadow" />
                              )}
                            </button>

                            <button
                              onClick={() => setBgColor('#FFFFFF')}
                              className={`h-14 rounded-2xl bg-white border-2 flex items-center justify-center transition ${
                                bgColor === '#FFFFFF'
                                  ? 'border-[#7C3AED] ring-2 ring-[#7C3AED]/30 scale-105'
                                  : 'border-gray-200'
                              }`}
                              title={m.editor.swatchPureWhite}
                            >
                              {bgColor === '#FFFFFF' && <Check className="w-4 h-4 text-[#18181B]" />}
                            </button>

                            <button
                              onClick={() => setBgColor('#0066CC')}
                              className={`h-14 rounded-2xl bg-[#0066CC] border-2 flex items-center justify-center transition ${
                                bgColor === '#0066CC'
                                  ? 'border-[#7C3AED] ring-2 ring-[#7C3AED]/30 scale-105'
                                  : 'border-gray-200'
                              }`}
                              title={m.editor.swatchPassportBlue}
                            >
                              {bgColor === '#0066CC' && <Check className="w-4 h-4 text-white" />}
                            </button>

                            <button
                              onClick={() => setBgColor('#FBBF24')}
                              className={`h-14 rounded-2xl bg-[#FBBF24] border-2 flex items-center justify-center transition ${
                                bgColor === '#FBBF24'
                                  ? 'border-black ring-2 ring-black/30 scale-105'
                                  : 'border-gray-200'
                              }`}
                              title={m.editor.swatchGoldenYellow}
                            >
                              {bgColor === '#FBBF24' && <Check className="w-4 h-4 text-[#18181B]" />}
                            </button>

                            <button
                              onClick={() => setBgColor('#EF4444')}
                              className={`h-14 rounded-2xl bg-[#EF4444] border-2 flex items-center justify-center transition ${
                                bgColor === '#EF4444'
                                  ? 'border-black ring-2 ring-black/30 scale-105'
                                  : 'border-gray-200'
                              }`}
                              title={m.editor.swatchVibrantRed}
                            >
                              {bgColor === '#EF4444' && <Check className="w-4 h-4 text-white" />}
                            </button>

                            <button
                              onClick={() => setBgColor('#10B981')}
                              className={`h-14 rounded-2xl bg-[#10B981] border-2 flex items-center justify-center transition ${
                                bgColor === '#10B981'
                                  ? 'border-black ring-2 ring-black/30 scale-105'
                                  : 'border-gray-200'
                              }`}
                              title={m.editor.swatchEmeraldGreen}
                            >
                              {bgColor === '#10B981' && <Check className="w-4 h-4 text-white" />}
                            </button>

                            <button
                              onClick={() => setBgColor('#18181B')}
                              className={`h-14 rounded-2xl bg-[#18181B] border-2 flex items-center justify-center transition ${
                                bgColor === '#18181B'
                                  ? 'border-[#FBBF24] ring-2 ring-[#FBBF24]/30 scale-105'
                                  : 'border-gray-200'
                              }`}
                              title={m.editor.swatchCharcoalBlack}
                            >
                              {bgColor === '#18181B' && <Check className="w-4 h-4 text-[#FBBF24]" />}
                            </button>

                            <div className="relative h-14 rounded-2xl border-2 border-gray-200 overflow-hidden flex items-center justify-center bg-gradient-to-tr from-purple-500 via-pink-500 to-yellow-400 cursor-pointer">
                              <input
                                type="color"
                                value={customColor}
                                onChange={(e) => {
                                  setCustomColor(e.target.value);
                                  setBgColor(e.target.value);
                                }}
                                aria-label={m.editor.swatchCustom}
                                className="absolute inset-0 opacity-0 cursor-pointer w-full h-full"
                              />
                              <span className="text-[10px] font-bold bg-white/85 px-1.5 py-0.5 rounded text-[#18181B]">
                                {m.editor.swatchCustom}
                              </span>
                            </div>
                          </div>
                        </div>
                      ) : (
                        <div className="space-y-6">
                          <div className="space-y-2">
                            <div className="flex justify-between items-center text-xs font-bold text-[#18181B]">
                              <span>{m.editor.dslrBlurLabel}</span>
                              <span className="text-gray-500">
                                {formatMessage(m.editor.pxUnit, lang, { value: blurIntensity })}
                              </span>
                            </div>
                            <input
                              type="range"
                              min="0"
                              max="20"
                              value={blurIntensity}
                              onChange={(e) => setBlurIntensity(parseInt(e.target.value, 10))}
                              className="w-full accent-[#7C3AED] cursor-pointer"
                            />
                          </div>

                          <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                            <span className="text-xs font-bold text-[#18181B]">{m.editor.dropShadowLabel}</span>
                            <button
                              onClick={() => setHasDropShadow(!hasDropShadow)}
                              className={`w-12 h-6 flex items-center rounded-full p-1 transition ${
                                hasDropShadow ? 'bg-[#7C3AED]' : 'bg-gray-300'
                              }`}
                            >
                              <div
                                className={`bg-white w-4 h-4 rounded-full shadow-md transform transition ${
                                  hasDropShadow ? 'ltr:translate-x-6 rtl:-translate-x-6' : ''
                                }`}
                              ></div>
                            </button>
                          </div>
                        </div>
                      )}
                    </div>

                    <button
                      onClick={handleDownloadHD}
                      className="w-full bg-[#18181B] hover:bg-black text-white font-bold py-4 px-6 rounded-2xl shadow-xl transition flex items-center justify-center gap-2 text-sm"
                    >
                      <Download className="w-4 h-4 text-[#FBBF24]" /> {m.editor.downloadFullHdBtn}
                    </button>
                  </div>
                </div>

                {(!user || !user.isVip) && (
                  <div className="bg-gradient-to-r from-gray-900 to-[#18181B] rounded-2xl p-4 text-[#FEFCE8] flex items-center justify-between gap-3 shadow-lg border border-[#FBBF24]/30">
                    <div className="flex items-center gap-3">
                      <span className="bg-[#FBBF24] text-[#18181B] text-[10px] font-extrabold px-2 py-0.5 rounded-full uppercase tracking-wider shrink-0">
                        {m.editor.adBadge}
                      </span>
                      <p className="text-xs font-medium">{m.editor.adText}</p>
                    </div>
                    <button
                      onClick={() => navigateTo('pricing', lang)}
                      className="bg-[#FBBF24] hover:bg-[#f59e0b] text-[#18181B] text-xs font-bold px-4 py-2 rounded-xl transition shadow-md whitespace-nowrap"
                    >
                      {m.editor.goVipBtn}
                    </button>
                  </div>
                )}
              </div>
            )}

            {currentImage === null && !isProcessing ? (
              <div className="bg-white rounded-[36px] px-5 sm:px-14 py-10 sm:py-16 shadow-xl border border-amber-200/70 max-w-6xl mx-auto space-y-20 sm:space-y-24">
                {/* SECTION 1: INTERACTIVE CATEGORY SHOWCASE */}
                <section className="space-y-7">
                  <div className="text-center space-y-2.5 max-w-2xl mx-auto">
                    <h2 className="text-2xl sm:text-4xl font-extrabold text-[#18181B] tracking-tight">
                      {t.categoryHeading}
                    </h2>
                    <p className="text-xs sm:text-sm text-gray-600 font-medium">{t.categorySub}</p>
                  </div>

                  {/* Category Pill Bar */}
                  <div className="flex justify-center">
                    <div className="inline-flex flex-wrap items-center justify-center gap-1 bg-white p-1.5 rounded-full shadow-[0_6px_28px_rgba(0,0,0,0.08)] border border-gray-100">
                      {(
                        [
                          { id: 'people', label: t.categoryTabs.people },
                          { id: 'products', label: t.categoryTabs.products },
                          { id: 'cars', label: t.categoryTabs.cars },
                          { id: 'objects', label: t.categoryTabs.objects },
                          { id: 'logos', label: t.categoryTabs.logos },
                        ] as const
                      ).map((tab) => {
                        const isActive = activeShowcaseCategory === tab.id;
                        return (
                          <button
                            key={tab.id}
                            type="button"
                            onClick={() => setActiveShowcaseCategory(tab.id)}
                            className={`px-4 sm:px-6 py-2 rounded-full text-xs sm:text-sm font-bold transition ${
                              isActive
                                ? 'bg-gradient-to-r from-[#7C3AED] to-[#6366F1] text-white shadow-sm'
                                : 'text-[#18181B] hover:bg-gray-100'
                            }`}
                          >
                            {tab.label}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Standalone Rounded Checkerboard Visual with 1.0s Laser-Scan Wipe (keep pixel swipe dir="ltr") */}
                  {(() => {
                    const categoryMap: Record<
                      'people' | 'products' | 'cars' | 'objects' | 'logos',
                      {
                        before: string;
                        after: string;
                        altBefore: string;
                        altAfter: string;
                        w: number;
                        h: number;
                        isSquare?: boolean;
                        isLogo?: boolean;
                      }
                    > = {
                      people: {
                        before: '/assets/media/tveezal-bg-people-before.webp',
                        after: '/assets/media/tveezal-bg-people-after.webp',
                        altBefore: t.categoryAlts.peopleBefore,
                        altAfter: t.categoryAlts.peopleAfter,
                        w: 1920,
                        h: 1280,
                      },
                      products: {
                        before: '/assets/media/tveezal-bg-product-before.webp',
                        after: '/assets/media/tveezal-bg-product-after.webp',
                        altBefore: t.categoryAlts.productsBefore,
                        altAfter: t.categoryAlts.productsAfter,
                        w: 1600,
                        h: 1600,
                        isSquare: true,
                      },
                      cars: {
                        before: '/assets/media/tveezal-bg-car-before.webp',
                        after: '/assets/media/tveezal-bg-car-after.webp',
                        altBefore: t.categoryAlts.carsBefore,
                        altAfter: t.categoryAlts.carsAfter,
                        w: 1920,
                        h: 1280,
                      },
                      objects: {
                        before: '/assets/media/tveezal-bg-object-before.webp',
                        after: '/assets/media/tveezal-bg-object-after.webp',
                        altBefore: t.categoryAlts.objectsBefore,
                        altAfter: t.categoryAlts.objectsAfter,
                        w: 1920,
                        h: 1280,
                      },
                      logos: {
                        before: '/assets/media/tveezal-bg-logo-before.webp',
                        after: '/assets/media/tveezal-bg-logo-cutout.webp',
                        altBefore: t.categoryAlts.logosBefore,
                        altAfter: t.categoryAlts.logosAfter,
                        w: 1600,
                        h: 1600,
                        isLogo: true,
                      },
                    };

                    const activeData = categoryMap[activeShowcaseCategory];
                    return (
                      <div className="max-w-3xl mx-auto rounded-[28px] overflow-hidden bg-white shadow-lg border border-gray-200">
                        <div
                          dir="ltr"
                          className="relative w-full aspect-[3/2] checkerboard-bg flex items-center justify-center overflow-hidden"
                        >
                          <div
                            className={
                              activeData.isSquare
                                ? 'relative h-full aspect-square max-w-full overflow-hidden'
                                : 'relative w-full h-full overflow-hidden'
                            }
                          >
                            <img
                              key={`${activeShowcaseCategory}-after`}
                              src={activeData.after}
                              alt={activeData.altAfter}
                              width={activeData.w}
                              height={activeData.h}
                              loading="lazy"
                              className={activeData.isLogo ? 'w-full h-full object-contain' : 'w-full h-full object-cover'}
                            />

                            <img
                              key={`${activeShowcaseCategory}-before`}
                              src={activeData.before}
                              alt={activeData.altBefore}
                              width={activeData.isLogo ? 1920 : activeData.w}
                              height={activeData.isLogo ? 1280 : activeData.h}
                              loading="lazy"
                              className="absolute inset-0 w-full h-full object-cover will-change-[clip-path]"
                              style={{
                                clipPath: scanPhase === 'before' ? 'inset(0 0 0 0%)' : 'inset(0 0 0 100%)',
                                transition:
                                  scanPhase === 'before'
                                    ? 'none'
                                    : 'clip-path 1000ms cubic-bezier(0.4, 0, 0.2, 1)',
                              }}
                            />

                            <div
                              aria-hidden="true"
                              className="pointer-events-none absolute inset-y-0 z-20 -translate-x-1/2 flex items-center"
                              style={{
                                left: scanPhase === 'before' ? '0%' : '100%',
                                opacity: scanPhase === 'scanning' ? 1 : 0,
                                transition:
                                  scanPhase === 'before'
                                    ? 'none'
                                    : 'left 1000ms cubic-bezier(0.4, 0, 0.2, 1), opacity 180ms ease-out',
                              }}
                            >
                              <div className="absolute inset-y-0 right-0 w-20 bg-gradient-to-l from-[#7C3AED]/40 via-[#FACC15]/20 to-transparent" />
                              <div className="relative h-full w-[3px] bg-gradient-to-b from-[#FACC15] via-[#7C3AED] to-[#FACC15] shadow-[0_0_20px_5px_rgba(124,58,237,0.85),0_0_10px_2px_rgba(250,204,21,0.85)]" />
                            </div>
                          </div>

                          <span
                            className={`absolute top-3 left-3 z-30 text-[10px] sm:text-xs font-bold px-3 py-1 rounded-full shadow-md transition-colors duration-200 ${
                              scanPhase === 'before'
                                ? 'bg-black/80 text-white'
                                : scanPhase === 'scanning'
                                ? 'bg-[#7C3AED] text-white'
                                : 'bg-[#18181B] text-[#FACC15]'
                            }`}
                          >
                            {scanPhase === 'before'
                              ? t.originalLabel
                              : scanPhase === 'scanning'
                              ? t.scanInProgress
                              : t.removedLabel}
                          </span>
                        </div>

                        <div className="bg-white py-3.5 px-4 sm:px-6 flex flex-wrap items-center justify-center gap-3 border-t border-gray-100">
                          <label className="cursor-pointer inline-flex items-center gap-2 bg-[#7C3AED] hover:bg-[#6D28D9] text-white font-bold px-6 py-2.5 rounded-xl shadow-md transition text-xs sm:text-sm whitespace-nowrap shrink-0">
                            <input type="file" accept={FILE_INPUT_ACCEPT} onChange={handleFileUpload} className="hidden" />
                            <Upload className="w-4 h-4" />
                            <span>{t.uploadBtn}</span>
                          </label>
                          <button
                            type="button"
                            onClick={() => setReplayNonce((n) => n + 1)}
                            className="inline-flex items-center gap-1.5 bg-gray-100 hover:bg-gray-200 text-[#18181B] font-bold px-4 py-2.5 rounded-xl border border-gray-200 transition text-xs sm:text-sm whitespace-nowrap shrink-0"
                          >
                            <span>{t.replayScan}</span>
                          </button>
                        </div>
                      </div>
                    );
                  })()}
                </section>

                {/* SECTION 2: ALTERNATING ROW 1 */}
                <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center">
                  <div className="lg:col-span-5 space-y-4">
                    <h2 className="text-2xl sm:text-4xl font-extrabold text-[#18181B] tracking-tight leading-tight">
                      {t.row1Title}
                    </h2>
                    <p className="text-xs sm:text-sm text-gray-600 leading-relaxed font-medium">
                      {t.row1Body}
                    </p>
                  </div>

                  <div className="lg:col-span-7 flex justify-center">
                    <div className="w-full max-w-[380px] aspect-[3/4] relative rounded-[28px] overflow-hidden checkerboard-bg shadow-md border border-gray-100">
                      <img
                        src="/assets/media/tveezal-bg-portrait-hair-cutout.webp"
                        alt={t.row1Alt}
                        width={1264}
                        height={1632}
                        loading="lazy"
                        className="w-full h-full object-contain"
                      />
                      <div className="absolute top-4 end-5 flex items-start gap-1">
                        <span className="bg-white/95 text-[#7C3AED] text-xs sm:text-sm font-extrabold px-4 py-2 rounded-2xl shadow-lg border border-purple-100">
                          {t.row1PillLeft}
                        </span>
                        <span className="mt-6 -ms-1 bg-[#FACC15] text-[#18181B] text-[11px] font-extrabold px-2.5 py-1 rounded-full shadow-md border border-amber-300">
                          {t.row1PillRight}
                        </span>
                      </div>
                    </div>
                  </div>
                </section>

                {/* SECTION 3: ALTERNATING ROW 2 */}
                <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center">
                  <div className="lg:col-span-7 relative rounded-[28px] overflow-hidden checkerboard-bg shadow-md border border-gray-100 aspect-[3/2] order-2 lg:order-1">
                    <img
                      src="/assets/media/tveezal-bg-product-ecommerce-cutout.webp"
                      alt={t.row2Alt}
                      width={1920}
                      height={1280}
                      loading="lazy"
                      className="w-full h-full object-contain"
                    />
                    <div className="absolute top-4 end-4 sm:top-6 sm:end-6 bg-white rounded-2xl p-3 sm:p-3.5 shadow-xl border border-gray-100 w-44 sm:w-52 space-y-2.5">
                      <div className="flex items-center justify-between text-xs font-bold text-[#18181B] bg-gray-50 px-3 py-2 rounded-xl border border-gray-200">
                        <span className="flex items-center gap-1.5">
                          <ImageIcon className="w-4 h-4 text-gray-600" />
                          {'PNG'}
                        </span>
                        <ChevronDown className="w-3.5 h-3.5 text-gray-400" />
                      </div>
                      <div className="bg-[#7C3AED] text-white text-xs font-bold py-2 rounded-xl text-center shadow-sm">
                        {t.row2DownloadBtn}
                      </div>
                    </div>
                  </div>

                  <div className="lg:col-span-5 space-y-4 order-1 lg:order-2">
                    <h2 className="text-2xl sm:text-4xl font-extrabold text-[#18181B] tracking-tight leading-tight">
                      {t.row2Title}
                    </h2>
                    <p className="text-xs sm:text-sm text-gray-600 leading-relaxed font-medium">
                      {t.row2BodyBeforeLink}
                      <a
                        href={buildLocalizedPath('transparent-png-maker', lang)}
                        onClick={(e) => {
                          e.preventDefault();
                          navigateTo('transparent-png-maker', lang);
                        }}
                        className="text-[#7C3AED] underline font-bold"
                      >
                        {t.row2LinkText}
                      </a>
                      {t.row2BodyAfterLink}
                    </p>
                  </div>
                </section>

                {/* SECTION 4: ALTERNATING ROW 3 */}
                <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center">
                  <div className="lg:col-span-5 space-y-4">
                    <h2 className="text-2xl sm:text-4xl font-extrabold text-[#18181B] tracking-tight leading-tight">
                      {t.row3Title}
                    </h2>
                    <p className="text-xs sm:text-sm text-gray-600 leading-relaxed font-medium">
                      {t.row3Body}
                    </p>
                  </div>

                  <div className="lg:col-span-7 relative rounded-[28px] overflow-hidden shadow-md border border-gray-100 aspect-video bg-white">
                    <img
                      src={studioWhitePassportImg}
                      alt={t.row3Alt}
                      width={1376}
                      height={768}
                      loading="lazy"
                      className="w-full h-full object-contain"
                    />
                    <div className="absolute inset-x-4 bottom-4 sm:inset-x-8 sm:bottom-5 bg-white/95 backdrop-blur-md rounded-2xl p-2 ps-4 shadow-xl border border-purple-200 flex items-center justify-between gap-2">
                      <span className="text-[11px] sm:text-xs font-semibold text-gray-600 truncate">
                        {t.row3ChipsPreview}
                      </span>
                      <button
                        type="button"
                        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                        className="bg-[#7C3AED] hover:bg-[#6D28D9] text-white text-xs font-bold px-4 py-2 rounded-xl shrink-0 transition"
                      >
                        {t.row3Apply}
                      </button>
                    </div>
                  </div>
                </section>

                {/* SECTION 5: ALTERNATING ROW 4 */}
                <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center">
                  <div className="lg:col-span-7 relative rounded-[28px] overflow-hidden shadow-md border border-gray-100 bg-gradient-to-br from-[#FDBA74]/50 via-[#FDE68A]/60 to-[#FCA5A5]/40 p-5 sm:p-8 order-2 lg:order-1">
                    <div className="grid grid-cols-12 gap-4 items-center">
                      <div className="col-span-4 bg-white rounded-2xl p-2 shadow-lg border border-gray-200">
                        <div className="aspect-[3/4] rounded-xl checkerboard-bg overflow-hidden">
                          <img
                            src="/assets/media/tveezal-bg-portrait-hair-cutout.webp"
                            alt={t.row4MobileAlt}
                            width={1264}
                            height={1632}
                            loading="lazy"
                            className="w-full h-full object-contain"
                          />
                        </div>
                        <p className="text-[10px] font-bold text-center text-gray-700 pt-1.5">
                          {t.row4MobileLabel}
                        </p>
                      </div>

                      <div className="col-span-8 relative bg-white rounded-2xl p-2.5 shadow-xl border-2 border-[#7C3AED]">
                        <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-white border border-purple-200 text-[#18181B] text-[11px] font-extrabold px-3 py-1 rounded-full shadow-md whitespace-nowrap">
                          {t.row4SyncPill}
                        </span>
                        <div className="aspect-[3/2] rounded-xl checkerboard-bg overflow-hidden">
                          <img
                            src="/assets/media/tveezal-bg-hero-before-after.webp"
                            alt={t.row4DesktopAlt}
                            width={1920}
                            height={1280}
                            loading="lazy"
                            className="w-full h-full object-contain"
                          />
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="lg:col-span-5 space-y-4 order-1 lg:order-2">
                    <h2 className="text-2xl sm:text-4xl font-extrabold text-[#18181B] tracking-tight leading-tight">
                      {t.row4Title}
                    </h2>
                    <p className="text-xs sm:text-sm text-gray-600 leading-relaxed font-medium">
                      {t.row4BodyBeforeLink}
                      <a
                        href={`https://t.me/${CONFIG.TELEGRAM_BOT_USERNAME}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        dir="ltr"
                        className="text-[#7C3AED] underline font-bold inline-block"
                      >
                        @TveezalBgBot
                      </a>
                      {t.row4BodyAfterLink}
                    </p>
                  </div>
                </section>

                {/* SECTION 6: 3-STEP WORKFLOW STRIP */}
                <section className="space-y-8">
                  <h2 className="text-2xl sm:text-4xl font-extrabold text-[#18181B] tracking-tight">
                    {t.stepsHeading}
                  </h2>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {t.steps.map((step, idx) => (
                      <div key={step.title} className="bg-[#F4F4F6] rounded-2xl p-6 sm:p-7 space-y-3">
                        <span className="w-7 h-7 rounded-full bg-white text-[#18181B] text-xs font-extrabold inline-flex items-center justify-center shadow-xs">
                          {formatLocaleNumber(lang, idx + 1)}
                        </span>
                        <h3 className="text-base sm:text-lg font-extrabold text-[#18181B]">{step.title}</h3>
                        <p className="text-xs sm:text-sm text-gray-600 leading-relaxed font-medium">
                          {step.desc}
                        </p>
                      </div>
                    ))}
                  </div>
                </section>

                {/* SECTION 7: WHY CREATORS CHOOSE TVEEZAL BG */}
                <section className="space-y-10">
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                    <div className="lg:col-span-5">
                      <h2 className="text-2xl sm:text-4xl font-extrabold text-[#18181B] tracking-tight">
                        {t.whyHeading}
                      </h2>
                    </div>

                    <div className="lg:col-span-7 space-y-3">
                      <h3 className="text-xl sm:text-2xl font-extrabold text-[#18181B]">{t.whySub}</h3>
                      <p className="text-xs sm:text-sm text-gray-600 leading-relaxed font-medium">
                        {t.whyBody}
                      </p>
                    </div>
                  </div>

                  <div className="flex justify-center">
                    <label className="cursor-pointer inline-flex items-center gap-2 bg-[#7C3AED] hover:bg-[#6D28D9] text-white font-bold px-7 py-3.5 rounded-xl shadow-md transition text-xs sm:text-sm">
                      <input type="file" accept={FILE_INPUT_ACCEPT} onChange={handleFileUpload} className="hidden" />
                      <Upload className="w-4 h-4" />
                      <span>{t.uploadBtn}</span>
                    </label>
                  </div>
                </section>

                {/* USE CASES SECTION */}
                <section className="space-y-8">
                  <div className="space-y-2 max-w-2xl">
                    <h2 className="text-2xl sm:text-4xl font-extrabold text-[#18181B] tracking-tight">
                      {t.useCasesHeading}
                    </h2>
                    <p className="text-xs sm:text-sm text-gray-600 font-medium">{t.useCasesSub}</p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
                    {t.useCases.map((uc) => {
                      const ucSlug = uc.slug as AppView;
                      return (
                        <a
                          key={uc.slug}
                          href={buildLocalizedPath(ucSlug, lang)}
                          onClick={(e) => {
                            e.preventDefault();
                            navigateTo(ucSlug, lang);
                          }}
                          className="group bg-[#FEFCE8] hover:bg-[#FEF08A]/60 border border-amber-200/80 hover:border-[#7C3AED] rounded-2xl p-5 flex flex-col justify-between space-y-4 transition shadow-xs"
                        >
                          <div className="space-y-2">
                            <span className="inline-block text-[10px] font-extrabold uppercase tracking-wider text-[#7C3AED]">
                              {uc.tag}
                            </span>
                            <h3 className="text-base font-extrabold text-[#18181B] group-hover:text-[#7C3AED] transition">
                              {uc.title}
                            </h3>
                            <p className="text-xs text-gray-600 font-medium leading-relaxed">{uc.desc}</p>
                          </div>
                          <span className="inline-flex items-center gap-1 text-xs font-bold text-[#18181B] ltr:group-hover:translate-x-0.5 rtl:group-hover:-translate-x-0.5 transition">
                            {m.common.openTool} <ArrowRight className="w-3.5 h-3.5 text-[#7C3AED] rtl:rotate-180" />
                          </span>
                        </a>
                      );
                    })}
                  </div>
                </section>

                {/* ALTERNATIVE SECTION */}
                <section className="rounded-[28px] bg-[#FEFCE8] border border-amber-200/80 p-7 sm:p-12 space-y-8">
                  <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
                    <div className="space-y-2 max-w-2xl">
                      <h2 className="text-2xl sm:text-3xl font-extrabold text-[#18181B] tracking-tight">
                        {t.altHeading}
                      </h2>
                      <p className="text-xs sm:text-sm text-gray-700 font-medium leading-relaxed">
                        {t.altSub}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                      className="inline-flex items-center justify-center gap-2 bg-[#7C3AED] hover:bg-[#6D28D9] text-white font-bold px-6 py-3.5 rounded-xl shadow-md transition text-xs sm:text-sm shrink-0"
                    >
                      <Sparkles className="w-4 h-4" />
                      <span>{t.altCta}</span>
                    </button>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {t.altPoints.map((pt) => (
                      <div key={pt.title} className="bg-white rounded-2xl p-5 border border-amber-200/60 flex items-start gap-3">
                        <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                        <div className="space-y-1">
                          <h3 className="text-sm font-extrabold text-[#18181B]">{pt.title}</h3>
                          <p className="text-xs text-gray-600 font-medium leading-relaxed">{pt.desc}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </section>

                {/* SECTION 8: BULK BANNER */}
                <section className="rounded-[28px] bg-gradient-to-b from-[#F5F3FF] via-[#FAF5FF] to-[#EEF2FF] border border-purple-100 overflow-hidden pt-10 sm:pt-14">
                  <div className="px-6 pb-8 sm:px-12 text-center space-y-4 max-w-3xl mx-auto">
                    <h2 className="text-2xl sm:text-4xl font-extrabold text-[#18181B] tracking-tight">
                      {t.bulkHeading}
                    </h2>
                    <p className="text-xs sm:text-sm text-gray-600 font-medium leading-relaxed">
                      {t.bulkBody}
                    </p>
                    <div className="pt-1">
                      {user?.isVip ? (
                        <label className="inline-flex items-center gap-2 bg-[#7C3AED] hover:bg-[#6D28D9] text-white font-bold px-6 py-3 rounded-xl shadow-md transition cursor-pointer text-xs sm:text-sm">
                          <input
                            type="file"
                            accept={FILE_INPUT_ACCEPT}
                            multiple
                            onChange={(e) => {
                              const files = e.target.files;
                              if (files && files.length > 0) {
                                void handleBatchUpload(files);
                              }
                              e.target.value = '';
                            }}
                            className="hidden"
                          />
                          <Layers className="w-4 h-4" />
                          <span>{t.bulkBtn}</span>
                        </label>
                      ) : (
                        <button
                          type="button"
                          onClick={() => setShowVipModal(true)}
                          className="inline-flex items-center gap-2 bg-[#7C3AED] hover:bg-[#6D28D9] text-white font-bold px-6 py-3 rounded-xl shadow-md transition text-xs sm:text-sm"
                        >
                          <Crown className="w-4 h-4 text-[#FBBF24]" />
                          <span>{t.bulkBtn}</span>
                        </button>
                      )}
                    </div>
                  </div>

                  <div className="checkerboard-bg border-t border-purple-100/80">
                    <img
                      src={bulk10GridImg}
                      alt={t.bulkGridAlt}
                      width={1376}
                      height={768}
                      loading="lazy"
                      className="w-full h-auto block"
                    />
                  </div>
                </section>

                {/* TESTIMONIALS ROW */}
                <section className="space-y-8">
                  <div className="text-center space-y-2 max-w-2xl mx-auto">
                    <h2 className="text-2xl sm:text-3xl font-extrabold text-[#18181B] tracking-tight">
                      {t.testimonialsHeading}
                    </h2>
                    <p className="text-xs sm:text-sm text-gray-600 font-medium">{t.testimonialsSub}</p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {t.testimonials.map((item) => (
                      <div
                        key={item.name}
                        className="bg-[#F4F4F6] rounded-2xl p-6 space-y-4 border border-gray-200/70 flex flex-col justify-between"
                      >
                        <div className="space-y-3">
                          <div className="flex items-center gap-1 text-[#FBBF24]">
                            {[0, 1, 2, 3, 4].map((idx) => (
                              <Star key={idx} className="w-4 h-4 fill-[#FBBF24]" />
                            ))}
                          </div>
                          <p className="text-xs sm:text-sm text-gray-700 font-medium leading-relaxed">
                            “{item.quote}”
                          </p>
                        </div>
                        <div className="pt-3 border-t border-gray-200/80">
                          <p className="text-xs font-extrabold text-[#18181B]">{item.name}</p>
                          <p className="text-[11px] text-gray-500 font-medium">{item.role}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </section>

                {/* SECTION 9: 12 FAQs */}
                <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
                  <div className="lg:col-span-4 space-y-2">
                    <h2 className="text-2xl sm:text-3xl font-extrabold text-[#18181B] tracking-tight">
                      {t.faqHeading}
                    </h2>
                    <p className="text-xs sm:text-sm text-gray-600 font-medium">{t.faqSub}</p>
                  </div>

                  <div className="lg:col-span-8 divide-y divide-gray-200 border-t border-b border-gray-200">
                    {t.faqs.map((faq, index) => {
                      const isOpen = openHomeFaqIndex === index;
                      return (
                        <div key={faq.q} className="transition-colors">
                          <button
                            type="button"
                            onClick={() => setOpenHomeFaqIndex(isOpen ? null : index)}
                            aria-expanded={isOpen}
                            className="w-full text-start py-4 sm:py-5 hover:text-[#7C3AED] font-bold text-xs sm:text-sm text-[#18181B] flex items-center justify-between gap-4 transition"
                          >
                            <span>{faq.q}</span>
                            <ChevronDown
                              className={`w-4 h-4 shrink-0 text-gray-500 transform transition-transform duration-200 ${
                                isOpen ? 'rotate-180 text-[#7C3AED]' : ''
                              }`}
                            />
                          </button>
                          {isOpen && (
                            <div className="pb-5 text-xs sm:text-sm text-gray-600 leading-relaxed font-medium">
                              {faq.a}
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </section>

                {/* SECTION 10: EXPLORE MORE FEATURES */}
                <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center pt-2">
                  <div className="lg:col-span-4">
                    <h2 className="text-xl sm:text-2xl font-extrabold text-[#18181B]">
                      {t.exploreHeading}
                    </h2>
                  </div>

                  <div className="lg:col-span-8 flex flex-wrap gap-2.5">
                    {t.exploreLinks.map((item) => {
                      const targetSlug = item.href.replace(/^\//, '') as AppView;
                      return (
                        <a
                          key={item.href}
                          href={buildLocalizedPath(targetSlug, lang)}
                          onClick={(e) => {
                            e.preventDefault();
                            navigateTo(targetSlug, lang);
                          }}
                          className="px-4 py-2 rounded-full bg-white hover:bg-gray-50 border border-gray-300 hover:border-[#7C3AED] text-xs font-semibold text-[#18181B] transition"
                        >
                          {item.label}
                        </a>
                      );
                    })}
                  </div>
                </section>
              </div>
            ) : (
              /* COMPACT FAQ SECTION WHEN STUDIO EDITOR OR PROCESSING IS ACTIVE */
              <div className="max-w-3xl mx-auto space-y-6 pt-8">
                <div className="text-center space-y-2">
                  <h2 className="text-2xl sm:text-3xl font-extrabold text-[#18181B]">
                    {m.editor.compactFaqHeading}
                  </h2>
                </div>
                <div className="divide-y divide-amber-200/70 rounded-2xl bg-white border border-amber-200/80 shadow-sm overflow-hidden">
                  {[
                    { q: m.editor.compactFaq1Q, a: m.editor.compactFaq1A },
                    { q: m.editor.compactFaq2Q, a: m.editor.compactFaq2A },
                  ].map((faq, index) => {
                    const isOpen = openHomeFaqIndex === index;
                    return (
                      <div key={index}>
                        <button
                          type="button"
                          onClick={() => setOpenHomeFaqIndex(isOpen ? null : index)}
                          className="w-full text-start px-5 py-4 font-bold text-xs sm:text-sm text-[#18181B] flex items-center justify-between gap-4"
                        >
                          <span>{faq.q}</span>
                          <ChevronDown
                            className={`w-4 h-4 shrink-0 text-gray-500 transition-transform ${
                              isOpen ? 'rotate-180 text-[#7C3AED]' : ''
                            }`}
                          />
                        </button>
                        {isOpen && (
                          <div className="px-5 pb-4 text-xs sm:text-sm text-gray-600 font-medium">
                            {faq.a}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            )}
          </>
        )}

        {/* ---------------- VIEW 2: PRICING PAGE ---------------- */}
        {currentView === 'pricing' && (
          <div className="py-8 space-y-12">
            <div className="text-center space-y-4 max-w-3xl mx-auto">
              <div className="inline-flex items-center gap-2 bg-[#FBBF24]/20 border border-[#FBBF24] px-4 py-1.5 rounded-full text-xs font-extrabold text-[#18181B]">
                <Crown className="w-4 h-4 text-[#FBBF24] fill-[#FBBF24]" />
                {m.pricing.badge}
              </div>
              <h1 className="text-4xl sm:text-6xl font-extrabold text-[#18181B] tracking-tight">
                {m.pricing.h1}
              </h1>
              <p className="text-gray-700 text-base sm:text-lg">{m.pricing.subtitle}</p>

              {/* Billing Toggle & Currency Switcher */}
              <div className="flex flex-wrap items-center justify-center gap-4 pt-4">
                <div className="bg-white p-1.5 rounded-2xl border border-gray-200 shadow-sm flex items-center">
                  <button
                    onClick={() => setBillingCycle('monthly')}
                    className={`py-2 px-4 rounded-xl text-xs font-bold transition ${
                      billingCycle === 'monthly' ? 'bg-[#18181B] text-[#FEFCE8]' : 'text-gray-600 hover:text-[#18181B]'
                    }`}
                  >
                    {m.pricing.billingMonthly}
                  </button>
                  <button
                    onClick={() => setBillingCycle('quarterly')}
                    className={`py-2 px-4 rounded-xl text-xs font-bold transition ${
                      billingCycle === 'quarterly'
                        ? 'bg-[#18181B] text-[#FEFCE8]'
                        : 'text-gray-600 hover:text-[#18181B]'
                    }`}
                  >
                    {m.pricing.billingQuarterly}
                  </button>
                  <button
                    onClick={() => setBillingCycle('yearly')}
                    className={`py-2 px-4 rounded-xl text-xs font-bold transition ${
                      billingCycle === 'yearly' ? 'bg-[#18181B] text-[#FEFCE8]' : 'text-gray-600 hover:text-[#18181B]'
                    }`}
                  >
                    {m.pricing.billingYearly}
                  </button>
                </div>

                <div className="bg-white p-1.5 rounded-2xl border border-gray-200 shadow-sm flex items-center">
                  <button
                    onClick={() => setCurrency('INR')}
                    className={`py-2 px-4 rounded-xl text-xs font-bold transition ${
                      currency === 'INR' ? 'bg-[#7C3AED] text-white' : 'text-gray-600 hover:text-[#18181B]'
                    }`}
                  >
                    🇮🇳 {m.pricing.currencyInr}
                  </button>
                  <button
                    onClick={() => setCurrency('USD')}
                    className={`py-2 px-4 rounded-xl text-xs font-bold transition ${
                      currency === 'USD' ? 'bg-[#7C3AED] text-white' : 'text-gray-600 hover:text-[#18181B]'
                    }`}
                  >
                    🌍 {m.pricing.currencyUsd}
                  </button>
                </div>
              </div>
            </div>

            {/* Pricing Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch pt-4">
              {(
                [
                  {
                    tier: 'basic' as const,
                    name: m.pricing.basicName,
                    quota: m.pricing.basicQuota,
                    cta: m.pricing.basicCta,
                    featured: false,
                  },
                  {
                    tier: 'plus' as const,
                    name: m.pricing.plusName,
                    quota: m.pricing.plusQuota,
                    cta: m.pricing.plusCta,
                    featured: true,
                  },
                  {
                    tier: 'pro' as const,
                    name: m.pricing.proName,
                    quota: m.pricing.proQuota,
                    cta: m.pricing.proCta,
                    featured: false,
                  },
                ] as const
              ).map((plan) => (
                <div
                  key={plan.tier}
                  className={
                    plan.featured
                      ? 'bg-white rounded-[32px] p-8 shadow-2xl border-4 border-[#7C3AED] flex flex-col justify-between space-y-6 relative transform md:-translate-y-3'
                      : 'bg-white rounded-[32px] p-8 shadow-xl border border-gray-100 flex flex-col justify-between space-y-6'
                  }
                >
                  {plan.featured && (
                    <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 bg-[#7C3AED] text-white text-xs font-extrabold px-4 py-1.5 rounded-full shadow-md uppercase tracking-wider whitespace-nowrap">
                      {m.pricing.mostPopular}
                    </div>
                  )}

                  <div className="space-y-4">
                    <h3 className="text-2xl font-extrabold text-[#18181B]">{plan.name}</h3>
                    <p className="text-xs text-gray-500">{plan.quota}</p>

                    <div className="text-4xl font-extrabold text-[#18181B]">
                      {formatPlanPrice(plan.tier)}{' '}
                      <span className="text-xs font-medium text-gray-500">/ {periodLabel}</span>
                    </div>

                    <ul className="space-y-3 text-xs font-semibold text-gray-700 pt-4 border-t border-gray-100">
                      <li className="flex items-center gap-2">
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" /> {plan.quota}
                      </li>
                      <li className="flex items-center gap-2">
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" /> {m.pricing.sharedFeat1}
                      </li>
                      <li className="flex items-center gap-2">
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" /> {m.pricing.sharedFeat2}
                      </li>
                      <li className="flex items-center gap-2">
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" /> {m.pricing.sharedFeat3}
                      </li>
                      <li className="flex items-center gap-2">
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" /> {m.pricing.sharedFeat4}
                      </li>
                    </ul>
                  </div>

                  <button
                    onClick={() => {
                      setSelectedPlanForPayment({
                        tier: plan.tier,
                        name: plan.name,
                        priceINR: formatPlanPrice(plan.tier, 'INR'),
                        priceUSD: formatPlanPrice(plan.tier, 'USD'),
                        credits: PRICING_AMOUNTS[plan.tier].credits,
                      });
                      setShowPaymentModal(true);
                    }}
                    className={
                      plan.featured
                        ? 'w-full bg-[#7C3AED] hover:bg-[#6D28D9] text-white font-extrabold py-4 px-6 rounded-2xl shadow-lg transition text-sm'
                        : 'w-full bg-[#18181B] hover:bg-black text-white font-bold py-4 px-6 rounded-2xl shadow-md transition text-sm'
                    }
                  >
                    {plan.cta}
                  </button>
                </div>
              ))}
            </div>

            {/* Pricing FAQ Accordion */}
            <div className="max-w-3xl mx-auto space-y-6 pt-4">
              <div className="text-center space-y-2">
                <span className="inline-block bg-white/80 border border-amber-200 text-[#18181B] text-[11px] font-extrabold px-3 py-1 rounded-full uppercase tracking-wider shadow-xs">
                  {m.pricing.faqBadge}
                </span>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-[#18181B]">
                  {m.pricing.faqHeading}
                </h2>
                <p className="text-xs sm:text-sm text-gray-700 font-medium">{m.pricing.faqSub}</p>
              </div>

              <div className="divide-y divide-amber-200/70 rounded-2xl bg-white border border-amber-200/80 shadow-sm overflow-hidden">
                {m.pricing.faqs.map((faq, index) => {
                  const isOpen = openPricingFaqIndex === index;
                  return (
                    <div key={faq.q} className="transition-colors">
                      <button
                        type="button"
                        onClick={() => setOpenPricingFaqIndex(isOpen ? null : index)}
                        aria-expanded={isOpen}
                        className="w-full text-start px-5 py-4 sm:px-6 sm:py-5 hover:bg-amber-50/50 font-bold text-xs sm:text-sm text-[#18181B] flex items-center justify-between gap-4 transition"
                      >
                        <span>{faq.q}</span>
                        <ChevronDown
                          className={`w-4 h-4 shrink-0 text-gray-500 transform transition-transform duration-200 ${
                            isOpen ? 'rotate-180 text-[#7C3AED]' : ''
                          }`}
                        />
                      </button>
                      {isOpen && (
                        <div className="px-5 pb-5 sm:px-6 sm:pb-5 pt-1 text-xs sm:text-sm text-gray-600 leading-relaxed font-medium bg-amber-50/30">
                          {faq.a}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {/* ---------------- VIEW 3: FEATURES PAGE ---------------- */}
        {currentView === 'features' && (
          <div className="py-8 space-y-20">
            <div className="text-center space-y-4 max-w-4xl mx-auto">
              <div className="inline-flex items-center gap-2 bg-[#FBBF24]/20 border border-[#FBBF24] px-4 py-1.5 rounded-full text-xs font-extrabold text-[#18181B]">
                <Sparkles className="w-4 h-4 text-[#FBBF24] fill-[#FBBF24]" />
                {fui.badge}
              </div>
              <h1 className="text-3xl sm:text-5xl font-extrabold text-[#18181B] tracking-tight leading-tight">
                {fui.h1}
              </h1>
              <p className="text-lg sm:text-2xl font-extrabold text-[#18181B]">{fui.oldSubtitle}</p>
              <p className="text-gray-800 text-sm sm:text-base max-w-2xl mx-auto font-medium">
                {fui.description}
              </p>
            </div>

            {/* CORE FEATURE TOOLS DIRECTORY */}
            <div className="max-w-6xl mx-auto bg-white rounded-[32px] p-6 sm:p-10 shadow-xl border border-amber-200/80 space-y-6">
              <div className="text-center space-y-2 max-w-2xl mx-auto">
                <h2 className="text-2xl sm:text-3xl font-extrabold text-[#18181B]">
                  {fui.toolsDirectoryHeading}
                </h2>
                <p className="text-xs sm:text-sm text-gray-600 font-medium">{fui.toolsDirectorySub}</p>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
                {(CORE_FEATURE_TOOL_SLUGS as ToolPageSlug[]).map((slug) => {
                  const toolItem = m.tools[slug];
                  const localizedTitle = m.meta[slug]?.breadcrumbLabel || toolItem.h1;
                  return (
                    <a
                      key={slug}
                      href={buildLocalizedPath(slug, lang)}
                      onClick={(e) => {
                        e.preventDefault();
                        navigateTo(slug, lang);
                      }}
                      className="group rounded-2xl border border-gray-200 bg-gray-50/70 hover:bg-[#FEFCE8] hover:border-[#FBBF24] p-5 flex flex-col justify-between gap-3 transition shadow-xs"
                    >
                      <div className="space-y-2">
                        <span className="inline-block text-[10px] font-extrabold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-white border border-amber-200 text-[#18181B]">
                          {toolItem.badge}
                        </span>
                        <h3 className="text-sm font-extrabold text-[#18181B] group-hover:text-[#7C3AED] transition">
                          {localizedTitle}
                        </h3>
                        <p className="text-[11px] text-gray-600 font-medium line-clamp-3">
                          {toolItem.subtitle}
                        </p>
                      </div>
                      <span className="inline-flex items-center gap-1 text-xs font-extrabold text-[#7C3AED]">
                        {fui.openPageLabel} <ArrowRight className="w-3.5 h-3.5 rtl:rotate-180" />
                      </span>
                    </a>
                  );
                })}
              </div>
            </div>

            {/* EXPANDED VISUAL SHOWCASE (3 Blocks) */}
            <div className="space-y-12 pt-2 max-w-6xl mx-auto">
              <div className="text-center max-w-3xl mx-auto">
                <h2 className="text-2xl sm:text-4xl font-extrabold text-[#18181B] tracking-tight">
                  {fui.keyFeaturesHeading}
                </h2>
              </div>
              <div className="space-y-16">
              {/* Block 1 */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center bg-white rounded-[32px] p-8 sm:p-12 shadow-xl border border-gray-100">
                <div className="lg:col-span-6 flex justify-center">
                  <div className="w-full max-w-[360px] aspect-[3/4] relative rounded-2xl overflow-hidden checkerboard-bg flex items-center justify-center shadow-lg border border-gray-200">
                    <div className="absolute inset-0 bg-gradient-to-tr from-black/20 to-transparent pointer-events-none z-10"></div>
                    <img
                      src="/assets/media/tveezal-bg-portrait-hair-cutout.webp"
                      alt={fui.block1Alt}
                      width={1264}
                      height={1632}
                      loading="lazy"
                      className="w-full h-full object-contain"
                    />
                    <span className="absolute bottom-4 start-4 bg-[#18181B] text-[#FBBF24] text-xs font-bold px-3 py-1.5 rounded-xl z-20 shadow-md">
                      {fui.block1Badge}
                    </span>
                  </div>
                </div>
                <div className="lg:col-span-6 space-y-6">
                  <div className="w-12 h-12 rounded-2xl bg-[#FEFCE8] border border-[#FBBF24] flex items-center justify-center text-[#18181B]">
                    <Sparkles className="w-6 h-6" />
                  </div>
                  <h3 className="text-2xl sm:text-3xl font-extrabold text-[#18181B] tracking-tight">
                    {fui.block1Title}
                  </h3>
                  <p className="text-sm text-gray-600 leading-relaxed font-medium">{fui.block1P1}</p>
                  <p className="text-sm text-gray-600 leading-relaxed font-medium">{fui.block1P2}</p>
                  <ul className="space-y-2.5 pt-2 text-xs font-bold text-[#18181B]">
                    {fui.block1Bullets.map((b) => (
                      <li key={b} className="flex items-center gap-2">
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" /> {b}
                      </li>
                    ))}
                  </ul>
                  <div className="pt-2 flex flex-wrap gap-3">
                    <a
                      href={buildLocalizedPath('transparent-png-maker', lang)}
                      onClick={(e) => {
                        e.preventDefault();
                        navigateTo('transparent-png-maker', lang);
                      }}
                      className="inline-flex items-center gap-2 bg-[#7C3AED] hover:bg-[#6D28D9] text-white font-bold px-5 py-2.5 rounded-xl text-xs shadow-sm transition"
                    >
                      {fui.block1CtaPrimary} <ArrowRight className="w-3.5 h-3.5 rtl:rotate-180" />
                    </a>
                    <a
                      href={buildLocalizedPath('remove-white-background', lang)}
                      onClick={(e) => {
                        e.preventDefault();
                        navigateTo('remove-white-background', lang);
                      }}
                      className="inline-flex items-center gap-1.5 bg-[#FEFCE8] hover:bg-amber-100 text-[#18181B] border border-[#FBBF24] font-bold px-4 py-2.5 rounded-xl text-xs transition"
                    >
                      {fui.block1CtaSecondary} <ArrowRight className="w-3.5 h-3.5 rtl:rotate-180" />
                    </a>
                  </div>
                </div>
              </div>

              {/* Block 2 */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center bg-white rounded-[32px] p-8 sm:p-12 shadow-xl border border-gray-100">
                <div className="lg:col-span-6 space-y-6 order-2 lg:order-1">
                  <div className="w-12 h-12 rounded-2xl bg-[#FEFCE8] border border-[#FBBF24] flex items-center justify-center text-[#18181B]">
                    <Sliders className="w-6 h-6" />
                  </div>
                  <h3 className="text-2xl sm:text-3xl font-extrabold text-[#18181B] tracking-tight">
                    {fui.block2Title}
                  </h3>
                  <p className="text-sm text-gray-600 leading-relaxed font-medium">{fui.block2P1}</p>
                  <p className="text-sm text-gray-600 leading-relaxed font-medium">{fui.block2P2}</p>
                  <ul className="space-y-2.5 pt-2 text-xs font-bold text-[#18181B]">
                    {fui.block2Bullets.map((b) => (
                      <li key={b} className="flex items-center gap-2">
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" /> {b}
                      </li>
                    ))}
                  </ul>
                  <div className="pt-2 flex flex-wrap gap-3">
                    <a
                      href={buildLocalizedPath('passport-photo-maker', lang)}
                      onClick={(e) => {
                        e.preventDefault();
                        navigateTo('passport-photo-maker', lang);
                      }}
                      className="inline-flex items-center gap-2 bg-[#7C3AED] hover:bg-[#6D28D9] text-white font-bold px-5 py-2.5 rounded-xl text-xs shadow-sm transition"
                    >
                      {fui.block2CtaPrimary} <ArrowRight className="w-3.5 h-3.5 rtl:rotate-180" />
                    </a>
                    <a
                      href={buildLocalizedPath('blur-background', lang)}
                      onClick={(e) => {
                        e.preventDefault();
                        navigateTo('blur-background', lang);
                      }}
                      className="inline-flex items-center gap-1.5 bg-[#FEFCE8] hover:bg-amber-100 text-[#18181B] border border-[#FBBF24] font-bold px-4 py-2.5 rounded-xl text-xs transition"
                    >
                      {fui.block2CtaSecondary} <ArrowRight className="w-3.5 h-3.5 rtl:rotate-180" />
                    </a>
                  </div>
                </div>
                <div className="lg:col-span-6 relative rounded-2xl overflow-hidden aspect-[3/2] checkerboard-bg flex items-center justify-center shadow-lg border border-gray-200 order-1 lg:order-2">
                  <div className="absolute inset-0 bg-gradient-to-tr from-black/20 to-transparent pointer-events-none z-10"></div>
                  <img
                    src="/assets/media/tveezal-bg-product-ecommerce-cutout.webp"
                    alt={fui.block2Alt}
                    width={1920}
                    height={1280}
                    loading="lazy"
                    className="w-full h-full object-contain"
                  />
                  <span className="absolute bottom-4 end-4 bg-white text-[#18181B] text-xs font-extrabold px-3 py-1.5 rounded-xl z-20 shadow-md">
                    {fui.block2Badge}
                  </span>
                </div>
              </div>

              {/* Block 3 */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center bg-white rounded-[32px] p-8 sm:p-12 shadow-xl border border-gray-100">
                <div className="lg:col-span-6 relative rounded-2xl overflow-hidden aspect-[3/2] checkerboard-bg flex items-center justify-center shadow-lg border border-gray-200">
                  <div className="absolute inset-0 bg-gradient-to-tr from-black/20 to-transparent pointer-events-none z-10"></div>
                  <img
                    src="/assets/media/tveezal-bg-hd-batch-showcase.webp"
                    alt={fui.block3Alt}
                    width={1920}
                    height={1280}
                    loading="lazy"
                    className="w-full h-full object-contain"
                  />
                  <span className="absolute bottom-4 start-4 bg-[#18181B] text-[#FBBF24] text-xs font-bold px-3 py-1.5 rounded-xl z-20 shadow-md">
                    {fui.block3Badge}
                  </span>
                </div>
                <div className="lg:col-span-6 space-y-6">
                  <div className="w-12 h-12 rounded-2xl bg-[#FEFCE8] border border-[#FBBF24] flex items-center justify-center text-[#18181B]">
                    <Layers className="w-6 h-6" />
                  </div>
                  <h3 className="text-2xl sm:text-3xl font-extrabold text-[#18181B] tracking-tight">
                    {fui.block3Title}
                  </h3>
                  <p className="text-sm text-gray-600 leading-relaxed font-medium">{fui.block3P1}</p>
                  <p className="text-sm text-gray-600 leading-relaxed font-medium">{fui.block3P2}</p>
                  <ul className="space-y-2.5 pt-2 text-xs font-bold text-[#18181B]">
                    {fui.block3Bullets.map((b) => (
                      <li key={b} className="flex items-center gap-2">
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" /> {b}
                      </li>
                    ))}
                  </ul>
                  <div className="pt-2">
                    <a
                      href={buildLocalizedPath('bulk-background-remover', lang)}
                      onClick={(e) => {
                        e.preventDefault();
                        navigateTo('bulk-background-remover', lang);
                      }}
                      className="inline-flex items-center gap-2 bg-[#7C3AED] hover:bg-[#6D28D9] text-white font-bold px-5 py-2.5 rounded-xl text-xs shadow-sm transition"
                    >
                      {fui.block3Cta} <ArrowRight className="w-3.5 h-3.5 rtl:rotate-180" />
                    </a>
                  </div>
                </div>
              </div>
              </div>
            </div>

            {/* FREE VS VIP COMPARISON TABLE */}
            <div className="max-w-6xl mx-auto bg-white rounded-[32px] p-7 sm:p-12 shadow-xl border border-amber-200/80 space-y-6">
              <div className="text-center space-y-2 max-w-2xl mx-auto">
                <h2 className="text-2xl sm:text-3xl font-extrabold text-[#18181B]">
                  {fui.comparisonHeading}
                </h2>
                <p className="text-xs sm:text-sm text-gray-600 font-medium">{fui.comparisonSub}</p>
              </div>
              <div className="overflow-x-auto rounded-2xl border border-gray-200">
                <table className="w-full text-start text-xs sm:text-sm">
                  <thead className="bg-[#FEFCE8] text-[#18181B] font-extrabold border-b border-amber-200">
                    <tr>
                      <th className="px-4 sm:px-5 py-4">{fui.comparisonCol1}</th>
                      <th className="px-4 sm:px-5 py-4">{fui.comparisonCol2}</th>
                      <th className="px-4 sm:px-5 py-4 text-[#7C3AED]">{m.pricing.basicName}</th>
                      <th className="px-4 sm:px-5 py-4 text-[#7C3AED]">{m.pricing.plusName}</th>
                      <th className="px-4 sm:px-5 py-4 text-[#7C3AED]">{m.pricing.proName}</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100 font-medium text-gray-700">
                    {fui.comparisonRows.map((row) => (
                      <tr key={row.cap}>
                        <td className="px-4 sm:px-5 py-3.5 font-bold text-[#18181B]">{row.cap}</td>
                        <td className="px-4 sm:px-5 py-3.5">{row.free}</td>
                        <td className="px-4 sm:px-5 py-3.5 font-semibold text-gray-800">{row.basic}</td>
                        <td className="px-4 sm:px-5 py-3.5 font-semibold text-gray-800">{row.plus}</td>
                        <td className="px-4 sm:px-5 py-3.5 font-bold text-emerald-700">{row.pro}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* SUPPORTED FORMATS TABLE */}
            <div className="max-w-6xl mx-auto bg-white rounded-[32px] p-7 sm:p-12 shadow-xl border border-amber-200/80 space-y-6">
              <div className="text-center space-y-2 max-w-2xl mx-auto">
                <h2 className="text-2xl sm:text-3xl font-extrabold text-[#18181B]">
                  {fui.formatsHeading}
                </h2>
                <p className="text-xs sm:text-sm text-gray-600 font-medium">{fui.formatsSub}</p>
              </div>
              <div className="overflow-x-auto rounded-2xl border border-gray-200">
                <table className="w-full text-start text-xs sm:text-sm">
                  <thead className="bg-gray-50 text-[#18181B] font-extrabold border-b border-gray-200">
                    <tr>
                      <th className="px-5 py-4">{fui.formatsCol1}</th>
                      <th className="px-5 py-4">{fui.formatsCol2}</th>
                      <th className="px-5 py-4">{fui.formatsCol3}</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100 font-medium text-gray-700">
                    {fui.formatsRows.map((row) => (
                      <tr key={row.spec}>
                        <td className="px-5 py-3.5 font-bold text-[#18181B]">{row.spec}</td>
                        <td className="px-5 py-3.5">{row.std}</td>
                        <td className="px-5 py-3.5">{row.note}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* PASSPORT SIZE PRESETS */}
            <div className="max-w-6xl mx-auto space-y-6">
              <div className="text-center space-y-2 max-w-3xl mx-auto">
                <h2 className="text-2xl sm:text-4xl font-extrabold text-[#18181B]">
                  {fui.passportHeading}
                </h2>
                <p className="text-xs sm:text-sm text-gray-800 font-medium">{fui.passportSub}</p>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                {fui.passportPresets.map((preset, idx) => (
                  <div
                    key={preset.country}
                    className="bg-white rounded-3xl p-6 shadow-md border border-amber-200/80 flex flex-col justify-between gap-4"
                  >
                    <div className="space-y-2.5">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs font-extrabold text-[#7C3AED] bg-purple-50 px-2.5 py-1 rounded-full">
                          {preset.dims}
                        </span>
                        <span
                          className="w-5 h-5 rounded-full border border-gray-300 shadow-xs"
                          style={{ backgroundColor: PASSPORT_SWATCHES[idx] || '#FFFFFF' }}
                          title={preset.bg}
                        ></span>
                      </div>
                      <h3 className="text-base font-extrabold text-[#18181B]">{preset.country}</h3>
                      <p className="text-[11px] font-bold text-gray-700">{preset.bg}</p>
                      <p className="text-xs text-gray-600 font-medium leading-relaxed">{preset.note}</p>
                    </div>
                    <a
                      href={buildLocalizedPath('passport-photo-maker', lang)}
                      onClick={(e) => {
                        e.preventDefault();
                        navigateTo('passport-photo-maker', lang);
                      }}
                      className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#7C3AED] hover:underline"
                    >
                      {fui.passportUseCta} <ArrowRight className="w-3.5 h-3.5 rtl:rotate-180" />
                    </a>
                  </div>
                ))}
              </div>
            </div>

            {/* MARKETPLACE PRESETS */}
            <div className="max-w-6xl mx-auto space-y-6">
              <div className="text-center space-y-2 max-w-3xl mx-auto">
                <h2 className="text-2xl sm:text-4xl font-extrabold text-[#18181B]">
                  {fui.marketplaceHeading}
                </h2>
                <p className="text-xs sm:text-sm text-gray-800 font-medium">{fui.marketplaceSub}</p>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {fui.marketplacePresets.map((mp) => {
                  const mpSlug = mp.slug as ToolPageSlug;
                  return (
                    <div
                      key={mp.platform}
                      className="bg-white rounded-3xl p-7 shadow-md border border-amber-200/80 flex flex-col justify-between gap-4"
                    >
                      <div className="space-y-2.5">
                        <span className="inline-block bg-[#FEFCE8] border border-amber-200 text-[#18181B] text-[11px] font-extrabold px-3 py-1 rounded-full">
                          {mp.spec}
                        </span>
                        <h3 className="text-lg font-extrabold text-[#18181B]">{mp.platform}</h3>
                        <p className="text-xs text-gray-600 font-medium leading-relaxed">{mp.desc}</p>
                      </div>
                      <a
                        href={buildLocalizedPath(mpSlug, lang)}
                        onClick={(e) => {
                          e.preventDefault();
                          navigateTo(mpSlug, lang);
                        }}
                        className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#7C3AED] hover:underline"
                      >
                        {mp.cta} <ArrowRight className="w-3.5 h-3.5 rtl:rotate-180" />
                      </a>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* BEFORE / AFTER GALLERY */}
            <div className="max-w-6xl mx-auto bg-white rounded-[32px] p-7 sm:p-12 shadow-xl border border-amber-200/80 space-y-8">
              <div className="text-center space-y-2 max-w-3xl mx-auto">
                <h2 className="text-2xl sm:text-3xl font-extrabold text-[#18181B]">
                  {fui.galleryHeading}
                </h2>
                <p className="text-xs sm:text-sm text-gray-600 font-medium">{fui.gallerySub}</p>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {fui.galleryPairs.map((pair, idx) => {
                  const media = GALLERY_MEDIA[idx] || GALLERY_MEDIA[0];
                  return (
                    <div key={pair.title} className="rounded-2xl border border-gray-200 bg-gray-50 p-4 space-y-3">
                      <h3 className="text-sm font-extrabold text-[#18181B]">{pair.title}</h3>
                      <div dir="ltr" className="grid grid-cols-2 gap-2">
                        <div className="relative rounded-xl overflow-hidden aspect-[4/3] bg-gray-100 border border-gray-200">
                          <img
                            src={media.before}
                            alt={`${pair.title} ${fui.galleryAltBeforeSuffix}`}
                            width={media.w}
                            height={media.h}
                            loading="lazy"
                            className="w-full h-full object-contain"
                          />
                          <span className="absolute bottom-1.5 left-1.5 bg-black/75 text-white text-[10px] font-bold px-2 py-0.5 rounded">
                            {fui.galleryBeforeLabel}
                          </span>
                        </div>
                        <div className="relative rounded-xl overflow-hidden aspect-[4/3] checkerboard-bg border border-gray-200">
                          <img
                            src={media.after}
                            alt={`${pair.title} ${fui.galleryAltAfterSuffix}`}
                            width={media.w}
                            height={media.h}
                            loading="lazy"
                            className="w-full h-full object-contain"
                          />
                          <span className="absolute bottom-1.5 right-1.5 bg-[#7C3AED] text-white text-[10px] font-bold px-2 py-0.5 rounded">
                            {fui.galleryAfterLabel}
                          </span>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* EXPANDED STEP-BY-STEP GUIDE */}
            <div className="bg-white rounded-[32px] p-8 sm:p-16 shadow-xl border border-gray-100 max-w-6xl mx-auto space-y-12">
              <div className="text-center space-y-3 max-w-3xl mx-auto">
                <span className="bg-[#FBBF24]/20 text-[#18181B] text-xs font-extrabold px-3 py-1 rounded-full uppercase tracking-wider">
                  {fui.guideBadge}
                </span>
                <h2 className="text-3xl sm:text-4xl font-extrabold text-[#18181B]">{fui.guideHeading}</h2>
                <p className="text-xs sm:text-sm text-gray-600 font-medium">{fui.guideSub}</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {fui.guideSteps.map((step, idx) => (
                  <div
                    key={step.title}
                    className="bg-gray-50 rounded-3xl p-8 border border-gray-200 space-y-4 relative group hover:border-[#7C3AED] transition"
                  >
                    <div className="flex items-center justify-between">
                      <div className="w-12 h-12 rounded-2xl bg-[#7C3AED] text-white text-lg font-extrabold flex items-center justify-center shadow-lg">
                        {formatLocaleNumber(lang, idx + 1)}
                      </div>
                      <div className="w-10 h-10 rounded-xl bg-white border border-amber-200 flex items-center justify-center text-[#7C3AED] shadow-xs">
                        {idx === 0 ? (
                          <Upload className="w-5 h-5" />
                        ) : idx === 1 ? (
                          <Sparkles className="w-5 h-5" />
                        ) : (
                          <Download className="w-5 h-5" />
                        )}
                      </div>
                    </div>
                    <h3 className="text-lg font-extrabold text-[#18181B]">{step.title}</h3>
                    <p className="text-xs text-gray-600 leading-relaxed font-medium">{step.p1}</p>
                    <p className="text-xs text-gray-600 leading-relaxed font-medium">{step.p2}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* WHO IS TVEEZAL BG BUILT FOR? */}
            <div className="max-w-6xl mx-auto space-y-12">
              <div className="text-center space-y-3 max-w-3xl mx-auto">
                <span className="bg-[#FBBF24]/20 text-[#18181B] text-xs font-extrabold px-3 py-1 rounded-full uppercase tracking-wider">
                  {fui.builtForBadge}
                </span>
                <h2 className="text-3xl sm:text-4xl font-extrabold text-[#18181B]">{fui.builtForHeading}</h2>
                <p className="text-xs sm:text-sm text-gray-800 font-medium">{fui.builtForSub}</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {fui.builtForCards.map((card, idx) => {
                  const targetSlug = card.slug as ToolPageSlug;
                  return (
                    <a
                      key={card.title}
                      href={buildLocalizedPath(targetSlug, lang)}
                      onClick={(e) => {
                        e.preventDefault();
                        navigateTo(targetSlug, lang);
                      }}
                      className="group bg-white rounded-[28px] p-8 shadow-xl border border-gray-100 hover:border-[#FBBF24] flex flex-col justify-between gap-4 hover:shadow-2xl transition"
                    >
                      <div className="space-y-4">
                        <div className="w-12 h-12 rounded-2xl bg-[#FEFCE8] border border-[#FBBF24] flex items-center justify-center text-[#18181B]">
                          {BUILT_FOR_ICONS[idx] || '✨'}
                        </div>
                        <h3 className="text-lg font-extrabold text-[#18181B] group-hover:text-[#7C3AED] transition">
                          {card.title}
                        </h3>
                        <p className="text-xs text-gray-600 leading-relaxed font-medium">{card.p1}</p>
                        <p className="text-xs text-gray-600 leading-relaxed font-medium">{card.p2}</p>
                      </div>
                      <span className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#7C3AED] pt-2">
                        {card.cta} <ArrowRight className="w-3.5 h-3.5 rtl:rotate-180" />
                      </span>
                    </a>
                  );
                })}
              </div>
            </div>

            {/* FEATURES FAQs */}
            <div className="max-w-3xl mx-auto space-y-6 pt-4">
              <div className="text-center space-y-2">
                <span className="inline-block bg-white/80 border border-amber-200 text-[#18181B] text-[11px] font-extrabold px-3 py-1 rounded-full uppercase tracking-wider shadow-xs">
                  {fui.faqBadge}
                </span>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-[#18181B]">{fui.faqHeading}</h2>
                <p className="text-xs sm:text-sm text-gray-800 font-medium">{fui.faqSub}</p>
              </div>

              <div className="divide-y divide-amber-200/70 rounded-2xl bg-white border border-amber-200/80 shadow-sm overflow-hidden">
                {fui.faqs.map((faq, index) => {
                  const isOpen = openFaqIndex === index;
                  return (
                    <div key={faq.q} className="transition-colors">
                      <button
                        type="button"
                        onClick={() => setOpenFaqIndex(isOpen ? null : index)}
                        aria-expanded={isOpen}
                        className="w-full text-start px-5 py-4 sm:px-6 sm:py-5 hover:bg-amber-50/50 font-bold text-xs sm:text-sm text-[#18181B] flex items-center justify-between gap-4 transition"
                      >
                        <span>{faq.q}</span>
                        <ChevronDown
                          className={`w-4 h-4 shrink-0 text-gray-500 transform transition-transform duration-200 ${
                            isOpen ? 'rotate-180 text-[#7C3AED]' : ''
                          }`}
                        />
                      </button>
                      {isOpen && (
                        <div className="px-5 pb-5 sm:px-6 sm:pb-5 pt-1 text-xs sm:text-sm text-gray-600 leading-relaxed font-medium bg-amber-50/30">
                          {faq.a}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            {/* PRIVACY & AUTO-DELETE */}
            <div className="max-w-6xl mx-auto bg-white rounded-[32px] p-8 sm:p-12 shadow-xl border border-amber-200/80 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-8 space-y-3">
                <div className="inline-flex items-center gap-2 bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-extrabold px-3 py-1 rounded-full">
                  <ShieldCheck className="w-4 h-4" /> {fui.privacyBadge}
                </div>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-[#18181B]">
                  {fui.privacyHeading}
                </h2>
                <p className="text-xs sm:text-sm text-gray-600 font-medium leading-relaxed">
                  {fui.privacySub}
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2 text-xs font-bold text-[#18181B]">
                  <div className="flex items-center gap-2 bg-gray-50 p-3 rounded-xl border border-gray-200">
                    <Lock className="w-4 h-4 text-[#7C3AED] shrink-0" /> {fui.privacyPill1}
                  </div>
                  <div className="flex items-center gap-2 bg-gray-50 p-3 rounded-xl border border-gray-200">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" /> {fui.privacyPill2}
                  </div>
                  <div className="flex items-center gap-2 bg-gray-50 p-3 rounded-xl border border-gray-200">
                    <Eye className="w-4 h-4 text-[#7C3AED] shrink-0" /> {fui.privacyPill3}
                  </div>
                </div>
              </div>
              <div className="lg:col-span-4 flex lg:justify-end">
                <a
                  href={buildLocalizedPath('privacy', lang)}
                  onClick={(e) => {
                    e.preventDefault();
                    navigateTo('privacy', lang);
                  }}
                  className="inline-flex items-center gap-2 bg-[#18181B] hover:bg-black text-white font-bold px-6 py-3.5 rounded-2xl text-xs sm:text-sm shadow-md transition"
                >
                  {fui.privacyCta} <ArrowRight className="w-4 h-4 text-[#FBBF24] rtl:rotate-180" />
                </a>
              </div>
            </div>

            {/* API & VIDEO WAITLISTS */}
            <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8">
              <div className="bg-white rounded-[32px] p-8 shadow-xl border border-amber-200/80 flex flex-col justify-between space-y-6">
                <div className="space-y-3">
                  <span className="inline-block bg-purple-100 text-[#7C3AED] text-[11px] font-extrabold px-3 py-1 rounded-full uppercase tracking-wider">
                    {fui.apiBadge}
                  </span>
                  <h2 className="text-2xl font-extrabold text-[#18181B]">{fui.apiHeading}</h2>
                  <p className="text-xs sm:text-sm text-gray-600 font-medium leading-relaxed">
                    {fui.apiSub}
                  </p>
                </div>
                <form
                  onSubmit={async (e) => {
                    e.preventDefault();
                    const cleanEmail = sanitizeTextInput(apiWaitlistEmail, 200);
                    if (!isValidEmail(cleanEmail)) {
                      showToast(m.toasts.invalidEmail);
                      return;
                    }
                    try {
                      const resp = await fetch(CONFIG.FORMSPREE_URL, {
                        method: 'POST',
                        headers: { Accept: 'application/json', 'Content-Type': 'application/json' },
                        body: JSON.stringify({
                          email: cleanEmail,
                          type: 'API Waitlist',
                          subject: 'Tveezal BG API Waitlist',
                        }),
                      });
                      if (!resp.ok) {
                        showToast(m.toasts.formSubmitError);
                        return;
                      }
                      setApiWaitlistJoined(true);
                      setApiWaitlistEmail('');
                      showToast(m.toasts.apiWaitlistToast);
                    } catch {
                      showToast(m.toasts.formSubmitError);
                    }
                  }}
                  className="flex flex-col sm:flex-row gap-2.5"
                >
                  <input
                    type="email"
                    dir="ltr"
                    required
                    placeholder={fui.apiEmailPh}
                    value={apiWaitlistEmail}
                    onChange={(e) => {
                      setApiWaitlistEmail(e.target.value);
                      if (apiWaitlistJoined) setApiWaitlistJoined(false);
                    }}
                    className="flex-1 bg-gray-50 border border-gray-200 rounded-xl px-4 py-2.5 text-xs text-gray-800 outline-none focus:border-[#7C3AED] text-start"
                  />
                  <button
                    type="submit"
                    className="bg-[#7C3AED] hover:bg-[#6D28D9] text-white font-bold px-5 py-2.5 rounded-xl text-xs whitespace-nowrap transition shadow-sm"
                  >
                    {fui.waitlistBtn}
                  </button>
                </form>
                {apiWaitlistJoined && (
                  <p className="text-xs font-bold text-emerald-600 flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4" /> {fui.apiSuccess}
                  </p>
                )}
              </div>

              <div className="bg-white rounded-[32px] p-8 shadow-xl border border-amber-200/80 flex flex-col justify-between space-y-6">
                <div className="space-y-3">
                  <span className="inline-block bg-[#FEFCE8] border border-[#FBBF24] text-[#18181B] text-[11px] font-extrabold px-3 py-1 rounded-full uppercase tracking-wider">
                    {fui.videoBadge}
                  </span>
                  <h2 className="text-2xl font-extrabold text-[#18181B]">{fui.videoHeading}</h2>
                  <p className="text-xs sm:text-sm text-gray-600 font-medium leading-relaxed">
                    {fui.videoSub}
                  </p>
                </div>
                <form
                  onSubmit={async (e) => {
                    e.preventDefault();
                    const cleanEmail = sanitizeTextInput(videoWaitlistEmail, 200);
                    if (!isValidEmail(cleanEmail)) {
                      showToast(m.toasts.invalidEmail);
                      return;
                    }
                    try {
                      const resp = await fetch(CONFIG.FORMSPREE_URL, {
                        method: 'POST',
                        headers: { Accept: 'application/json', 'Content-Type': 'application/json' },
                        body: JSON.stringify({
                          email: cleanEmail,
                          type: 'Video BG Waitlist',
                          subject: 'Tveezal BG Video Removal Waitlist',
                        }),
                      });
                      if (!resp.ok) {
                        showToast(m.toasts.formSubmitError);
                        return;
                      }
                      setVideoWaitlistJoined(true);
                      setVideoWaitlistEmail('');
                      showToast(m.toasts.videoWaitlistToast);
                    } catch {
                      showToast(m.toasts.formSubmitError);
                    }
                  }}
                  className="flex flex-col sm:flex-row gap-2.5"
                >
                  <input
                    type="email"
                    dir="ltr"
                    required
                    placeholder={fui.videoEmailPh}
                    value={videoWaitlistEmail}
                    onChange={(e) => {
                      setVideoWaitlistEmail(e.target.value);
                      if (videoWaitlistJoined) setVideoWaitlistJoined(false);
                    }}
                    className="flex-1 bg-gray-50 border border-gray-200 rounded-xl px-4 py-2.5 text-xs text-gray-800 outline-none focus:border-[#7C3AED] text-start"
                  />
                  <button
                    type="submit"
                    className="bg-[#18181B] hover:bg-black text-[#FEFCE8] font-bold px-5 py-2.5 rounded-xl text-xs whitespace-nowrap transition shadow-sm"
                  >
                    {fui.waitlistBtn}
                  </button>
                </form>
                {videoWaitlistJoined && (
                  <p className="text-xs font-bold text-emerald-600 flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4" /> {fui.videoSuccess}
                  </p>
                )}
              </div>
            </div>

            {/* TESTIMONIALS */}
            <div className="max-w-6xl mx-auto space-y-6">
              <div className="text-center space-y-2 max-w-2xl mx-auto">
                <h2 className="text-2xl sm:text-3xl font-extrabold text-[#18181B]">
                  {fui.testimonialsHeading}
                </h2>
                <p className="text-xs sm:text-sm text-gray-800 font-medium">{fui.testimonialsSub}</p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {t.testimonials.map((item) => (
                  <div
                    key={item.name}
                    className="bg-white rounded-3xl p-6 shadow-md border border-amber-200/80 space-y-3"
                  >
                    <div className="flex items-center gap-1 text-[#FBBF24]">
                      {[0, 1, 2, 3, 4].map((idx) => (
                        <Star key={idx} className="w-4 h-4 fill-[#FBBF24] text-[#FBBF24]" />
                      ))}
                    </div>
                    <p className="text-xs sm:text-sm text-gray-700 font-medium leading-relaxed">
                      “{item.quote}”
                    </p>
                    <div className="pt-2 border-t border-gray-100">
                      <p className="text-xs font-extrabold text-[#18181B]">{item.name}</p>
                      <p className="text-[11px] font-semibold text-gray-500">{item.role}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* ---------------- VIEW 4: BLOG PAGE ---------------- */}
        {currentView === 'blog' && (
          <div className="py-8 space-y-12 max-w-4xl mx-auto">
            <div className="text-center space-y-4">
              <div className="inline-flex items-center gap-2 bg-[#FBBF24]/20 border border-[#FBBF24] px-4 py-1.5 rounded-full text-xs font-extrabold text-[#18181B]">
                <BookOpen className="w-4 h-4 text-[#FBBF24]" />
                {m.blog.badge}
              </div>
              <h1 className="text-4xl sm:text-5xl font-extrabold text-[#18181B]">{m.blog.h1}</h1>
              <p className="text-gray-700 text-sm sm:text-base">{m.blog.subtitle}</p>
            </div>

            <div className="grid grid-cols-1 gap-8 pt-4">
              <div className="bg-white rounded-3xl p-8 shadow-xl border border-gray-100 space-y-4">
                <span className="text-xs font-bold text-purple-600 bg-purple-50 px-3 py-1 rounded-full">
                  {m.blog.post1Tag}
                </span>
                <h3 className="text-2xl font-extrabold text-[#18181B]">{m.blog.post1Title}</h3>
                <p className="text-xs text-gray-600 leading-relaxed">{m.blog.post1Body}</p>
                <button
                  onClick={() => navigateTo('home', lang)}
                  className="text-xs font-bold text-[#18181B] flex items-center gap-1 hover:underline"
                >
                  {m.blog.post1Cta} <ArrowRight className="w-3.5 h-3.5 rtl:rotate-180" />
                </button>
              </div>

              <div className="bg-white rounded-3xl p-8 shadow-xl border border-gray-100 space-y-4">
                <span className="text-xs font-bold text-emerald-600 bg-emerald-50 px-3 py-1 rounded-full">
                  {m.blog.post2Tag}
                </span>
                <h3 className="text-2xl font-extrabold text-[#18181B]">{m.blog.post2Title}</h3>
                <p className="text-xs text-gray-600 leading-relaxed">{m.blog.post2Body}</p>
                <button
                  onClick={() => navigateTo('pricing', lang)}
                  className="text-xs font-bold text-[#18181B] flex items-center gap-1 hover:underline"
                >
                  {m.blog.post2Cta} <ArrowRight className="w-3.5 h-3.5 rtl:rotate-180" />
                </button>
              </div>
            </div>
          </div>
        )}

        {/* ---------------- VIEW 5: PRIVACY POLICY PAGE ---------------- */}
        {currentView === 'privacy' && (
          <div className="py-12 space-y-8 max-w-4xl mx-auto bg-white rounded-3xl p-8 sm:p-12 shadow-xl border border-gray-100">
            <h1 className="text-3xl font-extrabold text-[#18181B]">{m.privacy.h1}</h1>
            <p className="text-xs text-gray-500">
              {formatMessage(m.privacy.updatedLabel, lang, { date: formattedUpdatedDate })}
            </p>

            <div className="space-y-6 text-xs text-gray-700 leading-relaxed font-medium">
              <p>{m.privacy.intro}</p>

              <h3 className="font-extrabold text-sm text-[#18181B] pt-3">{m.privacy.sec1Title}</h3>
              <p>{m.privacy.sec1Body}</p>

              <h3 className="font-extrabold text-sm text-[#18181B] pt-3">{m.privacy.sec2Title}</h3>
              <p>{m.privacy.sec2Body}</p>

              <h3 className="font-extrabold text-sm text-[#18181B] pt-3">{m.privacy.sec3Title}</h3>
              <p>{m.privacy.sec3Body}</p>

              <h3 className="font-extrabold text-sm text-[#18181B] pt-3">{m.privacy.sec4Title}</h3>
              <p>{m.privacy.sec4Body}</p>

              <h3 className="font-extrabold text-sm text-[#18181B] pt-3">{m.privacy.sec5Title}</h3>
              <p>{m.privacy.sec5Body}</p>

              <div className="pt-6">
                <button
                  onClick={() => navigateTo('home', lang)}
                  className="bg-[#18181B] text-white px-6 py-3 rounded-2xl font-bold text-xs shadow-lg transition"
                >
                  {m.common.backToHome}
                </button>
              </div>
            </div>
          </div>
        )}

        {/* ---------------- VIEW 6: TERMS & CONDITIONS PAGE ---------------- */}
        {currentView === 'terms' && (
          <div className="py-12 space-y-8 max-w-4xl mx-auto bg-white rounded-3xl p-8 sm:p-12 shadow-xl border border-gray-100">
            <h1 className="text-3xl font-extrabold text-[#18181B]">{m.terms.h1}</h1>
            <p className="text-xs text-gray-500">
              {formatMessage(m.terms.updatedLabel, lang, { date: formattedUpdatedDate })}
            </p>

            <div className="space-y-6 text-xs text-gray-700 leading-relaxed font-medium">
              <p>{m.terms.intro}</p>

              <h3 className="font-extrabold text-sm text-[#18181B] pt-3">{m.terms.sec1Title}</h3>
              <p>{m.terms.sec1Body}</p>

              <h3 className="font-extrabold text-sm text-[#18181B] pt-3">{m.terms.sec2Title}</h3>
              <p>{m.terms.sec2Body}</p>

              <h3 className="font-extrabold text-sm text-[#18181B] pt-3">{m.terms.sec3Title}</h3>
              <p>{m.terms.sec3Body}</p>

              <h3 className="font-extrabold text-sm text-[#18181B] pt-3">{m.terms.sec4Title}</h3>
              <p>{m.terms.sec4Body}</p>

              <h3 className="font-extrabold text-sm text-[#18181B] pt-3">{m.terms.sec5Title}</h3>
              <p>{m.terms.sec5Body}</p>

              <div className="pt-6">
                <button
                  onClick={() => navigateTo('home', lang)}
                  className="bg-[#18181B] text-white px-6 py-3 rounded-2xl font-bold text-xs shadow-lg transition"
                >
                  {m.common.backToHome}
                </button>
              </div>
            </div>
          </div>
        )}

        {/* ---------------- VIEW 7: ABOUT PAGE ---------------- */}
        {currentView === 'about' && (
          <div className="py-12 space-y-8 max-w-4xl mx-auto bg-white rounded-3xl p-8 sm:p-12 shadow-xl border border-gray-100">
            <span className="inline-block bg-[#FEFCE8] border border-[#FBBF24] text-[#18181B] text-xs font-extrabold px-3 py-1 rounded-full">
              {m.about.badge}
            </span>
            <h1 className="text-3xl sm:text-4xl font-extrabold text-[#18181B]">{m.about.h1}</h1>
            <div className="space-y-4 text-sm text-gray-700 leading-relaxed font-medium">
              <p>{m.about.p1}</p>
              <p>{m.about.p2}</p>
            </div>
            <div className="pt-2">
              <a
                href={buildLocalizedPath('home', lang)}
                onClick={(e) => {
                  e.preventDefault();
                  navigateTo('home', lang);
                }}
                className="inline-flex items-center gap-2 bg-[#7C3AED] hover:bg-[#6D28D9] text-white px-6 py-3 rounded-2xl font-bold text-xs shadow-md transition"
              >
                {m.about.cta} <ArrowRight className="w-4 h-4 rtl:rotate-180" />
              </a>
            </div>
          </div>
        )}

        {/* ---------------- VIEW: CONTACT & PARTNERSHIPS PAGE ---------------- */}
        {currentView === 'contact' && (
          <div className="py-4 sm:py-8 space-y-10 max-w-4xl mx-auto">
            <div className="flex items-center justify-between">
              <button
                onClick={() => navigateTo('home', lang)}
                className="bg-white/90 hover:bg-white text-[#18181B] px-4 py-2 rounded-xl text-xs font-bold transition flex items-center gap-2 border border-gray-200 shadow-xs"
              >
                <ArrowLeft className="w-3.5 h-3.5 rtl:rotate-180" />
                <span>{m.common.backToHome}</span>
              </button>
            </div>

            <div className="text-center space-y-4 max-w-2xl mx-auto">
              <div className="inline-flex items-center gap-2 bg-[#FBBF24]/20 border border-[#FBBF24] px-4 py-1.5 rounded-full text-xs font-extrabold text-[#18181B]">
                <HelpCircle className="w-4 h-4 text-[#FBBF24]" />
                {m.contact.badge}
              </div>
              <h1 className="text-4xl sm:text-5xl font-extrabold text-[#18181B]">{m.contact.h1}</h1>
              <p className="text-gray-700 text-sm sm:text-base leading-relaxed">{m.contact.subtitle}</p>
            </div>

            <div className="bg-white rounded-3xl p-8 sm:p-12 shadow-xl border border-gray-100 space-y-8">
              <div className="space-y-2">
                <h2 className="text-2xl font-extrabold text-[#18181B]">{m.contact.formTitle}</h2>
                <p className="text-xs text-gray-500">{m.contact.formSub}</p>
              </div>

              <form
                onSubmit={async (e) => {
                  e.preventDefault();
                  const activeCat = m.contact.categories[contactCategoryIndex] || m.contact.categories[0];
                  const cleanName = sanitizeTextInput(contactName, 120);
                  const cleanEmail = sanitizeTextInput(contactEmail, 200);
                  const cleanCompany = sanitizeTextInput(companyName, 120);
                  const cleanSubject = sanitizeTextInput(contactSubject || activeCat, 200);
                  const cleanMessage = sanitizeTextInput(contactMessage, 2000);
                  if (!isValidEmail(cleanEmail)) {
                    showToast(m.toasts.invalidEmail);
                    return;
                  }
                  if (!cleanName || !cleanMessage) {
                    showToast(m.toasts.formSubmitError);
                    return;
                  }
                  try {
                    const resp = await fetch(CONFIG.FORMSPREE_URL, {
                      method: 'POST',
                      headers: {
                        Accept: 'application/json',
                        'Content-Type': 'application/json',
                      },
                      body: JSON.stringify({
                        name: cleanName,
                        email: cleanEmail,
                        category: activeCat,
                        companyOrChannel: cleanCompany,
                        subject: cleanSubject,
                        message: cleanMessage,
                      }),
                    });
                    if (!resp.ok) {
                      showToast(m.toasts.formSubmitError);
                      return;
                    }
                    showToast(m.toasts.contactSentToast);
                    setContactName('');
                    setContactEmail('');
                    setCompanyName('');
                    setContactSubject(activeCat);
                    setContactMessage('');
                  } catch {
                    showToast(m.toasts.formSubmitError);
                  }
                }}
                className="space-y-6"
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-gray-700">{m.contact.labelName}</label>
                    <input
                      type="text"
                      required
                      placeholder={m.contact.phName}
                      value={contactName}
                      onChange={(e) => setContactName(e.target.value)}
                      className="w-full bg-gray-50 border border-gray-200 rounded-2xl px-4 py-3 text-xs text-gray-800 outline-none focus:border-[#7C3AED]"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-gray-700">{m.contact.labelEmail}</label>
                    <input
                      type="email"
                      dir="ltr"
                      required
                      placeholder={m.contact.phEmail}
                      value={contactEmail}
                      onChange={(e) => setContactEmail(e.target.value)}
                      className="w-full bg-gray-50 border border-gray-200 rounded-2xl px-4 py-3 text-xs text-gray-800 outline-none focus:border-[#7C3AED] text-start"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-gray-700">{m.contact.labelCategory}</label>
                    <select
                      value={contactCategoryIndex}
                      onChange={(e) => {
                        const idx = parseInt(e.target.value, 10) || 0;
                        setContactCategoryIndex(idx);
                        setContactSubject(m.contact.categories[idx] || m.contact.categories[0]);
                      }}
                      className="w-full bg-gray-50 border border-gray-200 rounded-2xl px-4 py-3 text-xs text-gray-800 outline-none focus:border-[#7C3AED]"
                    >
                      {m.contact.categories.map((cat, idx) => (
                        <option key={cat} value={idx}>
                          {cat}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-gray-700">{m.contact.labelCompany}</label>
                    <input
                      type="text"
                      placeholder={m.contact.phCompany}
                      value={companyName}
                      onChange={(e) => setCompanyName(e.target.value)}
                      className="w-full bg-gray-50 border border-gray-200 rounded-2xl px-4 py-3 text-xs text-gray-800 outline-none focus:border-[#7C3AED]"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-bold text-gray-700">{m.contact.labelSubject}</label>
                  <input
                    type="text"
                    required
                    placeholder={m.contact.phSubject}
                    value={contactSubject}
                    onChange={(e) => setContactSubject(e.target.value)}
                    className="w-full bg-gray-50 border border-gray-200 rounded-2xl px-4 py-3 text-xs text-gray-800 outline-none focus:border-[#7C3AED]"
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-bold text-gray-700">{m.contact.labelMessage}</label>
                  <textarea
                    rows={4}
                    required
                    placeholder={m.contact.phMessage}
                    value={contactMessage}
                    onChange={(e) => setContactMessage(e.target.value)}
                    className="w-full bg-gray-50 border border-gray-200 rounded-2xl px-4 py-3 text-xs text-gray-800 outline-none focus:border-[#7C3AED] resize-none"
                  ></textarea>
                </div>

                <button
                  type="submit"
                  className="w-full bg-[#18181B] hover:bg-black text-[#FEFCE8] font-bold py-4 px-6 rounded-2xl shadow-xl transition text-sm flex items-center justify-center gap-2 relative z-10"
                >
                  <Send className="w-4 h-4 text-[#FBBF24]" /> {m.contact.submitBtn}
                </button>
              </form>
            </div>
          </div>
        )}

        {/* ---------------- DEDICATED SEO TOOL & USE-CASE LANDING PAGES ---------------- */}
        {isToolSlug(currentView) &&
          (() => {
            const toolCopy = m.tools[currentView];
            const toolMedia = TOOL_MEDIA_CONFIG[currentView];
            const localizedCrumb = m.meta[currentView]?.breadcrumbLabel || toolCopy.h1;
            return (
              <div className="py-4 sm:py-8 space-y-10 max-w-5xl mx-auto">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <nav
                    aria-label={m.common.breadcrumbAria}
                    className="text-xs font-bold text-[#18181B] flex items-center gap-2 bg-white/85 px-4 py-2 rounded-xl border border-amber-200 shadow-xs"
                  >
                    <a
                      href={buildLocalizedPath('home', lang)}
                      onClick={(e) => {
                        e.preventDefault();
                        navigateTo('home', lang);
                      }}
                      className="hover:text-[#7C3AED]"
                    >
                      {m.meta.home.breadcrumbLabel}
                    </a>
                    <span className="text-gray-400">/</span>
                    <a
                      href={buildLocalizedPath('features', lang)}
                      onClick={(e) => {
                        e.preventDefault();
                        navigateTo('features', lang);
                      }}
                      className="hover:text-[#7C3AED]"
                    >
                      {m.meta.features.breadcrumbLabel}
                    </a>
                    <span className="text-gray-400">/</span>
                    <span className="text-[#7C3AED]">{localizedCrumb}</span>
                  </nav>
                  <a
                    href={buildLocalizedPath('features', lang)}
                    onClick={(e) => {
                      e.preventDefault();
                      navigateTo('features', lang);
                    }}
                    className="bg-white/95 hover:bg-white text-[#18181B] px-4 py-2 rounded-xl text-xs font-bold transition inline-flex items-center gap-2 border border-amber-200 shadow-xs"
                  >
                    <ArrowLeft className="w-3.5 h-3.5 rtl:rotate-180" />
                    <span>{fui.backToFeaturesLabel}</span>
                  </a>
                </div>

                <div className="bg-white rounded-[32px] p-7 sm:p-12 shadow-xl border border-amber-200/80 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
                  <div className="lg:col-span-6 space-y-5">
                    <span className="inline-block bg-[#FEFCE8] border border-[#FBBF24] text-[#18181B] text-xs font-extrabold px-3.5 py-1 rounded-full">
                      {toolCopy.badge}
                    </span>
                    <h1 className="text-3xl sm:text-4xl font-extrabold text-[#18181B] tracking-tight leading-tight">
                      {toolCopy.h1}
                    </h1>
                    <p className="text-sm text-gray-600 font-medium leading-relaxed">
                      {toolCopy.subtitle}
                    </p>

                    <div className="pt-2 flex flex-wrap items-center gap-3">
                      {toolMedia.isVipBatch && !user?.isVip ? (
                        <button
                          type="button"
                          onClick={() => setShowVipModal(true)}
                          className="inline-flex items-center gap-2 bg-[#7C3AED] hover:bg-[#6D28D9] text-white font-bold px-6 py-3.5 rounded-xl shadow-lg transition text-sm"
                        >
                          <Crown className="w-4 h-4 text-[#FBBF24]" />
                          <span>{toolCopy.ctaLabel}</span>
                        </button>
                      ) : (
                        <label className="cursor-pointer inline-flex items-center gap-2 bg-[#7C3AED] hover:bg-[#6D28D9] text-white font-bold px-6 py-3.5 rounded-xl shadow-lg transition text-sm">
                          <input
                            type="file"
                            accept={FILE_INPUT_ACCEPT}
                            multiple={Boolean(toolMedia.isVipBatch)}
                            onChange={(e) => {
                              if (toolMedia.isVipBatch && e.target.files && e.target.files.length > 1) {
                                void handleBatchUpload(e.target.files);
                                e.target.value = '';
                                return;
                              }
                              handleFileUpload(e, toolMedia.presetBg);
                            }}
                            className="hidden"
                          />
                          <Upload className="w-4 h-4" />
                          <span>{toolCopy.ctaLabel}</span>
                        </label>
                      )}
                      <a
                        href={buildLocalizedPath('features', lang)}
                        onClick={(e) => {
                          e.preventDefault();
                          navigateTo('features', lang);
                        }}
                        className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#18181B] hover:text-[#7C3AED] px-3 py-2"
                      >
                        {m.common.compareAllFeatures} <ArrowRight className="w-3.5 h-3.5 rtl:rotate-180" />
                      </a>
                    </div>
                  </div>

                  <div className="lg:col-span-6 rounded-2xl overflow-hidden checkerboard-bg border border-gray-200 shadow-md aspect-[16/11] flex items-center justify-center">
                    <img
                      src={toolMedia.image}
                      alt={toolCopy.imageAlt}
                      width={toolMedia.imageWidth}
                      height={toolMedia.imageHeight}
                      loading="lazy"
                      className="w-full h-full object-contain"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {toolCopy.highlights.map((hl) => (
                    <div
                      key={hl.title}
                      className="bg-white rounded-2xl p-6 shadow-sm border border-amber-200/70 space-y-2.5"
                    >
                      <div className="w-8 h-8 rounded-xl bg-[#FEFCE8] border border-amber-200 flex items-center justify-center">
                        <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                      </div>
                      <h2 className="text-base font-extrabold text-[#18181B]">{hl.title}</h2>
                      <p className="text-xs text-gray-600 font-medium leading-relaxed">{hl.desc}</p>
                    </div>
                  ))}
                </div>

                {/* IN-DEPTH GUIDE */}
                <article className="bg-white rounded-[32px] p-7 sm:p-12 shadow-xl border border-amber-200/80 space-y-5">
                  <h2 className="text-2xl sm:text-3xl font-extrabold text-[#18181B] tracking-tight">
                    {toolCopy.longCopyHeading}
                  </h2>
                  <div className="space-y-4 text-sm text-gray-700 leading-relaxed font-medium">
                    {toolCopy.longCopy.map((para, idx) => (
                      <p key={idx}>{para}</p>
                    ))}
                  </div>
                </article>

                {/* TOOL FAQs */}
                <div className="max-w-3xl mx-auto space-y-5 pt-2">
                  <div className="text-center space-y-1.5">
                    <span className="inline-block bg-white/85 border border-amber-200 text-[#18181B] text-[11px] font-extrabold px-3 py-1 rounded-full uppercase tracking-wider">
                      {m.toolPageCommon.faqBadge}
                    </span>
                    <h2 className="text-2xl font-extrabold text-[#18181B]">
                      {m.toolPageCommon.faqHeading}
                    </h2>
                  </div>
                  <div className="divide-y divide-amber-200/70 rounded-2xl bg-white border border-amber-200/80 shadow-sm overflow-hidden">
                    {toolCopy.faqs.map((faq, index) => {
                      const isOpen = openToolFaqIndex === index;
                      return (
                        <div key={faq.q}>
                          <button
                            type="button"
                            onClick={() => setOpenToolFaqIndex(isOpen ? null : index)}
                            aria-expanded={isOpen}
                            className="w-full text-start px-5 py-4 sm:px-6 sm:py-5 hover:bg-amber-50/50 font-bold text-xs sm:text-sm text-[#18181B] flex items-center justify-between gap-4 transition"
                          >
                            <span>{faq.q}</span>
                            <ChevronDown
                              className={`w-4 h-4 shrink-0 text-gray-500 transform transition-transform duration-200 ${
                                isOpen ? 'rotate-180 text-[#7C3AED]' : ''
                              }`}
                            />
                          </button>
                          {isOpen && (
                            <div className="px-5 pb-5 sm:px-6 pt-1 text-xs sm:text-sm text-gray-600 leading-relaxed font-medium bg-amber-50/30">
                              {faq.a}
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* BOTTOM LINK BACK TO FEATURES */}
                <div className="bg-white rounded-3xl p-6 sm:p-8 border border-amber-200/80 shadow-sm flex flex-col sm:flex-row items-center justify-between gap-4">
                  <div className="space-y-1 text-center sm:text-start">
                    <h3 className="text-base font-extrabold text-[#18181B]">
                      {m.toolPageCommon.exploreMoreTitle}
                    </h3>
                    <p className="text-xs text-gray-600 font-medium">
                      {m.toolPageCommon.exploreMoreSub}
                    </p>
                  </div>
                  <a
                    href={buildLocalizedPath('features', lang)}
                    onClick={(e) => {
                      e.preventDefault();
                      navigateTo('features', lang);
                    }}
                    className="bg-[#18181B] hover:bg-black text-[#FEFCE8] font-bold px-6 py-3 rounded-xl text-xs inline-flex items-center gap-2 transition whitespace-nowrap"
                  >
                    {fui.backToFeaturesLabel} <ArrowRight className="w-3.5 h-3.5 text-[#FBBF24] rtl:rotate-180" />
                  </a>
                </div>
              </div>
            );
          })()}
      </main>

      {/* SUBSCRIBE SECTION */}
      <section className="px-4 sm:px-8 mt-12 mb-12 relative z-20">
        <div className="max-w-5xl mx-auto rounded-3xl bg-white border border-amber-200/80 shadow-sm p-8">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="space-y-2 max-w-xl">
              <h3 className="text-xl sm:text-2xl font-extrabold text-[#18181B]">
                {m.subscribe.heading}
              </h3>
              <p className="text-xs sm:text-sm text-gray-600 font-medium">{m.subscribe.sub}</p>
            </div>

            <div className="w-full lg:w-auto lg:min-w-[400px]">
              <form
                onSubmit={async (e) => {
                  e.preventDefault();
                  const cleanEmail = sanitizeTextInput(subscribeEmail, 200);
                  if (!isValidEmail(cleanEmail)) {
                    showToast(m.toasts.invalidEmail);
                    return;
                  }
                  setIsSubscribing(true);
                  try {
                    const resp = await fetch(CONFIG.FORMSPREE_URL, {
                      method: 'POST',
                      headers: {
                        Accept: 'application/json',
                        'Content-Type': 'application/json',
                      },
                      body: JSON.stringify({
                        email: cleanEmail,
                        type: 'Newsletter Subscription',
                        subject: m.subscribe.heading,
                      }),
                    });
                    if (!resp.ok) {
                      showToast(m.toasts.formSubmitError);
                      return;
                    }
                    setSubscribeSuccess(true);
                    setSubscribeEmail('');
                    showToast(m.toasts.subscribed);
                  } catch {
                    showToast(m.toasts.formSubmitError);
                  } finally {
                    setIsSubscribing(false);
                  }
                }}
                className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3"
              >
                <input
                  type="email"
                  dir="ltr"
                  required
                  placeholder={m.subscribe.emailPlaceholder}
                  value={subscribeEmail}
                  onChange={(e) => {
                    setSubscribeEmail(e.target.value);
                    if (subscribeSuccess) setSubscribeSuccess(false);
                  }}
                  className="flex-1 bg-gray-50 border border-gray-200 rounded-full px-5 py-3 text-xs sm:text-sm text-gray-800 outline-none focus:border-[#FBBF24] text-start"
                />
                <button
                  type="submit"
                  disabled={isSubscribing}
                  className="bg-[#18181B] hover:bg-black text-white font-bold px-7 py-3 rounded-full text-xs sm:text-sm shadow-sm transition whitespace-nowrap disabled:opacity-60"
                >
                  {isSubscribing ? m.subscribe.submitting : m.subscribe.submit}
                </button>
              </form>
              {subscribeSuccess && (
                <p className="mt-2.5 text-xs font-bold text-emerald-600 flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4" /> {m.subscribe.success}
                </p>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* CLEAN FOOTER */}
      <footer className="bg-white relative z-20 border-t border-gray-100 py-12 px-4 sm:px-8 pb-28">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div className="space-y-4">
            <Logo brandName={m.common.brandName} badgeBg={m.common.badgeBg} size="footer" />
            <p className="text-xs text-gray-500 font-medium">{m.common.tagline}</p>
            <div className="flex flex-wrap gap-1.5 pt-1 text-[11px] font-bold text-gray-600">
              {(SUPPORTED_LANGS as SupportedLang[]).map((code) => (
                <a
                  key={code}
                  href={buildLocalizedPath(currentView, code)}
                  onClick={(e) => {
                    e.preventDefault();
                    navigateTo(currentView, code, true);
                  }}
                  className={`px-2 py-0.5 rounded-md border transition ${
                    lang === code
                      ? 'bg-[#18181B] text-white border-[#18181B]'
                      : 'border-gray-200 hover:border-gray-400'
                  }`}
                >
                  {LANG_LABELS[code].short}
                </a>
              ))}
            </div>
          </div>

          <div className="space-y-3">
            <h4 className="text-xs font-extrabold text-[#18181B] uppercase tracking-wider">
              {m.common.navPagesTitle}
            </h4>
            <ul className="space-y-2 text-xs font-medium text-gray-600">
              {(['home', 'features', 'pricing', 'about', 'blog', 'contact'] as const).map((viewKey) => (
                <li key={viewKey}>
                  <a
                    href={buildLocalizedPath(viewKey, lang)}
                    onClick={(e) => {
                      e.preventDefault();
                      navigateTo(viewKey, lang);
                      if (viewKey === 'home') {
                        setCurrentImage(null);
                        setOriginalImage(null);
                      }
                    }}
                    className="hover:text-[#18181B]"
                  >
                    {getNavLabel(viewKey)}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-3">
            <h4 className="text-xs font-extrabold text-[#18181B] uppercase tracking-wider">
              {m.common.popularToolsTitle}
            </h4>
            <ul className="space-y-2 text-xs font-medium text-gray-600">
              {(CORE_FEATURE_TOOL_SLUGS as ToolPageSlug[]).map((slug) => (
                <li key={slug}>
                  <a
                    href={buildLocalizedPath(slug, lang)}
                    onClick={(e) => {
                      e.preventDefault();
                      navigateTo(slug, lang);
                    }}
                    className="hover:text-[#18181B]"
                  >
                    {m.meta[slug]?.breadcrumbLabel || slug}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href={`https://t.me/${CONFIG.TELEGRAM_BOT_USERNAME}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-blue-600 flex items-center gap-1"
                >
                  {m.common.telegramBotLink}
                </a>
              </li>
              <li>
                <button
                  onClick={handleClaimChannelCredit}
                  className="text-blue-600 font-bold hover:underline"
                >
                  {m.common.claimChannelReward}
                </button>
              </li>
            </ul>
          </div>

          <div className="space-y-3">
            <h4 className="text-xs font-extrabold text-[#18181B] uppercase tracking-wider">
              {m.common.legalSupportTitle}
            </h4>
            <ul className="space-y-2 text-xs font-medium text-gray-600">
              {(['privacy', 'terms', 'contact'] as const).map((legalKey) => (
                <li key={legalKey}>
                  <a
                    href={buildLocalizedPath(legalKey, lang)}
                    onClick={(e) => {
                      e.preventDefault();
                      navigateTo(legalKey, lang);
                    }}
                    className="hover:text-[#18181B]"
                  >
                    {m.meta[legalKey].breadcrumbLabel}
                  </a>
                </li>
              ))}
              <li>
                <button
                  type="button"
                  onClick={() => void handleShareWebsite()}
                  className="hover:text-[#18181B] inline-flex items-center gap-1.5 transition"
                >
                  <Share2 className="w-3.5 h-3.5" />
                  <span>{m.common.shareWebsite}</span>
                </button>
              </li>
            </ul>
          </div>
        </div>

        <div className="max-w-7xl mx-auto pt-8 border-t border-gray-100 flex flex-col sm:flex-row items-center justify-between text-xs text-gray-500 font-medium">
          <p>{formatMessage(m.common.copyright, lang, { year: new Date().getFullYear() })}</p>
          <p className="mt-2 sm:mt-0">{m.common.madeBy}</p>
        </div>
      </footer>

      {/* --- MODALS --- */}
      {showLoginModal && (
        <div
          onClick={() => setShowLoginModal(false)}
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-white rounded-[32px] p-8 max-w-md w-full shadow-2xl space-y-6 relative border border-gray-100"
          >
            <button
              onClick={() => setShowLoginModal(false)}
              className="absolute top-6 end-6 p-2 rounded-full bg-gray-100 text-gray-600 hover:bg-gray-200 transition"
              aria-label={m.common.closeSignInAria}
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center justify-center pt-1">
              <Logo brandName={m.common.brandName} badgeBg={m.common.badgeBg} size="modal" />
            </div>

            <div className="bg-[#FEFCE8] border border-amber-200/80 rounded-2xl p-5 space-y-4">
              <div className="text-center space-y-1">
                <h3 className="text-lg font-extrabold text-[#18181B]">{m.auth.welcomeSignIn}</h3>
                <p className="text-xs text-gray-600">{m.auth.signInSub}</p>
              </div>

              <div className="space-y-3">
                <button
                  onClick={handleGoogleLogin}
                  className="w-full bg-white hover:bg-gray-50 text-[#18181B] font-bold py-3.5 px-5 rounded-xl border border-gray-200 shadow-xs transition flex items-center justify-center gap-3 text-sm"
                >
                  <svg className="w-5 h-5 shrink-0" viewBox="0 0 24 24">
                    <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                    <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                    <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z" />
                    <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z" />
                  </svg>
                  {m.auth.continueGoogle}
                </button>

                <button
                  onClick={handleTelegramLogin}
                  className="w-full bg-[#24A1DE] hover:bg-[#1d8ec7] text-white font-bold py-3.5 px-5 rounded-xl shadow-sm transition flex items-center justify-center gap-3 text-sm"
                >
                  <svg className="w-5 h-5 fill-white shrink-0" viewBox="0 0 24 24">
                    <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm5.562 8.161c-.18 1.897-.962 6.502-1.359 8.622-.168.9-.5 1.201-.82 1.23-.697.064-1.226-.461-1.901-.903-1.056-.693-1.653-1.124-2.678-1.8-1.185-.781-.417-1.21.258-1.911.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.012-1.252-.242-1.865-.442-.752-.245-1.349-.375-1.297-.789.027-.216.324-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635.099-.002.321.023.465.14.12.098.153.228.166.32.016.108.032.353.017.545z" />
                  </svg>
                  {m.auth.continueTelegram}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {showVipModal && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-[32px] p-8 max-w-md w-full shadow-2xl space-y-6 relative border border-gray-100 text-center">
            <button
              onClick={() => setShowVipModal(false)}
              className="absolute top-6 end-6 p-2 rounded-full bg-gray-100 text-gray-600 hover:bg-gray-200 transition"
              aria-label={m.common.closeMenuAria}
            >
              <X className="w-5 h-5" />
            </button>

            <div className="w-16 h-16 bg-[#FBBF24]/20 rounded-3xl mx-auto flex items-center justify-center border border-[#FBBF24] shadow-inner">
              <Crown className="w-8 h-8 text-[#18181B] fill-[#FBBF24]" />
            </div>

            <div className="space-y-2">
              <h3 className="text-2xl font-extrabold text-[#18181B]">{m.modals.vipTitle}</h3>
              <p className="text-xs text-gray-600 font-medium">{m.modals.vipDesc}</p>
            </div>

            <button
              onClick={() => {
                setShowVipModal(false);
                navigateTo('pricing', lang);
              }}
              className="w-full bg-[#FBBF24] hover:bg-[#f59e0b] text-[#18181B] font-extrabold py-4 px-6 rounded-2xl shadow-lg transition text-sm"
            >
              {m.modals.vipBtn}
            </button>
          </div>
        </div>
      )}

      {showReferralModal && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-[32px] p-8 max-w-md w-full shadow-2xl space-y-6 relative border border-gray-100">
            <button
              onClick={() => setShowReferralModal(false)}
              className="absolute top-6 end-6 p-2 rounded-full bg-gray-100 text-gray-600 hover:bg-gray-200 transition"
              aria-label={m.common.closeMenuAria}
            >
              <X className="w-5 h-5" />
            </button>

            <div className="text-center space-y-2">
              <div className="w-16 h-16 bg-[#FEFCE8] rounded-3xl mx-auto flex items-center justify-center border border-[#FBBF24]/40 shadow-inner">
                <Share2 className="w-8 h-8 text-[#18181B]" />
              </div>
              <h3 className="text-2xl font-extrabold text-[#18181B]">{m.modals.refTitle}</h3>
              <p className="text-xs text-gray-500">{m.modals.refSub}</p>
            </div>

            <div className="bg-gray-50 p-4 rounded-2xl border border-gray-200 space-y-3">
              <div className="flex justify-between text-xs">
                <span className="text-gray-500">{m.modals.refChannelStatus}</span>
                <span className={`font-bold ${user?.hasJoinedChannel ? 'text-emerald-600' : 'text-blue-600'}`}>
                  {user?.hasJoinedChannel ? m.modals.refJoined : m.modals.refNotJoined}
                </span>
              </div>
              {!user?.hasJoinedChannel && (
                <button
                  onClick={handleClaimChannelCredit}
                  className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-2.5 rounded-xl text-xs transition shadow-sm"
                >
                  {m.modals.refClaimBtn}
                </button>
              )}
            </div>

            <div className="space-y-3">
              <label className="text-xs font-bold text-gray-700 block">{m.modals.refInviteLabel}</label>
              <div className="flex items-center gap-2">
                <input
                  type="text"
                  dir="ltr"
                  readOnly
                  value={`${SITE_ORIGIN}/${user?.referralCode ? `?ref=${encodeURIComponent(user.referralCode)}` : ''}`}
                  className="w-full bg-gray-100 border border-gray-200 rounded-xl px-3 py-2 text-xs text-gray-700 outline-none"
                />
                <button
                  onClick={() => {
                    const referralUrl = `${SITE_ORIGIN}/${user?.referralCode ? `?ref=${encodeURIComponent(user.referralCode)}` : ''}`;
                    void navigator.clipboard.writeText(referralUrl);
                    showToast(m.toasts.inviteCopied);
                  }}
                  className="bg-[#18181B] hover:bg-black text-[#FEFCE8] text-xs font-bold px-4 py-2 rounded-xl transition shadow-md whitespace-nowrap flex items-center gap-1.5"
                >
                  <Copy className="w-3.5 h-3.5 text-[#FBBF24]" /> {m.modals.copyBtn}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {showPaymentModal && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-[32px] p-8 max-w-md w-full shadow-2xl space-y-6 relative border border-gray-100">
            <button
              onClick={() => setShowPaymentModal(false)}
              className="absolute top-6 end-6 p-2 rounded-full bg-gray-100 text-gray-600 hover:bg-gray-200 transition"
              aria-label={m.common.closeMenuAria}
            >
              <X className="w-5 h-5" />
            </button>

            <div className="text-center space-y-2">
              <div className="w-16 h-16 bg-[#FBBF24]/20 rounded-3xl mx-auto flex items-center justify-center border border-[#FBBF24] shadow-inner">
                <CreditCard className="w-8 h-8 text-[#18181B]" />
              </div>
              <h3 className="text-2xl font-extrabold text-[#18181B]">{m.modals.payTitle}</h3>
              <p className="text-xs text-gray-500">
                {m.modals.payPlanPrefix}{' '}
                <strong className="text-[#18181B]">{selectedPlanForPayment?.name}</strong> (
                {currency === 'INR' ? selectedPlanForPayment?.priceINR : selectedPlanForPayment?.priceUSD})
              </p>
            </div>

            <div className="space-y-4 pt-2">
              <div className="bg-[#FEFCE8] p-4 rounded-2xl border border-[#FBBF24]/40 text-xs space-y-2">
                <p className="font-bold text-[#18181B]">{m.modals.paySimHeading}</p>
                <p className="text-gray-600">
                  {currency === 'INR' ? m.modals.paySimInr : m.modals.paySimUsd}
                </p>
              </div>

              <button
                onClick={handleStartCheckout}
                className="w-full bg-[#18181B] hover:bg-black text-[#FEFCE8] font-bold py-4 px-6 rounded-2xl shadow-xl transition flex items-center justify-center gap-2 text-sm"
              >
                <Check className="w-4 h-4 text-[#FBBF24]" /> {m.modals.paySimBtn}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Cookie Consent Notice */}
      {!cookieAccepted && (
        <div className="fixed bottom-20 start-4 end-4 sm:end-auto sm:max-w-md z-40 bg-white border border-amber-200 rounded-2xl shadow-xl p-4 flex flex-col gap-3 text-xs">
          <p className="text-gray-700 font-medium leading-relaxed">{m.common.cookieBannerText}</p>
          <div className="flex items-center justify-end gap-2">
            <button
              type="button"
              onClick={() => navigateTo('privacy', lang)}
              className="px-3 py-1.5 rounded-xl border border-gray-200 text-gray-700 font-bold hover:bg-gray-50 transition"
            >
              {m.common.cookieLearnMore}
            </button>
            <button
              type="button"
              onClick={() => {
                acceptCookieConsent();
                setCookieAccepted(true);
              }}
              className="px-4 py-1.5 rounded-xl bg-[#18181B] text-white font-bold hover:bg-black transition"
            >
              {m.common.cookieAccept}
            </button>
          </div>
        </div>
      )}

      {/* Persistent Frosted Bottom Bar with Upload Button */}
      <div className="fixed bottom-0 left-0 right-0 z-40 h-16 bg-white/80 backdrop-blur-md border-t border-gray-200/60 flex items-center justify-center px-4 shadow-lg">
        <label className="cursor-pointer">
          <input type="file" accept={FILE_INPUT_ACCEPT} onChange={handleFileUpload} className="hidden" />
          <div className="bg-[#7C3AED] hover:bg-[#6D28D9] text-white font-extrabold px-6 py-2.5 rounded-full shadow-md transition flex items-center gap-2 text-sm">
            <Upload className="w-4 h-4 text-white" />
            {currentView === 'home' ? t.uploadBtn : m.common.uploadYourImage}
          </div>
        </label>
      </div>
    </div>
  );
}
