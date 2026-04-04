import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Sparkles, ShieldCheck, Zap } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

interface FinalCTAProps {
  onScrollToPricing: () => void;
  onOpenDemoModal: () => void;
}

export const FinalCTA: React.FC<FinalCTAProps> = ({ onScrollToPricing, onOpenDemoModal }) => {
  const { t } = useLanguage();

  return (
    <section className="py-24 bg-[#111114] text-white relative overflow-hidden">
      {/* Background Radial Glow */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(139,92,246,0.18)_0%,transparent_70%)] pointer-events-none"></div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="bg-gradient-to-b from-[#1E1E26] to-[#15151B] border border-white/10 rounded-3xl p-8 sm:p-14 shadow-2xl relative overflow-hidden"
        >
          {/* Subtle Accent Glow Corner */}
          <div className="absolute -top-24 -right-24 w-60 h-60 bg-violet-600/30 rounded-full blur-3xl pointer-events-none"></div>

          <span className="text-xs font-bold uppercase tracking-widest text-violet-400 bg-violet-500/10 border border-violet-500/20 px-3.5 py-1.5 rounded-full inline-flex items-center gap-1.5 mb-6">
            <Sparkles className="w-3.5 h-3.5 text-amber-300" /> {t.cta.badge}
          </span>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight max-w-2xl mx-auto leading-tight">
            {t.cta.title}
          </h2>

          <p className="mt-4 text-base sm:text-lg text-zinc-400 max-w-xl mx-auto">
            {t.cta.subtitle}
          </p>

          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
            <button
              onClick={onScrollToPricing}
              className="w-full sm:w-auto px-8 py-4 rounded-xl bg-violet-600 hover:bg-violet-500 text-white font-bold text-base shadow-xl shadow-violet-600/30 transition-all hover:scale-[1.02] flex items-center justify-center gap-2 cursor-pointer"
            >
              <span>{t.cta.btnPrimary}</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <button
              onClick={onOpenDemoModal}
              className="w-full sm:w-auto px-7 py-4 rounded-xl bg-[#282832] hover:bg-[#32323E] text-zinc-200 border border-white/10 font-semibold text-base transition-all flex items-center justify-center gap-2 cursor-pointer"
            >
              <span>{t.cta.btnSecondary}</span>
            </button>
          </div>

          <p className="mt-6 text-xs text-zinc-500 flex items-center justify-center gap-4">
            <span className="flex items-center gap-1">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" /> {t.hero.noCard}
            </span>
            <span>•</span>
            <span className="flex items-center gap-1">
              <Zap className="w-3.5 h-3.5 text-violet-400" /> {t.hero.instantSetup}
            </span>
          </p>
        </motion.div>
      </div>
    </section>
  );
};

