import React, { useState } from 'react';
import { Calculator, ArrowRight, Sparkles } from 'lucide-react';

export default function RoiCalculator({ onOpenConsultation, isDark = false }) {
  const [volume, setVolume] = useState(1500);
  const [manualMinutes, setManualMinutes] = useState(25);
  const [hourlyRate, setHourlyRate] = useState(45);

  const manualHoursMonth = (volume * manualMinutes) / 60;
  const currentCostMonth = manualHoursMonth * hourlyRate;
  
  const automatedHoursSaved = manualHoursMonth * 0.85;
  const monthlySavings = currentCostMonth * 0.85;
  const annualSavings = monthlySavings * 12;

  return (
    <section id="roi" className={`relative py-24 border-t transition-colors ${
      isDark ? 'bg-[#060812] border-white/5' : 'bg-white border-slate-200'
    } z-10`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs font-mono uppercase tracking-widest mb-4 font-bold">
            <Calculator className="w-3.5 h-3.5" />
            <span>BUSINESS IMPACT & AUTOMATION ROI ESTIMATOR</span>
          </div>

          <h2 className={`text-3xl sm:text-5xl font-black font-heading tracking-tight ${
            isDark ? 'text-white' : 'text-slate-900'
          }`}>
            Calculate Your Organization&apos;s <br />
            <span className="bg-gradient-to-r from-emerald-600 via-blue-600 to-indigo-600 bg-clip-text text-transparent">
              Automation Savings
            </span>
          </h2>

          <p className={`mt-4 max-w-2xl text-sm sm:text-base ${
            isDark ? 'text-slate-400' : 'text-slate-600'
          }`}>
            See the tangible impact of replacing manual PO data entry, document review, and repetitive workflows with sarT&apos;s coordinated multi-agent swarms.
          </p>
        </div>

        {/* Interactive Calculator Shell */}
        <div className={`w-full max-w-5xl mx-auto p-8 sm:p-10 rounded-3xl border shadow-xl grid grid-cols-1 lg:grid-cols-2 gap-10 ${
          isDark 
            ? 'bg-gradient-to-b from-[#0d1322] to-[#070a14] border-white/10' 
            : 'bg-gradient-to-b from-slate-50 to-white border-slate-200'
        }`}>
          
          {/* Left Column: Sliders */}
          <div className="space-y-8">
            <div>
              <div className="flex items-center justify-between text-xs font-mono uppercase tracking-wider text-slate-700 mb-2 font-bold">
                <span>Monthly Document / PO Volume</span>
                <span className="text-blue-600 font-bold text-sm">{volume.toLocaleString()} units</span>
              </div>
              <input
                type="range"
                min="200"
                max="10000"
                step="100"
                value={volume}
                onChange={(e) => setVolume(Number(e.target.value))}
                className="w-full h-2.5 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
              />
              <div className="flex justify-between text-[10px] font-mono text-slate-400 mt-1 font-semibold">
                <span>200</span>
                <span>5,000</span>
                <span>10,000+</span>
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between text-xs font-mono uppercase tracking-wider text-slate-700 mb-2 font-bold">
                <span>Manual Processing Time per Item</span>
                <span className="text-blue-600 font-bold text-sm">{manualMinutes} minutes</span>
              </div>
              <input
                type="range"
                min="5"
                max="60"
                step="5"
                value={manualMinutes}
                onChange={(e) => setManualMinutes(Number(e.target.value))}
                className="w-full h-2.5 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
              />
              <div className="flex justify-between text-[10px] font-mono text-slate-400 mt-1 font-semibold">
                <span>5 mins</span>
                <span>30 mins</span>
                <span>60 mins</span>
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between text-xs font-mono uppercase tracking-wider text-slate-700 mb-2 font-bold">
                <span>Blended Team Hourly Rate</span>
                <span className="text-blue-600 font-bold text-sm">${hourlyRate} / hr</span>
              </div>
              <input
                type="range"
                min="20"
                max="150"
                step="5"
                value={hourlyRate}
                onChange={(e) => setHourlyRate(Number(e.target.value))}
                className="w-full h-2.5 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
              />
              <div className="flex justify-between text-[10px] font-mono text-slate-400 mt-1 font-semibold">
                <span>$20/hr</span>
                <span>$75/hr</span>
                <span>$150/hr</span>
              </div>
            </div>

            <div className={`p-4 rounded-2xl border text-xs font-mono flex items-start gap-2 ${
              isDark ? 'bg-white/5 border-white/5 text-slate-400' : 'bg-white border-slate-200 text-slate-600 shadow-sm'
            }`}>
              <Sparkles className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
              <span>
                Based on proven benchmarks from Swagelok PO-to-SO deployment and Shell tender compliance automation.
              </span>
            </div>
          </div>

          {/* Right Column: Dynamic Projected Impact Card */}
          <div className="p-8 rounded-3xl bg-gradient-to-b from-[#090d16] to-[#0f172a] text-white flex flex-col justify-between shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-44 h-44 bg-blue-500/15 rounded-full blur-3xl pointer-events-none" />

            <div>
              <div className="text-xs font-mono uppercase tracking-widest text-slate-400 mb-1 font-semibold">
                Projected Annual Impact
              </div>
              <div className="text-4xl sm:text-5xl font-black font-heading text-emerald-400 tracking-tight mb-6">
                ${Math.round(annualSavings).toLocaleString()}
                <span className="text-xs font-mono text-slate-400 font-normal block mt-1">
                  Estimated Net Annual Savings
                </span>
              </div>

              <div className="grid grid-cols-2 gap-4 py-4 border-y border-white/10 font-mono mb-6">
                <div>
                  <div className="text-[10px] uppercase text-slate-400">Monthly Savings</div>
                  <div className="text-lg font-bold text-white mt-0.5">
                    ${Math.round(monthlySavings).toLocaleString()}
                  </div>
                </div>
                <div>
                  <div className="text-[10px] uppercase text-slate-400">Hours Saved/Mo</div>
                  <div className="text-lg font-bold text-blue-400 mt-0.5">
                    {Math.round(automatedHoursSaved).toLocaleString()} hrs
                  </div>
                </div>
                <div>
                  <div className="text-[10px] uppercase text-slate-400">Turnaround Time</div>
                  <div className="text-lg font-bold text-white mt-0.5">
                    -85% Speed
                  </div>
                </div>
                <div>
                  <div className="text-[10px] uppercase text-slate-400">Estimated ROI</div>
                  <div className="text-lg font-bold text-emerald-400 mt-0.5">
                    &lt; 60 Days
                  </div>
                </div>
              </div>
            </div>

            <button
              onClick={onOpenConsultation}
              className="w-full py-4 px-6 rounded-2xl bg-gradient-to-r from-blue-500 to-emerald-500 text-white font-mono font-bold text-xs uppercase tracking-wider transition-all shadow-lg hover:brightness-110 flex items-center justify-center gap-2"
            >
              <span>Schedule Architecture Audit</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

        </div>

      </div>
    </section>
  );
}
