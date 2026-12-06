import React, { useState, useEffect, useRef } from 'react';
import { sound } from '../utils/audio';
import { Volume2, VolumeX, Play, Pause, Sparkles, RefreshCw } from 'lucide-react';

const CHAR_SET = " ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789-+/!#@.&:_";

export default function TextFlippingBoard({ onWordChange, isDark = false }) {
  const PRESETS = [
    "AI AGENTS ACTIVE",
    "AGENTIC WORKFLOWS",
    "ENTERPRISE IT OPS",
    "LIVE 1-ON-1 SUPPORT",
    "INTERVIEW MASTERY",
    "100+ DELIVERED",
    "MCP ARCHITECTURE",
    "FULL-STACK SCALE"
  ];

  const [currentIndex, setCurrentIndex] = useState(0);
  const [targetText, setTargetText] = useState(PRESETS[0]);
  const [displayText, setDisplayText] = useState(PRESETS[0]);
  const [customInput, setCustomInput] = useState("");
  const [isAutoPlay, setIsAutoPlay] = useState(true);
  const [isAudioEnabled, setIsAudioEnabled] = useState(true);
  const [isFlipping, setIsFlipping] = useState(false);

  const BOARD_LENGTH = 19;
  const flipIntervalRef = useRef(null);

  const flipTo = (newWord) => {
    const sanitized = newWord
      .toUpperCase()
      .replace(/[^A-Z0-9 \-+!/@.&:_]/g, " ")
      .slice(0, BOARD_LENGTH)
      .padEnd(BOARD_LENGTH, " ");

    setTargetText(sanitized);
    setIsFlipping(true);

    if (onWordChange) {
      onWordChange(newWord.trim());
    }

    let step = 0;
    const maxSteps = 14;

    clearInterval(flipIntervalRef.current);

    flipIntervalRef.current = setInterval(() => {
      step++;

      setDisplayText((prev) => {
        let changed = false;
        const currentChars = prev.padEnd(BOARD_LENGTH, " ").split("");
        const targetChars = sanitized.split("");

        const nextChars = currentChars.map((char, colIndex) => {
          if (char === targetChars[colIndex]) {
            return char;
          }
          changed = true;
          if (step > colIndex * 0.7) {
            if (step >= maxSteps - 2 || Math.random() < 0.28) {
              return targetChars[colIndex];
            } else {
              const rIndex = Math.floor(Math.random() * CHAR_SET.length);
              return CHAR_SET[rIndex];
            }
          }
          return char;
        });

        if (changed && isAudioEnabled) {
          sound.playFlapClick(0.9 + Math.random() * 0.3);
        }

        if (!changed || step >= maxSteps + BOARD_LENGTH) {
          clearInterval(flipIntervalRef.current);
          setIsFlipping(false);
          return sanitized;
        }

        return nextChars.join("");
      });
    }, 45);
  };

  useEffect(() => {
    if (!isAutoPlay) return;

    const timer = setInterval(() => {
      setCurrentIndex((prev) => {
        const next = (prev + 1) % PRESETS.length;
        flipTo(PRESETS[next]);
        return next;
      });
    }, 4800);

    return () => clearInterval(timer);
  }, [isAutoPlay, isAudioEnabled]);

  const handleCustomSubmit = (e) => {
    e.preventDefault();
    if (!customInput.trim()) return;
    setIsAutoPlay(false);
    flipTo(customInput.trim());
    setCustomInput("");
  };

  const handlePresetClick = (preset, idx) => {
    setCurrentIndex(idx);
    flipTo(preset);
  };

  const toggleAudio = () => {
    const next = !isAudioEnabled;
    setIsAudioEnabled(next);
    sound.setMuted(!next);
  };

  const paddedDisplay = displayText.padEnd(BOARD_LENGTH, " ").slice(0, BOARD_LENGTH);

  return (
    <div className="w-full flex flex-col items-center">
      {/* Brushed Hardware Bezel Frame */}
      <div className={`relative group w-full max-w-4xl p-4 sm:p-6 rounded-3xl transition-all duration-300 ${
        isDark 
          ? 'bg-gradient-to-b from-[#111624] via-[#0d121f] to-[#080b14] border border-cyan-500/20 shadow-[0_25px_60px_-15px_rgba(0,0,0,0.9)]' 
          : 'bg-gradient-to-b from-white via-slate-50 to-slate-100 border border-slate-200/90 shadow-[0_25px_60px_-15px_rgba(15,23,42,0.12),0_0_1px_1px_rgba(0,0,0,0.04)]'
      }`}>
        
        {/* Hardware Bezel Header */}
        <div className={`flex items-center justify-between px-2 pb-3 mb-4 border-b text-xs font-mono ${
          isDark ? 'border-white/10 text-slate-400' : 'border-slate-200 text-slate-600'
        }`}>
          <div className="flex items-center gap-2">
            <span className="relative flex h-2.5 w-2.5">
              <span className={`animate-ping absolute inline-flex h-full w-full rounded-full ${isFlipping ? 'bg-blue-500' : 'bg-emerald-500'} opacity-75`}></span>
              <span className={`relative inline-flex rounded-full h-2.5 w-2.5 ${isFlipping ? 'bg-blue-600' : 'bg-emerald-500'}`}></span>
            </span>
            <span className="tracking-wider uppercase text-[11px] font-bold">
              sarT KINETIC FLAP ARRAY // <span className="text-blue-600">{isFlipping ? 'UPDATING...' : 'ONLINE'}</span>
            </span>
          </div>

          <div className="flex items-center gap-2 sm:gap-4">
            <button
              onClick={() => setIsAutoPlay(!isAutoPlay)}
              className={`flex items-center gap-1.5 px-3 py-1 rounded-lg transition-colors ${
                isDark ? 'bg-white/5 hover:bg-white/10 text-slate-300' : 'bg-slate-200/70 hover:bg-slate-200 text-slate-700'
              }`}
              title={isAutoPlay ? "Pause Auto-Cycle" : "Resume Auto-Cycle"}
            >
              {isAutoPlay ? <Pause className="w-3 h-3 text-blue-600" /> : <Play className="w-3 h-3 text-emerald-600" />}
              <span className="hidden sm:inline text-[10px] uppercase font-mono font-semibold">{isAutoPlay ? "Auto-Play" : "Paused"}</span>
            </button>

            <button
              onClick={toggleAudio}
              className={`flex items-center gap-1.5 px-3 py-1 rounded-lg transition-colors ${
                isAudioEnabled 
                  ? 'bg-blue-50 text-blue-700 border border-blue-200 font-bold' 
                  : (isDark ? 'bg-white/5 text-slate-400' : 'bg-slate-200/70 text-slate-500')
              }`}
              title={isAudioEnabled ? "Mute Mechanical Clack" : "Enable Mechanical Clack"}
            >
              {isAudioEnabled ? <Volume2 className="w-3 h-3 text-blue-600" /> : <VolumeX className="w-3 h-3" />}
              <span className="hidden sm:inline text-[10px] uppercase font-mono">Audio</span>
            </button>
          </div>
        </div>

        {/* The Split-Flap Characters Array */}
        <div className="overflow-x-auto py-3 px-1 scrollbar-none">
          <div className="flex items-center justify-center gap-1 sm:gap-1.5 min-w-[340px] select-none perspective-1000">
            {paddedDisplay.split("").map((char, i) => {
              const isSpace = char === " ";
              const isHighlight = "!#@100+".includes(char) || (i < 4 && !isSpace);

              return (
                <div
                  key={i}
                  className="relative flex flex-col items-center justify-center w-7 sm:w-10 md:w-11 h-12 sm:h-16 md:h-18 bg-[#0f172a] rounded-lg overflow-hidden border border-slate-700/80 shadow-[0_8px_20px_rgba(0,0,0,0.3)]"
                >
                  {/* Top Half Plate */}
                  <div className="w-full h-1/2 bg-gradient-to-b from-[#1e293b] to-[#0f172a] flex items-end justify-center overflow-hidden border-b border-black/80">
                    <span 
                      className={`text-sm sm:text-xl md:text-2xl font-black font-mono leading-none translate-y-1/2 tracking-tighter ${
                        isHighlight ? 'text-cyber-cyan' : 'text-slate-100'
                      }`}
                    >
                      {char}
                    </span>
                  </div>

                  {/* Horizontal Center Seam (Flap Hinge Line) */}
                  <div className="w-full h-[1.5px] bg-black/90 shadow-sm z-10" />

                  {/* Bottom Half Plate */}
                  <div className="w-full h-1/2 bg-gradient-to-b from-[#090d16] to-[#131b2e] flex items-start justify-center overflow-hidden">
                    <span 
                      className={`text-sm sm:text-xl md:text-2xl font-black font-mono leading-none -translate-y-1/2 tracking-tighter ${
                        isHighlight ? 'text-cyber-cyan' : 'text-slate-100'
                      }`}
                    >
                      {char}
                    </span>
                  </div>

                  {/* Mechanical Side Rivets */}
                  <div className="absolute left-[1px] top-1/2 -translate-y-1/2 w-[2px] h-[3px] bg-slate-500 rounded-full" />
                  <div className="absolute right-[1px] top-1/2 -translate-y-1/2 w-[2px] h-[3px] bg-slate-500 rounded-full" />
                </div>
              );
            })}
          </div>
        </div>

        {/* Interactive Preset Buttons & Custom Word Flip Form */}
        <div className={`mt-5 pt-4 border-t flex flex-col md:flex-row items-center justify-between gap-3 ${
          isDark ? 'border-white/10' : 'border-slate-200'
        }`}>
          
          {/* Quick Preset Selector Chips */}
          <div className="flex flex-wrap items-center justify-center md:justify-start gap-1.5 w-full md:w-auto">
            <span className={`text-[11px] font-mono mr-1 flex items-center gap-1 font-semibold ${
              isDark ? 'text-slate-400' : 'text-slate-600'
            }`}>
              <Sparkles className="w-3 h-3 text-blue-600" /> Presets:
            </span>
            {PRESETS.slice(0, 4).map((p, idx) => (
              <button
                key={p}
                onClick={() => handlePresetClick(p, idx)}
                className={`text-[11px] font-mono px-3 py-1 rounded-lg transition-all font-semibold ${
                  targetText.trim() === p
                    ? 'bg-blue-600 text-white shadow-md'
                    : (isDark ? 'bg-white/5 hover:bg-white/10 text-slate-300' : 'bg-slate-200/80 hover:bg-slate-300 text-slate-800')
                }`}
              >
                {p}
              </button>
            ))}
          </div>

          {/* Interactive User Input Field */}
          <form onSubmit={handleCustomSubmit} className="flex items-center gap-2 w-full md:w-auto">
            <div className="relative flex-1 md:w-52">
              <input
                type="text"
                maxLength={BOARD_LENGTH}
                value={customInput}
                onChange={(e) => setCustomInput(e.target.value)}
                placeholder="Type custom text to flip..."
                className={`w-full rounded-xl px-3.5 py-2 text-xs font-mono focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                  isDark 
                    ? 'bg-[#0a0e19] border border-slate-700 text-white placeholder-slate-500' 
                    : 'bg-white border border-slate-300 text-slate-900 placeholder-slate-400 shadow-sm'
                }`}
              />
            </div>
            <button
              type="submit"
              disabled={isFlipping || !customInput.trim()}
              className="flex items-center gap-1.5 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs px-4 py-2 rounded-xl transition-all shadow-md disabled:opacity-40 disabled:cursor-not-allowed font-mono"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${isFlipping ? 'animate-spin' : ''}`} />
              Flip
            </button>
          </form>

        </div>

      </div>

      {/* Board Footnote */}
      <div className={`flex items-center gap-2 mt-3 text-[11px] font-mono ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
        <span className="w-2 h-2 rounded-full bg-blue-600"></span>
        <span>Kinetic Mechanical Split-Flap Typography • Physical 3D Plate Rotations & Web Audio Engine</span>
      </div>
    </div>
  );
}
