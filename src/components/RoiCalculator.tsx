import React, { useState } from 'react';
import { Calculator, TrendingUp, ArrowRight } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

interface RoiCalculatorProps {
  onScrollToPricing: () => void;
}

export const RoiCalculator: React.FC<RoiCalculatorProps> = ({ onScrollToPricing }) => {
  const [monthlyTickets, setMonthlyTickets] = useState<number>(5000);
  const [costPerTicket, setCostPerTicket] = useState<number>(6);
  const [automationRate, setAutomationRate] = useState<number>(82);

  const { t } = useLanguage();

  // Calculations
  const automatedTickets = Math.round((monthlyTickets * automationRate) / 100);
  const monthlySavings = Math.round(automatedTickets * costPerTicket * 0.85); // 85% net savings after software cost
  const annualSavings = monthlySavings * 12;
  const hoursSaved = Math.round((automatedTickets * 12) / 60); // 12 mins per ticket avg

  return (
    <section id="calculator" className="py-20 bg-[#F4F4F5] text-zinc-900 border-t border-b border-zinc-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="text-xs font-bold uppercase tracking-widest text-violet-600 bg-violet-100 px-3 py-1 rounded-full flex items-center gap-1 w-fit mx-auto">
            <Calculator className="w-3.5 h-3.5" /> {t.calculator.badge}
          </span>
          <h2 className="mt-4 text-3xl sm:text-4xl font-extrabold text-zinc-900 tracking-tight">
            {t.calculator.title}
          </h2>
          <p className="mt-3 text-base text-zinc-600">
            {t.calculator.subtitle}
          </p>
        </div>

        <div className="bg-white border border-black/5 rounded-3xl shadow-xl p-6 sm:p-10 max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          {/* Controls Column */}
          <div className="lg:col-span-7 space-y-6">
            
            {/* Slider 1: Monthly Tickets */}
            <div className="space-y-2">
              <div className="flex justify-between items-center text-sm font-bold text-zinc-800">
                <label>{t.calculator.labelChats}</label>
                <span className="font-mono text-violet-600 bg-violet-50 px-2.5 py-1 rounded-md text-sm">
                  {monthlyTickets.toLocaleString()} / mo
                </span>
              </div>
              <input
                type="range"
                min="500"
                max="30000"
                step="500"
                value={monthlyTickets}
                onChange={(e) => setMonthlyTickets(Number(e.target.value))}
                className="w-full accent-violet-600 h-2 bg-zinc-200 rounded-lg cursor-pointer"
              />
              <div className="flex justify-between text-[11px] text-zinc-400">
                <span>500</span>
                <span>15,000</span>
                <span>30,000+</span>
              </div>
            </div>

            {/* Slider 2: Cost Per Ticket */}
            <div className="space-y-2">
              <div className="flex justify-between items-center text-sm font-bold text-zinc-800">
                <label>{t.calculator.labelCost}</label>
                <span className="font-mono text-violet-600 bg-violet-50 px-2.5 py-1 rounded-md text-sm">
                  ${costPerTicket}.00
                </span>
              </div>
              <input
                type="range"
                min="2"
                max="15"
                step="1"
                value={costPerTicket}
                onChange={(e) => setCostPerTicket(Number(e.target.value))}
                className="w-full accent-violet-600 h-2 bg-zinc-200 rounded-lg cursor-pointer"
              />
              <div className="flex justify-between text-[11px] text-zinc-400">
                <span>$2 (FAQ)</span>
                <span>$8 (Standard)</span>
                <span>$15+ (L2 Tech)</span>
              </div>
            </div>

            {/* Slider 3: Target Automation */}
            <div className="space-y-2">
              <div className="flex justify-between items-center text-sm font-bold text-zinc-800">
                <label>{t.calculator.labelAuto}</label>
                <span className="font-mono text-emerald-600 bg-emerald-50 px-2.5 py-1 rounded-md text-sm font-bold">
                  {automationRate}%
                </span>
              </div>
              <input
                type="range"
                min="50"
                max="95"
                step="1"
                value={automationRate}
                onChange={(e) => setAutomationRate(Number(e.target.value))}
                className="w-full accent-emerald-500 h-2 bg-zinc-200 rounded-lg cursor-pointer"
              />
              <div className="flex justify-between text-[11px] text-zinc-400">
                <span>50%</span>
                <span>82% (Avg)</span>
                <span>95%</span>
              </div>
            </div>

          </div>

          {/* Results Summary Card (Right) */}
          <div className="lg:col-span-5 bg-gradient-to-b from-[#1A1A1F] to-[#111114] text-white rounded-2xl p-6 shadow-2xl space-y-6">
            <div className="border-b border-white/10 pb-4">
              <span className="text-xs uppercase tracking-wider text-violet-400 font-semibold">{t.calculator.estimatedSavings}</span>
              <div className="text-3xl sm:text-4xl font-extrabold text-white mt-1">
                ${monthlySavings.toLocaleString()}
                <span className="text-xs font-normal text-zinc-400 ml-1">{t.calculator.perMonth}</span>
              </div>
              <div className="text-sm font-semibold text-emerald-400 mt-1 flex items-center gap-1">
                <TrendingUp className="w-4 h-4" /> ${annualSavings.toLocaleString()} {t.calculator.annualSavings}
              </div>
            </div>

            <div className="space-y-3 text-xs">
              <div className="flex justify-between text-zinc-300">
                <span>{t.calculator.chatsAutomated}</span>
                <span className="font-mono font-bold text-white">{automatedTickets.toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-zinc-300">
                <span>{t.calculator.hoursSaved}</span>
                <span className="font-mono font-bold text-violet-300">{hoursSaved.toLocaleString()} hrs</span>
              </div>
              <div className="flex justify-between text-zinc-300">
                <span>{t.calculator.paybackPeriod}</span>
                <span className="font-mono font-bold text-emerald-400">&lt; 3 Days</span>
              </div>
            </div>

            <button
              onClick={onScrollToPricing}
              className="w-full py-3 rounded-xl bg-violet-600 hover:bg-violet-500 text-white font-semibold text-sm transition-all flex items-center justify-center gap-2 cursor-pointer shadow-lg shadow-violet-600/30"
            >
              <span>{t.calculator.cta}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

        </div>

      </div>
    </section>
  );
};

