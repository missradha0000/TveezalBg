import React from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  ChevronDown,
  Code2,
  Gauge,
} from 'lucide-react';
import {
  buildLocalizedPath,
  formatLocaleCurrency,
  formatLocaleNumber,
  formatMessage,
  LocaleMessages,
  SupportedLang,
} from '../i18n';
import type { BillingCycle, PricingCurrency } from './PricingSection';

export type ApiPlanTierKey = 'api_starter' | 'api_growth' | 'api_scale';

export interface ApiPlanCheckoutPayload {
  tier: ApiPlanTierKey;
  name: string;
  priceINR: string;
  priceUSD: string;
  credits: string;
}

export const API_PRICING_PLANS: Record<
  ApiPlanTierKey,
  {
    monthlyCalls: number;
    dailyAvg: number;
    rpm: number;
    INR: { monthly: number; quarterly: number; yearly: number };
    USD: { monthly: number; quarterly: number; yearly: number };
    savingsINR: { monthly: number; quarterly: number; yearly: number };
    savingsUSD: { monthly: number; quarterly: number; yearly: number };
    featured: boolean;
    bestValue: boolean;
  }
> = {
  api_starter: {
    monthlyCalls: 500,
    dailyAvg: 17,
    rpm: 15,
    INR: { monthly: 199, quarterly: 499, yearly: 1649 },
    USD: { monthly: 2.99, quarterly: 7.49, yearly: 24.99 },
    savingsINR: { monthly: 0, quarterly: 98, yearly: 739 },
    savingsUSD: { monthly: 0, quarterly: 1.48, yearly: 10.89 },
    featured: false,
    bestValue: false,
  },
  api_growth: {
    monthlyCalls: 1500,
    dailyAvg: 50,
    rpm: 30,
    INR: { monthly: 399, quarterly: 999, yearly: 3299 },
    USD: { monthly: 5.99, quarterly: 14.99, yearly: 49.99 },
    savingsINR: { monthly: 0, quarterly: 198, yearly: 1489 },
    savingsUSD: { monthly: 0, quarterly: 2.98, yearly: 21.89 },
    featured: true,
    bestValue: false,
  },
  api_scale: {
    monthlyCalls: 4000,
    dailyAvg: 133,
    rpm: 60,
    INR: { monthly: 799, quarterly: 1999, yearly: 6699 },
    USD: { monthly: 9.99, quarterly: 24.99, yearly: 82.99 },
    savingsINR: { monthly: 0, quarterly: 398, yearly: 2889 },
    savingsUSD: { monthly: 0, quarterly: 4.98, yearly: 36.89 },
    featured: false,
    bestValue: true,
  },
};

interface ApiPricingSectionProps {
  lang: SupportedLang;
  pricing: LocaleMessages['pricing'];
  apiPricing: LocaleMessages['apiPricing'];
  billingCycle: BillingCycle;
  onBillingCycleChange: (cycle: BillingCycle) => void;
  currency: PricingCurrency;
  onCurrencyChange: (currency: PricingCurrency) => void;
  onBackToUserPlans: () => void;
  onSelectPlan: (payload: ApiPlanCheckoutPayload) => void;
  openFaqIndex: number | null;
  onToggleFaq: (index: number | null) => void;
}

export const ApiPricingSection: React.FC<ApiPricingSectionProps> = ({
  lang,
  pricing,
  apiPricing,
  billingCycle,
  onBillingCycleChange,
  currency,
  onCurrencyChange,
  onBackToUserPlans,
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
    tier: ApiPlanTierKey;
    name: string;
    desc: string;
    quota: string;
    rpmLabel: string;
    cta: string;
  }> = [
    {
      tier: 'api_starter',
      name: apiPricing.starterName,
      desc: apiPricing.starterDesc,
      quota: apiPricing.starterQuota,
      rpmLabel: apiPricing.starterRpm,
      cta: apiPricing.starterCta,
    },
    {
      tier: 'api_growth',
      name: apiPricing.growthName,
      desc: apiPricing.growthDesc,
      quota: apiPricing.growthQuota,
      rpmLabel: apiPricing.growthRpm,
      cta: apiPricing.growthCta,
    },
    {
      tier: 'api_scale',
      name: apiPricing.scaleName,
      desc: apiPricing.scaleDesc,
      quota: apiPricing.scaleQuota,
      rpmLabel: apiPricing.scaleRpm,
      cta: apiPricing.scaleCta,
    },
  ];

  const rules = [
    { num: '01.', title: apiPricing.rule1Title, desc: apiPricing.rule1Desc },
    { num: '02.', title: apiPricing.rule2Title, desc: apiPricing.rule2Desc },
    { num: '03.', title: apiPricing.rule3Title, desc: apiPricing.rule3Desc },
  ];

  return (
    <div className="py-6 sm:py-10 space-y-10 max-w-6xl mx-auto">
      {/* Top Switcher Bar: Back to User Plans */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <a
          href={buildLocalizedPath('pricing', lang)}
          onClick={(e) => {
            e.preventDefault();
            onBackToUserPlans();
          }}
          className="min-h-[40px] px-4 py-2 rounded-xl bg-white hover:bg-zinc-50 text-[#18181B] border border-black/10 shadow-xs text-xs font-extrabold transition whitespace-nowrap inline-flex items-center gap-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#18181B]"
        >
          <ArrowLeft className="w-3.5 h-3.5 rtl:rotate-180" aria-hidden="true" />
          <span>{apiPricing.backToUserPlans}</span>
        </a>

        <span className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#18181B]/80">
          <Code2 className="w-4 h-4 text-[#18181B]" aria-hidden="true" />
          <span>{apiPricing.badge}</span>
        </span>
      </div>

      {/* Header & Controls */}
      <div className="text-center space-y-4 max-w-3xl mx-auto">
        <h1 className="text-3xl sm:text-5xl font-extrabold text-[#18181B] tracking-tight text-balance">
          {apiPricing.h1}
        </h1>
        <p className="text-sm sm:text-base text-[#18181B]/80 font-medium leading-relaxed max-w-2xl mx-auto">
          {apiPricing.subtitle}
        </p>

        {/* Interactive Billing Cycle & Currency Switchers */}
        <div className="flex flex-wrap items-center justify-center gap-3 pt-4">
          <div
            role="group"
            aria-label={apiPricing.badge}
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

      {/* 3 API Plan Cards */}
      <section className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
        {planMeta.map((plan) => {
          const cfg = API_PRICING_PLANS[plan.tier];
          const isDark = cfg.featured;
          const activePrice = cfg[currency][billingCycle];
          const secondaryPrice = cfg[otherCurrency][billingCycle];
          const savingsAmount =
            currency === 'INR' ? cfg.savingsINR[billingCycle] : cfg.savingsUSD[billingCycle];
          const totalPeriodCalls = cfg.monthlyCalls * monthsCount;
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
                        {apiPricing.bestValueCallTag}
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

                {/* Quota, RPM & Monthly Reset Summary */}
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
                      {formatMessage(apiPricing.totalCallsAcrossPeriod, lang, {
                        total: formatLocaleNumber(lang, totalPeriodCalls),
                        months: formatLocaleNumber(lang, monthsCount),
                        monthly: formatLocaleNumber(lang, cfg.monthlyCalls),
                      })}
                    </p>
                  )}
                  <p className={`text-[11px] font-medium ${isDark ? 'text-zinc-400' : 'text-zinc-500'}`}>
                    {apiPricing.resetRpmNote}
                  </p>
                </div>

                {/* Feature List */}
                <ul className="space-y-2.5 text-xs sm:text-[13px] font-medium pt-1">
                  <li
                    className={`flex items-start gap-2.5 font-bold ${
                      isDark ? 'text-white' : 'text-[#18181B]'
                    }`}
                  >
                    <Gauge
                      className={`w-4 h-4 shrink-0 mt-0.5 ${
                        isDark ? 'text-[#FBBF24]' : 'text-amber-600'
                      }`}
                      aria-hidden="true"
                    />
                    <span>{plan.rpmLabel}</span>
                  </li>
                  {[
                    apiPricing.sharedFeat1,
                    apiPricing.sharedFeat2,
                    apiPricing.sharedFeat3,
                    apiPricing.sharedFeat4,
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
                    credits: String(cfg.monthlyCalls),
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

      {/* How API Calls, Reset & RPM Work */}
      <section className="bg-white rounded-2xl border border-black/10 p-6 sm:p-8 shadow-sm space-y-6">
        <div className="space-y-1 max-w-2xl">
          <h2 className="text-xl sm:text-2xl font-extrabold text-[#18181B] tracking-tight">
            {apiPricing.rulesHeading}
          </h2>
          <p className="text-xs sm:text-sm text-zinc-600 font-medium">{apiPricing.rulesSub}</p>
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

      {/* API Pricing FAQ Accordion */}
      <section className="max-w-3xl mx-auto space-y-5 pt-2">
        <div className="text-center space-y-1.5">
          <p className="text-xs font-bold tracking-wide text-[#18181B]/75">{apiPricing.faqBadge}</p>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#18181B] tracking-tight">
            {apiPricing.faqHeading}
          </h2>
          <p className="text-xs sm:text-sm text-[#18181B]/75 font-medium">{apiPricing.faqSub}</p>
        </div>

        <div className="divide-y divide-zinc-200/80 rounded-2xl bg-white border border-black/10 shadow-sm overflow-hidden">
          {apiPricing.faqs.map((faq, index) => {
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
