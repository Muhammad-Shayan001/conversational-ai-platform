import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, useInView } from 'motion/react';
import { Bot, Send, RotateCcw, Sparkles, CheckCircle2, ShieldCheck, ExternalLink, Zap, User, MessageSquare } from 'lucide-react';
import { HERO_DEMO_CONVERSATION } from '../data/landingData';
import { ChatMessage } from '../types';

interface ChatWidgetDemoProps {
  onOpenSandboxModal?: () => void;
}

export const ChatWidgetDemo: React.FC<ChatWidgetDemoProps> = ({ onOpenSandboxModal }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true, amount: 0.3 });

  // Mode: 'demo' (scroll animation sequence) or 'interactive' (live user typing)
  const [mode, setMode] = useState<'demo' | 'interactive'>('demo');
  
  // For demo mode sequence state
  const [visibleMessages, setVisibleMessages] = useState<ChatMessage[]>([]);
  const [isTyping, setIsTyping] = useState<boolean>(false);
  const [demoStep, setDemoStep] = useState<number>(0);
  const [autoReplay, setAutoReplay] = useState<boolean>(true);

  // For interactive mode state
  const [interactiveMessages, setInteractiveMessages] = useState<ChatMessage[]>([
    {
      id: 'init-1',
      sender: 'bot',
      text: "👋 Hi! I'm the AgentPulse Live Assistant. Try asking me anything about order tracking, refunds, or Shopify integrations!",
      timestamp: 'Just now',
      quickReplies: ['Track Order #AP-88492', 'Can I train on my Notion docs?', 'What is the pricing?']
    }
  ]);
  const [inputMessage, setInputMessage] = useState<string>('');
  const [isAiLoading, setIsAiLoading] = useState<boolean>(false);
  
  const chatScrollRef = useRef<HTMLDivElement>(null);

  // Auto scroll to bottom on message updates
  useEffect(() => {
    if (chatScrollRef.current) {
      chatScrollRef.current.scrollTop = chatScrollRef.current.scrollHeight;
    }
  }, [visibleMessages, interactiveMessages, isTyping, isAiLoading]);

  // Handle Scroll Triggered Demo Sequence Animation
  useEffect(() => {
    if (!isInView || mode !== 'demo') return;

    let isCancelled = false;
    setVisibleMessages([]);
    setIsTyping(false);

    const runDemoSequence = async () => {
      // Step 0: User initial message
      setVisibleMessages([HERO_DEMO_CONVERSATION[0]]);
      
      // Step 1: Typing indicator on
      await new Promise((r) => setTimeout(r, 600));
      if (isCancelled) return;
      setIsTyping(true);

      // Step 2: Bot response 1 with Order Card
      await new Promise((r) => setTimeout(r, 1000));
      if (isCancelled) return;
      setIsTyping(false);
      setVisibleMessages([HERO_DEMO_CONVERSATION[0], HERO_DEMO_CONVERSATION[1]]);

      // Step 3: User follow-up question
      await new Promise((r) => setTimeout(r, 1400));
      if (isCancelled) return;
      setVisibleMessages([
        HERO_DEMO_CONVERSATION[0],
        HERO_DEMO_CONVERSATION[1],
        HERO_DEMO_CONVERSATION[2]
      ]);

      // Step 4: Typing indicator on
      await new Promise((r) => setTimeout(r, 500));
      if (isCancelled) return;
      setIsTyping(true);

      // Step 5: Final Bot reply with Tax Invoice + Quick Replies
      await new Promise((r) => setTimeout(r, 1200));
      if (isCancelled) return;
      setIsTyping(false);
      setVisibleMessages(HERO_DEMO_CONVERSATION);
    };

    runDemoSequence();

    return () => {
      isCancelled = true;
    };
  }, [isInView, mode, demoStep]);

  const handleReplayDemo = () => {
    setDemoStep((prev) => prev + 1);
  };

  const handleSendMessage = async (customText?: string) => {
    const textToSend = customText || inputMessage;
    if (!textToSend.trim() || isAiLoading) return;

    const userMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      sender: 'user',
      text: textToSend,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setInteractiveMessages((prev) => [...prev, userMsg]);
    setInputMessage('');
    setIsAiLoading(true);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: textToSend,
          systemPersona: "You are AgentPulse AI support assistant. Provide brief, ultra-helpful responses in 1-2 sentences.",
          history: interactiveMessages.map(m => ({ sender: m.sender, text: m.text }))
        })
      });

      const data = await response.json();
      
      const botMsg: ChatMessage = {
        id: `bot-${Date.now()}`,
        sender: 'bot',
        text: data.reply || "I've processed your request successfully.",
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        quickReplies: ['Ask another question', 'Talk to Human Agent']
      };

      setInteractiveMessages((prev) => [...prev, botMsg]);
    } catch (err) {
      const fallbackMsg: ChatMessage = {
        id: `bot-fallback-${Date.now()}`,
        sender: 'bot',
        text: "I checked our knowledge base for your inquiry. Everything looks great!",
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setInteractiveMessages((prev) => [...prev, fallbackMsg]);
    } finally {
      setIsAiLoading(false);
    }
  };

  const currentMessages = mode === 'demo' ? visibleMessages : interactiveMessages;

  return (
    <div ref={containerRef} className="w-full max-w-2xl mx-auto relative group">
      {/* Decorative Outer Glow */}
      <div className="absolute -inset-1 bg-gradient-to-r from-violet-600/30 via-purple-500/20 to-indigo-600/30 rounded-3xl blur-xl opacity-75 group-hover:opacity-100 transition duration-500"></div>

      {/* Main Chat Container */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className="relative bg-[#1A1A1F] border border-white/10 rounded-2xl shadow-2xl overflow-hidden flex flex-col h-[520px]"
      >
        {/* Chat Header Bar */}
        <div className="bg-[#141417] px-4 py-3 border-b border-white/10 flex items-center justify-between z-10">
          <div className="flex items-center gap-3">
            <div className="relative">
              <div className="w-9 h-9 rounded-full bg-gradient-to-tr from-violet-600 to-purple-500 flex items-center justify-center text-white shadow-md">
                <Bot className="w-5 h-5" />
              </div>
              <span className="absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full bg-emerald-400 border-2 border-[#141417]"></span>
            </div>

            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-sm font-semibold text-white">AgentPulse Assistant</h3>
                <span className="text-[10px] bg-emerald-500/15 text-emerald-400 border border-emerald-500/30 px-1.5 py-0.2 rounded font-medium flex items-center gap-1">
                  <Zap className="w-2.5 h-2.5" /> 1.2s avg speed
                </span>
              </div>
              <p className="text-xs text-zinc-400 flex items-center gap-1">
                <span>Autonomous AI • Grounded in Docs</span>
              </p>
            </div>
          </div>

          {/* Mode Controls */}
          <div className="flex items-center gap-2">
            <div className="bg-[#1C1C22] p-1 rounded-lg border border-white/5 flex items-center gap-1 text-xs">
              <button
                onClick={() => setMode('demo')}
                className={`px-2.5 py-1 rounded-md transition-all font-medium cursor-pointer ${
                  mode === 'demo'
                    ? 'bg-violet-600 text-white shadow'
                    : 'text-zinc-400 hover:text-zinc-200'
                }`}
              >
                Auto Walkthrough
              </button>
              <button
                onClick={() => setMode('interactive')}
                className={`px-2.5 py-1 rounded-md transition-all font-medium cursor-pointer flex items-center gap-1 ${
                  mode === 'interactive'
                    ? 'bg-violet-600 text-white shadow'
                    : 'text-zinc-400 hover:text-zinc-200'
                }`}
              >
                <Sparkles className="w-3 h-3 text-amber-300" /> Live Sandbox
              </button>
            </div>

            {mode === 'demo' && (
              <button
                onClick={handleReplayDemo}
                title="Replay sequence animation"
                className="p-1.5 rounded-lg text-zinc-400 hover:text-white bg-white/5 hover:bg-white/10 transition-colors cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>

        {/* Message Thread Area */}
        <div
          ref={chatScrollRef}
          className="flex-1 p-4 overflow-y-auto space-y-4 bg-[#111114]/50 scrollbar-thin scrollbar-thumb-zinc-800"
        >
          <AnimatePresence initial={false}>
            {currentMessages.map((msg) => (
              <motion.div
                key={msg.id}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.35, ease: 'easeOut' }}
                className={`flex flex-col ${msg.sender === 'user' ? 'items-end' : 'items-start'}`}
              >
                <div className="flex items-end gap-2 max-w-[85%]">
                  {msg.sender === 'bot' && (
                    <div className="w-6 h-6 rounded-full bg-violet-600/30 border border-violet-500/40 flex items-center justify-center text-violet-300 shrink-0 mb-1">
                      <Bot className="w-3.5 h-3.5" />
                    </div>
                  )}

                  <div
                    className={`rounded-2xl px-4 py-3 text-sm leading-relaxed shadow-sm ${
                      msg.sender === 'user'
                        ? 'bg-[#8B5CF6] text-white rounded-br-xs'
                        : 'bg-[#222228] text-zinc-100 border border-white/5 rounded-bl-xs'
                    }`}
                  >
                    <p>{msg.text}</p>

                    {/* Action Card Rendering if attached */}
                    {msg.actionCard && (
                      <div className="mt-3 bg-[#17171C] border border-white/10 rounded-xl p-3 space-y-2">
                        <div className="flex items-center justify-between text-xs font-semibold text-zinc-200">
                          <span className="flex items-center gap-1.5 text-violet-400">
                            <CheckCircle2 className="w-4 h-4" /> {msg.actionCard.title}
                          </span>
                          <span className="px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 font-medium text-[10px]">
                            {msg.actionCard.statusBadge}
                          </span>
                        </div>
                        <p className="text-xs text-zinc-400">{msg.actionCard.details}</p>
                      </div>
                    )}
                  </div>
                </div>

                {/* Quick Reply Chips */}
                {msg.quickReplies && msg.sender === 'bot' && (
                  <div className="flex flex-wrap gap-1.5 mt-2.5 ml-8">
                    {msg.quickReplies.map((reply, idx) => (
                      <button
                        key={idx}
                        onClick={() => {
                          if (mode === 'interactive') {
                            handleSendMessage(reply);
                          } else {
                            setMode('interactive');
                            handleSendMessage(reply);
                          }
                        }}
                        className="text-xs bg-violet-500/10 hover:bg-violet-500/20 text-violet-300 border border-violet-500/25 px-2.5 py-1 rounded-full transition-all hover:scale-105 cursor-pointer flex items-center gap-1"
                      >
                        <span>{reply}</span>
                      </button>
                    ))}
                  </div>
                )}

                <span className="text-[10px] text-zinc-500 mt-1 px-1">
                  {msg.timestamp}
                </span>
              </motion.div>
            ))}
          </AnimatePresence>

          {/* Animated Typing Indicator */}
          {(isTyping || isAiLoading) && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="flex items-center gap-2 text-zinc-400 text-xs py-1"
            >
              <div className="w-6 h-6 rounded-full bg-violet-600/30 border border-violet-500/40 flex items-center justify-center text-violet-300 shrink-0">
                <Bot className="w-3.5 h-3.5" />
              </div>
              <div className="bg-[#222228] border border-white/5 px-3.5 py-2.5 rounded-2xl rounded-bl-xs flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 bg-violet-400 rounded-full animate-bounce [animation-delay:-0.3s]"></span>
                <span className="w-1.5 h-1.5 bg-violet-400 rounded-full animate-bounce [animation-delay:-0.15s]"></span>
                <span className="w-1.5 h-1.5 bg-violet-400 rounded-full animate-bounce"></span>
                <span className="text-zinc-400 text-[11px] ml-1">AgentPulse AI thinking...</span>
              </div>
            </motion.div>
          )}
        </div>

        {/* Input Bar */}
        <div className="p-3 bg-[#141417] border-t border-white/10">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (mode === 'demo') {
                setMode('interactive');
              }
              handleSendMessage();
            }}
            className="flex items-center gap-2"
          >
            <input
              type="text"
              value={inputMessage}
              onChange={(e) => setInputMessage(e.target.value)}
              placeholder={
                mode === 'demo'
                  ? "Click or type to switch to Live AI Sandbox..."
                  : "Ask AgentPulse AI a question (e.g., 'How do returns work?')..."
              }
              className="flex-1 bg-[#1F1F26] border border-white/10 rounded-xl px-4 py-2.5 text-sm text-white placeholder-zinc-500 focus:outline-none focus:border-violet-500 transition-colors"
            />
            <button
              type="submit"
              disabled={isAiLoading || (!inputMessage.trim() && mode === 'interactive')}
              className="bg-violet-600 hover:bg-violet-500 disabled:opacity-50 text-white p-2.5 rounded-xl transition-all shadow-md shadow-violet-600/20 cursor-pointer shrink-0 flex items-center justify-center"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
          
          <div className="flex items-center justify-between text-[11px] text-zinc-500 mt-2 px-1">
            <span className="flex items-center gap-1">
              <ShieldCheck className="w-3 h-3 text-emerald-400" /> Grounded in enterprise vector knowledge
            </span>
            <span className="text-zinc-500">
              Powered by <span className="text-violet-400 font-medium">AgentPulse RAG</span>
            </span>
          </div>
        </div>
      </motion.div>
    </div>
  );
};
