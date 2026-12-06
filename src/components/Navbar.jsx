import React, { useState, useEffect } from 'react';
import { Bot, Sun, Moon, Volume2, VolumeX, Menu, X, ArrowUpRight, Sparkles } from 'lucide-react';
import { sound } from '../utils/audio';

export default function Navbar({ onOpenConsultation, isDark = false, onToggleTheme }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isMuted, setIsMuted] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleSound = () => {
    const muted = sound.toggleMute();
    setIsMuted(muted);
  };

  const navLinks = [
    { label: 'Overview', href: '#act-0' },
    { label: 'The Problem', href: '#act-1' },
    { label: 'Agent Swarms', href: '#act-2' },
    { label: '4 Pillars', href: '#act-3' },
    { label: 'Case Studies', href: '#act-4' },
    { label: 'Foundry', href: '#act-5' },
    { label: 'Live Simulator', href: '#act-6' },
  ];

  return (
    <header 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled 
          ? (isDark ? 'bg-obsidian-950/85 backdrop-blur-xl border-b border-white/10 shadow-2xl py-3' : 'bg-white/85 backdrop-blur-xl border-b border-slate-200/80 shadow-sm py-3')
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        
        {/* Brand Logo */}
        <a href="#" className="flex items-center gap-3 group">
          <div className={`flex items-center justify-center h-10 px-2 rounded-xl transition-all ${
            isDark ? 'bg-obsidian-850 border border-white/10' : 'bg-white border border-slate-200/90 shadow-sm'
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

          <div className="hidden lg:flex flex-col">
            <span className={`text-[10px] font-mono uppercase tracking-widest font-semibold ${
              isDark ? 'text-slate-400' : 'text-slate-500'
            }`}>
              AI & IT Consulting
            </span>
          </div>
        </a>

        {/* Center Nav Links */}
        <nav className={`hidden md:flex items-center gap-1 rounded-full px-4 py-1.5 backdrop-blur-md transition-all ${
          isDark ? 'bg-obsidian-900/60 border border-white/5' : 'bg-white/80 border border-slate-200 shadow-sm'
        }`}>
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className={`text-xs font-mono tracking-wider uppercase px-3 py-1.5 rounded-full transition-all font-semibold ${
                isDark 
                  ? 'text-slate-300 hover:text-cyber-cyan hover:bg-white/5' 
                  : 'text-slate-600 hover:text-blue-600 hover:bg-slate-100'
              }`}
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Right Actions & Status */}
        <div className="flex items-center gap-2.5 sm:gap-3">
          
          {/* Live Status Indicator Pill */}
          <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 font-mono text-[11px] font-bold">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
            </span>
            <span className="tracking-wider">DEPLOYMENT READY</span>
          </div>

          {/* Theme Toggle (Light / Dark) */}
          <button
            onClick={onToggleTheme}
            aria-label="Toggle Theme"
            className={`p-2 rounded-xl border transition-colors ${
              isDark 
                ? 'bg-white/5 border-white/10 text-yellow-400 hover:bg-white/10' 
                : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-100 shadow-sm'
            }`}
            title={isDark ? "Switch to Luminous Light" : "Switch to Dark Mode"}
          >
            {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>

          {/* Sound Toggle */}
          <button
            onClick={toggleSound}
            aria-label="Toggle Sound"
            className={`p-2 rounded-xl border transition-colors ${
              isDark 
                ? 'bg-white/5 border-white/10 text-slate-300 hover:text-cyber-cyan' 
                : 'bg-white border-slate-200 text-slate-700 hover:text-blue-600 shadow-sm'
            }`}
            title={isMuted ? "Unmute Sounds" : "Mute Sounds"}
          >
            {isMuted ? <VolumeX className="w-4 h-4 text-slate-400" /> : <Volume2 className="w-4 h-4 text-blue-600" />}
          </button>

          {/* Primary CTA */}
          <button
            onClick={onOpenConsultation}
            className="relative group overflow-hidden px-4 py-2 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-bold text-xs uppercase tracking-wider font-mono transition-all duration-300 shadow-md hover:shadow-lg flex items-center gap-1.5"
          >
            <span>Book Briefing</span>
            <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </button>

          {/* Mobile menu trigger */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className={`md:hidden p-2 rounded-lg border ${
              isDark ? 'bg-white/5 border-white/10 text-slate-300' : 'bg-white border-slate-200 text-slate-700 shadow-sm'
            }`}
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className={`md:hidden px-4 pt-3 pb-6 border-b mt-3 space-y-2 ${
          isDark ? 'bg-obsidian-950/95 border-white/10' : 'bg-white/95 border-slate-200 shadow-xl'
        }`}>
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={() => setMobileMenuOpen(false)}
              className="block px-3 py-2 rounded-lg text-sm font-mono text-slate-800 hover:text-blue-600 transition-colors font-semibold"
            >
              {link.label}
            </a>
          ))}
          <div className="pt-2">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenConsultation();
              }}
              className="w-full py-2.5 rounded-xl bg-blue-600 text-white font-mono font-bold text-xs uppercase tracking-wider shadow-md"
            >
              Book Architectural Briefing
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
