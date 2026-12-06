import React from 'react';
import TextFlippingBoard from './TextFlippingBoard';
import { ArrowRight, Terminal, CheckCircle2, Zap } from 'lucide-react';

export default function Hero({ onOpenConsultation, isDark = false }) {
  return (
    <section id="act-0" className="relative pt-32 pb-20 md:pt-40 md:pb-28 overflow-hidden z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col items-center text-center">
        
        {/* Top Telemetry Tag */}
        <div className={`inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-mono tracking-widest uppercase mb-8 shadow-sm transition-all ${
          isDark 
            ? 'bg-obsidian-900 border border-cyber-cyan/30 text-cyber-cyan' 
            : 'bg-white border border-blue-200 text-blue-700 shadow-sm font-bold'
        }`}>
          <Zap className="w-3.5 h-3.5 animate-pulse text-blue-600" />
          <span>PRODUCTION-GRADE AI AGENTS &bull; ENTERPRISE IT ARCHITECTURE</span>
        </div>

        {/* Main Headline */}
        <h1 className={`text-4xl sm:text-6xl md:text-7xl font-black font-heading tracking-tight max-w-5xl leading-[1.08] mb-6 ${
          isDark ? 'text-white' : 'text-slate-900'
        }`}>
          Architecting & Deploying <br />
          <span className="bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 bg-clip-text text-transparent">
            Autonomous Multi-Agent Systems
          </span>
        </h1>

        {/* Kinetic Split-Flap Text Board */}
        <div className="w-full my-4">
          <TextFlippingBoard isDark={isDark} />
        </div>

        {/* Hero Narrative Subheading */}
        <p className={`mt-8 text-base sm:text-lg md:text-xl max-w-3xl leading-relaxed font-sans font-normal ${
          isDark ? 'text-slate-300' : 'text-slate-600'
        }`}>
          We engineer enterprise agentic pipelines that integrate directly into ERPs like SAP, design resilient cloud backbones, provide 
          <span className="text-blue-600 font-bold"> 24/7 on-the-job production support</span>, and accelerate elite tech careers with 
          <span className="text-purple-600 font-bold"> 1-on-1 FAANG interview mastery</span>.
        </p>

        {/* Call to Action Buttons */}
        <div className="mt-10 flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto">
          <button
            onClick={onOpenConsultation}
            className="w-full sm:w-auto px-8 py-4 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-bold font-mono text-xs tracking-wider uppercase transition-all shadow-lg hover:shadow-xl flex items-center justify-center gap-2 group"
          >
            <span>Initialize Project Briefing</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>

          <a
            href="#act-6"
            className={`w-full sm:w-auto px-8 py-4 rounded-xl font-mono text-xs tracking-wider uppercase transition-all border flex items-center justify-center gap-2 group backdrop-blur-md font-semibold ${
              isDark 
                ? 'bg-obsidian-900/80 hover:bg-obsidian-800 text-slate-200 border-white/10' 
                : 'bg-white hover:bg-slate-50 text-slate-800 border-slate-300 shadow-sm'
            }`}
          >
            <Terminal className="w-4 h-4 text-blue-600 group-hover:rotate-12 transition-transform" />
            <span>Test Agent Simulator</span>
          </a>
        </div>

        {/* Value Proposition Highlights */}
        <div className={`mt-12 flex flex-wrap items-center justify-center gap-6 text-xs font-mono font-semibold ${
          isDark ? 'text-slate-400' : 'text-slate-600'
        }`}>
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-600" />
            <span>100+ Production Deployments</span>
          </div>
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-blue-600" />
            <span>SAP ERP & Service Layer Integrated</span>
          </div>
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-purple-600" />
            <span>1-on-1 Dedicated Technical Mentors</span>
          </div>
        </div>

        {/* Telemetry Strip */}
        <div className={`mt-12 w-full max-w-4xl p-4 rounded-2xl border backdrop-blur-md grid grid-cols-2 md:grid-cols-4 gap-4 text-left font-mono ${
          isDark ? 'bg-[#090e18]/80 border-white/10' : 'bg-white/90 border-slate-200 shadow-sm'
        }`}>
          <div className={`px-3 py-1.5 border-r last:border-none ${isDark ? 'border-white/5' : 'border-slate-200'}`}>
            <div className="text-[10px] text-slate-500 uppercase tracking-widest font-semibold">Active Swarms</div>
            <div className="text-sm font-bold text-blue-600 flex items-center gap-1.5 mt-0.5">
              <span className="w-2 h-2 rounded-full bg-blue-600 animate-pulse"></span>
              420+ Agents
            </div>
          </div>

          <div className={`px-3 py-1.5 border-r last:border-none ${isDark ? 'border-white/5' : 'border-slate-200'}`}>
            <div className="text-[10px] text-slate-500 uppercase tracking-widest font-semibold">Average Latency</div>
            <div className={`text-sm font-bold mt-0.5 ${isDark ? 'text-slate-200' : 'text-slate-800'}`}>
              12ms P99
            </div>
          </div>

          <div className={`px-3 py-1.5 border-r last:border-none ${isDark ? 'border-white/5' : 'border-slate-200'}`}>
            <div className="text-[10px] text-slate-500 uppercase tracking-widest font-semibold">Enterprise Clients</div>
            <div className="text-sm font-bold text-emerald-600 mt-0.5">
              14+ Global
            </div>
          </div>

          <div className="px-3 py-1.5">
            <div className="text-[10px] text-slate-500 uppercase tracking-widest font-semibold">Interview Success</div>
            <div className="text-sm font-bold text-purple-600 mt-0.5">
              99.4% Pass Rate
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
