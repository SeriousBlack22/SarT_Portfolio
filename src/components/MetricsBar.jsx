import React from 'react';

export default function MetricsBar({ isDark = false }) {
  const metrics = [
    {
      value: "100+",
      label: "Projects Delivered",
      sub: "Production agentic workflows & enterprise platforms",
      color: "text-blue-600",
      borderColor: "border-blue-200"
    },
    {
      value: "14+",
      label: "Enterprise Clients",
      sub: "Global leaders across energy, manufacturing & tech",
      color: "text-emerald-600",
      borderColor: "border-emerald-200"
    },
    {
      value: "99.4%",
      label: "Interview Pass Rate",
      sub: "Engineers mentored into tier-1 and FAANG roles",
      color: "text-purple-600",
      borderColor: "border-purple-200"
    },
    {
      value: "24 / 7",
      label: "Dedicated Job Support",
      sub: "Real-time production escalations & live debugging",
      color: "text-amber-600",
      borderColor: "border-amber-200"
    }
  ];

  const clients = [
    { name: "Shell", tier: "Fortune 500 Energy" },
    { name: "Wipro", tier: "Global IT Leader" },
    { name: "Flipkart", tier: "E-Commerce Giant" },
    { name: "Swagelok", tier: "Industrial Fluids" },
    { name: "Jewelex Pvt. Ltd.", tier: "Global Manufacturing" },
    { name: "Turing", tier: "AI Talent Network" },
    { name: "Outlier AI", tier: "LLM Alignment" },
    { name: "Micro1", tier: "Vetted Tech Talent" },
    { name: "ArrowAI", tier: "AI Intelligence" },
    { name: "Alligner", tier: "AI Architecture" },
    { name: "EaseworkAI", tier: "Workflow Automation" },
    { name: "Network Tech Lab", tier: "Systems Infra" }
  ];

  return (
    <section className={`relative py-16 border-y transition-colors ${
      isDark ? 'bg-[#070b14] border-white/5' : 'bg-white border-slate-200'
    } z-10`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Quantitative Performance Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {metrics.map((m, idx) => (
            <div
              key={idx}
              className={`p-6 rounded-3xl border transition-all duration-300 relative group overflow-hidden ${
                isDark 
                  ? `bg-gradient-to-b from-[#0d121f] to-[#090d16] border-white/10 shadow-cyber-card` 
                  : `bg-gradient-to-b from-white to-slate-50 ${m.borderColor} shadow-sm hover:shadow-lg`
              }`}
            >
              <div className={`text-4xl sm:text-5xl font-black font-heading tracking-tight ${m.color} mb-2`}>
                {m.value}
              </div>
              <div className={`text-sm font-bold font-heading tracking-wide uppercase mb-1 ${
                isDark ? 'text-white' : 'text-slate-900'
              }`}>
                {m.label}
              </div>
              <div className={`text-xs font-sans leading-relaxed ${
                isDark ? 'text-slate-400' : 'text-slate-600 font-medium'
              }`}>
                {m.sub}
              </div>
            </div>
          ))}
        </div>

        {/* Enterprise Client Trust Ribbon */}
        <div className="flex flex-col items-center text-center">
          <p className="text-xs font-mono uppercase tracking-widest text-slate-500 mb-8 flex items-center gap-2 font-semibold">
            <span className="w-8 h-[1px] bg-slate-300"></span>
            <span>TRUSTED & DEPLOYED ACROSS ENTERPRISE LEADERS</span>
            <span className="w-8 h-[1px] bg-slate-300"></span>
          </p>

          <div className="w-full flex flex-wrap items-center justify-center gap-3 sm:gap-4">
            {clients.map((c, i) => (
              <div
                key={i}
                className={`px-4 py-2.5 rounded-xl border transition-all duration-300 flex items-center gap-2 group cursor-default ${
                  isDark 
                    ? 'bg-[#0c111e]/90 hover:bg-[#11172a] border-white/5 hover:border-blue-400/40' 
                    : 'bg-slate-50 hover:bg-white border-slate-200 hover:border-blue-300 shadow-sm'
                }`}
              >
                <span className="w-2 h-2 rounded-full bg-blue-600" />
                <span className={`text-sm font-bold font-heading transition-colors ${
                  isDark ? 'text-slate-300 group-hover:text-white' : 'text-slate-800 group-hover:text-blue-600'
                }`}>
                  {c.name}
                </span>
                <span className="text-[10px] font-mono text-slate-400 border-l border-slate-300 pl-2">
                  {c.tier}
                </span>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
