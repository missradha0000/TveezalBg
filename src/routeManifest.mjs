export const SITE_ORIGIN = 'https://tveezalbg.vercel.app';

export const SUPPORTED_LANGS = [
  'en',
  'hi',
  'es',
  'pt',
  'fr',
  'de',
  'ru',
  'ja',
  'ko',
  'zh-CN',
  'zh-TW',
  'ar',
  'it',
  'tr',
  'id',
  'vi',
  'th',
  'pl',
  'nl',
  'uk',
  'fa',
  'bn',
  'mr',
  'ta',
];

export const RTL_LANGS = ['ar', 'fa'];

export const LANG_LABELS = {
  en: {
    code: 'en',
    htmlLang: 'en',
    short: 'English',
    name: 'English',
    locale: 'en_US',
    rtl: false,
    fontGroup: 'latin',
    fontUrl: 'https://fonts.googleapis.com/css2?family=Noto+Sans:wght@400;500;600;700;800&display=swap',
    fontFamily: "'Noto Sans', 'Plus Jakarta Sans', 'Inter', system-ui, sans-serif",
  },
  hi: {
    code: 'hi',
    htmlLang: 'hi',
    short: 'हिन्दी',
    name: 'हिन्दी — Hindi',
    locale: 'hi_IN',
    rtl: false,
    fontGroup: 'devanagari',
    fontUrl: 'https://fonts.googleapis.com/css2?family=Noto+Sans+Devanagari:wght@400;500;600;700;800&display=swap',
    fontFamily: "'Noto Sans Devanagari', 'Noto Sans', system-ui, sans-serif",
  },
  es: {
    code: 'es',
    htmlLang: 'es',
    short: 'Español',
    name: 'Español — Spanish',
    locale: 'es_ES',
    rtl: false,
    fontGroup: 'latin',
    fontUrl: 'https://fonts.googleapis.com/css2?family=Noto+Sans:wght@400;500;600;700;800&display=swap',
    fontFamily: "'Noto Sans', system-ui, sans-serif",
  },
  pt: {
    code: 'pt',
    htmlLang: 'pt',
    short: 'Português',
    name: 'Português — Portuguese',
    locale: 'pt_BR',
    rtl: false,
    fontGroup: 'latin',
    fontUrl: 'https://fonts.googleapis.com/css2?family=Noto+Sans:wght@400;500;600;700;800&display=swap',
    fontFamily: "'Noto Sans', system-ui, sans-serif",
  },
  fr: {
    code: 'fr',
    htmlLang: 'fr',
    short: 'Français',
    name: 'Français — French',
    locale: 'fr_FR',
    rtl: false,
    fontGroup: 'latin',
    fontUrl: 'https://fonts.googleapis.com/css2?family=Noto+Sans:wght@400;500;600;700;800&display=swap',
    fontFamily: "'Noto Sans', system-ui, sans-serif",
  },
  de: {
    code: 'de',
    htmlLang: 'de',
    short: 'Deutsch',
    name: 'Deutsch — German',
    locale: 'de_DE',
    rtl: false,
    fontGroup: 'latin',
    fontUrl: 'https://fonts.googleapis.com/css2?family=Noto+Sans:wght@400;500;600;700;800&display=swap',
    fontFamily: "'Noto Sans', system-ui, sans-serif",
  },
  ru: {
    code: 'ru',
    htmlLang: 'ru',
    short: 'Русский',
    name: 'Русский — Russian',
    locale: 'ru_RU',
    rtl: false,
    fontGroup: 'cyrillic',
    fontUrl: 'https://fonts.googleapis.com/css2?family=Noto+Sans:wght@400;500;600;700;800&display=swap',
    fontFamily: "'Noto Sans', system-ui, sans-serif",
  },
  ja: {
    code: 'ja',
    htmlLang: 'ja',
    short: '日本語',
    name: '日本語 — Japanese',
    locale: 'ja_JP',
    rtl: false,
    fontGroup: 'jp',
    fontUrl: 'https://fonts.googleapis.com/css2?family=Noto+Sans+JP:wght@400;500;700;800&display=swap',
    fontFamily: "'Noto Sans JP', 'Noto Sans', system-ui, sans-serif",
  },
  ko: {
    code: 'ko',
    htmlLang: 'ko',
    short: '한국어',
    name: '한국어 — Korean',
    locale: 'ko_KR',
    rtl: false,
    fontGroup: 'kr',
    fontUrl: 'https://fonts.googleapis.com/css2?family=Noto+Sans+KR:wght@400;500;700;800&display=swap',
    fontFamily: "'Noto Sans KR', 'Noto Sans', system-ui, sans-serif",
  },
  'zh-CN': {
    code: 'zh-CN',
    htmlLang: 'zh-Hans',
    short: '简体中文',
    name: '简体中文 — Chinese Simplified',
    locale: 'zh_CN',
    rtl: false,
    fontGroup: 'sc',
    fontUrl: 'https://fonts.googleapis.com/css2?family=Noto+Sans+SC:wght@400;500;700;800&display=swap',
    fontFamily: "'Noto Sans SC', 'Noto Sans', system-ui, sans-serif",
  },
  'zh-TW': {
    code: 'zh-TW',
    htmlLang: 'zh-Hant',
    short: '繁體中文',
    name: '繁體中文 — Chinese Traditional',
    locale: 'zh_TW',
    rtl: false,
    fontGroup: 'tc',
    fontUrl: 'https://fonts.googleapis.com/css2?family=Noto+Sans+TC:wght@400;500;700;800&display=swap',
    fontFamily: "'Noto Sans TC', 'Noto Sans', system-ui, sans-serif",
  },
  ar: {
    code: 'ar',
    htmlLang: 'ar',
    short: 'العربية',
    name: 'العربية — Arabic',
    locale: 'ar_SA',
    rtl: true,
    fontGroup: 'arabic',
    fontUrl: 'https://fonts.googleapis.com/css2?family=Noto+Sans+Arabic:wght@400;500;600;700;800&display=swap',
    fontFamily: "'Noto Sans Arabic', 'Noto Sans', system-ui, sans-serif",
  },
  it: {
    code: 'it',
    htmlLang: 'it',
    short: 'Italiano',
    name: 'Italiano — Italian',
    locale: 'it_IT',
    rtl: false,
    fontGroup: 'latin',
    fontUrl: 'https://fonts.googleapis.com/css2?family=Noto+Sans:wght@400;500;600;700;800&display=swap',
    fontFamily: "'Noto Sans', system-ui, sans-serif",
  },
  tr: {
    code: 'tr',
    htmlLang: 'tr',
    short: 'Türkçe',
    name: 'Türkçe — Turkish',
    locale: 'tr_TR',
    rtl: false,
    fontGroup: 'latin',
    fontUrl: 'https://fonts.googleapis.com/css2?family=Noto+Sans:wght@400;500;600;700;800&display=swap',
    fontFamily: "'Noto Sans', system-ui, sans-serif",
  },
  id: {
    code: 'id',
    htmlLang: 'id',
    short: 'Bahasa Indonesia',
    name: 'Bahasa Indonesia — Indonesian',
    locale: 'id_ID',
    rtl: false,
    fontGroup: 'latin',
    fontUrl: 'https://fonts.googleapis.com/css2?family=Noto+Sans:wght@400;500;600;700;800&display=swap',
    fontFamily: "'Noto Sans', system-ui, sans-serif",
  },
  vi: {
    code: 'vi',
    htmlLang: 'vi',
    short: 'Tiếng Việt',
    name: 'Tiếng Việt — Vietnamese',
    locale: 'vi_VN',
    rtl: false,
    fontGroup: 'latin',
    fontUrl: 'https://fonts.googleapis.com/css2?family=Noto+Sans:wght@400;500;600;700;800&display=swap',
    fontFamily: "'Noto Sans', system-ui, sans-serif",
  },
  th: {
    code: 'th',
    htmlLang: 'th',
    short: 'ไทย',
    name: 'ไทย — Thai',
    locale: 'th_TH',
    rtl: false,
    fontGroup: 'thai',
    fontUrl: 'https://fonts.googleapis.com/css2?family=Noto+Sans+Thai:wght@400;500;600;700;800&display=swap',
    fontFamily: "'Noto Sans Thai', 'Noto Sans', system-ui, sans-serif",
  },
  pl: {
    code: 'pl',
    htmlLang: 'pl',
    short: 'Polski',
    name: 'Polski — Polish',
    locale: 'pl_PL',
    rtl: false,
    fontGroup: 'latin',
    fontUrl: 'https://fonts.googleapis.com/css2?family=Noto+Sans:wght@400;500;600;700;800&display=swap',
    fontFamily: "'Noto Sans', system-ui, sans-serif",
  },
  nl: {
    code: 'nl',
    htmlLang: 'nl',
    short: 'Nederlands',
    name: 'Nederlands — Dutch',
    locale: 'nl_NL',
    rtl: false,
    fontGroup: 'latin',
    fontUrl: 'https://fonts.googleapis.com/css2?family=Noto+Sans:wght@400;500;600;700;800&display=swap',
    fontFamily: "'Noto Sans', system-ui, sans-serif",
  },
  uk: {
    code: 'uk',
    htmlLang: 'uk',
    short: 'Українська',
    name: 'Українська — Ukrainian',
    locale: 'uk_UA',
    rtl: false,
    fontGroup: 'cyrillic',
    fontUrl: 'https://fonts.googleapis.com/css2?family=Noto+Sans:wght@400;500;600;700;800&display=swap',
    fontFamily: "'Noto Sans', system-ui, sans-serif",
  },
  fa: {
    code: 'fa',
    htmlLang: 'fa',
    short: 'فارسی',
    name: 'فارسی — Persian',
    locale: 'fa_IR',
    rtl: true,
    fontGroup: 'arabic',
    fontUrl: 'https://fonts.googleapis.com/css2?family=Noto+Sans+Arabic:wght@400;500;600;700;800&display=swap',
    fontFamily: "'Noto Sans Arabic', 'Noto Sans', system-ui, sans-serif",
  },
  bn: {
    code: 'bn',
    htmlLang: 'bn',
    short: 'বাংলা',
    name: 'বাংলা — Bengali',
    locale: 'bn_IN',
    rtl: false,
    fontGroup: 'bengali',
    fontUrl: 'https://fonts.googleapis.com/css2?family=Noto+Sans+Bengali:wght@400;500;600;700;800&display=swap',
    fontFamily: "'Noto Sans Bengali', 'Noto Sans', system-ui, sans-serif",
  },
  mr: {
    code: 'mr',
    htmlLang: 'mr',
    short: 'मराठी',
    name: 'मराठी — Marathi',
    locale: 'mr_IN',
    rtl: false,
    fontGroup: 'devanagari',
    fontUrl: 'https://fonts.googleapis.com/css2?family=Noto+Sans+Devanagari:wght@400;500;600;700;800&display=swap',
    fontFamily: "'Noto Sans Devanagari', 'Noto Sans', system-ui, sans-serif",
  },
  ta: {
    code: 'ta',
    htmlLang: 'ta',
    short: 'தமிழ்',
    name: 'தமிழ் — Tamil',
    locale: 'ta_IN',
    rtl: false,
    fontGroup: 'tamil',
    fontUrl: 'https://fonts.googleapis.com/css2?family=Noto+Sans+Tamil:wght@400;500;600;700;800&display=swap',
    fontFamily: "'Noto Sans Tamil', 'Noto Sans', system-ui, sans-serif",
  },
};

export const STATIC_VIEWS = [
  'features',
  'pricing',
  'blog',
  'about',
  'contact',
  'privacy',
  'terms',
];

export const TOOL_SLUGS = [
  'remove-white-background',
  'transparent-png-maker',
  'passport-photo-maker',
  'passport-photo-blue',
  'bulk-background-remover',
  'blur-background',
  'ecommerce-background-remover',
  'logo-background-remover',
  'car-background-remover',
  'signature-background-remover',
];

export const CORE_FEATURE_TOOL_SLUGS = [
  'remove-white-background',
  'transparent-png-maker',
  'passport-photo-maker',
  'bulk-background-remover',
  'blur-background',
];

export const ALL_VIEWS = ['home', ...STATIC_VIEWS, ...TOOL_SLUGS];

/**
 * Natural localized URL slugs per language with English slug fallback.
 */
export const ROUTE_SLUGS = {
  home: {
    en: '', hi: '', es: '', pt: '', fr: '', de: '', ru: '', ja: '', ko: '', 'zh-CN': '', 'zh-TW': '',
    ar: '', it: '', tr: '', id: '', vi: '', th: '', pl: '', nl: '', uk: '', fa: '', bn: '', mr: '', ta: '',
  },
  features: {
    en: 'features', hi: 'suvidhayen', es: 'funciones', pt: 'recursos', fr: 'fonctionnalites', de: 'funktionen',
    ru: 'features', ja: 'features', ko: 'features', 'zh-CN': 'features', 'zh-TW': 'features', ar: 'features',
    it: 'funzionalita', tr: 'ozellikler', id: 'fitur', vi: 'tinh-nang', th: 'features', pl: 'funkcje',
    nl: 'functies', uk: 'features', fa: 'features', bn: 'features', mr: 'features', ta: 'features',
  },
  pricing: {
    en: 'pricing', hi: 'mulya', es: 'precios', pt: 'precos', fr: 'tarifs', de: 'preise',
    ru: 'pricing', ja: 'pricing', ko: 'pricing', 'zh-CN': 'pricing', 'zh-TW': 'pricing', ar: 'pricing',
    it: 'prezzi', tr: 'fiyatlandirma', id: 'harga', vi: 'bang-gia', th: 'pricing', pl: 'cennik',
    nl: 'prijzen', uk: 'pricing', fa: 'pricing', bn: 'pricing', mr: 'pricing', ta: 'pricing',
  },
  blog: {
    en: 'blog', hi: 'blog', es: 'blog', pt: 'blog', fr: 'blog', de: 'blog',
    ru: 'blog', ja: 'blog', ko: 'blog', 'zh-CN': 'blog', 'zh-TW': 'blog', ar: 'blog',
    it: 'blog', tr: 'blog', id: 'blog', vi: 'blog', th: 'blog', pl: 'blog',
    nl: 'blog', uk: 'blog', fa: 'blog', bn: 'blog', mr: 'blog', ta: 'blog',
  },
  about: {
    en: 'about', hi: 'hamare-bare-mein', es: 'nosotros', pt: 'sobre', fr: 'a-propos', de: 'ueber-uns',
    ru: 'about', ja: 'about', ko: 'about', 'zh-CN': 'about', 'zh-TW': 'about', ar: 'about',
    it: 'chi-siamo', tr: 'hakkimizda', id: 'tentang', vi: 'gioi-thieu', th: 'about', pl: 'o-nas',
    nl: 'over-ons', uk: 'about', fa: 'about', bn: 'about', mr: 'about', ta: 'about',
  },
  contact: {
    en: 'contact', hi: 'sampark', es: 'contacto', pt: 'contato', fr: 'contact', de: 'kontakt',
    ru: 'contact', ja: 'contact', ko: 'contact', 'zh-CN': 'contact', 'zh-TW': 'contact', ar: 'contact',
    it: 'contatti', tr: 'iletisim', id: 'kontak', vi: 'lien-he', th: 'contact', pl: 'kontakt',
    nl: 'contact', uk: 'contact', fa: 'contact', bn: 'contact', mr: 'contact', ta: 'contact',
  },
  privacy: {
    en: 'privacy', hi: 'gopniyata', es: 'privacidad', pt: 'privacidade', fr: 'confidentialite', de: 'datenschutz',
    ru: 'privacy', ja: 'privacy', ko: 'privacy', 'zh-CN': 'privacy', 'zh-TW': 'privacy', ar: 'privacy',
    it: 'privacy', tr: 'gizlilik', id: 'privasi', vi: 'quyen-rieng-tu', th: 'privacy', pl: 'prywatnosc',
    nl: 'privacy', uk: 'privacy', fa: 'privacy', bn: 'privacy', mr: 'privacy', ta: 'privacy',
  },
  terms: {
    en: 'terms', hi: 'niyam-aur-shartein', es: 'terminos', pt: 'termos', fr: 'conditions', de: 'agb',
    ru: 'terms', ja: 'terms', ko: 'terms', 'zh-CN': 'terms', 'zh-TW': 'terms', ar: 'terms',
    it: 'termini', tr: 'kosullar', id: 'ketentuan', vi: 'dieu-khoan', th: 'terms', pl: 'regulamin',
    nl: 'voorwaarden', uk: 'terms', fa: 'terms', bn: 'terms', mr: 'terms', ta: 'terms',
  },
  'remove-white-background': {
    en: 'remove-white-background', hi: 'safed-background-hataye', es: 'quitar-fondo-blanco', pt: 'remover-fundo-branco',
    fr: 'supprimer-fond-blanc', de: 'weissen-hintergrund-entfernen', ru: 'remove-white-background', ja: 'remove-white-background',
    ko: 'remove-white-background', 'zh-CN': 'remove-white-background', 'zh-TW': 'remove-white-background', ar: 'remove-white-background',
    it: 'rimuovere-sfondo-bianco', tr: 'beyaz-arka-plan-kaldirma', id: 'hapus-background-putih', vi: 'xoa-nen-trang',
    th: 'remove-white-background', pl: 'usun-biale-tlo', nl: 'witte-achtergrond-verwijderen', uk: 'remove-white-background',
    fa: 'remove-white-background', bn: 'remove-white-background', mr: 'remove-white-background', ta: 'remove-white-background',
  },
  'transparent-png-maker': {
    en: 'transparent-png-maker', hi: 'transparent-png-banaye', es: 'creador-png-transparente', pt: 'criador-png-transparente',
    fr: 'creer-png-transparent', de: 'transparenter-png-ersteller', ru: 'transparent-png-maker', ja: 'transparent-png-maker',
    ko: 'transparent-png-maker', 'zh-CN': 'transparent-png-maker', 'zh-TW': 'transparent-png-maker', ar: 'transparent-png-maker',
    it: 'creatore-png-trasparente', tr: 'seffaf-png-yapici', id: 'pembuat-png-transparan', vi: 'tao-png-trong-suot',
    th: 'transparent-png-maker', pl: 'kreator-przezroczystego-png', nl: 'transparante-png-maker', uk: 'transparent-png-maker',
    fa: 'transparent-png-maker', bn: 'transparent-png-maker', mr: 'transparent-png-maker', ta: 'transparent-png-maker',
  },
  'passport-photo-maker': {
    en: 'passport-photo-maker', hi: 'passport-photo-banaye', es: 'creador-foto-pasaporte', pt: 'criador-foto-passaporte',
    fr: 'createur-photo-identite', de: 'passfoto-ersteller', ru: 'passport-photo-maker', ja: 'passport-photo-maker',
    ko: 'passport-photo-maker', 'zh-CN': 'passport-photo-maker', 'zh-TW': 'passport-photo-maker', ar: 'passport-photo-maker',
    it: 'creatore-fototessera', tr: 'vesikalik-fotograf-yapici', id: 'pembuat-foto-paspor', vi: 'tao-anh-ho-chieu',
    th: 'passport-photo-maker', pl: 'kreator-zdjec-paszportowych', nl: 'pasfoto-maker', uk: 'passport-photo-maker',
    fa: 'passport-photo-maker', bn: 'passport-photo-maker', mr: 'passport-photo-maker', ta: 'passport-photo-maker',
  },
  'passport-photo-blue': {
    en: 'passport-photo-blue', hi: 'passport-photo-blue', es: 'foto-pasaporte-azul', pt: 'foto-passaporte-azul',
    fr: 'photo-identite-fond-bleu', de: 'passfoto-blauer-hintergrund', ru: 'passport-photo-blue', ja: 'passport-photo-blue',
    ko: 'passport-photo-blue', 'zh-CN': 'passport-photo-blue', 'zh-TW': 'passport-photo-blue', ar: 'passport-photo-blue',
    it: 'fototessera-sfondo-blu', tr: 'mavi-arkaplan-vesikalik', id: 'foto-paspor-biru', vi: 'anh-ho-chieu-nen-xanh',
    th: 'passport-photo-blue', pl: 'zdjecie-paszportowe-niebieskie-tlo', nl: 'pasfoto-blauwe-achtergrond', uk: 'passport-photo-blue',
    fa: 'passport-photo-blue', bn: 'passport-photo-blue', mr: 'passport-photo-blue', ta: 'passport-photo-blue',
  },
  'bulk-background-remover': {
    en: 'bulk-background-remover', hi: 'bulk-background-hataye', es: 'quitar-fondo-por-lotes', pt: 'remover-fundo-em-lote',
    fr: 'supprimer-fond-en-masse', de: 'stapel-hintergrund-entferner', ru: 'bulk-background-remover', ja: 'bulk-background-remover',
    ko: 'bulk-background-remover', 'zh-CN': 'bulk-background-remover', 'zh-TW': 'bulk-background-remover', ar: 'bulk-background-remover',
    it: 'rimuovi-sfondo-in-blocco', tr: 'toplu-arka-plan-kaldirma', id: 'hapus-background-massal', vi: 'xoa-nen-hang-loat',
    th: 'bulk-background-remover', pl: 'masowe-usuwanie-tla', nl: 'bulk-achtergrond-verwijderen', uk: 'bulk-background-remover',
    fa: 'bulk-background-remover', bn: 'bulk-background-remover', mr: 'bulk-background-remover', ta: 'bulk-background-remover',
  },
  'blur-background': {
    en: 'blur-background', hi: 'blur-background-dslr', es: 'desenfocar-fondo', pt: 'desfocar-fundo',
    fr: 'flouter-arriere-plan', de: 'hintergrund-weichzeichnen', ru: 'blur-background', ja: 'blur-background',
    ko: 'blur-background', 'zh-CN': 'blur-background', 'zh-TW': 'blur-background', ar: 'blur-background',
    it: 'sfoca-sfondo', tr: 'arka-plan-bulaniklastirma', id: 'blur-background-foto', vi: 'lam-mo-phong-nen',
    th: 'blur-background', pl: 'rozmycie-tla', nl: 'achtergrond-vervagen', uk: 'blur-background',
    fa: 'blur-background', bn: 'blur-background', mr: 'blur-background', ta: 'blur-background',
  },
  'ecommerce-background-remover': {
    en: 'ecommerce-background-remover', hi: 'ecommerce-background-remover', es: 'quitar-fondo-ecommerce', pt: 'remover-fundo-ecommerce',
    fr: 'supprimer-fond-ecommerce', de: 'ecommerce-hintergrund-entferner', ru: 'ecommerce-background-remover', ja: 'ecommerce-background-remover',
    ko: 'ecommerce-background-remover', 'zh-CN': 'ecommerce-background-remover', 'zh-TW': 'ecommerce-background-remover', ar: 'ecommerce-background-remover',
    it: 'rimuovi-sfondo-ecommerce', tr: 'eticaret-arka-plan-kaldirma', id: 'hapus-background-ecommerce', vi: 'xoa-nen-san-pham',
    th: 'ecommerce-background-remover', pl: 'usuwanie-tla-ecommerce', nl: 'ecommerce-achtergrond-verwijderen', uk: 'ecommerce-background-remover',
    fa: 'ecommerce-background-remover', bn: 'ecommerce-background-remover', mr: 'ecommerce-background-remover', ta: 'ecommerce-background-remover',
  },
  'logo-background-remover': {
    en: 'logo-background-remover', hi: 'logo-background-hataye', es: 'quitar-fondo-logo', pt: 'remover-fundo-logo',
    fr: 'supprimer-fond-logo', de: 'logo-hintergrund-entfernen', ru: 'logo-background-remover', ja: 'logo-background-remover',
    ko: 'logo-background-remover', 'zh-CN': 'logo-background-remover', 'zh-TW': 'logo-background-remover', ar: 'logo-background-remover',
    it: 'rimuovi-sfondo-logo', tr: 'logo-arka-plan-kaldirma', id: 'hapus-background-logo', vi: 'xoa-nen-logo',
    th: 'logo-background-remover', pl: 'usun-tlo-logo', nl: 'logo-achtergrond-verwijderen', uk: 'logo-background-remover',
    fa: 'logo-background-remover', bn: 'logo-background-remover', mr: 'logo-background-remover', ta: 'logo-background-remover',
  },
  'car-background-remover': {
    en: 'car-background-remover', hi: 'car-background-hataye', es: 'quitar-fondo-autos', pt: 'remover-fundo-carros',
    fr: 'supprimer-fond-voiture', de: 'auto-hintergrund-entfernen', ru: 'car-background-remover', ja: 'car-background-remover',
    ko: 'car-background-remover', 'zh-CN': 'car-background-remover', 'zh-TW': 'car-background-remover', ar: 'car-background-remover',
    it: 'rimuovi-sfondo-auto', tr: 'arac-arka-plan-kaldirma', id: 'hapus-background-mobil', vi: 'xoa-nen-xe-oto',
    th: 'car-background-remover', pl: 'usun-tlo-samochodu', nl: 'auto-achtergrond-verwijderen', uk: 'car-background-remover',
    fa: 'car-background-remover', bn: 'car-background-remover', mr: 'car-background-remover', ta: 'car-background-remover',
  },
  'signature-background-remover': {
    en: 'signature-background-remover', hi: 'signature-background-hataye', es: 'quitar-fondo-firmas', pt: 'remover-fundo-assinatura',
    fr: 'supprimer-fond-signature', de: 'unterschrift-freistellen', ru: 'signature-background-remover', ja: 'signature-background-remover',
    ko: 'signature-background-remover', 'zh-CN': 'signature-background-remover', 'zh-TW': 'signature-background-remover', ar: 'signature-background-remover',
    it: 'rimuovi-sfondo-firma', tr: 'imza-arka-plan-kaldirma', id: 'hapus-background-tanda-tangan', vi: 'xoa-nen-chu-ky',
    th: 'signature-background-remover', pl: 'usun-tlo-podpisu', nl: 'handtekening-achtergrond-verwijderen', uk: 'signature-background-remover',
    fa: 'signature-background-remover', bn: 'signature-background-remover', mr: 'signature-background-remover', ta: 'signature-background-remover',
  },
};

export function buildLocalizedPath(view, lang) {
  const safeView = ROUTE_SLUGS[view] ? view : 'home';
  const safeLang = SUPPORTED_LANGS.includes(lang) ? lang : 'en';
  const slug = ROUTE_SLUGS[safeView][safeLang] ?? ROUTE_SLUGS[safeView].en;
  if (safeLang === 'en') {
    return slug ? `/${slug}` : '/';
  }
  return slug ? `/${safeLang}/${slug}` : `/${safeLang}`;
}

export function buildAbsoluteUrl(view, lang) {
  return `${SITE_ORIGIN}${buildLocalizedPath(view, lang)}`;
}

export function parseLocalizedRoute(pathname) {
  const clean = (pathname || '/').replace(/\/+$/, '') || '/';
  if (clean === '/') {
    return { view: 'home', lang: 'en', wasEnPrefix: false };
  }
  const parts = clean.slice(1).split('/').filter(Boolean);
  let lang = 'en';
  let slug = parts[0] || '';
  let wasEnPrefix = false;

  if (parts[0] === 'en') {
    lang = 'en';
    slug = parts[1] || '';
    wasEnPrefix = true;
  } else if (parts[0] && SUPPORTED_LANGS.includes(parts[0])) {
    lang = parts[0];
    slug = parts[1] || '';
  }

  if (!slug) {
    return { view: 'home', lang, wasEnPrefix };
  }

  for (const view of ALL_VIEWS) {
    const slugsForView = ROUTE_SLUGS[view];
    if (
      slugsForView[lang] === slug ||
      slugsForView.en === slug ||
      Object.values(slugsForView).includes(slug)
    ) {
      return { view, lang, wasEnPrefix };
    }
  }

  return { view: 'home', lang, wasEnPrefix };
}
