import React, { useState, useEffect } from 'react';
import { Bot, Menu, X, ArrowRight, ChevronRight, Globe, Check } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { Language } from '../data/translations';

interface HeaderProps {
  onOpenDemoModal: () => void;
  onScrollToSection: (sectionId: string) => void;
}

export const Header: React.FC<HeaderProps> = ({ onOpenDemoModal, onScrollToSection }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [langDropdownOpen, setLangDropdownOpen] = useState(false);

  const { language, setLanguage, t } = useLanguage();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const languages: { code: Language; label: string; flag: string }[] = [
    { code: 'en', label: 'English', flag: '🇺🇸' },
    { code: 'es', label: 'Español', flag: '🇪🇸' },
    { code: 'fr', label: 'Français', flag: '🇫🇷' },
  ];

  const currentLangObj = languages.find((l) => l.code === language) || languages[0];

  const navItems = [
    { label: t.nav.features, id: 'features' },
    { label: t.nav.integrations, id: 'integrations' },
    { label: t.nav.calculator, id: 'calculator' },
    { label: t.nav.pricing, id: 'pricing' },
    { label: t.nav.faq, id: 'faq' },
  ];

  const handleNavClick = (id: string) => {
    onScrollToSection(id);
    setMobileMenuOpen(false);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-[#111114]/90 backdrop-blur-xl border-b border-white/[0.08] py-3 shadow-2xl shadow-black/50'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        {/* Logo */}
        <div 
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} 
          className="flex items-center gap-2.5 cursor-pointer group"
        >
          <div className="relative w-9 h-9 rounded-xl bg-gradient-to-tr from-[#7C3AED] to-[#8B5CF6] flex items-center justify-center shadow-lg shadow-purple-500/25 group-hover:scale-105 transition-transform duration-200">
            <Bot className="w-5 h-5 text-white" />
            <span className="absolute -top-1 -right-1 flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500 border-2 border-[#111114]"></span>
            </span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="font-bold text-xl tracking-tight text-white group-hover:text-purple-200 transition-colors">
              Agent<span className="text-[#8B5CF6]">Pulse</span>
            </span>
            <span className="text-[10px] uppercase tracking-wider font-semibold px-1.5 py-0.5 rounded bg-violet-500/10 text-violet-300 border border-violet-500/20">
              AI
            </span>
          </div>
        </div>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-7">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => handleNavClick(item.id)}
              className="text-sm font-medium text-zinc-400 hover:text-white transition-colors cursor-pointer"
            >
              {item.label}
            </button>
          ))}
          <a
            href="https://github.com"
            target="_blank"
            rel="noreferrer"
            className="text-sm font-medium text-zinc-400 hover:text-white transition-colors flex items-center gap-1"
          >
            {t.nav.docs}
          </a>
        </nav>

        {/* Right CTAs + Language Dropdown */}
        <div className="hidden md:flex items-center gap-3">
          {/* Language Selector Dropdown */}
          <div className="relative">
            <button
              onClick={() => setLangDropdownOpen(!langDropdownOpen)}
              className="flex items-center gap-1.5 text-xs font-semibold px-2.5 py-2 rounded-lg bg-zinc-900/80 border border-zinc-700/60 text-zinc-300 hover:text-white hover:border-zinc-500 transition-all cursor-pointer"
              aria-label="Select Language"
            >
              <Globe className="w-3.5 h-3.5 text-violet-400" />
              <span>{currentLangObj.flag} {currentLangObj.code.toUpperCase()}</span>
            </button>

            {langDropdownOpen && (
              <>
                <div 
                  className="fixed inset-0 z-10" 
                  onClick={() => setLangDropdownOpen(false)} 
                />
                <div className="absolute right-0 mt-2 w-36 rounded-xl bg-[#18181C] border border-zinc-700/80 shadow-2xl z-20 overflow-hidden py-1 backdrop-blur-xl">
                  {languages.map((l) => (
                    <button
                      key={l.code}
                      onClick={() => {
                        setLanguage(l.code);
                        setLangDropdownOpen(false);
                      }}
                      className={`w-full text-left px-3 py-2 text-xs font-medium flex items-center justify-between hover:bg-zinc-800/80 transition-colors cursor-pointer ${
                        language === l.code ? 'text-violet-400 bg-violet-500/10' : 'text-zinc-300'
                      }`}
                    >
                      <span className="flex items-center gap-2">
                        <span className="text-sm">{l.flag}</span>
                        <span>{l.label}</span>
                      </span>
                      {language === l.code && <Check className="w-3.5 h-3.5 text-violet-400" />}
                    </button>
                  ))}
                </div>
              </>
            )}
          </div>

          <button
            onClick={onOpenDemoModal}
            className="text-xs font-semibold text-zinc-300 hover:text-white transition-colors px-3 py-2 cursor-pointer flex items-center gap-1.5"
          >
            <span>{t.nav.sandbox}</span>
          </button>
          
          <button
            onClick={() => handleNavClick('pricing')}
            className="relative group overflow-hidden rounded-lg p-px font-semibold text-xs tracking-wide"
          >
            <span className="absolute inset-0 bg-gradient-to-r from-violet-600 via-purple-500 to-indigo-600 rounded-lg group-hover:opacity-90 transition-opacity"></span>
            <span className="relative block px-3.5 py-2 rounded-[7px] bg-[#111114] text-white transition-colors group-hover:bg-transparent flex items-center gap-2">
              <span>{t.nav.startFree}</span>
              <ArrowRight className="w-3.5 h-3.5 text-violet-300 group-hover:translate-x-0.5 transition-transform" />
            </span>
          </button>
        </div>

        {/* Mobile Toggle & Language */}
        <div className="flex items-center gap-2 md:hidden">
          {/* Language selector pill on mobile header */}
          <button
            onClick={() => {
              const nextIndex = (languages.findIndex(l => l.code === language) + 1) % languages.length;
              setLanguage(languages[nextIndex].code);
            }}
            className="px-2 py-1 rounded-md bg-zinc-800 text-xs font-medium text-zinc-300 flex items-center gap-1 border border-zinc-700"
          >
            <span>{currentLangObj.flag}</span>
            <span className="uppercase">{currentLangObj.code}</span>
          </button>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 text-zinc-400 hover:text-white focus:outline-none"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-[#111114]/98 border-b border-white/10 px-4 pt-3 pb-6 space-y-3 backdrop-blur-2xl">
          <div className="flex items-center justify-between pb-2 border-b border-white/10 text-xs text-zinc-400 font-medium">
            <span>Select Language / Idioma / Langue:</span>
            <div className="flex gap-1">
              {languages.map((l) => (
                <button
                  key={l.code}
                  onClick={() => setLanguage(l.code)}
                  className={`px-2 py-1 rounded text-xs font-medium ${
                    language === l.code ? 'bg-violet-600 text-white' : 'bg-zinc-800 text-zinc-400'
                  }`}
                >
                  {l.flag} {l.code.toUpperCase()}
                </button>
              ))}
            </div>
          </div>

          <div className="flex flex-col gap-3 pt-1">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className="text-left py-2 text-base font-medium text-zinc-300 hover:text-purple-400 border-b border-white/5"
              >
                {item.label}
              </button>
            ))}
          </div>
          <div className="pt-4 flex flex-col gap-3">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenDemoModal();
              }}
              className="w-full py-2.5 rounded-lg bg-zinc-800 text-zinc-200 text-sm font-medium text-center"
            >
              {t.nav.sandbox}
            </button>
            <button
              onClick={() => handleNavClick('pricing')}
              className="w-full py-2.5 rounded-lg bg-violet-600 hover:bg-violet-500 text-white text-sm font-semibold text-center flex items-center justify-center gap-2"
            >
              <span>{t.nav.startFree}</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </header>
  );
};

