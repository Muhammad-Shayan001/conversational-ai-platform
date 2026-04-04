import React, { useState } from 'react';
import { motion } from 'motion/react';
import { INTEGRATIONS_DATA, MARQUEE_INTEGRATIONS } from '../data/landingData';
import { ArrowUpRight, Check, Zap } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export const IntegrationsGrid: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const { t } = useLanguage();

  const categories = ['All', 'E-commerce', 'Helpdesk', 'CRM', 'Messaging', 'Knowledge', 'Developer'];

  const filteredIntegrations = selectedCategory === 'All'
    ? INTEGRATIONS_DATA
    : INTEGRATIONS_DATA.filter(item => item.category === selectedCategory);

  return (
    <section id="integrations" className="py-24 bg-[#F4F4F5] text-zinc-900 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="text-xs font-bold uppercase tracking-widest text-violet-600 bg-violet-100 px-3 py-1 rounded-full">
            {t.integrations.badge}
          </span>
          <h2 className="mt-4 text-3xl sm:text-4xl font-extrabold text-zinc-900 tracking-tight">
            {t.integrations.title}
          </h2>
          <p className="mt-4 text-base sm:text-lg text-zinc-600">
            {t.integrations.subtitle}
          </p>

          {/* Category Filter Pills */}
          <div className="flex flex-wrap items-center justify-center gap-2 mt-8">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-all cursor-pointer ${
                  selectedCategory === cat
                    ? 'bg-zinc-900 text-white shadow-md'
                    : 'bg-white text-zinc-600 hover:bg-zinc-200 border border-zinc-200'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Integrations Card Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {filteredIntegrations.map((item, idx) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.3, delay: idx * 0.04 }}
              className="bg-white border border-black/5 hover:border-violet-500/40 rounded-2xl p-5 shadow-sm hover:shadow-xl transition-all duration-300 group flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <div className="w-10 h-10 rounded-xl bg-zinc-100 border border-zinc-200/80 flex items-center justify-center font-bold text-sm text-zinc-800 group-hover:bg-violet-50 group-hover:text-violet-600 transition-colors">
                    {item.name.substring(0, 2).toUpperCase()}
                  </div>
                  {item.popular && (
                    <span className="text-[10px] font-semibold bg-violet-100 text-violet-700 px-2 py-0.5 rounded-full">
                      {t.integrations.popular}
                    </span>
                  )}
                </div>

                <h3 className="text-base font-bold text-zinc-900 group-hover:text-violet-600 transition-colors flex items-center justify-between">
                  <span>{item.name}</span>
                  <ArrowUpRight className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity text-violet-600" />
                </h3>
                <p className="text-xs text-zinc-500 mt-1.5 leading-relaxed">
                  {item.description}
                </p>
              </div>

              <div className="mt-4 pt-3 border-t border-zinc-100 flex items-center justify-between text-[11px] text-zinc-400">
                <span className="font-medium text-zinc-500">{item.category}</span>
                <span className="flex items-center gap-1 text-emerald-600 font-medium">
                  <Check className="w-3 h-3" /> Ready
                </span>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Infinite Marquee Banner */}
        <div className="mt-16 pt-8 border-t border-zinc-200/60 overflow-hidden">
          <p className="text-center text-xs font-semibold uppercase tracking-wider text-zinc-400 mb-6">
            {t.integrations.marqueeNote}
          </p>
          
          <div className="relative flex overflow-x-hidden [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
            <div className="py-2 animate-marquee flex items-center space-x-8 shrink-0">
              {MARQUEE_INTEGRATIONS.map((name, i) => (
                <div
                  key={i}
                  className="px-4 py-2 rounded-xl bg-white border border-zinc-200 text-zinc-700 font-medium text-xs shadow-xs flex items-center gap-2 whitespace-nowrap"
                >
                  <Zap className="w-3 h-3 text-violet-500" />
                  <span>{name}</span>
                </div>
              ))}
            </div>
            <div className="py-2 animate-marquee flex items-center space-x-8 shrink-0" aria-hidden="true">
              {MARQUEE_INTEGRATIONS.map((name, i) => (
                <div
                  key={`repeat-${i}`}
                  className="px-4 py-2 rounded-xl bg-white border border-zinc-200 text-zinc-700 font-medium text-xs shadow-xs flex items-center gap-2 whitespace-nowrap"
                >
                  <Zap className="w-3 h-3 text-violet-500" />
                  <span>{name}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};

