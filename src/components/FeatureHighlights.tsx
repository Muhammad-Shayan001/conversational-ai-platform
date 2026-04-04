import React, { useState } from 'react';
import { motion } from 'motion/react';
import {
  GitFork,
  CheckCircle2,
  BarChart2,
  TrendingUp,
  Smartphone,
  MessageSquare,
  Slack,
  Globe,
  Cpu
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export const FeatureHighlights: React.FC = () => {
  const [activeChannelTab, setActiveChannelTab] = useState<'web' | 'whatsapp' | 'slack'>('web');
  const { t } = useLanguage();

  return (
    <section id="features" className="py-24 bg-[#111114] text-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-28">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto">
          <span className="text-xs font-bold uppercase tracking-widest text-violet-400 bg-violet-500/10 border border-violet-500/20 px-3 py-1 rounded-full">
            {t.features.badge}
          </span>
          <h2 className="mt-4 text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight">
            {t.features.title}
          </h2>
          <p className="mt-4 text-base sm:text-lg text-zinc-400">
            {t.features.subtitle}
          </p>
        </div>

        {/* Feature Row 1: No-Code Flow Builder */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-6 space-y-6"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-violet-500/10 text-violet-300 text-xs font-semibold tracking-wider border border-violet-500/20">
              <GitFork className="w-3.5 h-3.5" /> {t.features.flowBuilder.badge}
            </div>
            <h3 className="text-2xl sm:text-3xl font-extrabold text-white">
              {t.features.flowBuilder.title}{' '}
              <span className="text-violet-400">{t.features.flowBuilder.titleHighlight}</span>
            </h3>
            <p className="text-zinc-400 leading-relaxed text-base">
              {t.features.flowBuilder.desc}
            </p>
            <ul className="space-y-3 pt-2">
              {t.features.flowBuilder.bullets.map((bullet, i) => (
                <li key={i} className="flex items-start gap-3 text-sm text-zinc-300">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <span>{bullet}</span>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Builder Visual Mockup */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-6 bg-[#1A1A1F] border border-white/10 rounded-2xl p-6 shadow-2xl relative group overflow-hidden"
          >
            <div className="flex items-center justify-between pb-4 mb-4 border-b border-white/10 text-xs text-zinc-400">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-red-500/80"></div>
                <div className="w-3 h-3 rounded-full bg-yellow-500/80"></div>
                <div className="w-3 h-3 rounded-full bg-green-500/80"></div>
                <span className="ml-2 font-mono text-zinc-400">Canvas / Order-Return-Flow.agent</span>
              </div>
              <span className="px-2 py-0.5 rounded bg-violet-500/20 text-violet-300 text-[10px] font-mono">
                STATUS: ACTIVE
              </span>
            </div>

            {/* Mock Node Flow */}
            <div className="space-y-4 py-2">
              {/* Trigger Node */}
              <div className="bg-[#24242D] border border-violet-500/40 rounded-xl p-3.5 flex items-center justify-between shadow-md">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-violet-600/30 text-violet-300 flex items-center justify-center font-bold text-xs">
                    ⚡
                  </div>
                  <div>
                    <div className="text-xs font-bold text-white">Trigger: Customer Message Ingest</div>
                    <div className="text-[11px] text-zinc-400">Intent matched: "Return Item" or "Refund"</div>
                  </div>
                </div>
                <span className="text-[10px] text-emerald-400 font-mono">100% Executed</span>
              </div>

              {/* Connecting Line */}
              <div className="w-0.5 h-6 bg-violet-500/50 mx-auto"></div>

              {/* Condition Node */}
              <div className="bg-[#24242D] border border-blue-500/40 rounded-xl p-3.5 flex items-center justify-between shadow-md">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-blue-600/30 text-blue-300 flex items-center justify-center font-bold text-xs">
                    🔍
                  </div>
                  <div>
                    <div className="text-xs font-bold text-white">Webhook: Query Shopify Order API</div>
                    <div className="text-[11px] text-zinc-400">Check purchase date &lt; 30 days</div>
                  </div>
                </div>
                <span className="text-[10px] text-blue-400 font-mono">24ms Latency</span>
              </div>

              {/* Connecting Line */}
              <div className="w-0.5 h-6 bg-violet-500/50 mx-auto"></div>

              {/* AI Action Node */}
              <div className="bg-gradient-to-r from-violet-950/60 to-purple-950/60 border border-violet-500 rounded-xl p-3.5 flex items-center justify-between shadow-lg">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-violet-600 to-purple-500 text-white flex items-center justify-center">
                    <Cpu className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-xs font-bold text-white flex items-center gap-1.5">
                      <span>Gemini 2.5 Flash Reasoning</span>
                      <span className="text-[9px] bg-amber-500/20 text-amber-300 px-1 rounded">RAG Grounded</span>
                    </div>
                    <div className="text-[11px] text-purple-200">Issue prepaid shipping label & confirmation PDF</div>
                  </div>
                </div>
                <span className="text-[10px] text-emerald-300 font-semibold bg-emerald-500/20 px-2 py-0.5 rounded">
                  Resolved Auto
                </span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Feature Row 2: Analytics & Insights */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Analytics Visual Mockup (Left on large screens) */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-6 bg-[#1A1A1F] border border-white/10 rounded-2xl p-6 shadow-2xl order-2 lg:order-1"
          >
            <div className="flex items-center justify-between pb-4 mb-4 border-b border-white/10">
              <div className="flex items-center gap-2">
                <BarChart2 className="w-4 h-4 text-violet-400" />
                <span className="text-xs font-bold text-white uppercase tracking-wider">Live Performance Command</span>
              </div>
              <span className="text-xs text-zinc-400 font-mono">Last 30 Days</span>
            </div>

            {/* Dashboard Cards Grid */}
            <div className="grid grid-cols-2 gap-3 mb-4">
              <div className="bg-[#24242D] border border-white/5 rounded-xl p-3.5">
                <div className="text-[11px] text-zinc-400">{t.features.analytics.resRate}</div>
                <div className="text-2xl font-extrabold text-emerald-400 mt-1">84.2%</div>
                <div className="text-[10px] text-emerald-500 flex items-center gap-1 mt-1">
                  <TrendingUp className="w-3 h-3" /> +6.4% from last week
                </div>
              </div>

              <div className="bg-[#24242D] border border-white/5 rounded-xl p-3.5">
                <div className="text-[11px] text-zinc-400">{t.features.analytics.avgTime}</div>
                <div className="text-2xl font-extrabold text-violet-400 mt-1">1.18s</div>
                <div className="text-[10px] text-violet-300 mt-1">vs 18 min human avg</div>
              </div>
            </div>

            {/* Sentiment Breakdown */}
            <div className="bg-[#24242D] border border-white/5 rounded-xl p-4 space-y-3">
              <div className="flex items-center justify-between text-xs font-semibold text-zinc-200">
                <span>{t.features.analytics.sentimentTitle}</span>
                <span className="text-emerald-400">92% Positive / Neutral</span>
              </div>

              <div className="space-y-2">
                <div>
                  <div className="flex justify-between text-[11px] text-zinc-400 mb-1">
                    <span>{t.features.analytics.pos}</span>
                    <span className="text-white font-mono">89%</span>
                  </div>
                  <div className="w-full bg-zinc-800 h-2 rounded-full overflow-hidden">
                    <div className="bg-emerald-500 h-full w-[89%] rounded-full"></div>
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-[11px] text-zinc-400 mb-1">
                    <span>{t.features.analytics.neu}</span>
                    <span className="text-white font-mono">9%</span>
                  </div>
                  <div className="w-full bg-zinc-800 h-2 rounded-full overflow-hidden">
                    <div className="bg-violet-500 h-full w-[9%] rounded-full"></div>
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-[11px] text-zinc-400 mb-1">
                    <span>{t.features.analytics.esc}</span>
                    <span className="text-white font-mono">2%</span>
                  </div>
                  <div className="w-full bg-zinc-800 h-2 rounded-full overflow-hidden">
                    <div className="bg-amber-500 h-full w-[2%] rounded-full"></div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-6 space-y-6 order-1 lg:order-2"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-emerald-500/10 text-emerald-300 text-xs font-semibold tracking-wider border border-emerald-500/20">
              <BarChart2 className="w-3.5 h-3.5" /> {t.features.analytics.badge}
            </div>
            <h3 className="text-2xl sm:text-3xl font-extrabold text-white">
              {t.features.analytics.title}{' '}
              <span className="text-emerald-400">{t.features.analytics.titleHighlight}</span>
            </h3>
            <p className="text-zinc-400 leading-relaxed text-base">
              {t.features.analytics.desc}
            </p>
            <ul className="space-y-3 pt-2">
              {t.features.analytics.bullets.map((bullet, i) => (
                <li key={i} className="flex items-start gap-3 text-sm text-zinc-300">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <span>{bullet}</span>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>

        {/* Feature Row 3: Omnichannel Multi-Deploy */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-6 space-y-6"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-indigo-500/10 text-indigo-300 text-xs font-semibold tracking-wider border border-indigo-500/20">
              <Smartphone className="w-3.5 h-3.5" /> {t.features.omnichannel.badge}
            </div>
            <h3 className="text-2xl sm:text-3xl font-extrabold text-white">
              {t.features.omnichannel.title}{' '}
              <span className="text-indigo-400">{t.features.omnichannel.titleHighlight}</span>
            </h3>
            <p className="text-zinc-400 leading-relaxed text-base">
              {t.features.omnichannel.desc}
            </p>
            <ul className="space-y-3 pt-2">
              {t.features.omnichannel.bullets.map((bullet, i) => (
                <li key={i} className="flex items-start gap-3 text-sm text-zinc-300">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <span>{bullet}</span>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Interactive Channel Tab Preview (Right) */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-6 bg-[#1A1A1F] border border-white/10 rounded-2xl p-6 shadow-2xl"
          >
            {/* Channel Tabs */}
            <div className="flex items-center gap-2 p-1.5 bg-[#141417] rounded-xl border border-white/5 mb-6">
              <button
                onClick={() => setActiveChannelTab('web')}
                className={`flex-1 py-2 text-xs font-semibold rounded-lg transition-all flex items-center justify-center gap-2 cursor-pointer ${
                  activeChannelTab === 'web'
                    ? 'bg-violet-600 text-white shadow'
                    : 'text-zinc-400 hover:text-white'
                }`}
              >
                <Globe className="w-3.5 h-3.5" /> {t.features.omnichannel.webTab}
              </button>
              <button
                onClick={() => setActiveChannelTab('whatsapp')}
                className={`flex-1 py-2 text-xs font-semibold rounded-lg transition-all flex items-center justify-center gap-2 cursor-pointer ${
                  activeChannelTab === 'whatsapp'
                    ? 'bg-emerald-600 text-white shadow'
                    : 'text-zinc-400 hover:text-white'
                }`}
              >
                <MessageSquare className="w-3.5 h-3.5" /> {t.features.omnichannel.waTab}
              </button>
              <button
                onClick={() => setActiveChannelTab('slack')}
                className={`flex-1 py-2 text-xs font-semibold rounded-lg transition-all flex items-center justify-center gap-2 cursor-pointer ${
                  activeChannelTab === 'slack'
                    ? 'bg-purple-600 text-white shadow'
                    : 'text-zinc-400 hover:text-white'
                }`}
              >
                <Slack className="w-3.5 h-3.5" /> {t.features.omnichannel.slackTab}
              </button>
            </div>

            {/* Mock Display Frame based on Tab */}
            <div className="bg-[#111114] border border-white/10 rounded-xl p-5 min-h-[220px] flex flex-col justify-between">
              {activeChannelTab === 'web' && (
                <div className="space-y-3">
                  <div className="flex items-center justify-between text-xs text-zinc-400 border-b border-white/5 pb-2">
                    <span className="font-semibold text-white">Embed Code / Web Widget</span>
                    <span className="text-violet-400 font-mono text-[10px]">&lt;script src="agentpulse.js"&gt;</span>
                  </div>
                  <div className="bg-[#1C1C24] p-3 rounded-xl border border-white/5 text-xs text-zinc-300">
                    <p className="font-bold text-violet-300">AgentPulse Web Widget</p>
                    <p className="text-[11px] text-zinc-400 mt-1">Loads synchronously in 20ms with custom CSS theme support.</p>
                  </div>
                </div>
              )}

              {activeChannelTab === 'whatsapp' && (
                <div className="space-y-3">
                  <div className="flex items-center gap-2 text-xs text-emerald-400 border-b border-white/5 pb-2">
                    <MessageSquare className="w-4 h-4" />
                    <span className="font-semibold text-white">WhatsApp Business API Verified</span>
                  </div>
                  <div className="bg-[#0B141A] p-3 rounded-xl border border-emerald-500/20 text-xs text-emerald-100">
                    <p className="font-semibold">AgentPulse Bot (+1 800-555-PULSE)</p>
                    <p className="text-[11px] text-emerald-300/80 mt-1">Handles text, media, interactive list messages & buttons natively.</p>
                  </div>
                </div>
              )}

              {activeChannelTab === 'slack' && (
                <div className="space-y-3">
                  <div className="flex items-center gap-2 text-xs text-purple-400 border-b border-white/5 pb-2">
                    <Slack className="w-4 h-4" />
                    <span className="font-semibold text-white">Slack Workspace Integration</span>
                  </div>
                  <div className="bg-[#1D1C1D] p-3 rounded-xl border border-purple-500/20 text-xs text-zinc-200">
                    <p className="font-bold text-purple-300">@AgentPulse Co-Pilot</p>
                    <p className="text-[11px] text-zinc-400 mt-1">Drafts instant reply suggestions for human agents in #support-queue.</p>
                  </div>
                </div>
              )}

              <div className="pt-3 border-t border-white/5 flex items-center justify-between text-[11px] text-zinc-500">
                <span>Synchronized Cross-Channel History</span>
                <span className="text-emerald-400 font-mono">1-Click Auto Deploy</span>
              </div>
            </div>
          </motion.div>
        </div>

      </div>
    </section>
  );
};

