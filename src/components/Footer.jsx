import React from 'react';
import { Shield, ArrowUpRight } from 'lucide-react';

export default function Footer({ onOpenConsultation, isDark = false }) {
  const currentYear = new Date().getFullYear();

  return (
    <footer id="act-7" className={`relative border-t pt-16 pb-12 z-10 font-sans transition-colors scroll-mt-16 ${
      isDark ? 'bg-[#04060b] border-white/10 text-slate-400' : 'bg-slate-50 border-slate-200 text-slate-600'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Top Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 mb-16">
          
          {/* Brand Info (Span 2) */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-3">
              <div className={`flex items-center justify-center h-10 px-2 rounded-xl border ${
                isDark ? 'bg-obsidian-850 border-white/10' : 'bg-white border-slate-200 shadow-sm'
              }`}>
                <img 
                  src={isDark ? "/logo-light.png" : "/logo-dark.png"} 
                  alt="sarT Logo" 
                  className="h-7 w-auto object-contain"
                  onError={(e) => { e.target.style.display = 'none'; }}
                />
                <span className={`font-heading font-black tracking-tight text-xl ml-1 ${
                  isDark ? 'text-white' : 'text-slate-900'
                }`}>
                  sar<span className="text-blue-600">T</span>
                </span>
              </div>
            </div>

            <p className="text-xs sm:text-sm max-w-sm leading-relaxed">
              Engineering autonomous multi-agent frameworks, enterprise cloud backbones, real-time job support, and FAANG-grade interview coaching.
            </p>

            {/* Live Operational Beacon */}
            <div className="inline-flex items-center gap-2.5 px-3 py-1.5 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 font-mono text-[11px] font-bold">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              <span>ALL AGENT CLUSTERS OPERATIONAL &bull; 99.99% UPTIME</span>
            </div>
          </div>

          {/* Core Services Links */}
          <div>
            <h4 className={`text-xs font-mono font-bold uppercase tracking-wider mb-4 ${
              isDark ? 'text-white' : 'text-slate-900'
            }`}>
              Core Capabilities
            </h4>
            <ul className="space-y-2.5 text-xs font-mono">
              <li>
                <a href="#act-3" className="hover:text-blue-600 transition-colors">
                  Autonomous AI Agents
                </a>
              </li>
              <li>
                <a href="#act-3" className="hover:text-blue-600 transition-colors">
                  Enterprise ERP & SAP Sync
                </a>
              </li>
              <li>
                <a href="#act-3" className="hover:text-blue-600 transition-colors">
                  Graph RAG & Neo4j
                </a>
              </li>
              <li>
                <a href="#act-3" className="hover:text-blue-600 transition-colors">
                  Live 1-on-1 Job Support
                </a>
              </li>
              <li>
                <a href="#act-3" className="hover:text-blue-600 transition-colors">
                  FAANG Interview Prep
                </a>
              </li>
            </ul>
          </div>

          {/* Projects & Navigation */}
          <div>
            <h4 className={`text-xs font-mono font-bold uppercase tracking-wider mb-4 ${
              isDark ? 'text-white' : 'text-slate-900'
            }`}>
              Proven Deployments
            </h4>
            <ul className="space-y-2.5 text-xs font-mono">
              <li>
                <a href="#act-4" className="hover:text-blue-600 transition-colors">
                  Swagelok PO → SO Agents
                </a>
              </li>
              <li>
                <a href="#act-4" className="hover:text-blue-600 transition-colors">
                  Shell Tender Compliance
                </a>
              </li>
              <li>
                <a href="#act-4" className="hover:text-blue-600 transition-colors">
                  ArrowAI Graph Intelligence
                </a>
              </li>
              <li>
                <a href="#act-4" className="hover:text-blue-600 transition-colors">
                  Jewelex Metal Rate Scraping
                </a>
              </li>
              <li>
                <a href="#act-6" className="hover:text-blue-600 transition-colors text-blue-600 font-bold">
                  Launch Live Simulator &rarr;
                </a>
              </li>
            </ul>
          </div>

          {/* Contact & Inquiries */}
          <div>
            <h4 className={`text-xs font-mono font-bold uppercase tracking-wider mb-4 ${
              isDark ? 'text-white' : 'text-slate-900'
            }`}>
              Direct Triage
            </h4>
            <p className="text-xs mb-3">
              Direct discussions with Aman Gupta, Swaraj Borse & Rohit Kumhar.
            </p>
            <button
              onClick={onOpenConsultation}
              className={`w-full py-2.5 px-4 rounded-xl border text-xs font-mono font-bold uppercase tracking-wider transition-all flex items-center justify-center gap-1.5 ${
                isDark 
                  ? 'bg-white/5 hover:bg-cyber-cyan hover:text-obsidian-950 border-white/10 text-white' 
                  : 'bg-white hover:bg-blue-600 hover:text-white border-slate-200 text-slate-800 shadow-sm'
              }`}
            >
              <span>Transmit Inquiry</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          </div>

        </div>

        {/* Bottom Sub-footer */}
        <div className={`pt-8 border-t flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono ${
          isDark ? 'border-white/5 text-slate-500' : 'border-slate-200 text-slate-400'
        }`}>
          <div>
            &copy; {currentYear} sarT Solutions. Enterprise AI & Agentic Automation Portfolio.
          </div>

          <div className="flex items-center gap-6">
            <span className="flex items-center gap-1.5">
              <Shield className="w-3.5 h-3.5 text-blue-600" />
              <span className="font-semibold">CONFIDENTIAL &bull; PRODUCTION GRADE</span>
            </span>
          </div>
        </div>

      </div>
    </footer>
  );
}
