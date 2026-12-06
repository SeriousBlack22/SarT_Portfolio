import React, { useState, useEffect } from 'react';
import { Volume2, VolumeX, Compass, ChevronDown } from 'lucide-react';
import { sound } from '../utils/audio';

const CHAPTERS = [
  { id: 'act-0', num: '00', title: 'BOOT // MATRIX', label: 'The Departure Board' },
  { id: 'act-1', num: '01', title: 'THE CRISIS', label: 'Manual Enterprise Bottlenecks' },
  { id: 'act-2', num: '02', title: 'SWARM GENESIS', label: 'Autonomous Agent Architecture' },
  { id: 'act-3', num: '03', title: 'QUAD-PILLARS', label: 'The 4 Core Services' },
  { id: 'act-4', num: '04', title: 'WAR ROOM', label: '7 Proven Deployments' },
  { id: 'act-5', num: '05', title: 'FOUNDRY', label: 'Architects & Tech Matrix' },
  { id: 'act-6', num: '06', title: 'COMMAND', label: 'ROI Engine & Simulator' },
  { id: 'act-7', num: '07', title: 'TRANSMIT', label: 'Mission Briefing' },
];

export default function ScrollyHUD({ isDark = false }) {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeChapter, setActiveChapter] = useState(0);
  const [isMuted, setIsMuted] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY || window.pageYOffset;
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      const progress = Math.min(100, Math.max(0, Math.round((scrollY / maxScroll) * 100)));
      setScrollProgress(progress);

      CHAPTERS.forEach((ch, idx) => {
        const el = document.getElementById(ch.id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= window.innerHeight * 0.45 && rect.bottom >= window.innerHeight * 0.15) {
            setActiveChapter(idx);
          }
        }
      });
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToChapter = (id, idx) => {
    setActiveChapter(idx);
    sound.playFlapClick(1.4);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const toggleSound = () => {
    const m = sound.toggleMute();
    setIsMuted(m);
  };

  return (
    <>
      {/* Top Fixed Scrolly Progress Bar */}
      <div className="fixed top-0 left-0 right-0 h-[2.5px] bg-slate-200 z-50 pointer-events-none">
        <div 
          className="h-full bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 transition-all duration-150 shadow-sm"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>

      {/* Right-Side Timeline Rail */}
      <aside aria-label="Story Chapters Navigation" className="fixed right-4 sm:right-6 top-1/2 -translate-y-1/2 z-40 hidden xl:flex flex-col items-end gap-3 select-none pointer-events-auto">
        <div className={`p-3 rounded-2xl border backdrop-blur-xl shadow-xl flex flex-col items-end gap-2.5 font-mono text-[11px] ${
          isDark ? 'bg-[#090d18]/85 border-white/10' : 'bg-white/90 border-slate-200'
        }`}>
          
          {/* Header Telemetry */}
          <div className={`flex items-center gap-2 pb-2 mb-1 border-b w-full justify-between text-[10px] ${
            isDark ? 'border-white/10 text-slate-400' : 'border-slate-200 text-slate-500 font-semibold'
          }`}>
            <span className="flex items-center gap-1.5 text-blue-600">
              <Compass className="w-3.5 h-3.5 animate-spin" style={{ animationDuration: '18s' }} />
              <span>ORBIT HUD</span>
            </span>
            <span className={`font-bold ${isDark ? 'text-white' : 'text-slate-900'}`}>{scrollProgress}%</span>
          </div>

          {/* Chapter Nodes */}
          {CHAPTERS.map((ch, idx) => {
            const isActive = activeChapter === idx;
            return (
              <button
                key={ch.id}
                onClick={() => scrollToChapter(ch.id, idx)}
                className={`group flex items-center gap-2.5 transition-all text-right ${
                  isActive 
                    ? 'text-blue-600 font-bold scale-105' 
                    : (isDark ? 'text-slate-500 hover:text-slate-300' : 'text-slate-400 hover:text-slate-800')
                }`}
              >
                {/* Hover Flyout Label */}
                <span className={`opacity-0 group-hover:opacity-100 transition-opacity text-[10px] tracking-wider uppercase whitespace-nowrap px-2.5 py-0.5 rounded shadow-md border ${
                  isActive 
                    ? 'opacity-100 bg-blue-50 text-blue-700 border-blue-200 font-bold' 
                    : (isDark ? 'bg-obsidian-900 text-slate-300 border-white/10' : 'bg-white text-slate-700 border-slate-200')
                }`}>
                  {ch.label}
                </span>

                <span className="text-[10px] font-semibold">{ch.num}</span>

                {/* Geometric Node Pip */}
                <span className={`w-2.5 h-2.5 rounded-sm transition-all ${
                  isActive 
                    ? 'bg-blue-600 shadow-md scale-125 rotate-45' 
                    : 'bg-slate-300 group-hover:bg-slate-500'
                }`} />
              </button>
            );
          })}

          {/* Footer Audio Control */}
          <div className={`pt-2 mt-1 border-t w-full flex items-center justify-between ${
            isDark ? 'border-white/10' : 'border-slate-200'
          }`}>
            <button
              onClick={toggleSound}
              className={`text-[10px] flex items-center gap-1.5 transition-colors font-semibold ${
                isDark ? 'text-slate-400 hover:text-cyan-400' : 'text-slate-500 hover:text-blue-600'
              }`}
              title="Toggle Audio Feedback"
            >
              {isMuted ? <VolumeX className="w-3 h-3 text-slate-400" /> : <Volume2 className="w-3 h-3 text-blue-600" />}
              <span>{isMuted ? 'MUTED' : 'AUDIO ON'}</span>
            </button>
          </div>

        </div>
      </aside>

      {/* Floating Bottom Center "Next Chapter" Beacon */}
      {scrollProgress < 95 && (
        <div className={`fixed bottom-6 left-1/2 -translate-x-1/2 z-30 pointer-events-none hidden md:flex items-center gap-2 px-4 py-2 rounded-full border backdrop-blur-md text-[11px] font-mono shadow-md animate-bounce ${
          isDark ? 'bg-obsidian-950/80 border-white/10 text-slate-300' : 'bg-white/90 border-slate-200 text-slate-700 font-semibold'
        }`}>
          <ChevronDown className="w-3.5 h-3.5 text-blue-600" />
          <span>SCROLL TO ADVANCE NARRATIVE</span>
        </div>
      )}
    </>
  );
}
