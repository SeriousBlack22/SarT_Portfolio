import React, { useState, useEffect } from 'react';
import { ArrowRight, CheckCircle2, Clock, Sparkles } from 'lucide-react';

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

export default function AISolutionFinder({ onBookCall, theme }) {
  const [selectedId, setSelectedId] = useState('docs');
  const [customInput, setCustomInput] = useState('');
  const [hoursPerWeek, setHoursPerWeek] = useState(20);
  const [activeStep, setActiveStep] = useState(0);
  const isDark = theme?.isDark ?? true;

  const active = PRESETS.find((p) => p.id === selectedId) || PRESETS[0];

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
    <section className={`py-16 md:py-24 border-t ${theme.border} relative`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-8 md:mb-12">
          <div className={`inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest ${theme.accentText} mb-3`}>
            <Sparkles className="w-3.5 h-3.5" />
            <span>Interactive AI Blueprint</span>
          </div>
          <h2 className={`text-3xl sm:text-5xl font-extrabold font-heading tracking-tight ${theme.heading} mb-3`}>
            Pick a problem. See how we solve it.
          </h2>
          <p className={`${theme.muted} text-sm sm:text-base`}>
            Tap any real-world scenario below (or type yours) to preview the exact system Aman &amp; Swaraj would build.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left: Minimal Hairline Selector + Hours Slider */}
          <div className="lg:col-span-5 space-y-5">
            <div className={`grid grid-cols-2 lg:grid-cols-1 gap-2 lg:gap-0 lg:divide-y ${theme.divide} lg:border-y ${theme.border}`}>
              {PRESETS.map((p) => (
                <button
                  key={p.id}
                  onClick={() => setSelectedId(p.id)}
                  className={`w-full text-left py-3 px-3.5 lg:py-4 lg:px-2 rounded-xl lg:rounded-none border lg:border-0 transition-all flex items-center justify-between gap-2 ${
                    selectedId === p.id
                      ? `${isDark ? 'bg-white/[0.06] border-white/30' : 'bg-black/[0.04] border-black/20'} lg:bg-transparent ${theme.heading} font-semibold`
                      : `${isDark ? 'bg-white/[0.02] border-white/10' : 'bg-black/[0.02] border-black/10'} lg:bg-transparent ${theme.muted} hover:${theme.heading}`
                  }`}
                >
                  <span className="lg:hidden text-xs font-semibold">{p.shortLabel}</span>
                  <span className="hidden lg:inline text-sm font-medium">&ldquo;{p.prompt}&rdquo;</span>
                  <ArrowRight
                    className={`w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0 transition-transform ${
                      selectedId === p.id ? `${theme.accentText} translate-x-1` : 'opacity-40'
                    }`}
                  />
                </button>
              ))}
            </div>

            <form onSubmit={handleCustomSubmit} className="flex gap-2">
              <input
                type="text"
                value={customInput}
                onChange={(e) => setCustomInput(e.target.value)}
                placeholder="Or type your problem (e.g. camera defect, PDFs)..."
                className={`flex-1 px-4 py-2.5 rounded-xl border text-xs sm:text-sm focus:outline-none ${theme.inputBg} ${theme.border} ${theme.heading}`}
              />
              <button
                type="submit"
                className={`px-4 py-2.5 rounded-xl ${theme.ctaBg} ${theme.ctaText} text-xs font-semibold shrink-0 transition-colors`}
              >
                Match
              </button>
            </form>

            {/* Minimal Hours Saved Slider */}
            <div className={`pt-4 border-t ${theme.border}`}>
              <div className="flex items-center justify-between text-xs mb-2">
                <span className={`${theme.muted} flex items-center gap-1.5`}>
                  <Clock className={`w-3.5 h-3.5 ${theme.accentText}`} />
                  Manual hours / week:
                </span>
                <span className={`font-bold ${theme.heading}`}>{hoursPerWeek} hrs</span>
              </div>
              <input
                type="range"
                min={5}
                max={80}
                value={hoursPerWeek}
                onChange={(e) => setHoursPerWeek(Number(e.target.value))}
                className="w-full accent-current cursor-pointer"
              />
              <div className="mt-2 flex items-center justify-between text-xs">
                <span className={theme.subtle}>Estimated savings:</span>
                <span className={`font-semibold ${theme.accentText}`}>
                  ~{savedHoursPerWeek} hrs/wk ({savedHoursPerYear.toLocaleString()} hrs/yr)
                </span>
              </div>
            </div>
          </div>

          {/* Right: Sleek Editorial Output Stage */}
          <div className={`lg:col-span-7 lg:pl-10 lg:border-l ${theme.border}`}>
            <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
              <span className={`text-xs font-semibold uppercase tracking-widest ${theme.accentText}`}>
                {active.badge}
              </span>
              <span className="text-xs font-medium text-emerald-500 flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5" />
                Built Together · Aman &amp; Swaraj
              </span>
            </div>

            <h3 className={`text-2xl sm:text-3xl font-bold font-heading ${theme.heading} mb-3`}>{active.solutionTitle}</h3>
            <p className={`text-sm sm:text-base ${theme.muted} leading-relaxed mb-8`}>{active.plainExplanation}</p>

            {/* Animated 3-Step Pipeline */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-8">
              {active.steps.map((step, idx) => {
                const isActive = activeStep === idx;
                return (
                  <div
                    key={idx}
                    className={`py-4 px-4 rounded-2xl border transition-all duration-300 ${
                      isActive
                        ? `${theme.surfaceActive} ${theme.accentBorder} ${theme.heading}`
                        : `${theme.surface} ${theme.border} ${theme.muted}`
                    }`}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <span className={`text-[10px] font-bold tracking-widest ${theme.accentText}`}>0{idx + 1}</span>
                      <span
                        className={`w-1.5 h-1.5 rounded-full ${
                          isActive ? `${theme.dotBg} animate-ping` : 'bg-zinc-500/40'
                        }`}
                      />
                    </div>
                    <div className="text-xs sm:text-sm font-semibold">{step}</div>
                  </div>
                );
              })}
            </div>

            <div className={`pt-5 border-t ${theme.border} flex flex-col sm:flex-row sm:items-center justify-between gap-4`}>
              <div className={`flex flex-wrap items-center gap-x-4 gap-y-1 text-xs ${theme.subtle}`}>
                {active.tech.map((t, i) => (
                  <span key={i}>· {t}</span>
                ))}
              </div>

              <button
                onClick={onBookCall}
                className={`px-6 py-3 rounded-full ${theme.ctaBg} ${theme.ctaText} text-xs font-bold inline-flex items-center justify-center gap-2 shrink-0 transition-colors`}
              >
                <span>Build This for Me</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
