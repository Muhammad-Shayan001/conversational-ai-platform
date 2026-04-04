import React from 'react';
import { motion } from 'motion/react';
import { Play, ArrowRight, CheckCircle2, Shield, Zap, Star } from 'lucide-react';
import { ChatWidgetDemo } from './ChatWidgetDemo';
import { useLanguage } from '../context/LanguageContext';

interface HeroProps {
  onOpenDemoModal: () => void;
  onScrollToPricing: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenDemoModal, onScrollToPricing }) => {
  const { t } = useLanguage();

  return (
    <section className="relative pt-32 pb-20 md:pt-40 md:pb-28 bg-[#111114] overflow-hidden text-white">
      {/* Background Radial Glow Subtle Overlay */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(139,92,246,0.15),rgba(255,255,255,0))] pointer-events-none"></div>
      
      {/* Subtle Grid Lines Pattern */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#1f1f26_1px,transparent_1px),linear-gradient(to_bottom,#1f1f26_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] opacity-25 pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-12">
          
          {/* Announcement Pill Badge */}
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-violet-500/10 border border-violet-500/20 text-xs text-violet-300 font-medium mb-6 shadow-inner"
          >
            <span className="flex h-2 w-2 relative">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-violet-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-violet-500"></span>
            </span>
            <span>{t.hero.badge}</span>
            <span className="text-zinc-500">•</span>
            <span className="text-violet-400 hover:underline cursor-pointer flex items-center gap-0.5" onClick={onOpenDemoModal}>
              {t.hero.badgeLink}
            </span>
          </motion.div>

          {/* Hero Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.1] text-zinc-100"
          >
            {t.hero.headlinePrefix}{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-400 via-purple-300 to-indigo-400">
              {t.hero.headlineHighlight}
            </span>
          </motion.h1>

          {/* Hero Subheadline */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mt-6 text-lg sm:text-xl text-zinc-400 font-normal leading-relaxed max-w-2xl mx-auto"
          >
            {t.hero.subheadline}
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <button
              onClick={onScrollToPricing}
              className="w-full sm:w-auto px-7 py-3.5 rounded-xl bg-violet-600 hover:bg-violet-500 text-white font-semibold text-base shadow-lg shadow-violet-600/30 transition-all hover:scale-[1.02] flex items-center justify-center gap-2 cursor-pointer"
            >
              <span>{t.hero.ctaPrimary}</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <button
              onClick={onOpenDemoModal}
              className="w-full sm:w-auto px-7 py-3.5 rounded-xl bg-[#1C1C22] hover:bg-[#25252E] text-zinc-200 border border-white/10 font-semibold text-base transition-all hover:border-white/20 flex items-center justify-center gap-2 cursor-pointer"
            >
              <Play className="w-4 h-4 text-violet-400 fill-violet-400" />
              <span>{t.hero.ctaSecondary}</span>
            </button>
          </motion.div>

          {/* Trust Highlights */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="mt-8 flex items-center justify-center gap-6 text-xs text-zinc-500"
          >
            <span className="flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" /> {t.hero.noCard}
            </span>
            <span className="flex items-center gap-1.5">
              <Zap className="w-4 h-4 text-violet-400" /> {t.hero.instantSetup}
            </span>
            <span className="flex items-center gap-1.5 hidden sm:flex">
              <Shield className="w-4 h-4 text-blue-400" /> {t.hero.soc2}
            </span>
          </motion.div>

        </div>

        {/* Live Animated Chat Widget Showcase */}
        <div className="mt-6">
          <ChatWidgetDemo onOpenSandboxModal={onOpenDemoModal} />
        </div>

        {/* Social Proof Stats Banner */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="mt-16 pt-10 border-t border-white/5 grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto text-center"
        >
          <div>
            <div className="text-2xl sm:text-3xl font-extrabold text-white">82.4%</div>
            <div className="text-xs text-zinc-400 mt-1 font-medium">{t.hero.stat1Label}</div>
          </div>
          <div>
            <div className="text-2xl sm:text-3xl font-extrabold text-violet-400">&lt; 1.2s</div>
            <div className="text-xs text-zinc-400 mt-1 font-medium">{t.hero.stat2Label}</div>
          </div>
          <div>
            <div className="text-2xl sm:text-3xl font-extrabold text-white">14.8M</div>
            <div className="text-xs text-zinc-400 mt-1 font-medium">{t.hero.stat3Label}</div>
          </div>
          <div>
            <div className="text-2xl sm:text-3xl font-extrabold text-emerald-400">4.9 / 5.0</div>
            <div className="text-xs text-zinc-400 mt-1 font-medium flex items-center justify-center gap-1">
              <Star className="w-3 h-3 fill-emerald-400 text-emerald-400" /> {t.hero.stat4Label}
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  );
};

