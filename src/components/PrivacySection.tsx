import React from 'react';
import {
  ArrowLeft,
  Cookie,
  Database,
  ExternalLink,
  FileText,
  Globe,
  Lock,
  Mail,
  MessageCircle,
  Send,
  ShieldCheck,
  ShoppingBag,
  Sliders,
  Trash2,
  UserCheck,
} from 'lucide-react';
import {
  buildLocalizedPath,
  formatMessage,
  LocaleMessages,
  SupportedLang,
} from '../i18n';

interface PrivacySectionProps {
  lang: SupportedLang;
  privacy: LocaleMessages['privacy'];
  common: LocaleMessages['common'];
  home: LocaleMessages['home'];
  formattedUpdatedDate: string;
  telegramBotUsername: string;
  telegramChannelUrl: string;
  whatsappChannelUrl: string;
  onNavigateHome: () => void;
  onNavigateTerms: () => void;
  onNavigateContact: () => void;
}

export const PrivacySection: React.FC<PrivacySectionProps> = ({
  lang,
  privacy,
  common,
  home,
  formattedUpdatedDate,
  telegramBotUsername,
  telegramChannelUrl,
  whatsappChannelUrl,
  onNavigateHome,
  onNavigateTerms,
  onNavigateContact,
}) => {
  const sections = [
    {
      id: 'privacy-1',
      num: '01.',
      title: privacy.sec1Title,
      body: privacy.sec1Body,
      icon: Globe,
      iconBg: 'bg-[#FEFCE8] border-[#FBBF24]/70 text-[#18181B]',
    },
    {
      id: 'privacy-2',
      num: '02.',
      title: privacy.sec2Title,
      body: privacy.sec2Body,
      icon: Database,
      iconBg: 'bg-sky-50 border-sky-200 text-sky-700',
    },
    {
      id: 'privacy-3',
      num: '03.',
      title: privacy.sec3Title,
      body: privacy.sec3Body,
      icon: Trash2,
      iconBg: 'bg-emerald-50 border-emerald-200 text-emerald-700',
    },
    {
      id: 'privacy-4',
      num: '04.',
      title: privacy.sec4Title,
      body: privacy.sec4Body,
      icon: Cookie,
      iconBg: 'bg-amber-50 border-amber-200 text-amber-800',
    },
    {
      id: 'privacy-5',
      num: '05.',
      title: privacy.sec5Title,
      body: privacy.sec5Body,
      icon: Sliders,
      iconBg: 'bg-[#FEFCE8] border-[#FBBF24]/70 text-[#18181B]',
    },
    {
      id: 'privacy-6',
      num: '06.',
      title: privacy.sec6Title,
      body: privacy.sec6Body,
      icon: ShoppingBag,
      iconBg: 'bg-amber-50 border-amber-200 text-amber-800',
    },
    {
      id: 'privacy-7',
      num: '07.',
      title: privacy.sec7Title,
      body: privacy.sec7Body,
      icon: Lock,
      iconBg: 'bg-emerald-50 border-emerald-200 text-emerald-700',
    },
    {
      id: 'privacy-8',
      num: '08.',
      title: privacy.sec8Title,
      body: privacy.sec8Body,
      icon: UserCheck,
      iconBg: 'bg-zinc-100 border-zinc-200 text-[#18181B]',
    },
  ];

  return (
    <div className="py-6 sm:py-10 space-y-6 max-w-4xl mx-auto">
      {/* Header Intro Card */}
      <header className="bg-white rounded-3xl p-7 sm:p-11 shadow-sm border border-black/10 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="inline-flex items-center gap-2 bg-[#FEFCE8] border border-[#FBBF24]/80 px-3.5 py-1 rounded-full text-xs font-extrabold text-[#18181B]">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-700 shrink-0" aria-hidden="true" />
            <span>{privacy.badge}</span>
          </div>
          <p className="text-xs font-semibold text-zinc-500">
            {formatMessage(privacy.updatedLabel, lang, { date: formattedUpdatedDate })}
          </p>
        </div>

        <h1 className="text-3xl sm:text-4xl font-extrabold text-[#18181B] tracking-tight leading-tight">
          {privacy.h1}
        </h1>

        <p className="text-sm sm:text-base text-zinc-700 font-medium leading-relaxed">
          {privacy.intro}
        </p>

        {/* Quick Section Jump Navigation */}
        <nav
          aria-label={privacy.tocLabel}
          className="pt-3 border-t border-zinc-100 space-y-2.5"
        >
          <p className="text-[11px] font-extrabold tracking-wide text-zinc-500">
            {privacy.tocLabel}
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

      {/* 8 Structured Privacy Policy Cards */}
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

              {/* Section 3 Highlight: Automatic Cleanup & Deletion Promise */}
              {sec.id === 'privacy-3' && (
                <div className="bg-emerald-50 border border-emerald-200/80 rounded-2xl p-4 flex items-start gap-3">
                  <ShieldCheck
                    className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <p className="text-xs font-bold text-emerald-950 leading-relaxed">
                    {privacy.autoDeleteHighlight}
                  </p>
                </div>
              )}

              {/* Section 6 Links: Telegram Bot + Emotch Deals Telegram & WhatsApp Shopping Channels */}
              {sec.id === 'privacy-6' && (
                <div className="bg-[#FEFCE8] border border-[#FBBF24]/70 rounded-2xl p-4 flex flex-wrap items-center gap-2.5">
                  <a
                    href={`https://t.me/${telegramBotUsername}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="min-h-[40px] inline-flex items-center gap-2 bg-[#FBBF24] hover:bg-[#F59E0B] text-[#18181B] px-3.5 py-2 rounded-xl font-extrabold text-xs transition"
                  >
                    <Send className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    <span>{common.telegramBotLink}</span>
                    <ExternalLink className="w-3 h-3 opacity-75 shrink-0" aria-hidden="true" />
                  </a>
                  <a
                    href={telegramChannelUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="min-h-[40px] inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white hover:bg-sky-50 text-sky-700 border border-sky-200/80 text-xs font-bold transition shadow-2xs"
                  >
                    <Send className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    <span>{home.telegramChannelLink}</span>
                    <ExternalLink className="w-3 h-3 opacity-70 shrink-0" aria-hidden="true" />
                  </a>
                  <a
                    href={whatsappChannelUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="min-h-[40px] inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white hover:bg-emerald-50 text-emerald-700 border border-emerald-200/80 text-xs font-bold transition shadow-2xs"
                  >
                    <MessageCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    <span>{home.whatsappChannelLink}</span>
                    <ExternalLink className="w-3 h-3 opacity-70 shrink-0" aria-hidden="true" />
                  </a>
                </div>
              )}

              {/* Section 8 Action Buttons: Contact, Terms & Conditions, Back to Home */}
              {sec.id === 'privacy-8' && (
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
                    <span>{privacy.contactCta}</span>
                  </a>
                  <a
                    href={buildLocalizedPath('terms', lang)}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigateTerms();
                    }}
                    className="min-h-[44px] inline-flex items-center gap-2 bg-zinc-50 hover:bg-zinc-100 text-[#18181B] border border-zinc-200 px-4 py-2.5 rounded-xl font-bold text-xs sm:text-sm transition"
                  >
                    <FileText className="w-4 h-4 text-amber-700 shrink-0" aria-hidden="true" />
                    <span>{privacy.termsCta}</span>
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
