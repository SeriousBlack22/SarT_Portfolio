import React, { useState } from 'react';
import { Cpu, Terminal, Database, Code, Globe, FileCheck, Activity, Cloud } from 'lucide-react';

const CATEGORIES = [
  {
    name: 'AI & LLMs',
    icon: Cpu,
    color: 'text-blue-600',
    skills: ['OpenAI APIs', 'LLMs', 'SLMs', 'AI Agents', 'RAG', 'Prompt Engineering', 'Fine-Tuning', 'Claude 3.5', 'Llama 3']
  },
  {
    name: 'Agent Frameworks',
    icon: Terminal,
    color: 'text-purple-600',
    skills: ['LangChain', 'CrewAI', 'MCP (Model Context Protocol)', 'Custom Multi-Agent Orchestration', 'LangGraph', 'AutoGen']
  },
  {
    name: 'Languages & Frameworks',
    icon: Code,
    color: 'text-emerald-600',
    skills: ['Python', 'FastAPI', 'Flask', 'Next.js', 'React', 'REST APIs', 'GraphQL', 'TypeScript']
  },
  {
    name: 'API & ERP Integration',
    icon: Globe,
    color: 'text-amber-600',
    skills: ['API Development', 'Third-Party API Integration', 'Webhooks', 'SAP Service Layer', 'Enterprise ERP Systems']
  },
  {
    name: 'Data & Vector DBs',
    icon: Database,
    color: 'text-sky-600',
    skills: ['Neo4j', 'GraphDB', 'MongoDB', 'PostgreSQL', 'SQL', 'FAISS', 'Vector Databases', 'Redis']
  },
  {
    name: 'Document Intelligence',
    icon: FileCheck,
    color: 'text-rose-600',
    skills: ['Vision OCR', 'Document Processing', 'Data Extraction', 'Validation Engines', 'Computer Vision']
  },
  {
    name: 'ML & Analytics',
    icon: Activity,
    color: 'text-teal-600',
    skills: ['PyTorch', 'TensorFlow', 'Scikit-Learn', 'NumPy', 'Pandas', 'Image Classification', 'Six Sigma / DPMO']
  },
  {
    name: 'Deployment & DevOps',
    icon: Cloud,
    color: 'text-indigo-600',
    skills: ['Cloud Deployment', 'Docker', 'CI/CD Pipelines', 'Vercel', 'AWS', 'Production Architecture', 'Monitoring']
  }
];

export default function TechStackMatrix({ isDark = false }) {
  const [activeCategory, setActiveCategory] = useState(null);

  return (
    <section id="tech-stack" className={`relative py-24 border-t transition-colors ${
      isDark ? 'bg-[#070a13] border-white/5' : 'bg-white border-slate-200'
    } z-10`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1 rounded-full bg-blue-50 border border-blue-200 text-blue-700 text-xs font-mono uppercase tracking-widest mb-4 font-bold">
            <Cpu className="w-3.5 h-3.5 text-blue-600" />
            <span>ENTERPRISE ENGINEERING TOOLKIT</span>
          </div>

          <h2 className={`text-3xl sm:text-5xl font-black font-heading tracking-tight ${
            isDark ? 'text-white' : 'text-slate-900'
          }`}>
            Our Production <br />
            <span className="bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 bg-clip-text text-transparent">
              Technology Stack
            </span>
          </h2>

          <p className={`mt-4 max-w-2xl text-sm sm:text-base ${
            isDark ? 'text-slate-400' : 'text-slate-600'
          }`}>
            Engineered with modern, battle-tested tools across agent orchestration, distributed cloud infrastructure, vector databases, and enterprise ERP adapters.
          </p>
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {CATEGORIES.map((cat, idx) => {
            const Icon = cat.icon;
            const isHovered = activeCategory === cat.name;

            return (
              <div
                key={idx}
                onMouseEnter={() => setActiveCategory(cat.name)}
                onMouseLeave={() => setActiveCategory(null)}
                className={`p-6 rounded-3xl border transition-all duration-300 flex flex-col justify-between group ${
                  isDark 
                    ? 'bg-gradient-to-b from-[#0c111e] to-[#080c15] border-white/10' 
                    : (isHovered ? 'bg-white border-blue-300 shadow-lg' : 'bg-slate-50 border-slate-200 shadow-sm')
                }`}
              >
                <div>
                  <div className="flex items-center gap-3 mb-4">
                    <div className={`p-2.5 rounded-2xl border ${
                      isDark ? 'bg-white/5 border-white/10' : 'bg-white border-slate-200 shadow-sm'
                    } ${cat.color}`}>
                      <Icon className="w-5 h-5" />
                    </div>
                    <h3 className={`text-base font-bold font-heading ${isDark ? 'text-white' : 'text-slate-900'}`}>
                      {cat.name}
                    </h3>
                  </div>

                  {/* Skills tags */}
                  <div className="flex flex-wrap gap-1.5 pt-2">
                    {cat.skills.map((s, i) => (
                      <span
                        key={i}
                        className={`text-[11px] font-mono px-2.5 py-1 rounded-md border ${
                          isDark 
                            ? 'bg-[#101626] text-slate-300 border-white/5' 
                            : 'bg-white text-slate-700 border-slate-200 shadow-xs'
                        }`}
                      >
                        {s}
                      </span>
                    ))}
                  </div>
                </div>

                <div className={`mt-6 pt-4 border-t flex items-center justify-between text-[10px] font-mono ${
                  isDark ? 'border-white/5 text-slate-500' : 'border-slate-200 text-slate-400'
                }`}>
                  <span className="font-semibold">ENTERPRISE GRADE</span>
                  <span className={`font-bold ${cat.color}`}>VERIFIED V4.8</span>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
