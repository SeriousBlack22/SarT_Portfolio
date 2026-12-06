import React from 'react';
import { AlertTriangle, FileX, Cpu } from 'lucide-react';

export default function ActCrisis({ isDark = false }) {
  return (
    <section id="act-1" className={`relative py-28 border-t transition-colors ${
      isDark ? 'bg-[#05070d]/90 border-white/5' : 'bg-slate-50/70 border-slate-200'
    } z-10 scroll-mt-16`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Act Header */}
        <div className="flex flex-col items-center text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1 rounded-full bg-rose-50 border border-rose-200 text-rose-700 text-xs font-mono uppercase tracking-widest mb-4 font-bold">
            <AlertTriangle className="w-3.5 h-3.5 text-rose-600" />
            <span>ACT 01 // THE SYSTEMIC CRISIS</span>
          </div>

          <h2 className={`text-3xl sm:text-5xl font-black font-heading tracking-tight max-w-4xl ${
            isDark ? 'text-white' : 'text-slate-900'
          }`}>
            Why Modern Enterprises & Engineers <br />
            <span className="bg-gradient-to-r from-rose-600 via-amber-600 to-slate-800 bg-clip-text text-transparent">
              Are Silently Paralyzed
            </span>
          </h2>

          <p className={`mt-4 max-w-2xl text-sm sm:text-base leading-relaxed ${
            isDark ? 'text-slate-400' : 'text-slate-600'
          }`}>
            Before autonomous agent swarms, organizations operated on brittle human glue. The friction cost millions in manual overhead, compliance oversights, and career burnout.
          </p>
        </div>

        {/* Interactive Dilemma Contrast Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch mb-8">
          
          {/* Card A: The Chaos of Manual Operations */}
          <div className={`p-8 rounded-3xl border flex flex-col justify-between transition-all ${
            isDark 
              ? 'bg-gradient-to-b from-[#180f14] to-[#0d070b] border-red-500/30' 
              : 'bg-gradient-to-b from-rose-50/60 to-white border-rose-200/90 shadow-sm'
          }`}>
            <div>
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-2 text-rose-700 font-mono text-xs uppercase tracking-wider font-bold">
                  <FileX className="w-4 h-4" />
                  <span>The Legacy State (Manual Overhead)</span>
                </div>
                <span className="text-[10px] font-mono px-2.5 py-0.5 rounded-full bg-rose-100 text-rose-800 font-bold border border-rose-200">
                  HIGH FRICTION
                </span>
              </div>

              <div className="space-y-4 text-xs sm:text-sm font-mono">
                <div className="p-4 rounded-2xl bg-white border border-rose-100 shadow-sm flex items-start gap-3">
                  <span className="text-rose-600 font-bold shrink-0 text-base">&times;</span>
                  <span className="text-slate-700"><strong>10,000+ Scanned POs Trapped in Inboxes:</strong> Hours spent manually copying line items, checking prices, and fat-fingering entries into ERPs.</span>
                </div>
                <div className="p-4 rounded-2xl bg-white border border-rose-100 shadow-sm flex items-start gap-3">
                  <span className="text-rose-600 font-bold shrink-0 text-base">&times;</span>
                  <span className="text-slate-700"><strong>Tender Compliance Blindspots:</strong> 200+ page contracts reviewed under fatigue, missing critical ISO and safety standards resulting in rejected bids.</span>
                </div>
                <div className="p-4 rounded-2xl bg-white border border-rose-100 shadow-sm flex items-start gap-3">
                  <span className="text-rose-600 font-bold shrink-0 text-base">&times;</span>
                  <span className="text-slate-700"><strong>Engineers Left Alone in Production:</strong> Developers struggling through late-night Kubernetes and LLM memory leaks without dedicated on-call architect triage.</span>
                </div>
              </div>
            </div>

            <div className="mt-8 pt-4 border-t border-rose-200 flex items-center justify-between text-xs font-mono text-rose-700 font-semibold">
              <span>Avg Latency: 4 - 8 Days per Transaction</span>
              <span>Error Rate: 6.8%</span>
            </div>
          </div>

          {/* Card B: The sarT Autonomous Paradigm */}
          <div className={`p-8 rounded-3xl border flex flex-col justify-between relative overflow-hidden transition-all ${
            isDark 
              ? 'bg-gradient-to-b from-[#091522] to-[#070d18] border-cyber-cyan/40' 
              : 'bg-gradient-to-b from-blue-50/60 to-white border-blue-200 shadow-md'
          }`}>
            <div>
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-2 text-blue-700 font-mono text-xs uppercase tracking-wider font-bold">
                  <Cpu className="w-4 h-4" />
                  <span>The sarT Solution (Autonomous Swarms)</span>
                </div>
                <span className="text-[10px] font-mono px-2.5 py-0.5 rounded-full bg-blue-100 text-blue-800 font-bold border border-blue-200">
                  AUTONOMOUS AGENTS
                </span>
              </div>

              <div className="space-y-4 text-xs sm:text-sm font-mono">
                <div className="p-4 rounded-2xl bg-white border border-blue-100 shadow-sm flex items-start gap-3">
                  <span className="text-blue-600 font-bold shrink-0 text-base">&bull;</span>
                  <span className="text-slate-800"><strong>Vision & Multi-Agent OCR:</strong> Immediate extraction of line items with dual-agent sanity validation and automated SAP Service Layer creation.</span>
                </div>
                <div className="p-4 rounded-2xl bg-white border border-blue-100 shadow-sm flex items-start gap-3">
                  <span className="text-blue-600 font-bold shrink-0 text-base">&bull;</span>
                  <span className="text-slate-800"><strong>Instant Tender Semantics:</strong> Full-text compliance gap matrix generated in 2.4 seconds with clear pass/fail audit logs.</span>
                </div>
                <div className="p-4 rounded-2xl bg-white border border-blue-100 shadow-sm flex items-start gap-3">
                  <span className="text-blue-600 font-bold shrink-0 text-base">&bull;</span>
                  <span className="text-slate-800"><strong>Senior Architects in Your Corner:</strong> 24/7 confidential screen-share pairing for sprint unblocking and FAANG interview mastery.</span>
                </div>
              </div>
            </div>

            <div className="mt-8 pt-4 border-t border-blue-200 flex items-center justify-between text-xs font-mono text-blue-700 font-bold">
              <span>Execution Time: 2.34 Seconds</span>
              <span className="text-emerald-700">Accuracy: 99.8%</span>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
