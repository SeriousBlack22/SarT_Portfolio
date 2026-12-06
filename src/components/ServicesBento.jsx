import React, { useState } from 'react';
import { Bot, Server, Headphones, GraduationCap, ArrowRight, CheckCircle2, Cpu, Terminal, Zap } from 'lucide-react';

export default function ServicesBento({ onSelectSimulator, onOpenConsultation, isDark = false }) {
  const [activeHover, setActiveHover] = useState(null);

  const services = [
    {
      id: 'ai-automation',
      simId: 'swagelok',
      title: 'AI & Agentic Automation',
      tagline: 'AUTONOMOUS MULTI-AGENT SWARMS & ENTERPRISE LLM/SLM RAG',
      icon: Bot,
      accent: 'cyan',
      badge: 'CORE FLAGSHIP',
      description:
        'We design autonomous multi-agent workflows where AI agents collaborate, reason, extract unstructured data, validate business constraints, and execute mission-critical transactions directly into ERPs like SAP.',
      capabilities: [
        'Multi-Agent Orchestration (LangChain, CrewAI, AutoGen, MCP)',
        'Enterprise RAG & GraphDB (Neo4j, Vector DBs, Hybrid Search)',
        'SAP Service Layer & Legacy ERP Direct Two-Way Sync',
        'Visual Inspection & Manufacturing Defect AI (Computer Vision)',
        'Custom Fine-Tuning & Small Language Models (SLMs) for Edge'
      ],
      tech: ['LangChain', 'CrewAI', 'MCP', 'FastAPI', 'Neo4j', 'Python', 'SAP'],
      featuredMetric: '85% Reduction in Transaction Processing Time'
    },
    {
      id: 'enterprise-it',
      simId: 'shell',
      title: 'Enterprise IT Solutions',
      tagline: 'SCALABLE CLOUD ARCHITECTURE, APIS & DATA PIPELINES',
      icon: Server,
      accent: 'purple',
      badge: 'HIGH-PERFORMANCE',
      description:
        'End-to-end full-stack engineering and cloud-native infrastructure. We build responsive microservices, sub-second latency APIs, automated scraping pipelines, and production CI/CD architectures that scale.',
      capabilities: [
        'Full-Stack Web Platforms (React, Next.js, Node.js, FastAPI)',
        'Cloud-Native DevOps (Docker, Kubernetes, CI/CD, AWS, Vercel)',
        'Automated Scraping & Real-Time Financial ETL (Selenium, Celery)',
        'Enterprise Database Architecture (PostgreSQL, MongoDB, Redis)',
        'Zero-Trust Security, Webhooks & Third-Party Integrations'
      ],
      tech: ['Next.js', 'React', 'Docker', 'AWS', 'PostgreSQL', 'FastAPI', 'Redis'],
      featuredMetric: '99.99% Availability on High-Throughput Workloads'
    },
    {
      id: 'job-support',
      simId: 'jobsupport',
      title: 'Live 1-on-1 Job Support',
      tagline: 'REAL-TIME PRODUCTION ASSISTANCE & SENIOR ARCHITECT GUIDANCE',
      icon: Headphones,
      accent: 'emerald',
      badge: 'CONFIDENTIAL & 24/7',
      description:
        'Stuck on a high-stakes production ticket or complex architecture task? Our senior engineers pair with you in real-time to debug code, design solutions, unblock sprints, and ensure flawless delivery in your current job.',
      capabilities: [
        'Dedicated Senior Architect On-Call for Your Tech Stack',
        'Live Screen-Share Debugging & Production Issue Triage',
        'Agentic AI, Full-Stack, Cloud & DevOps Sprint Unblocking',
        'Code Reviews & Clean Architecture Refactoring before PR submission',
        'Confidential, Flexible Hours (US/EU/APAC Timezones Supported)'
      ],
      tech: ['Python', 'Agentic AI', 'Java', 'React', 'DevOps', 'System Architecture'],
      featuredMetric: '100% Sprint Deliverable Completion for Mentees'
    },
    {
      id: 'interview-prep',
      simId: 'interview',
      title: 'Interview Support & Mastery',
      tagline: 'CRACK MAANG & TIER-1 AI/FULL-STACK ENGINEERING ROLES',
      icon: GraduationCap,
      accent: 'amber',
      badge: 'CAREER VELOCITY',
      description:
        'Tailored 1-on-1 preparation with engineers who have cleared and designed interviews at top tech companies. Master complex system design, live coding rounds, agentic AI architecture, and behavioral leadership.',
      capabilities: [
        '1-on-1 Realistic Mock Technical & System Design Interviews',
        'Agentic AI / LLM Engineer Domain-Specific Drill Rounds',
        'Live Coding, Concurrency & Data Structures Deep-Dives',
        'Resume Overhaul with Verifiable Enterprise Production Projects',
        'Offer Negotiation Strategy to Maximize Total Compensation'
      ],
      tech: ['System Design', 'Algorithms', 'AI Architecture', 'Mock Rounds', 'Negotiation'],
      featuredMetric: '99.4% First-Pass Interview Success Rate'
    }
  ];

  return (
    <section id="act-3" className={`relative py-24 border-t transition-colors ${
      isDark ? 'bg-obsidian-950 border-white/5' : 'bg-slate-50/60 border-slate-200'
    } z-10 scroll-mt-16`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1 rounded-full bg-blue-50 border border-blue-200 text-blue-700 text-xs font-mono uppercase tracking-widest mb-4 font-bold">
            <Cpu className="w-3.5 h-3.5 text-blue-600" />
            <span>ACT 03 // FOUR SPECIALIZED SERVICE PILLARS</span>
          </div>

          <h2 className={`text-3xl sm:text-5xl font-black font-heading tracking-tight max-w-3xl ${
            isDark ? 'text-white' : 'text-slate-900'
          }`}>
            Surgical Solutions for <br />
            <span className="bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 bg-clip-text text-transparent">
              Enterprises & Tech Professionals
            </span>
          </h2>

          <p className={`mt-4 max-w-2xl text-base sm:text-lg ${
            isDark ? 'text-slate-400' : 'text-slate-600'
          }`}>
            Whether you need enterprise-grade autonomous systems built from scratch or dedicated 1-on-1 support to excel in your technical career, sarT delivers measurable velocity.
          </p>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {services.map((s) => {
            const IconComponent = s.icon;
            const isCyan = s.accent === 'cyan';
            const isPurple = s.accent === 'purple';
            const isEmerald = s.accent === 'emerald';
            const isAmber = s.accent === 'amber';

            let badgeBg = 'bg-blue-50 text-blue-700 border-blue-200';
            let iconColor = 'text-blue-600';
            let iconBg = 'bg-blue-50';

            if (isPurple) {
              badgeBg = 'bg-purple-50 text-purple-700 border-purple-200';
              iconColor = 'text-purple-600';
              iconBg = 'bg-purple-50';
            } else if (isEmerald) {
              badgeBg = 'bg-emerald-50 text-emerald-700 border-emerald-200';
              iconColor = 'text-emerald-600';
              iconBg = 'bg-emerald-50';
            } else if (isAmber) {
              badgeBg = 'bg-amber-50 text-amber-700 border-amber-200';
              iconColor = 'text-amber-600';
              iconBg = 'bg-amber-50';
            }

            return (
              <div
                key={s.id}
                onMouseEnter={() => setActiveHover(s.id)}
                onMouseLeave={() => setActiveHover(null)}
                className={`p-8 rounded-3xl border transition-all duration-300 relative group flex flex-col justify-between ${
                  isDark 
                    ? 'bg-gradient-to-b from-[#0d1322] to-[#080b15] border-white/10 hover:border-blue-400/50 shadow-2xl' 
                    : 'bg-white border-slate-200/90 shadow-sm hover:shadow-xl hover:border-blue-300'
                }`}
              >
                {/* Header Row */}
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <div className="flex items-center gap-3">
                      <div className={`p-3 rounded-2xl border border-slate-200 ${iconBg} ${iconColor} shadow-sm`}>
                        <IconComponent className="w-6 h-6" />
                      </div>
                      <div>
                        <div className="text-[11px] font-mono uppercase tracking-widest text-slate-500 font-semibold">
                          {s.tagline}
                        </div>
                        <h3 className={`text-2xl font-bold font-heading ${isDark ? 'text-white' : 'text-slate-900'}`}>
                          {s.title}
                        </h3>
                      </div>
                    </div>

                    <span className={`text-[10px] font-mono uppercase px-3 py-1 rounded-full border font-bold ${badgeBg}`}>
                      {s.badge}
                    </span>
                  </div>

                  <p className={`text-sm sm:text-base leading-relaxed mb-6 font-sans ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>
                    {s.description}
                  </p>

                  {/* Capabilities List */}
                  <div className="space-y-2.5 mb-8">
                    {s.capabilities.map((c, i) => (
                      <div key={i} className="flex items-start gap-2.5 text-xs sm:text-sm">
                        <CheckCircle2 className={`w-4 h-4 shrink-0 mt-0.5 ${iconColor}`} />
                        <span className={isDark ? 'text-slate-300' : 'text-slate-700 font-medium'}>{c}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Bottom Row & Actions */}
                <div className={`pt-6 border-t ${isDark ? 'border-white/10' : 'border-slate-100'}`}>
                  {/* Metric Ribbon */}
                  <div className="mb-4 text-xs font-mono flex items-center justify-between">
                    <span className={`flex items-center gap-1.5 ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
                      <Zap className={`w-3.5 h-3.5 ${iconColor}`} />
                      <span>Impact:</span>
                    </span>
                    <span className={`font-bold ${isDark ? 'text-white' : 'text-slate-900'}`}>{s.featuredMetric}</span>
                  </div>

                  {/* Tech Badges */}
                  <div className="flex flex-wrap gap-1.5 mb-6">
                    {s.tech.map((t) => (
                      <span
                        key={t}
                        className={`text-[11px] font-mono px-2.5 py-1 rounded-lg border ${
                          isDark 
                            ? 'bg-white/5 text-slate-300 border-white/5' 
                            : 'bg-slate-100 text-slate-700 border-slate-200'
                        }`}
                      >
                        {t}
                      </span>
                    ))}
                  </div>

                  {/* CTA Buttons */}
                  <div className="flex items-center gap-3">
                    <button
                      onClick={() => onSelectSimulator(s.simId)}
                      className={`flex-1 py-3 px-4 rounded-xl border text-xs font-mono uppercase tracking-wider font-semibold flex items-center justify-center gap-2 transition-colors ${
                        isDark 
                          ? 'bg-white/5 hover:bg-white/10 border-white/10 text-slate-200' 
                          : 'bg-slate-100 hover:bg-slate-200 border-slate-200 text-slate-800 shadow-sm'
                      }`}
                    >
                      <Terminal className="w-3.5 h-3.5 text-blue-600" />
                      <span>Simulate in Live Terminal</span>
                    </button>

                    <button
                      onClick={onOpenConsultation}
                      className="py-3 px-5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs font-mono uppercase tracking-wider flex items-center gap-1.5 transition-colors shadow-md"
                    >
                      <span>Engage</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
