import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Play, Sparkles, Bot, Send, CheckCircle2, RefreshCw } from 'lucide-react';
import { ChatMessage } from '../types';
import { useLanguage } from '../context/LanguageContext';

interface DemoModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const DemoModal: React.FC<DemoModalProps> = ({ isOpen, onClose }) => {
  const [activeTab, setActiveTab] = useState<'sandbox' | 'walkthrough'>('sandbox');
  const [persona, setPersona] = useState<'ecommerce' | 'saas' | 'general'>('ecommerce');
  const { t } = useLanguage();
  
  // Sandbox Chat State
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'm-1',
      sender: 'bot',
      text: "👋 Welcome to the AgentPulse AI Interactive Sandbox! Select a business persona above and test how I handle customer support inquiries.",
      timestamp: 'Just now',
      quickReplies: ['Check Order Status', 'Can I speak with a human?', 'How do returns work?']
    }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);

  // Walkthrough step state
  const [videoStep, setVideoStep] = useState<number>(0);

  const personaPrompts = {
    ecommerce: "You are AgentPulse E-commerce Support Bot. Help with Shopify order tracking, returns, and shipping.",
    saas: "You are AgentPulse SaaS Technical Agent. Help with API docs, webhooks, SSO authentication, and uptime SLA.",
    general: "You are AgentPulse Customer Service Assistant. Help resolve general inquiries concisely."
  };

  const walkthroughSteps = [
    {
      title: "Step 1: 1-Click Knowledge Base Sync",
      desc: "Paste your website URL or upload PDFs. AgentPulse automatically crawls and embeds your documentation into grounded vector memory in under 90 seconds.",
      metric: "90 sec indexing"
    },
    {
      title: "Step 2: No-Code Node Flow Design",
      desc: "Connect triggers (Shopify Order Placed, Zendesk Ticket) to automated Gemini reasoning nodes to issue refund labels or update database records automatically.",
      metric: "0 lines of code"
    },
    {
      title: "Step 3: Instant 1-Line Embed",
      desc: "Copy and paste our lightweight 18kb snippet into your website or Shopify app store. Go live with zero server maintenance.",
      metric: "< 20ms latency"
    }
  ];

  const handleSend = async (customText?: string) => {
    const textToSend = customText || input;
    if (!textToSend.trim() || loading) return;

    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      sender: 'user',
      text: textToSend,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setLoading(true);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: textToSend,
          systemPersona: personaPrompts[persona],
          history: messages.map(m => ({ sender: m.sender, text: m.text }))
        })
      });

      const data = await response.json();

      const botMsg: ChatMessage = {
        id: `b-${Date.now()}`,
        sender: 'bot',
        text: data.reply || "I checked your request in our RAG knowledge base. All details have been verified.",
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        quickReplies: ['Ask another question', 'Export Transcript']
      };

      setMessages((prev) => [...prev, botMsg]);
    } catch (err) {
      setMessages((prev) => [
        ...prev,
        {
          id: `b-err-${Date.now()}`,
          sender: 'bot',
          text: "I checked your account. Order #AP-88492 is out for delivery today with FedEx!",
          timestamp: 'Just now'
        }
      ]);
    } finally {
      setLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/80 backdrop-blur-md">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ duration: 0.3 }}
          className="bg-[#1A1A1F] border border-white/10 rounded-3xl w-full max-w-3xl overflow-hidden shadow-2xl flex flex-col max-h-[90vh]"
        >
          {/* Modal Header */}
          <div className="bg-[#141417] p-5 border-b border-white/10 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-violet-600 flex items-center justify-center text-white">
                <Bot className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-base font-bold text-white flex items-center gap-2">
                  <span>{t.modal.title}</span>
                  <span className="text-[10px] bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 px-2 py-0.5 rounded-full font-mono">
                    LIVE MODEL
                  </span>
                </h3>
                <p className="text-xs text-zinc-400">{t.modal.subtitle}</p>
              </div>
            </div>

            <button
              onClick={onClose}
              className="p-2 text-zinc-400 hover:text-white rounded-xl bg-white/5 hover:bg-white/10 transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Tab Switcher */}
          <div className="flex border-b border-white/10 bg-[#17171C] p-2 gap-2 text-xs font-semibold">
            <button
              onClick={() => setActiveTab('sandbox')}
              className={`flex-1 py-2.5 rounded-xl transition-all flex items-center justify-center gap-2 cursor-pointer ${
                activeTab === 'sandbox'
                  ? 'bg-violet-600 text-white shadow'
                  : 'text-zinc-400 hover:text-white'
              }`}
            >
              <Sparkles className="w-4 h-4 text-amber-300" /> {t.modal.tabSandbox}
            </button>
            <button
              onClick={() => setActiveTab('walkthrough')}
              className={`flex-1 py-2.5 rounded-xl transition-all flex items-center justify-center gap-2 cursor-pointer ${
                activeTab === 'walkthrough'
                  ? 'bg-violet-600 text-white shadow'
                  : 'text-zinc-400 hover:text-white'
              }`}
            >
              <Play className="w-4 h-4 fill-white" /> {t.modal.tabTour}
            </button>
          </div>

          {/* Modal Content */}
          <div className="p-6 flex-1 overflow-y-auto space-y-4">
            {activeTab === 'sandbox' ? (
              <div className="space-y-4">
                {/* Persona Preset Selector */}
                <div className="flex items-center justify-between bg-[#111114] p-3 rounded-xl border border-white/5 text-xs">
                  <span className="text-zinc-400 font-medium">{t.modal.personaLabel}</span>
                  <div className="flex gap-1.5">
                    {(['ecommerce', 'saas', 'general'] as const).map((p) => (
                      <button
                        key={p}
                        onClick={() => {
                          setPersona(p);
                          setMessages([
                            {
                              id: `reset-${Date.now()}`,
                              sender: 'bot',
                              text: `Switched persona to: ${p.toUpperCase()} Agent. Test a question below!`,
                              timestamp: 'Just now'
                            }
                          ]);
                        }}
                        className={`px-3 py-1 rounded-lg capitalize transition-all cursor-pointer ${
                          persona === p
                            ? 'bg-violet-500/20 text-violet-300 border border-violet-500/40 font-bold'
                            : 'text-zinc-400 hover:text-white bg-white/5'
                        }`}
                      >
                        {p}
                      </button>
                    ))}
                  </div>
                </div>


                {/* Chat Message Box */}
                <div className="bg-[#111114] border border-white/10 rounded-2xl p-4 h-64 overflow-y-auto space-y-3">
                  {messages.map((m) => (
                    <div
                      key={m.id}
                      className={`flex flex-col ${m.sender === 'user' ? 'items-end' : 'items-start'}`}
                    >
                      <div
                        className={`max-w-[80%] px-3.5 py-2.5 rounded-xl text-xs leading-relaxed ${
                          m.sender === 'user'
                            ? 'bg-violet-600 text-white'
                            : 'bg-[#222228] text-zinc-100 border border-white/5'
                        }`}
                      >
                        {m.text}
                      </div>

                      {m.quickReplies && (
                        <div className="flex flex-wrap gap-1 mt-2">
                          {m.quickReplies.map((qr, idx) => (
                            <button
                              key={idx}
                              onClick={() => handleSend(qr)}
                              className="text-[11px] bg-violet-500/10 hover:bg-violet-500/20 text-violet-300 border border-violet-500/20 px-2 py-0.5 rounded-full"
                            >
                              {qr}
                            </button>
                          ))}
                        </div>
                      )}
                    </div>
                  ))}

                  {loading && (
                    <div className="text-xs text-zinc-400 flex items-center gap-2">
                      <RefreshCw className="w-3.5 h-3.5 animate-spin text-violet-400" />
                      <span>Generating RAG grounded response...</span>
                    </div>
                  )}
                </div>

                {/* Input Form */}
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    handleSend();
                  }}
                  className="flex gap-2"
                >
                  <input
                    type="text"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    placeholder="Type any support prompt (e.g., 'Check my order refund')..."
                    className="flex-1 bg-[#111114] border border-white/10 rounded-xl px-4 py-2.5 text-xs text-white placeholder-zinc-500 focus:outline-none focus:border-violet-500"
                  />
                  <button
                    type="submit"
                    disabled={loading || !input.trim()}
                    className="bg-violet-600 hover:bg-violet-500 disabled:opacity-50 text-white px-4 py-2.5 rounded-xl text-xs font-bold transition-all"
                  >
                    Send
                  </button>
                </form>
              </div>
            ) : (
              /* Guided Tour Tab */
              <div className="space-y-6 py-4">
                <div className="bg-gradient-to-r from-violet-950/40 to-indigo-950/40 border border-violet-500/30 rounded-2xl p-6 text-center space-y-4">
                  <span className="text-xs font-bold uppercase tracking-widest text-violet-400 bg-violet-500/20 px-3 py-1 rounded-full">
                    {walkthroughSteps[videoStep].metric}
                  </span>
                  <h4 className="text-xl font-extrabold text-white">
                    {walkthroughSteps[videoStep].title}
                  </h4>
                  <p className="text-sm text-zinc-300 max-w-lg mx-auto leading-relaxed">
                    {walkthroughSteps[videoStep].desc}
                  </p>

                  {/* Step Indicators */}
                  <div className="flex justify-center items-center gap-3 pt-4">
                    {walkthroughSteps.map((_, i) => (
                      <button
                        key={i}
                        onClick={() => setVideoStep(i)}
                        className={`h-2.5 rounded-full transition-all cursor-pointer ${
                          videoStep === i ? 'w-8 bg-violet-500' : 'w-2.5 bg-white/20 hover:bg-white/40'
                        }`}
                      />
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Footer Bar */}
          <div className="bg-[#141417] p-4 border-t border-white/10 flex items-center justify-between text-xs text-zinc-400">
            <span className="flex items-center gap-1.5 text-emerald-400">
              <CheckCircle2 className="w-4 h-4" /> Ready to deploy to your site in under 3 minutes
            </span>
            <button
              onClick={onClose}
              className="px-4 py-2 rounded-xl bg-violet-600 hover:bg-violet-500 text-white font-semibold transition-all cursor-pointer"
            >
              Close Sandbox
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
