import React, { useState } from 'react';
import { ShieldCheck, SlidersHorizontal } from 'lucide-react';
import {
  buildLocalizedPath,
  LocaleMessages,
  saveCookieConsent,
  SupportedLang,
} from '../i18n';

interface CookieConsentBannerProps {
  lang: SupportedLang;
  common: LocaleMessages['common'];
  onNavigatePrivacy: () => void;
  onNavigateTerms: () => void;
  onDismiss: () => void;
}

export const CookieConsentBanner: React.FC<CookieConsentBannerProps> = ({
  lang,
  common,
  onNavigatePrivacy,
  onNavigateTerms,
  onDismiss,
}) => {
  const [showManage, setShowManage] = useState(false);
  const [analyticsEnabled, setAnalyticsEnabled] = useState(true);
  const [adsEnabled, setAdsEnabled] = useState(true);

  const handleAcceptAll = () => {
    saveCookieConsent({ analytics: true, ads: true, mode: 'all' });
    onDismiss();
  };

  const handleEssentialOnly = () => {
    saveCookieConsent({ analytics: false, ads: false, mode: 'essential' });
    onDismiss();
  };

  const handleSaveCustom = () => {
    saveCookieConsent({ analytics: analyticsEnabled, ads: adsEnabled, mode: 'custom' });
    onDismiss();
  };

  return (
    <aside
      role="region"
      aria-label={common.cookieTitle}
      className="fixed bottom-20 start-4 end-4 sm:end-auto sm:max-w-[392px] z-40 bg-white/95 backdrop-blur-md border border-black/10 rounded-2xl shadow-xl p-4 text-xs text-zinc-700"
    >
      <div className="space-y-2.5">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-1.5 text-[#18181B] font-extrabold text-[13px]">
            <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" aria-hidden="true" />
            <span>{common.cookieTitle}</span>
          </div>
          <button
            type="button"
            onClick={() => setShowManage((prev) => !prev)}
            aria-expanded={showManage}
            className="inline-flex items-center gap-1 text-[11px] font-bold text-zinc-600 hover:text-[#18181B] underline underline-offset-2 transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#18181B]"
          >
            <SlidersHorizontal className="w-3 h-3 shrink-0" aria-hidden="true" />
            <span>{common.cookieManage}</span>
          </button>
        </div>

        <p className="text-[11.5px] leading-relaxed text-zinc-700 font-medium">
          {common.cookieBannerText}
        </p>

        <p className="text-[11px] leading-snug text-zinc-600 font-medium">
          {common.cookiePhotoNote}{' '}
          <a
            href={buildLocalizedPath('privacy', lang)}
            onClick={(e) => {
              e.preventDefault();
              onNavigatePrivacy();
            }}
            className="font-bold text-[#18181B] underline underline-offset-2 hover:text-black"
          >
            {common.cookieLearnMore}
          </a>
          <span className="mx-1.5 text-zinc-400" aria-hidden="true">
            ·
          </span>
          <a
            href={buildLocalizedPath('terms', lang)}
            onClick={(e) => {
              e.preventDefault();
              onNavigateTerms();
            }}
            className="font-bold text-[#18181B] underline underline-offset-2 hover:text-black"
          >
            {common.cookieTermsLink}
          </a>
        </p>

        {showManage && (
          <div className="pt-2 border-t border-zinc-200/80 space-y-2">
            <div className="flex items-start justify-between gap-3 rounded-xl bg-zinc-50 border border-zinc-200/70 px-3 py-2">
              <div className="space-y-0.5">
                <p className="font-bold text-[#18181B] text-[11.5px]">
                  {common.cookiePrefEssentialTitle}
                </p>
                <p className="text-[10.5px] text-zinc-600 leading-snug">
                  {common.cookiePrefEssentialDesc}
                </p>
              </div>
              <span className="text-[10px] font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded-md whitespace-nowrap shrink-0 mt-0.5">
                {common.cookieAlwaysOn}
              </span>
            </div>

            <label className="flex items-start justify-between gap-3 rounded-xl bg-zinc-50 border border-zinc-200/70 px-3 py-2 cursor-pointer">
              <div className="space-y-0.5">
                <p className="font-bold text-[#18181B] text-[11.5px]">
                  {common.cookiePrefAnalyticsTitle}
                </p>
                <p className="text-[10.5px] text-zinc-600 leading-snug">
                  {common.cookiePrefAnalyticsDesc}
                </p>
              </div>
              <input
                type="checkbox"
                checked={analyticsEnabled}
                onChange={(e) => setAnalyticsEnabled(e.target.checked)}
                className="mt-1 h-4 w-4 rounded accent-[#18181B] shrink-0 cursor-pointer"
              />
            </label>

            <label className="flex items-start justify-between gap-3 rounded-xl bg-zinc-50 border border-zinc-200/70 px-3 py-2 cursor-pointer">
              <div className="space-y-0.5">
                <p className="font-bold text-[#18181B] text-[11.5px]">
                  {common.cookiePrefAdsTitle}
                </p>
                <p className="text-[10.5px] text-zinc-600 leading-snug">
                  {common.cookiePrefAdsDesc}
                </p>
              </div>
              <input
                type="checkbox"
                checked={adsEnabled}
                onChange={(e) => setAdsEnabled(e.target.checked)}
                className="mt-1 h-4 w-4 rounded accent-[#18181B] shrink-0 cursor-pointer"
              />
            </label>
          </div>
        )}

        <div className="flex items-center justify-end gap-2 pt-1">
          {showManage ? (
            <>
              <button
                type="button"
                onClick={handleEssentialOnly}
                className="min-h-[36px] px-3 py-1.5 rounded-xl border border-zinc-200 bg-white text-zinc-800 font-bold hover:bg-zinc-50 transition whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#18181B]"
              >
                {common.cookieEssentialOnly}
              </button>
              <button
                type="button"
                onClick={handleSaveCustom}
                className="min-h-[36px] px-4 py-1.5 rounded-xl bg-[#18181B] text-white font-bold hover:bg-black transition whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#18181B]"
              >
                {common.cookieSavePrefs}
              </button>
            </>
          ) : (
            <>
              <button
                type="button"
                onClick={handleEssentialOnly}
                className="min-h-[36px] px-3 py-1.5 rounded-xl border border-zinc-200 bg-white text-zinc-800 font-bold hover:bg-zinc-50 transition whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#18181B]"
              >
                {common.cookieEssentialOnly}
              </button>
              <button
                type="button"
                onClick={handleAcceptAll}
                className="min-h-[36px] px-4 py-1.5 rounded-xl bg-[#18181B] text-white font-bold hover:bg-black transition whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#18181B]"
              >
                {common.cookieAccept}
              </button>
            </>
          )}
        </div>
      </div>
    </aside>
  );
};
