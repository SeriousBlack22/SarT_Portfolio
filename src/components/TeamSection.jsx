import React from 'react';
import { Users, ArrowRight } from 'lucide-react';

const TEAM = [
  {
    name: 'Aman Gupta',
    role: 'AI / ML Engineer & Co-Founder',
    initials: 'AG',
    badgeColor: 'from-blue-600 to-indigo-600',
    accentColor: 'text-blue-600',
    borderColor: 'border-blue-200',
    bio: 'Specialist in Agentic AI architectures, autonomous multi-agent swarms, Model Context Protocol (MCP), and enterprise LLM fine-tuning. Lead architect for Swagelok and Shell automation pipelines.',
    domains: ['Agentic AI', 'Multi-Agent Swarms', 'MCP Protocol', 'LLM/SLM Fine-Tuning', 'LangChain/CrewAI'],
    experience: 'Ex-AI Research & Production Agent Deployments'
  },
  {
    name: 'Swaraj Borse',
    role: 'AI / ML Engineer & Co-Founder',
    initials: 'SB',
    badgeColor: 'from-indigo-600 to-purple-600',
    accentColor: 'text-indigo-600',
    borderColor: 'border-indigo-200',
    bio: 'Enterprise systems specialist bridging AI layers with legacy SAP ERPs, Graph RAG databases, and high-frequency data pipelines. Spearheaded Jewelex metal rate and ArrowAI knowledge graph systems.',
    domains: ['Graph RAG & Neo4j', 'SAP Service Layer', 'FastAPI & Microservices', 'Real-Time ETL', 'Vector Embeddings'],
    experience: 'Enterprise ERP Integrations & Distributed Pipelines'
  },
  {
    name: 'Rohit Kumhar',
    role: 'Software Developer & Lead Mentor',
    initials: 'RK',
    badgeColor: 'from-purple-600 to-pink-600',
    accentColor: 'text-purple-600',
    borderColor: 'border-purple-200',
    bio: 'Full-stack software architect and tech interview mentor. Has guided 500+ engineers into top-tier tech and FAANG roles while architecting responsive cloud platforms and scalable distributed systems.',
    domains: ['Full-Stack Systems', 'Cloud & DevOps', 'FAANG System Design', '1-on-1 Job Support', 'Mock Interview Coaching'],
    experience: 'Mentored 500+ Engineers & Full-Stack Architect'
  }
];

export default function TeamSection({ onOpenConsultation, isDark = false }) {
  return (
    <section id="act-5" className={`relative py-24 border-t transition-colors ${
      isDark ? 'bg-obsidian-950 border-white/5' : 'bg-slate-50/70 border-slate-200'
    } z-10 scroll-mt-16`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1 rounded-full bg-blue-50 border border-blue-200 text-blue-700 text-xs font-mono uppercase tracking-widest mb-4 font-bold">
            <Users className="w-3.5 h-3.5 text-blue-600" />
            <span>ACT 05 // FOUNDING CORE ARCHITECTS</span>
          </div>

          <h2 className={`text-3xl sm:text-5xl font-black font-heading tracking-tight ${
            isDark ? 'text-white' : 'text-slate-900'
          }`}>
            Meet the Engineers <br />
            <span className="bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 bg-clip-text text-transparent">
              Behind the Systems
            </span>
          </h2>

          <p className={`mt-4 max-w-2xl text-sm sm:text-base ${
            isDark ? 'text-slate-400' : 'text-slate-600'
          }`}>
            A focused team of AI/ML engineers and developers delivering end-to-end solutions — from architecture to deployment and career acceleration.
          </p>
        </div>

        {/* Team Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {TEAM.map((member, i) => (
            <div
              key={i}
              className={`p-8 rounded-3xl border transition-all duration-300 flex flex-col justify-between group relative overflow-hidden ${
                isDark 
                  ? 'bg-gradient-to-b from-[#0e1322] to-[#080b15] border-white/10 shadow-2xl' 
                  : 'bg-white border-slate-200/90 shadow-sm hover:shadow-xl'
              }`}
            >
              <div>
                {/* Avatar Badge */}
                <div className="flex items-center justify-between mb-6">
                  <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${member.badgeColor} p-[2px] shadow-md`}>
                    <div className="w-full h-full bg-white rounded-2xl flex items-center justify-center font-heading font-black text-xl text-slate-900">
                      {member.initials}
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
                    <span className="text-[10px] font-mono uppercase tracking-wider text-slate-500 font-bold">Available</span>
                  </div>
                </div>

                {/* Name & Title */}
                <h3 className={`text-2xl font-bold font-heading mb-1 ${isDark ? 'text-white' : 'text-slate-900'}`}>
                  {member.name}
                </h3>
                <div className={`text-xs font-mono font-bold uppercase tracking-wider ${member.accentColor} mb-4`}>
                  {member.role}
                </div>

                <p className={`text-xs sm:text-sm leading-relaxed font-sans mb-6 ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>
                  {member.bio}
                </p>

                {/* Domain Badges */}
                <div className="space-y-2 mb-6">
                  <div className="text-[10px] font-mono uppercase tracking-wider text-slate-400 font-semibold">Core Expertise:</div>
                  <div className="flex flex-wrap gap-1.5">
                    {member.domains.map((d, idx) => (
                      <span
                        key={idx}
                        className={`text-[10px] font-mono px-2.5 py-1 rounded-lg border ${
                          isDark ? 'bg-[#101728] text-slate-300 border-white/5' : 'bg-slate-100 text-slate-700 border-slate-200'
                        }`}
                      >
                        {d}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Bottom Action */}
              <div className={`pt-4 border-t flex items-center justify-between ${isDark ? 'border-white/5' : 'border-slate-100'}`}>
                <span className="text-[11px] font-mono text-slate-400 font-medium">{member.experience}</span>
                <button
                  onClick={onOpenConsultation}
                  className="text-xs font-mono font-bold text-blue-600 hover:text-blue-700 flex items-center gap-1"
                >
                  Connect <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
