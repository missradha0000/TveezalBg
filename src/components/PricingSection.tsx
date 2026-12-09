import React from 'react';
import {
  ArrowRight,
  Check,
  ChevronDown,
  Code2,
  ExternalLink,
  Send,
  Zap,
} from 'lucide-react';
import {
  buildLocalizedPath,
  formatLocaleCurrency,
  formatLocaleNumber,
  formatMessage,
  LocaleMessages,
  SupportedLang,
} from '../i18n';

export type PricingTierKey = 'basic' | 'plus' | 'pro';
export type BillingCycle = 'monthly' | 'quarterly' | 'yearly';
export type PricingCurrency = 'INR' | 'USD';

export interface PlanCheckoutPayload {
  tier: PricingTierKey;
  name: string;
  priceINR: string;
  priceUSD: string;
  credits: string;
}

export const PRICING_PLANS: Record<
  PricingTierKey,
  {
    monthlyCredits: number;
    dailyAvg: number;
    INR: { monthly: number; quarterly: number; yearly: number };
    USD: { monthly: number; quarterly: number; yearly: number };
    savingsINR: { monthly: number; quarterly: number; yearly: number };
    savingsUSD: { monthly: number; quarterly: number; yearly: number };
    hasPriorityQueue: boolean;
    featured: boolean;
    bestValue: boolean;
  }
> = {
  basic: {
    monthlyCredits: 300,
    dailyAvg: 10,
    INR: { monthly: 79, quarterly: 199, yearly: 649 },
    USD: { monthly: 1.99, quarterly: 4.99, yearly: 16.99 },
    savingsINR: { monthly: 0, quarterly: 38, yearly: 299 },
    savingsUSD: { monthly: 0, quarterly: 0.98, yearly: 6.89 },
    hasPriorityQueue: false,
    featured: false,
    bestValue: false,
  },
  plus: {
    monthlyCredits: 1000,
    dailyAvg: 33,
    INR: { monthly: 149, quarterly: 379, yearly: 1249 },
    USD: { monthly: 3.99, quarterly: 9.99, yearly: 32.99 },
    savingsINR: { monthly: 0, quarterly: 68, yearly: 539 },
    savingsUSD: { monthly: 0, quarterly: 1.98, yearly: 14.89 },
    hasPriorityQueue: true,
    featured: true,
    bestValue: false,
  },
  pro: {
    monthlyCredits: 3000,
    dailyAvg: 100,
    INR: { monthly: 299, quarterly: 749, yearly: 2499 },
    USD: { monthly: 6.99, quarterly: 17.99, yearly: 58.99 },
    savingsINR: { monthly: 0, quarterly: 148, yearly: 1089 },
    savingsUSD: { monthly: 0, quarterly: 2.98, yearly: 24.89 },
    hasPriorityQueue: true,
    featured: false,
    bestValue: true,
  },
};

interface PricingSectionProps {
  lang: SupportedLang;
  pricing: LocaleMessages['pricing'];
  billingCycle: BillingCycle;
  onBillingCycleChange: (cycle: BillingCycle) => void;
  currency: PricingCurrency;
  onCurrencyChange: (currency: PricingCurrency) => void;
  telegramBotUsername: string;
  onTryFreeWeb: () => void;
  onOpenApiPricing: () => void;
  onSelectPlan: (payload: PlanCheckoutPayload) => void;
  openFaqIndex: number | null;
  onToggleFaq: (index: number | null) => void;
}

export const PricingSection: React.FC<PricingSectionProps> = ({
  lang,
  pricing,
  billingCycle,
  onBillingCycleChange,
  currency,
  onCurrencyChange,
  telegramBotUsername,
  onTryFreeWeb,
  onOpenApiPricing,
  onSelectPlan,
  openFaqIndex,
  onToggleFaq,
}) => {
  const monthsCount = billingCycle === 'monthly' ? 1 : billingCycle === 'quarterly' ? 3 : 12;
  const periodLabel =
    billingCycle === 'monthly'
      ? pricing.periodMonthly
      : billingCycle === 'quarterly'
      ? pricing.periodQuarterly
      : pricing.periodYearly;

  const otherCurrency: PricingCurrency = currency === 'INR' ? 'USD' : 'INR';

  const formatMoney = (amount: number, curr: PricingCurrency) =>
    formatLocaleCurrency(lang, amount, curr);

  const planMeta: Array<{
    tier: PricingTierKey;
    name: string;
    desc: string;
    quota: string;
    cta: string;
  }> = [
    {
      tier: 'basic',
      name: pricing.basicName,
      desc: pricing.starterDesc,
      quota: pricing.basicQuota,
      cta: pricing.basicCta,
    },
    {
      tier: 'plus',
      name: pricing.plusName,
      desc: pricing.proDesc,
      quota: pricing.plusQuota,
      cta: pricing.plusCta,
    },
    {
      tier: 'pro',
      name: pricing.proName,
      desc: pricing.businessDesc,
      quota: pricing.proQuota,
      cta: pricing.proCta,
    },
  ];

  const rules = [
    { num: '01.', title: pricing.rule1Title, desc: pricing.rule1Desc },
    { num: '02.', title: pricing.rule2Title, desc: pricing.rule2Desc },
    { num: '03.', title: pricing.rule3Title, desc: pricing.rule3Desc },
  ];

  return (
    <div className="py-6 sm:py-10 space-y-10 max-w-6xl mx-auto">
      {/* Top Side API Pricing Switcher */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-xs font-bold tracking-wide text-[#18181B]/80">
          {pricing.badge}
        </p>
        <a
          href={buildLocalizedPath('api-pricing', lang)}
          onClick={(e) => {
            e.preventDefault();
            onOpenApiPricing();
          }}
          className="min-h-[40px] px-4 py-2 rounded-xl bg-white hover:bg-zinc-50 text-[#18181B] border border-black/10 shadow-xs text-xs font-extrabold transition whitespace-nowrap inline-flex items-center gap-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#18181B]"
        >
          <Code2 className="w-3.5 h-3.5 text-[#18181B]" aria-hidden="true" />
          <span>{pricing.apiPricingBtn}</span>
          <ArrowRight className="w-3.5 h-3.5 rtl:rotate-180" aria-hidden="true" />
        </a>
      </div>

      {/* Header & Controls */}
      <div className="text-center space-y-4 max-w-3xl mx-auto">
        <h1 className="text-3xl sm:text-5xl font-extrabold text-[#18181B] tracking-tight text-balance">
          {pricing.h1}
        </h1>
        <p className="text-sm sm:text-base text-[#18181B]/80 font-medium leading-relaxed max-w-2xl mx-auto">
          {pricing.subtitle}
        </p>

        {/* Interactive Billing Cycle & Currency Switchers */}
        <div className="flex flex-wrap items-center justify-center gap-3 pt-4">
          <div
            role="group"
            aria-label={pricing.badge}
            className="bg-white/95 p-1 rounded-xl border border-black/10 shadow-xs inline-flex items-center gap-1 flex-wrap justify-center"
          >
            {(
              [
                { key: 'monthly' as const, label: pricing.billingMonthly, saveTag: null },
                {
                  key: 'quarterly' as const,
                  label: pricing.billingQuarterly,
                  saveTag: pricing.billingSaveQuarterlyTag,
                },
                {
                  key: 'yearly' as const,
                  label: pricing.billingYearly,
                  saveTag: pricing.billingSaveYearlyTag,
                },
              ] as const
            ).map((option) => {
              const isActive = billingCycle === option.key;
              return (
                <button
                  key={option.key}
                  type="button"
                  onClick={() => onBillingCycleChange(option.key)}
                  aria-pressed={isActive}
                  className={`min-h-[40px] px-3.5 sm:px-4 py-2 rounded-lg text-xs font-bold transition whitespace-nowrap inline-flex items-center gap-1.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#18181B] ${
                    isActive
                      ? 'bg-[#18181B] text-white shadow-xs'
                      : 'text-zinc-700 hover:text-[#18181B] hover:bg-zinc-100'
                  }`}
                >
                  <span>{option.label}</span>
                  {option.saveTag && (
                    <span
                      className={`text-[10px] font-bold px-1.5 py-0.5 rounded-md ${
                        isActive
                          ? 'bg-[#FBBF24] text-[#18181B]'
                          : 'bg-emerald-100 text-emerald-800'
                      }`}
                    >
                      {option.saveTag}
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          <div
            role="group"
            aria-label={pricing.currencyInr}
            className="bg-white/95 p-1 rounded-xl border border-black/10 shadow-xs inline-flex items-center gap-1"
          >
            {(['INR', 'USD'] as const).map((curr) => {
              const isActive = currency === curr;
              return (
                <button
                  key={curr}
                  type="button"
                  onClick={() => onCurrencyChange(curr)}
                  aria-pressed={isActive}
                  className={`min-h-[40px] px-3.5 py-2 rounded-lg text-xs font-bold transition whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#18181B] ${
                    isActive
                      ? 'bg-[#18181B] text-[#FBBF24] shadow-xs'
                      : 'text-zinc-700 hover:text-[#18181B] hover:bg-zinc-100'
                  }`}
                >
                  {curr === 'INR' ? pricing.currencyInr : pricing.currencyUsd}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Free Tier Banner */}
      <section className="bg-white rounded-2xl border border-black/10 p-6 sm:p-7 shadow-sm">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-2.5 max-w-2xl">
            <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
              <h2 className="text-xl font-extrabold text-[#18181B]">{pricing.freeTitle}</h2>
              <span className="text-2xl font-extrabold text-[#18181B] tabular-nums">
                {formatMoney(0, currency)}
              </span>
              <span className="text-xs font-semibold text-zinc-500 tabular-nums">
                · {formatMessage(pricing.dualCurrencyNote, lang, { otherPrice: formatMoney(0, otherCurrency) })}
              </span>
              <span className="text-xs font-semibold text-zinc-600">
                · {pricing.freeBadge}
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1 text-xs sm:text-sm font-medium text-zinc-700">
              <div className="flex items-start gap-2">
                <Check className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" aria-hidden="true" />
                <span>{pricing.freeWebLimit}</span>
              </div>
              <div className="flex items-start gap-2">
                <Check className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" aria-hidden="true" />
                <span>{pricing.freeTgLimit}</span>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap sm:flex-nowrap items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={onTryFreeWeb}
              className="min-h-[44px] px-5 py-2.5 rounded-xl bg-[#18181B] hover:bg-black text-white text-xs font-bold transition whitespace-nowrap inline-flex items-center justify-center gap-1.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#18181B]"
            >
              <span>{pricing.freeWebCta}</span>
              <ArrowRight className="w-3.5 h-3.5 rtl:rotate-180" aria-hidden="true" />
            </button>
            <a
              href={`https://t.me/${telegramBotUsername}`}
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[44px] px-4 py-2.5 rounded-xl bg-zinc-100 hover:bg-zinc-200 text-[#18181B] border border-zinc-200 text-xs font-bold transition whitespace-nowrap inline-flex items-center justify-center gap-1.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#18181B]"
            >
              <Send className="w-3.5 h-3.5 text-[#24A1DE]" aria-hidden="true" />
              <span>{pricing.freeTgCta}</span>
              <ExternalLink className="w-3 h-3 text-zinc-500" aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>

      {/* 3 Main Paid Plan Cards */}
      <section className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
        {planMeta.map((plan) => {
          const cfg = PRICING_PLANS[plan.tier];
          const isDark = cfg.featured;
          const activePrice = cfg[currency][billingCycle];
          const secondaryPrice = cfg[otherCurrency][billingCycle];
          const savingsAmount =
            currency === 'INR' ? cfg.savingsINR[billingCycle] : cfg.savingsUSD[billingCycle];
          const totalPeriodCredits = cfg.monthlyCredits * monthsCount;
          const effectiveMonthlyAmount =
            currency === 'INR'
              ? Math.round(activePrice / monthsCount)
              : Number((activePrice / monthsCount).toFixed(2));

          return (
            <div
              key={plan.tier}
              className={`rounded-3xl p-6 sm:p-8 flex flex-col justify-between gap-6 relative transition ${
                isDark
                  ? 'bg-[#18181B] text-white border border-[#18181B] shadow-2xl lg:-translate-y-2'
                  : 'bg-white text-[#18181B] border border-black/10 shadow-sm'
              }`}
            >
              <div className="space-y-5">
                {/* Plan Title & Quiet Kicker */}
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between gap-2">
                    <h2
                      className={`text-2xl font-extrabold tracking-tight ${
                        isDark ? 'text-white' : 'text-[#18181B]'
                      }`}
                    >
                      {plan.name}
                    </h2>
                    {cfg.featured && (
                      <span className="bg-[#FBBF24] text-[#18181B] text-[11px] font-extrabold px-2.5 py-1 rounded-md whitespace-nowrap">
                        {pricing.mostPopular}
                      </span>
                    )}
                    {cfg.bestValue && (
                      <span className="text-[11px] font-bold text-emerald-700 whitespace-nowrap">
                        {pricing.bestValueTag}
                      </span>
                    )}
                  </div>
                  <p className={`text-xs font-medium leading-relaxed ${isDark ? 'text-zinc-300' : 'text-zinc-600'}`}>
                    {plan.desc}
                  </p>
                </div>

                {/* Price Block */}
                <div className="space-y-2">
                  <div className="flex items-baseline gap-1.5 flex-wrap">
                    <span
                      className={`text-4xl sm:text-[42px] font-extrabold tracking-tight tabular-nums leading-none ${
                        isDark ? 'text-white' : 'text-[#18181B]'
                      }`}
                    >
                      {formatMoney(activePrice, currency)}
                    </span>
                    <span className={`text-xs font-semibold ${isDark ? 'text-zinc-400' : 'text-zinc-500'}`}>
                      / {periodLabel}
                    </span>
                  </div>

                  {/* Dual Currency + Effective Monthly + Savings Callout */}
                  <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1.5 text-xs tabular-nums">
                    <span className={isDark ? 'text-zinc-400' : 'text-zinc-500'}>
                      {formatMessage(pricing.dualCurrencyNote, lang, {
                        otherPrice: formatMoney(secondaryPrice, otherCurrency),
                      })}
                    </span>
                    {billingCycle !== 'monthly' && (
                      <>
                        <span className={isDark ? 'text-zinc-600' : 'text-zinc-300'} aria-hidden="true">
                          ·
                        </span>
                        <span className={`font-semibold ${isDark ? 'text-zinc-300' : 'text-zinc-700'}`}>
                          {formatMessage(pricing.monthlyEquiv, lang, {
                            amount: formatMoney(effectiveMonthlyAmount, currency),
                          })}
                        </span>
                      </>
                    )}
                  </div>

                  {savingsAmount > 0 && (
                    <div className="pt-0.5">
                      <span
                        className={`inline-flex items-center text-xs font-bold px-2.5 py-1 rounded-lg tabular-nums ${
                          isDark
                            ? 'bg-emerald-500/15 text-emerald-300 border border-emerald-400/25'
                            : 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                        }`}
                      >
                        {formatMessage(pricing.saveBadge, lang, {
                          amount: formatMoney(savingsAmount, currency),
                        })}
                      </span>
                    </div>
                  )}
                </div>

                {/* Quota & Monthly Reset Summary */}
                <div
                  className={`pt-4 border-t space-y-1.5 ${
                    isDark ? 'border-white/10' : 'border-zinc-200/80'
                  }`}
                >
                  <p
                    className={`text-sm font-extrabold tabular-nums ${
                      isDark ? 'text-[#FBBF24]' : 'text-[#18181B]'
                    }`}
                  >
                    {plan.quota}
                  </p>
                  {billingCycle !== 'monthly' && (
                    <p className={`text-xs font-semibold tabular-nums ${isDark ? 'text-zinc-300' : 'text-zinc-700'}`}>
                      {formatMessage(pricing.totalAcrossPeriod, lang, {
                        total: formatLocaleNumber(lang, totalPeriodCredits),
                        months: formatLocaleNumber(lang, monthsCount),
                        monthly: formatLocaleNumber(lang, cfg.monthlyCredits),
                      })}
                    </p>
                  )}
                  <p className={`text-[11px] font-medium ${isDark ? 'text-zinc-400' : 'text-zinc-500'}`}>
                    {pricing.monthlyResetNote}
                  </p>
                </div>

                {/* Feature List */}
                <ul className="space-y-2.5 text-xs sm:text-[13px] font-medium pt-1">
                  {cfg.hasPriorityQueue && (
                    <li
                      className={`flex items-start gap-2.5 font-bold ${
                        isDark ? 'text-white' : 'text-[#18181B]'
                      }`}
                    >
                      <Zap
                        className={`w-4 h-4 shrink-0 mt-0.5 ${
                          isDark ? 'text-[#FBBF24]' : 'text-amber-500'
                        }`}
                        aria-hidden="true"
                      />
                      <span>{pricing.priorityQueueFeat}</span>
                    </li>
                  )}
                  {[
                    pricing.sharedFeat1,
                    pricing.sharedFeat2,
                    pricing.sharedFeat3,
                    pricing.sharedFeat4,
                  ].map((feat) => (
                    <li
                      key={feat}
                      className={`flex items-start gap-2.5 ${
                        isDark ? 'text-zinc-200' : 'text-zinc-700'
                      }`}
                    >
                      <Check
                        className={`w-4 h-4 shrink-0 mt-0.5 ${
                          isDark ? 'text-emerald-400' : 'text-emerald-600'
                        }`}
                        aria-hidden="true"
                      />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Action CTA */}
              <button
                type="button"
                onClick={() =>
                  onSelectPlan({
                    tier: plan.tier,
                    name: `${plan.name} (${periodLabel})`,
                    priceINR: formatMoney(cfg.INR[billingCycle], 'INR'),
                    priceUSD: formatMoney(cfg.USD[billingCycle], 'USD'),
                    credits: String(cfg.monthlyCredits),
                  })
                }
                className={`min-h-[48px] w-full font-extrabold py-3.5 px-5 rounded-xl transition text-sm whitespace-nowrap inline-flex items-center justify-center gap-2 focus-visible:outline-2 focus-visible:outline-offset-2 ${
                  isDark
                    ? 'bg-[#FBBF24] hover:bg-[#F59E0B] text-[#18181B] focus-visible:outline-[#FBBF24]'
                    : 'bg-[#18181B] hover:bg-black text-white focus-visible:outline-[#18181B]'
                }`}
              >
                <span>{plan.cta}</span>
                <ArrowRight className="w-4 h-4 rtl:rotate-180" aria-hidden="true" />
              </button>
            </div>
          );
        })}
      </section>

      {/* How Credits & Reset Work Note */}
      <section className="bg-white rounded-2xl border border-black/10 p-6 sm:p-8 shadow-sm space-y-6">
        <div className="space-y-1 max-w-2xl">
          <h2 className="text-xl sm:text-2xl font-extrabold text-[#18181B] tracking-tight">
            {pricing.rulesHeading}
          </h2>
          <p className="text-xs sm:text-sm text-zinc-600 font-medium">{pricing.rulesSub}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-2 border-t border-zinc-200/80">
          {rules.map((rule) => (
            <div key={rule.num} className="space-y-2 pt-2">
              <h3 className="text-sm font-extrabold text-[#18181B]">
                <span className="text-amber-600 tabular-nums me-1.5">{rule.num}</span>
                {rule.title}
              </h3>
              <p className="text-xs text-zinc-600 font-medium leading-relaxed">{rule.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Pricing FAQ Accordion */}
      <section className="max-w-3xl mx-auto space-y-5 pt-2">
        <div className="text-center space-y-1.5">
          <p className="text-xs font-bold tracking-wide text-[#18181B]/75">{pricing.faqBadge}</p>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#18181B] tracking-tight">
            {pricing.faqHeading}
          </h2>
          <p className="text-xs sm:text-sm text-[#18181B]/75 font-medium">{pricing.faqSub}</p>
        </div>

        <div className="divide-y divide-zinc-200/80 rounded-2xl bg-white border border-black/10 shadow-sm overflow-hidden">
          {pricing.faqs.map((faq, index) => {
            const isOpen = openFaqIndex === index;
            return (
              <div key={faq.q}>
                <button
                  type="button"
                  onClick={() => onToggleFaq(isOpen ? null : index)}
                  aria-expanded={isOpen}
                  className="w-full text-start px-5 py-4 sm:px-6 sm:py-5 hover:bg-zinc-50 font-bold text-xs sm:text-sm text-[#18181B] flex items-center justify-between gap-4 transition focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#18181B]"
                >
                  <span>{faq.q}</span>
                  <ChevronDown
                    aria-hidden="true"
                    className={`w-4 h-4 shrink-0 text-zinc-500 transform transition-transform duration-200 ${
                      isOpen ? 'rotate-180 text-[#18181B]' : ''
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="px-5 pb-5 sm:px-6 sm:pb-5 pt-1 text-xs sm:text-sm text-zinc-600 leading-relaxed font-medium bg-zinc-50/70">
                    {faq.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
};
