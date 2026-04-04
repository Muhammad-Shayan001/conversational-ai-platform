import React, { useState } from 'react';
import { motion } from 'motion/react';
import { PRICING_PLANS } from '../data/landingData';
import { Check, Sparkles, Shield, ArrowRight } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

interface PricingTableProps {
  onSelectPlan?: (planId: string) => void;
}

export const PricingTable: React.FC<PricingTableProps> = ({ onSelectPlan }) => {
  const [isAnnual, setIsAnnual] = useState<boolean>(true);
  const { t } = useLanguage();

  return (
    <section id="pricing" className="py-24 bg-[#F4F4F5] text-zinc-900 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="text-xs font-bold uppercase tracking-widest text-violet-600 bg-violet-100 px-3 py-1 rounded-full">
            {t.pricing.badge}
          </span>
          <h2 className="mt-4 text-3xl sm:text-4xl lg:text-5xl font-extrabold text-zinc-900 tracking-tight">
            {t.pricing.title}
          </h2>
          <p className="mt-4 text-base sm:text-lg text-zinc-600">
            {t.pricing.subtitle}
          </p>

          {/* Monthly / Annual Toggle Switch */}
          <div className="mt-8 inline-flex items-center gap-3 bg-white p-1.5 rounded-2xl border border-zinc-200 shadow-sm">
            <button
              onClick={() => setIsAnnual(false)}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                !isAnnual ? 'bg-zinc-900 text-white shadow-md' : 'text-zinc-600 hover:text-zinc-900'
              }`}
            >
              {t.pricing.monthly}
            </button>
            <button
              onClick={() => setIsAnnual(true)}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
                isAnnual ? 'bg-violet-600 text-white shadow-md' : 'text-zinc-600 hover:text-zinc-900'
              }`}
            >
              <span>{t.pricing.annual}</span>
              <span className="bg-amber-400 text-zinc-950 text-[10px] font-extrabold px-1.5 py-0.5 rounded">
                {t.pricing.saveBadge}
              </span>
            </button>
          </div>
        </div>


        {/* 3-Tier Pricing Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch max-w-6xl mx-auto">
          {PRICING_PLANS.map((plan) => {
            const price = isAnnual ? plan.priceAnnual : plan.priceMonthly;
            const isPopular = plan.popular;

            return (
              <motion.div
                key={plan.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4 }}
                className={`relative rounded-3xl p-8 flex flex-col justify-between transition-all duration-300 ${
                  isPopular
                    ? 'bg-white border-2 border-violet-600 shadow-2xl scale-105 z-10'
                    : 'bg-white border border-black/5 shadow-md hover:shadow-xl'
                }`}
              >
                {/* Popular Badge */}
                {isPopular && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-gradient-to-r from-violet-600 to-purple-600 text-white text-[11px] font-extrabold uppercase tracking-wider px-4 py-1 rounded-full shadow-md flex items-center gap-1">
                    <Sparkles className="w-3 h-3 text-amber-300" /> {plan.badge}
                  </div>
                )}

                <div>
                  <div className="flex justify-between items-center mb-2">
                    <h3 className="text-xl font-extrabold text-zinc-900">{plan.name}</h3>
                    <span className="text-xs font-semibold text-violet-600 bg-violet-50 px-2.5 py-1 rounded-lg">
                      {plan.chatLimit}
                    </span>
                  </div>

                  <p className="text-xs text-zinc-500 mb-6 leading-relaxed">
                    {plan.description}
                  </p>

                  <div className="mb-6 pb-6 border-b border-zinc-100">
                    <div className="flex items-baseline gap-1">
                      <span className="text-4xl sm:text-5xl font-extrabold text-zinc-900">
                        ${price}
                      </span>
                      <span className="text-xs text-zinc-500 font-medium">/ mo</span>
                    </div>
                    {isAnnual && (
                      <p className="text-[11px] text-emerald-600 font-semibold mt-1">
                        {t.pricing.billedAnnually} (${price * 12}/yr)
                      </p>
                    )}
                  </div>

                  {/* Feature Checklist */}
                  <div className="space-y-3 mb-8">
                    <p className="text-xs font-bold uppercase tracking-wider text-zinc-400">
                      {t.pricing.whatsIncluded}
                    </p>
                    {plan.features.map((feat, i) => (
                      <div key={i} className="flex items-start gap-3 text-xs text-zinc-700">
                        <div className="w-4 h-4 rounded-full bg-violet-100 text-violet-600 flex items-center justify-center shrink-0 mt-0.5">
                          <Check className="w-3 h-3" />
                        </div>
                        <span className="leading-snug">{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <button
                  onClick={() => onSelectPlan && onSelectPlan(plan.id)}
                  className={`w-full py-3.5 rounded-xl text-sm font-semibold transition-all flex items-center justify-center gap-2 cursor-pointer ${
                    isPopular
                      ? 'bg-violet-600 hover:bg-violet-500 text-white shadow-lg shadow-violet-600/30'
                      : 'bg-zinc-900 hover:bg-zinc-800 text-white'
                  }`}
                >
                  <span>{plan.ctaText}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </motion.div>
            );
          })}
        </div>

        {/* Enterprise Reassurance Banner */}
        <div className="mt-16 text-center max-w-2xl mx-auto text-xs text-zinc-500 flex items-center justify-center gap-6">
          <span className="flex items-center gap-1.5">
            <Shield className="w-4 h-4 text-violet-600" /> {t.pricing.riskFree}
          </span>
          <span>•</span>
          <span>{t.pricing.noCard}</span>
          <span>•</span>
          <span>{t.pricing.cancelAnytime}</span>
        </div>

      </div>
    </section>
  );
};
