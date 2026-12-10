import React from 'react';
import {
  ArrowRight,
  Code2,
  ExternalLink,
  Mail,
  MessageCircle,
  Send,
  ShieldCheck,
  Sparkles,
  Users,
} from 'lucide-react';
import {
  buildLocalizedPath,
  LocaleMessages,
  SupportedLang,
} from '../i18n';

interface AboutSectionProps {
  lang: SupportedLang;
  about: LocaleMessages['about'];
  common: LocaleMessages['common'];
  home: LocaleMessages['home'];
  telegramBotUsername: string;
  telegramChannelUrl: string;
  whatsappChannelUrl: string;
  onNavigateHome: () => void;
  onNavigatePricing: () => void;
  onNavigateApiPricing: () => void;
  onNavigateContact: () => void;
}

export const AboutSection: React.FC<AboutSectionProps> = ({
  lang,
  about,
  common,
  home,
  telegramBotUsername,
  telegramChannelUrl,
  whatsappChannelUrl,
  onNavigateHome,
  onNavigatePricing,
  onNavigateApiPricing,
  onNavigateContact,
}) => {
  return (
    <div className="py-6 sm:py-10 space-y-8 max-w-5xl mx-auto">
      {/* Header Intro Card */}
      <section className="bg-white rounded-3xl p-7 sm:p-11 shadow-sm border border-black/10 space-y-5">
        <p className="text-xs font-extrabold tracking-wide text-amber-700">
          {about.badge}
        </p>
        <h1 className="text-3xl sm:text-5xl font-extrabold text-[#18181B] tracking-tight leading-tight text-balance">
          {about.h1}
        </h1>
        <p className="text-sm sm:text-base text-zinc-700 font-medium leading-relaxed max-w-3xl">
          {about.p1}
        </p>
        <div className="flex flex-wrap items-center gap-3 pt-1">
          <a
            href={buildLocalizedPath('home', lang)}
            onClick={(e) => {
              e.preventDefault();
              onNavigateHome();
            }}
            className="min-h-[44px] inline-flex items-center gap-2 bg-[#18181B] hover:bg-black text-white px-5 py-2.5 rounded-xl font-bold text-xs sm:text-sm shadow-xs transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#18181B]"
          >
            <span>{about.cta}</span>
            <ArrowRight className="w-4 h-4 rtl:rotate-180" aria-hidden="true" />
          </a>
          <a
            href={buildLocalizedPath('pricing', lang)}
            onClick={(e) => {
              e.preventDefault();
              onNavigatePricing();
            }}
            className="min-h-[44px] inline-flex items-center gap-2 bg-[#FEFCE8] hover:bg-amber-100 text-[#18181B] border border-[#FBBF24]/70 px-4 py-2.5 rounded-xl font-bold text-xs sm:text-sm transition"
          >
            <span>{about.viewPricingCta}</span>
          </a>
          <a
            href={buildLocalizedPath('api-pricing', lang)}
            onClick={(e) => {
              e.preventDefault();
              onNavigateApiPricing();
            }}
            className="min-h-[44px] inline-flex items-center gap-1.5 bg-zinc-50 hover:bg-zinc-100 text-[#18181B] border border-zinc-200 px-4 py-2.5 rounded-xl font-bold text-xs sm:text-sm transition"
          >
            <Code2 className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{about.viewApiCta}</span>
          </a>
        </div>
      </section>

      {/* 4 Structured Sections */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Section 1: Under the Tveezal Brand */}
        <article className="bg-white rounded-3xl p-6 sm:p-8 shadow-sm border border-black/10 space-y-3.5">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-[#FEFCE8] border border-[#FBBF24]/70 flex items-center justify-center shrink-0">
              <Sparkles className="w-4 h-4 text-[#18181B]" aria-hidden="true" />
            </div>
            <span className="text-xs font-extrabold text-amber-700 tabular-nums">01.</span>
          </div>
          <h2 className="text-xl font-extrabold text-[#18181B] tracking-tight">
            {about.sec1Title}
          </h2>
          <p className="text-xs sm:text-sm text-zinc-700 font-medium leading-relaxed">
            {about.sec1Body}
          </p>
        </article>

        {/* Section 2: Built For Creators, Sellers & Developers */}
        <article className="bg-white rounded-3xl p-6 sm:p-8 shadow-sm border border-black/10 space-y-3.5">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-[#FEFCE8] border border-[#FBBF24]/70 flex items-center justify-center shrink-0">
              <Users className="w-4 h-4 text-[#18181B]" aria-hidden="true" />
            </div>
            <span className="text-xs font-extrabold text-amber-700 tabular-nums">02.</span>
          </div>
          <h2 className="text-xl font-extrabold text-[#18181B] tracking-tight">
            {about.sec2Title}
          </h2>
          <p className="text-xs sm:text-sm text-zinc-700 font-medium leading-relaxed">
            {about.sec2Body}
          </p>
        </article>

        {/* Section 3: Reliable Processing & Privacy */}
        <article className="bg-white rounded-3xl p-6 sm:p-8 shadow-sm border border-black/10 space-y-3.5">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-emerald-50 border border-emerald-200 flex items-center justify-center shrink-0">
              <ShieldCheck className="w-4 h-4 text-emerald-700" aria-hidden="true" />
            </div>
            <span className="text-xs font-extrabold text-emerald-700 tabular-nums">03.</span>
          </div>
          <h2 className="text-xl font-extrabold text-[#18181B] tracking-tight">
            {about.sec3Title}
          </h2>
          <p className="text-xs sm:text-sm text-zinc-700 font-medium leading-relaxed">
            {about.sec3Body}
          </p>
        </article>

        {/* Section 4: Contact & Emotch Deals (Shopping Channels) */}
        <article className="bg-white rounded-3xl p-6 sm:p-8 shadow-sm border border-black/10 space-y-4">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-[#FEFCE8] border border-[#FBBF24]/70 flex items-center justify-center shrink-0">
              <Mail className="w-4 h-4 text-[#18181B]" aria-hidden="true" />
            </div>
            <span className="text-xs font-extrabold text-amber-700 tabular-nums">04.</span>
          </div>
          <h2 className="text-xl font-extrabold text-[#18181B] tracking-tight">
            {about.sec4Title}
          </h2>
          <p className="text-xs sm:text-sm text-zinc-700 font-medium leading-relaxed">
            {about.sec4Body}
          </p>

          <div className="flex flex-wrap items-center gap-2.5 pt-0.5">
            <a
              href={buildLocalizedPath('contact', lang)}
              onClick={(e) => {
                e.preventDefault();
                onNavigateContact();
              }}
              className="min-h-[40px] inline-flex items-center gap-2 bg-[#18181B] hover:bg-black text-white px-4 py-2 rounded-xl font-bold text-xs transition"
            >
              <Mail className="w-3.5 h-3.5 text-[#FBBF24]" aria-hidden="true" />
              <span>{about.contactCta}</span>
            </a>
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
          </div>

          <div className="bg-[#FEFCE8] border border-[#FBBF24]/70 rounded-2xl p-3.5 space-y-2.5">
            <p className="text-[11.5px] font-semibold text-zinc-800 leading-relaxed">
              {about.emotchNote}
            </p>
            <div className="flex flex-wrap items-center gap-2">
              <a
                href={telegramChannelUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white hover:bg-sky-50 text-sky-700 border border-sky-200/80 text-xs font-bold transition shadow-2xs"
              >
                <Send className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>{home.telegramChannelLink}</span>
                <ExternalLink className="w-3 h-3 opacity-70 shrink-0" aria-hidden="true" />
              </a>
              <a
                href={whatsappChannelUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white hover:bg-emerald-50 text-emerald-700 border border-emerald-200/80 text-xs font-bold transition shadow-2xs"
              >
                <MessageCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>{home.whatsappChannelLink}</span>
                <ExternalLink className="w-3 h-3 opacity-70 shrink-0" aria-hidden="true" />
              </a>
            </div>
          </div>
        </article>
      </div>
    </div>
  );
};
