import React, { useState, useEffect } from 'react';
import { Bot, Sparkles, ArrowRight, Cpu, CheckCircle2, Clock } from 'lucide-react';

const PRESETS = [
  {
    id: 'docs',
    shortLabel: 'PDFs & Emails',
    prompt: 'My team wastes hours reading PDFs, invoices & emails manually',
    badge: 'Document AI & Automation',
    solutionTitle: 'Automated Document & Email Reader',
    plainExplanation:
      'We build a smart AI reader that extracts key numbers from incoming PDFs/emails, validates them against your rules, and pushes them straight into your Excel, CRM, or SAP.',
    steps: ['Email / PDF Arrives', 'AI Extracts & Checks Data', 'Auto-Saved in SAP / CRM'],
    tech: ['OCR', 'OpenAI / LLMs', 'FastAPI', 'SAP Sync'],
    hoursSavedPct: 0.85,
  },
  {
    id: 'vision',
    shortLabel: 'Camera Defect AI',
    prompt: 'We want a camera to automatically spot defective products',
    badge: 'Deep Learning · Computer Vision',
    solutionTitle: 'Real-Time Visual Quality Inspector',
    plainExplanation:
      'We train a Deep Learning vision model on images of your products so a factory camera detects cracks, scratches, or missing parts in milliseconds.',
    steps: ['Camera Captures Part', 'Deep Learning Model Scans', 'Defects Flagged Instantly'],
    tech: ['PyTorch', 'Computer Vision', 'CNN / YOLO', 'Edge Inference'],
    hoursSavedPct: 0.9,
  },
  {
    id: 'forecast',
    shortLabel: 'Inventory ML',
    prompt: 'We overstock some items and run out of others',
    badge: 'Machine Learning · Forecasting',
    solutionTitle: 'Smart Demand & Inventory Predictor',
    plainExplanation:
      'We train a Machine Learning model on your past sales and seasonal trends to predict exactly what to reorder and when — cutting waste and stockouts.',
    steps: ['Past Sales History', 'ML Forecasts Demand', 'Exact Reorder Alerts'],
    tech: ['Scikit-Learn', 'Pandas', 'Time-Series ML', 'Dashboard'],
    hoursSavedPct: 0.75,
  },
  {
    id: 'career',
    shortLabel: 'Job & Interviews',
    prompt: 'I want to crack AI/ML interviews or need 1-on-1 job support',
    badge: 'Job Consultancy & Support',
    solutionTitle: '1-on-1 Career & Live Job Support',
    plainExplanation:
      'Swaraj & Aman pair with you directly — covering system design, real AI/ML project storytelling, mock interviews, and confidential live support for tough work tickets.',
    steps: ['Assess Your Goal', '1-on-1 Mock & Architecture', 'Land & Excel in Role'],
    tech: ['System Design', 'AI/ML Prep', 'Live Debugging', 'Resume Overhaul'],
    hoursSavedPct: 0.8,
  },
];

export default function AISolutionFinder({ onBookCall }) {
  const [selectedId, setSelectedId] = useState('docs');
  const [customInput, setCustomInput] = useState('');
  const [hoursPerWeek, setHoursPerWeek] = useState(20);
  const [activeStep, setActiveStep] = useState(0);

  const active = PRESETS.find((p) => p.id === selectedId) || PRESETS[0];

  // Animate pipeline pulse across steps
  useEffect(() => {
    const timer = setInterval(() => {
      setActiveStep((prev) => (prev + 1) % 3);
    }, 1300);
    return () => clearInterval(timer);
  }, [selectedId]);

  const handleCustomSubmit = (e) => {
    e.preventDefault();
    const q = customInput.toLowerCase();
    if (q.includes('camera') || q.includes('defect') || q.includes('image') || q.includes('vision')) {
      setSelectedId('vision');
    } else if (q.includes('stock') || q.includes('inventory') || q.includes('predict') || q.includes('sales')) {
      setSelectedId('forecast');
    } else if (q.includes('job') || q.includes('interview') || q.includes('resume') || q.includes('career')) {
      setSelectedId('career');
    } else {
      setSelectedId('docs');
    }
  };

  const savedHoursPerWeek = Math.round(hoursPerWeek * active.hoursSavedPct);
  const savedHoursPerYear = savedHoursPerWeek * 52;

  return (
    <section className="py-6 md:py-20 bg-transparent md:bg-slate-900 text-white relative overflow-hidden">
      <div className="mx-3 md:mx-0 rounded-3xl md:rounded-none bg-slate-900 py-10 px-4 sm:px-6 md:py-0 md:px-0 relative overflow-hidden shadow-xl md:shadow-none">
        {/* Soft glow accents */}
        <div className="pointer-events-none absolute -top-24 -left-24 w-80 h-80 rounded-full bg-blue-600/20 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-24 -right-24 w-80 h-80 rounded-full bg-indigo-600/20 blur-3xl" />

        <div className="max-w-7xl mx-auto md:px-6 lg:px-8 relative z-10">
        <div className="max-w-2xl mb-6 md:mb-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/15 border border-blue-400/30 text-blue-300 text-xs font-semibold mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Interactive AI Solution Finder</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-extrabold font-heading mb-2">
            Pick a problem — see how we&apos;d solve it with AI
          </h2>
          <p className="text-slate-300 text-xs sm:text-base">
            Tap any scenario below (or type yours) to see the exact system Aman &amp; Swaraj would build.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-8 items-start">
          {/* Left: Problem Picker (Clean 2x2 pills on mobile, stacked full quotes on desktop) + Hours Slider */}
          <div className="lg:col-span-5 space-y-3 sm:space-y-4">
            <div className="grid grid-cols-2 lg:grid-cols-1 gap-2.5">
              {PRESETS.map((p) => (
                <button
                  key={p.id}
                  onClick={() => setSelectedId(p.id)}
                  className={`w-full text-left p-3 sm:p-4 rounded-xl sm:rounded-2xl border transition-all flex items-center justify-between gap-2 ${
                    selectedId === p.id
                      ? 'bg-blue-600/25 border-blue-400 text-white shadow-lg'
                      : 'bg-slate-800/60 border-slate-700/80 text-slate-300 hover:bg-slate-800 hover:border-slate-600'
                  }`}
                >
                  <span className="lg:hidden text-xs font-semibold leading-snug">{p.shortLabel}</span>
                  <span className="hidden lg:inline text-sm font-medium leading-snug">&ldquo;{p.prompt}&rdquo;</span>
                  <ArrowRight
                    className={`w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0 transition-transform ${
                      selectedId === p.id ? 'text-blue-300 translate-x-0.5' : 'text-slate-500'
                    }`}
                  />
                </button>
              ))}
            </div>

            {/* Quick Custom Input */}
            <form onSubmit={handleCustomSubmit} className="flex gap-2 pt-1">
              <input
                type="text"
                value={customInput}
                onChange={(e) => setCustomInput(e.target.value)}
                placeholder="Or type your problem (e.g. camera defect, PDFs)..."
                className="flex-1 px-4 py-2.5 rounded-xl bg-slate-800 border border-slate-700 text-xs sm:text-sm text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <button
                type="submit"
                className="px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-xs font-semibold text-white shrink-0 transition-colors"
              >
                Match
              </button>
            </form>

            {/* Time Saved Slider */}
            <div className="p-4 rounded-2xl bg-slate-800/70 border border-slate-700/80">
              <div className="flex items-center justify-between text-xs mb-2">
                <span className="text-slate-300 font-medium flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5 text-blue-400" />
                  Manual hours spent per week:
                </span>
                <span className="font-bold text-white">{hoursPerWeek} hrs/wk</span>
              </div>
              <input
                type="range"
                min={5}
                max={80}
                value={hoursPerWeek}
                onChange={(e) => setHoursPerWeek(Number(e.target.value))}
                className="w-full accent-blue-500 cursor-pointer"
              />
              <div className="mt-2 flex items-center justify-between text-xs">
                <span className="text-slate-400">Estimated time saved with sarT:</span>
                <span className="font-bold text-emerald-400">
                  ~{savedHoursPerWeek} hrs/wk ({savedHoursPerYear.toLocaleString()} hrs/yr)
                </span>
              </div>
            </div>
          </div>

          {/* Right: Live Animated AI Blueprint Output */}
          <div className="lg:col-span-7 p-6 sm:p-8 rounded-3xl bg-slate-800/80 border border-slate-700 shadow-2xl">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-500/20 border border-blue-400/30 text-blue-300 text-xs font-semibold">
                <Bot className="w-3.5 h-3.5" />
                {active.badge}
              </span>
              <span className="text-xs font-medium text-emerald-400 flex items-center gap-1">
                <CheckCircle2 className="w-3.5 h-3.5" />
                Built Together by Aman &amp; Swaraj
              </span>
            </div>

            <h3 className="text-2xl font-bold font-heading text-white mb-2">{active.solutionTitle}</h3>
            <p className="text-sm text-slate-300 leading-relaxed mb-7">{active.plainExplanation}</p>

            {/* Animated 3-Step Flow */}
            <div className="mb-7">
              <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-3">
                How It Works Automatically
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {active.steps.map((step, idx) => {
                  const isActive = activeStep === idx;
                  return (
                    <div
                      key={idx}
                      className={`p-4 rounded-2xl border transition-all duration-300 ${
                        isActive
                          ? 'bg-blue-600/25 border-blue-400 shadow-lg scale-[1.02]'
                          : 'bg-slate-900/70 border-slate-700/80'
                      }`}
                    >
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-[10px] font-bold text-blue-400">STEP 0{idx + 1}</span>
                        <span
                          className={`w-2 h-2 rounded-full ${
                            isActive ? 'bg-cyan-400 animate-ping' : 'bg-slate-600'
                          }`}
                        />
                      </div>
                      <div className="text-xs sm:text-sm font-semibold text-white">{step}</div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Tech + CTA */}
            <div className="pt-5 border-t border-slate-700 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex flex-wrap items-center gap-1.5">
                <Cpu className="w-3.5 h-3.5 text-slate-400 mr-1" />
                {active.tech.map((t, i) => (
                  <span
                    key={i}
                    className="text-[11px] font-medium px-2.5 py-1 rounded-lg bg-slate-900 text-slate-300 border border-slate-700"
                  >
                    {t}
                  </span>
                ))}
              </div>

              <button
                onClick={onBookCall}
                className="px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold inline-flex items-center justify-center gap-1.5 shrink-0 transition-colors"
              >
                <span>Build This for Me</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      </div>
      </div>
    </section>
  );
}
