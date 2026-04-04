import React, { useState } from 'react';
import { Bot, Check, Github, Twitter, Linkedin, MessageCircle } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export const Footer: React.FC = () => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const { t } = useLanguage();

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      setSubscribed(true);
      setEmail('');
    }
  };

  return (
    <footer className="bg-[#0C0C0F] text-zinc-400 text-xs border-t border-white/10 pt-16 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Top Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-white/5">
          
          {/* Brand & Newsletter Column */}
          <div className="lg:col-span-2 space-y-4 pr-4">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-xl bg-violet-600 flex items-center justify-center text-white font-bold">
                <Bot className="w-5 h-5" />
              </div>
              <span className="font-bold text-lg text-white tracking-tight">
                Agent<span className="text-violet-400">Pulse</span> AI
              </span>
            </div>

            <p className="text-zinc-400 leading-relaxed text-xs max-w-sm">
              {t.footer.tagline}
            </p>

            {/* Newsletter Ingest */}
            <div className="pt-2">
              <p className="text-white font-semibold mb-2">{t.footer.newsletterTitle}</p>
              {subscribed ? (
                <div className="p-2.5 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 flex items-center gap-2">
                  <Check className="w-4 h-4" />
                  <span>{t.footer.newsletterSuccess}</span>
                </div>
              ) : (
                <form onSubmit={handleSubscribe} className="flex gap-2 max-w-sm">
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder={t.footer.placeholderEmail}
                    required
                    className="flex-1 bg-[#16161C] border border-white/10 rounded-xl px-3 py-2 text-xs text-white placeholder-zinc-500 focus:outline-none focus:border-violet-500"
                  />
                  <button
                    type="submit"
                    className="bg-violet-600 hover:bg-violet-500 text-white px-3.5 py-2 rounded-xl font-semibold transition-all cursor-pointer shrink-0"
                  >
                    {t.footer.subscribeBtn}
                  </button>
                </form>
              )}
            </div>

            {/* Live System Status Badge */}
            <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-[11px] text-emerald-400 font-mono">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              <span>{t.footer.status}</span>
            </div>
          </div>


          {/* Product Links */}
          <div className="space-y-3">
            <h4 className="font-bold text-white text-xs uppercase tracking-wider">Product</h4>
            <ul className="space-y-2">
              <li><a href="#features" className="hover:text-white transition-colors">Visual Agent Canvas</a></li>
              <li><a href="#features" className="hover:text-white transition-colors">Real-time Analytics</a></li>
              <li><a href="#integrations" className="hover:text-white transition-colors">12+ Ecosystem Integrations</a></li>
              <li><a href="#calculator" className="hover:text-white transition-colors">ROI Calculator</a></li>
              <li><a href="#pricing" className="hover:text-white transition-colors">Pricing Plans</a></li>
            </ul>
          </div>

          {/* Solutions Links */}
          <div className="space-y-3">
            <h4 className="font-bold text-white text-xs uppercase tracking-wider">Solutions</h4>
            <ul className="space-y-2">
              <li><a href="#features" className="hover:text-white transition-colors">Shopify & E-commerce</a></li>
              <li><a href="#features" className="hover:text-white transition-colors">SaaS Support Operations</a></li>
              <li><a href="#features" className="hover:text-white transition-colors">Omnichannel WhatsApp</a></li>
              <li><a href="#features" className="hover:text-white transition-colors">Human Agent Co-Pilot</a></li>
              <li><a href="#features" className="hover:text-white transition-colors">Security & SOC2 Suite</a></li>
            </ul>
          </div>

          {/* Company & Legal Links */}
          <div className="space-y-3">
            <h4 className="font-bold text-white text-xs uppercase tracking-wider">Company</h4>
            <ul className="space-y-2">
              <li><a href="#" className="hover:text-white transition-colors">About AgentPulse</a></li>
              <li>
                <a href="#" className="hover:text-white transition-colors flex items-center gap-1.5">
                  <span>Careers</span>
                  <span className="px-1.5 py-0.2 rounded bg-violet-500/20 text-violet-300 text-[9px] font-bold">HIRING</span>
                </a>
              </li>
              <li><a href="#faq" className="hover:text-white transition-colors">FAQ & Support</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Terms of Service</a></li>
            </ul>
          </div>

        </div>

        {/* Bottom Social & Copyright */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-zinc-500">
          <p>© {new Date().getFullYear()} AgentPulse AI Inc. All rights reserved.</p>

          <div className="flex items-center gap-4 text-zinc-400">
            <a href="#" className="hover:text-white transition-colors" aria-label="Twitter">
              <Twitter className="w-4 h-4" />
            </a>
            <a href="#" className="hover:text-white transition-colors" aria-label="GitHub">
              <Github className="w-4 h-4" />
            </a>
            <a href="#" className="hover:text-white transition-colors" aria-label="LinkedIn">
              <Linkedin className="w-4 h-4" />
            </a>
            <a href="#" className="hover:text-white transition-colors" aria-label="Discord">
              <MessageCircle className="w-4 h-4" />
            </a>
          </div>
        </div>

      </div>
    </footer>
  );
};
