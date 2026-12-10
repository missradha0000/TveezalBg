import React from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  Building2,
  Code2,
  CreditCard,
  ExternalLink,
  FileCheck2,
  FileText,
  Gavel,
  Globe,
  Languages,
  Layers,
  Lock,
  Mail,
  MessageCircle,
  Receipt,
  RefreshCw,
  Scale,
  Send,
  Shield,
  ShieldAlert,
  ShieldCheck,
  ShoppingBag,
  UserCheck,
} from 'lucide-react';
import {
  buildLocalizedPath,
  formatMessage,
  LocaleMessages,
  SupportedLang,
} from '../i18n';

interface TermsSectionProps {
  lang: SupportedLang;
  terms: LocaleMessages['terms'];
  common: LocaleMessages['common'];
  home: LocaleMessages['home'];
  formattedUpdatedDate: string;
  telegramBotUsername: string;
  telegramChannelUrl: string;
  whatsappChannelUrl: string;
  onNavigateHome: () => void;
  onNavigatePrivacy: () => void;
  onNavigatePricing: () => void;
  onNavigateApiPricing: () => void;
  onNavigateContact: () => void;
}

export const TermsSection: React.FC<TermsSectionProps> = ({
  lang,
  terms,
  common,
  home,
  formattedUpdatedDate,
  telegramBotUsername,
  telegramChannelUrl,
  whatsappChannelUrl,
  onNavigateHome,
  onNavigatePrivacy,
  onNavigatePricing,
  onNavigateApiPricing,
  onNavigateContact,
}) => {
  const sections = [
    {
      id: 'terms-1',
      num: '01.',
      title: terms.sec1Title,
      body: terms.sec1Body,
      icon: Globe,
      iconBg: 'bg-[#FEFCE8] border-[#FBBF24]/70 text-[#18181B]',
    },
    {
      id: 'terms-2',
      num: '02.',
      title: terms.sec2Title,
      body: terms.sec2Body,
      icon: Layers,
      iconBg: 'bg-[#FEFCE8] border-[#FBBF24]/70 text-[#18181B]',
    },
    {
      id: 'terms-3',
      num: '03.',
      title: terms.sec3Title,
      body: terms.sec3Body,
      icon: AlertTriangle,
      iconBg: 'bg-amber-50 border-amber-200 text-amber-800',
    },
    {
      id: 'terms-4',
      num: '04.',
      title: terms.sec4Title,
      body: terms.sec4Body,
      icon: Send,
      iconBg: 'bg-sky-50 border-sky-200 text-sky-700',
    },
    {
      id: 'terms-5',
      num: '05.',
      title: terms.sec5Title,
      body: terms.sec5Body,
      icon: CreditCard,
      iconBg: 'bg-[#FEFCE8] border-[#FBBF24]/70 text-[#18181B]',
    },
    {
      id: 'terms-6',
      num: '06.',
      title: terms.sec6Title,
      body: terms.sec6Body,
      icon: Code2,
      iconBg: 'bg-sky-50 border-sky-200 text-sky-700',
    },
    {
      id: 'terms-7',
      num: '07.',
      title: terms.sec7Title,
      body: terms.sec7Body,
      icon: ShieldCheck,
      iconBg: 'bg-emerald-50 border-emerald-200 text-emerald-700',
    },
    {
      id: 'terms-8',
      num: '08.',
      title: terms.sec8Title,
      body: terms.sec8Body,
      icon: ShieldAlert,
      iconBg: 'bg-rose-50 border-rose-200 text-rose-700',
    },
    {
      id: 'terms-9',
      num: '09.',
      title: terms.sec9Title,
      body: terms.sec9Body,
      icon: ShoppingBag,
      iconBg: 'bg-amber-50 border-amber-200 text-amber-800',
    },
    {
      id: 'terms-10',
      num: '10.',
      title: terms.sec10Title,
      body: terms.sec10Body,
      icon: Scale,
      iconBg: 'bg-zinc-100 border-zinc-200 text-[#18181B]',
    },
    {
      id: 'terms-11',
      num: '11.',
      title: terms.sec11Title,
      body: terms.sec11Body,
      icon: Building2,
      iconBg: 'bg-[#FEFCE8] border-[#FBBF24]/70 text-[#18181B]',
    },
    {
      id: 'terms-12',
      num: '12.',
      title: terms.sec12Title,
      body: terms.sec12Body,
      icon: UserCheck,
      iconBg: 'bg-sky-50 border-sky-200 text-sky-700',
    },
    {
      id: 'terms-13',
      num: '13.',
      title: terms.sec13Title,
      body: terms.sec13Body,
      icon: FileCheck2,
      iconBg: 'bg-emerald-50 border-emerald-200 text-emerald-700',
    },
    {
      id: 'terms-14',
      num: '14.',
      title: terms.sec14Title,
      body: terms.sec14Body,
      icon: RefreshCw,
      iconBg: 'bg-amber-50 border-amber-200 text-amber-800',
    },
    {
      id: 'terms-15',
      num: '15.',
      title: terms.sec15Title,
      body: terms.sec15Body,
      icon: Receipt,
      iconBg: 'bg-[#FEFCE8] border-[#FBBF24]/70 text-[#18181B]',
    },
    {
      id: 'terms-16',
      num: '16.',
      title: terms.sec16Title,
      body: terms.sec16Body,
      icon: Shield,
      iconBg: 'bg-zinc-100 border-zinc-200 text-[#18181B]',
    },
    {
      id: 'terms-17',
      num: '17.',
      title: terms.sec17Title,
      body: terms.sec17Body,
      icon: Gavel,
      iconBg: 'bg-amber-50 border-amber-200 text-amber-800',
    },
    {
      id: 'terms-18',
      num: '18.',
      title: terms.sec18Title,
      body: terms.sec18Body,
      icon: Languages,
      iconBg: 'bg-zinc-100 border-zinc-200 text-[#18181B]',
    },
  ];

  return (
    <div className="py-6 sm:py-10 space-y-6 max-w-4xl mx-auto">
      {/* Header Intro Card */}
      <header className="bg-white rounded-3xl p-7 sm:p-11 shadow-sm border border-black/10 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="inline-flex items-center gap-2 bg-[#FEFCE8] border border-[#FBBF24]/80 px-3.5 py-1 rounded-full text-xs font-extrabold text-[#18181B]">
            <FileText className="w-3.5 h-3.5 text-amber-700 shrink-0" aria-hidden="true" />
            <span>{terms.badge}</span>
          </div>
          <p className="text-xs font-semibold text-zinc-500">
            {formatMessage(terms.updatedLabel, lang, { date: formattedUpdatedDate })}
          </p>
        </div>

        <h1 className="text-3xl sm:text-4xl font-extrabold text-[#18181B] tracking-tight leading-tight">
          {terms.h1}
        </h1>

        <p className="text-sm sm:text-base text-zinc-700 font-medium leading-relaxed">
          {terms.intro}
        </p>

        {/* Quick Section Jump Navigation */}
        <nav
          aria-label={terms.tocLabel}
          className="pt-3 border-t border-zinc-100 space-y-2.5"
        >
          <p className="text-[11px] font-extrabold tracking-wide text-zinc-500">
            {terms.tocLabel}
          </p>
          <div className="flex flex-wrap gap-2">
            {sections.map((sec) => (
              <a
                key={sec.id}
                href={`#${sec.id}`}
                className="inline-flex items-center px-3 py-1.5 rounded-xl bg-zinc-50 hover:bg-[#FEFCE8] text-zinc-700 hover:text-[#18181B] border border-zinc-200/80 hover:border-[#FBBF24] text-xs font-bold transition"
              >
                {sec.title}
              </a>
            ))}
          </div>
        </nav>
      </header>

      {/* 18 Structured Terms Cards */}
      <div className="space-y-4">
        {sections.map((sec) => {
          const IconComponent = sec.icon;
          return (
            <section
              key={sec.id}
              id={sec.id}
              className="scroll-mt-24 bg-white rounded-3xl p-6 sm:p-8 shadow-sm border border-black/10 space-y-4"
            >
              <div className="flex items-start gap-3.5">
                <div
                  className={`w-9 h-9 rounded-xl border flex items-center justify-center shrink-0 mt-0.5 ${sec.iconBg}`}
                >
                  <IconComponent className="w-4 h-4" aria-hidden="true" />
                </div>
                <div className="space-y-1">
                  <span className="text-[11px] font-extrabold text-amber-700 tabular-nums">
                    {sec.num}
                  </span>
                  <h2 className="text-lg sm:text-xl font-extrabold text-[#18181B] tracking-tight leading-snug">
                    {sec.title}
                  </h2>
                </div>
              </div>

              <p className="text-xs sm:text-sm text-zinc-700 font-medium leading-relaxed">
                {sec.body}
              </p>

              {/* Section 3 Highlight: No free website credits for joining channels */}
              {sec.id === 'terms-3' && (
                <div className="bg-[#FEFCE8] border border-[#FBBF24]/80 rounded-2xl p-4 flex items-start gap-3">
                  <AlertTriangle
                    className="w-4 h-4 text-amber-700 shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <p className="text-xs font-bold text-[#18181B] leading-relaxed">
                    {terms.websiteNoCreditsNote}
                  </p>
                </div>
              )}

              {/* Section 4 Links: Telegram Bot + Emotch Deals Telegram */}
              {sec.id === 'terms-4' && (
                <div className="flex flex-wrap items-center gap-2.5 pt-1">
                  <a
                    href={`https://t.me/${telegramBotUsername}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="min-h-[40px] inline-flex items-center gap-2 bg-[#FBBF24] hover:bg-[#F59E0B] text-[#18181B] px-4 py-2 rounded-xl font-extrabold text-xs transition"
                  >
                    <Send className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    <span>{common.telegramBotLink}</span>
                    <ExternalLink className="w-3 h-3 opacity-75 shrink-0" aria-hidden="true" />
                  </a>
                  <a
                    href={telegramChannelUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="min-h-[40px] inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-sky-50 hover:bg-sky-100 text-sky-800 border border-sky-200/80 text-xs font-bold transition"
                  >
                    <Send className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    <span>{home.telegramChannelLink}</span>
                    <ExternalLink className="w-3 h-3 opacity-70 shrink-0" aria-hidden="true" />
                  </a>
                </div>
              )}

              {/* Section 5 Links: User Plans + Contact */}
              {sec.id === 'terms-5' && (
                <div className="flex flex-wrap items-center gap-2.5 pt-1">
                  <a
                    href={buildLocalizedPath('pricing', lang)}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigatePricing();
                    }}
                    className="min-h-[40px] inline-flex items-center gap-2 bg-[#FEFCE8] hover:bg-amber-100 text-[#18181B] border border-[#FBBF24]/70 px-4 py-2 rounded-xl font-bold text-xs transition"
                  >
                    <CreditCard className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    <span>{terms.pricingCta}</span>
                  </a>
                  <a
                    href={buildLocalizedPath('contact', lang)}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigateContact();
                    }}
                    className="min-h-[40px] inline-flex items-center gap-2 bg-zinc-50 hover:bg-zinc-100 text-[#18181B] border border-zinc-200 px-4 py-2 rounded-xl font-bold text-xs transition"
                  >
                    <Mail className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    <span>{terms.contactCta}</span>
                  </a>
                </div>
              )}

              {/* Section 6 Link: API Plans */}
              {sec.id === 'terms-6' && (
                <div className="flex flex-wrap items-center gap-2.5 pt-1">
                  <a
                    href={buildLocalizedPath('api-pricing', lang)}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigateApiPricing();
                    }}
                    className="min-h-[40px] inline-flex items-center gap-2 bg-zinc-50 hover:bg-zinc-100 text-[#18181B] border border-zinc-200 px-4 py-2 rounded-xl font-bold text-xs transition"
                  >
                    <Code2 className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    <span>{terms.apiPricingCta}</span>
                  </a>
                </div>
              )}

              {/* Section 7 Link: Privacy Policy */}
              {sec.id === 'terms-7' && (
                <div className="flex flex-wrap items-center gap-2.5 pt-1">
                  <a
                    href={buildLocalizedPath('privacy', lang)}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigatePrivacy();
                    }}
                    className="min-h-[40px] inline-flex items-center gap-2 bg-emerald-50 hover:bg-emerald-100 text-emerald-800 border border-emerald-200 px-4 py-2 rounded-xl font-bold text-xs transition"
                  >
                    <Lock className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    <span>{terms.privacyCta}</span>
                  </a>
                </div>
              )}

              {/* Section 9 Links: Emotch Deals Telegram & WhatsApp Shopping Channels */}
              {sec.id === 'terms-9' && (
                <div className="bg-[#FEFCE8] border border-[#FBBF24]/70 rounded-2xl p-4 flex flex-wrap items-center gap-2.5">
                  <a
                    href={telegramChannelUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white hover:bg-sky-50 text-sky-700 border border-sky-200/80 text-xs font-bold transition shadow-2xs"
                  >
                    <Send className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    <span>{home.telegramChannelLink}</span>
                    <ExternalLink className="w-3 h-3 opacity-70 shrink-0" aria-hidden="true" />
                  </a>
                  <a
                    href={whatsappChannelUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white hover:bg-emerald-50 text-emerald-700 border border-emerald-200/80 text-xs font-bold transition shadow-2xs"
                  >
                    <MessageCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    <span>{home.whatsappChannelLink}</span>
                    <ExternalLink className="w-3 h-3 opacity-70 shrink-0" aria-hidden="true" />
                  </a>
                </div>
              )}

              {/* Section 11 Link: Contact Page */}
              {sec.id === 'terms-11' && (
                <div className="flex flex-wrap items-center gap-2.5 pt-1">
                  <a
                    href={buildLocalizedPath('contact', lang)}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigateContact();
                    }}
                    className="min-h-[40px] inline-flex items-center gap-2 bg-[#FEFCE8] hover:bg-amber-100 text-[#18181B] border border-[#FBBF24]/70 px-4 py-2 rounded-xl font-bold text-xs transition"
                  >
                    <Mail className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    <span>{terms.contactCta}</span>
                  </a>
                </div>
              )}

              {/* Section 18 Action Buttons: Contact, Privacy Policy, Back to Home */}
              {sec.id === 'terms-18' && (
                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <a
                    href={buildLocalizedPath('contact', lang)}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigateContact();
                    }}
                    className="min-h-[44px] inline-flex items-center gap-2 bg-[#18181B] hover:bg-black text-white px-5 py-2.5 rounded-xl font-bold text-xs sm:text-sm shadow-xs transition"
                  >
                    <Mail className="w-4 h-4 text-[#FBBF24] shrink-0" aria-hidden="true" />
                    <span>{terms.contactCta}</span>
                  </a>
                  <a
                    href={buildLocalizedPath('privacy', lang)}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigatePrivacy();
                    }}
                    className="min-h-[44px] inline-flex items-center gap-2 bg-zinc-50 hover:bg-zinc-100 text-[#18181B] border border-zinc-200 px-4 py-2.5 rounded-xl font-bold text-xs sm:text-sm transition"
                  >
                    <ShieldCheck className="w-4 h-4 text-emerald-700 shrink-0" aria-hidden="true" />
                    <span>{terms.privacyCta}</span>
                  </a>
                  <a
                    href={buildLocalizedPath('home', lang)}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigateHome();
                    }}
                    className="min-h-[44px] inline-flex items-center gap-2 bg-white hover:bg-[#FEFCE8] text-[#18181B] border border-black/10 px-4 py-2.5 rounded-xl font-bold text-xs sm:text-sm transition"
                  >
                    <ArrowLeft className="w-4 h-4 rtl:rotate-180 shrink-0" aria-hidden="true" />
                    <span>{common.backToHome}</span>
                  </a>
                </div>
              )}
            </section>
          );
        })}
      </div>
    </div>
  );
};
