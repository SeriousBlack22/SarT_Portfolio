import React, { useState } from 'react';
import { X, Send, CheckCircle2, ShieldCheck, Sparkles } from 'lucide-react';
import { sound } from '../utils/audio';

export default function ConsultationModal({ isOpen, onClose, isDark = false }) {
  const [selectedService, setSelectedService] = useState('AI & Agentic Automation');
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    timeline: 'Immediate (Next 1-2 weeks)',
    message: ''
  });

  if (!isOpen) return null;

  const services = [
    'AI & Agentic Automation',
    'Enterprise IT & Cloud',
    'Live 1-on-1 Job Support',
    'Technical Interview Prep',
    'Enterprise Architecture Audit'
  ];

  const handleSubmit = (e) => {
    e.preventDefault();
    sound.playHologramChirp();
    setSubmitted(true);
  };

  const handleClose = () => {
    setSubmitted(false);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-md animate-fade-in">
      <div className="absolute inset-0" onClick={handleClose} />

      {/* Modal Dialog */}
      <div className={`relative w-full max-w-2xl rounded-3xl p-6 sm:p-10 border shadow-2xl z-10 max-h-[92vh] overflow-y-auto ${
        isDark ? 'bg-gradient-to-b from-[#111729] to-[#0a0d18] border-cyan-500/40' : 'bg-white border-slate-200'
      }`}>
        
        {/* Close Button */}
        <button
          onClick={handleClose}
          className={`absolute top-6 right-6 p-2 rounded-xl border transition-colors ${
            isDark ? 'bg-white/5 border-white/10 text-slate-400 hover:text-white' : 'bg-slate-100 border-slate-200 text-slate-500 hover:text-slate-900'
          }`}
        >
          <X className="w-5 h-5" />
        </button>

        {!submitted ? (
          <div>
            {/* Header */}
            <div className="mb-6">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-50 border border-blue-200 text-blue-700 text-[11px] font-mono uppercase tracking-widest mb-3 font-bold">
                <Sparkles className="w-3 h-3" />
                <span>CONFIDENTIAL ARCHITECTURAL INQUIRY</span>
              </div>
              <h3 className={`text-2xl sm:text-3xl font-black font-heading tracking-tight ${
                isDark ? 'text-white' : 'text-slate-900'
              }`}>
                Schedule a Briefing with <br />
                <span className="text-blue-600">sarT Engineering Team</span>
              </h3>
              <p className={`mt-2 text-xs sm:text-sm font-sans ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
                Tell us about your automation goals or career support needs. We respond with a tailored architectural proposal within 12 hours.
              </p>
            </div>

            {/* Service Category Pills */}
            <div className="mb-6">
              <label className={`block text-xs font-mono uppercase tracking-wider mb-2 font-bold ${
                isDark ? 'text-slate-300' : 'text-slate-700'
              }`}>
                Select Service Focus:
              </label>
              <div className="flex flex-wrap gap-2">
                {services.map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => {
                      setSelectedService(s);
                      sound.playFlapClick(1.3);
                    }}
                    className={`text-xs font-mono px-3.5 py-1.5 rounded-xl transition-all font-semibold ${
                      selectedService === s
                        ? 'bg-blue-600 text-white shadow-sm'
                        : (isDark ? 'bg-white/5 hover:bg-white/10 text-slate-300 border border-white/5' : 'bg-slate-100 hover:bg-slate-200 text-slate-700 border border-slate-200')
                    }`}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-mono uppercase text-slate-500 mb-1 font-semibold">
                    Full Name *
                  </label>
                  <input
                    required
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="e.g. Alex Mercer"
                    className={`w-full rounded-xl px-4 py-2.5 text-sm font-mono focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                      isDark 
                        ? 'bg-[#080b15] border border-white/10 text-white placeholder-slate-600' 
                        : 'bg-slate-50 border border-slate-300 text-slate-900 placeholder-slate-400'
                    }`}
                  />
                </div>

                <div>
                  <label className="block text-xs font-mono uppercase text-slate-500 mb-1 font-semibold">
                    Work Email *
                  </label>
                  <input
                    required
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="alex@enterprise.com"
                    className={`w-full rounded-xl px-4 py-2.5 text-sm font-mono focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                      isDark 
                        ? 'bg-[#080b15] border border-white/10 text-white placeholder-slate-600' 
                        : 'bg-slate-50 border border-slate-300 text-slate-900 placeholder-slate-400'
                    }`}
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-mono uppercase text-slate-500 mb-1 font-semibold">
                    Organization / Current Role
                  </label>
                  <input
                    type="text"
                    value={formData.company}
                    onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                    placeholder="e.g. Swagelok / Senior Engineer"
                    className={`w-full rounded-xl px-4 py-2.5 text-sm font-mono focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                      isDark 
                        ? 'bg-[#080b15] border border-white/10 text-white placeholder-slate-600' 
                        : 'bg-slate-50 border border-slate-300 text-slate-900 placeholder-slate-400'
                    }`}
                  />
                </div>

                <div>
                  <label className="block text-xs font-mono uppercase text-slate-500 mb-1 font-semibold">
                    Expected Timeline
                  </label>
                  <select
                    value={formData.timeline}
                    onChange={(e) => setFormData({ ...formData, timeline: e.target.value })}
                    className={`w-full rounded-xl px-4 py-2.5 text-sm font-mono focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                      isDark 
                        ? 'bg-[#080b15] border border-white/10 text-white' 
                        : 'bg-slate-50 border border-slate-300 text-slate-900'
                    }`}
                  >
                    <option value="Immediate (Next 1-2 weeks)">Immediate (Next 1-2 weeks)</option>
                    <option value="1 Month">Within 1 Month</option>
                    <option value="Exploratory / Discovery">Exploratory / Discovery</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-mono uppercase text-slate-500 mb-1 font-semibold">
                  Project Scope or Career Goal Details *
                </label>
                <textarea
                  required
                  rows={3}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="Outline your systems architecture requirements, tech stack, or specific support needed..."
                  className={`w-full rounded-xl px-4 py-2.5 text-sm font-mono focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                    isDark 
                      ? 'bg-[#080b15] border border-white/10 text-white placeholder-slate-600' 
                      : 'bg-slate-50 border border-slate-300 text-slate-900 placeholder-slate-400'
                  }`}
                />
              </div>

              <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-4">
                <div className="flex items-center gap-2 text-slate-500 font-mono text-[11px]">
                  <ShieldCheck className="w-4 h-4 text-emerald-600" />
                  <span>256-bit Encrypted Transmission</span>
                </div>

                <button
                  type="submit"
                  className="w-full sm:w-auto px-8 py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs uppercase tracking-wider font-mono transition-all shadow-md flex items-center justify-center gap-2"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>Transmit Specification</span>
                </button>
              </div>
            </form>
          </div>
        ) : (
          <div className="py-8 flex flex-col items-center text-center animate-fade-in">
            <div className="w-16 h-16 rounded-2xl bg-emerald-50 border border-emerald-300 text-emerald-600 flex items-center justify-center mb-6 shadow-sm">
              <CheckCircle2 className="w-8 h-8" />
            </div>

            <h3 className={`text-2xl font-bold font-heading mb-2 ${isDark ? 'text-white' : 'text-slate-900'}`}>
              Transmission Received
            </h3>
            <p className={`text-sm max-w-md mb-6 leading-relaxed ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>
              Thank you, <span className="text-blue-600 font-bold">{formData.name || 'Partner'}</span>. Our core AI/ML engineers (Aman, Swaraj & Rohit) have received your specification regarding{' '}
              <span className="text-purple-600 font-semibold">{selectedService}</span>.
            </p>

            <div className={`p-4 rounded-xl border text-xs font-mono max-w-md w-full text-left space-y-1.5 mb-8 ${
              isDark ? 'bg-white/5 border-white/10 text-slate-400' : 'bg-slate-50 border-slate-200 text-slate-600'
            }`}>
              <div>&bull; Status: <span className="text-emerald-600 font-bold">Triage Queued (Priority P1)</span></div>
              <div>&bull; Response SLA: <span className="font-bold">Within 12 Hours</span></div>
              <div>&bull; Deliverable: Initial Architectural Assessment & SOW</div>
            </div>

            <button
              onClick={handleClose}
              className={`px-6 py-2.5 rounded-xl border font-mono text-xs uppercase tracking-wider transition-colors ${
                isDark ? 'bg-white/10 text-white border-white/20' : 'bg-slate-100 text-slate-800 border-slate-300 hover:bg-slate-200'
              }`}
            >
              Return to Site
            </button>
          </div>
        )}

      </div>
    </div>
  );
}
