import React, { useState } from 'react';
import { Layers, CheckCircle2, ChevronRight, Cpu } from 'lucide-react';

const PROJECTS = [
  {
    id: '01',
    client: 'Swagelok — Multi-Region Distributors',
    regions: 'Dibert Valve Swagelok · Northern California Swagelok · UK Swagelok',
    title: 'Multi-Agent Procurement Workflow Automation (PO → SO)',
    category: 'multi-agent',
    categoryLabel: 'Multi-Agent Orchestration',
    tagline: 'Automate the end-to-end Purchase Order to Sales Order lifecycle using a coordinated multi-agent system.',
    highlights: [
      'Multi-agent orchestration workflow spanning PO intake, extraction, validation, and Sales Order creation',
      'Intelligent Email Agent continuously monitors inboxes, identifies incoming POs, and routes them into processing pipeline',
      'Specialized AI agents for data extraction, field validation, and document classification across regional distributors',
      'Direct integration with SAP Service Layer for automated Sales Order creation inside enterprise ERP',
      'Exception handling with human-in-the-loop validation for edge cases, guaranteeing 100% data integrity'
    ],
    tech: ['AI Agents', 'OpenAI APIs', 'LangChain', 'Python', 'FastAPI', 'SAP Service Layer', 'OCR', 'MongoDB'],
    impact: '85% time reduction · 10,000+ monthly orders automated · Direct SAP ERP sync'
  },
  {
    id: '02',
    client: 'Shell Global',
    regions: 'Energy & Offshore Operations',
    title: 'AI Tender Validation & Compliance System',
    category: 'doc-ai',
    categoryLabel: 'Document Intelligence',
    tagline: 'Build an AI-powered system to automate the analysis and validation of complex tender documents, reducing manual review cycles.',
    highlights: [
      'Autonomous AI agents analyze, validate, and verify tender documents against strict global compliance requirements',
      'Automated document verification using LLMs for semantic understanding of unstructured tender clauses and specs',
      'Robust pipelines extract and validate mandatory requirements from multi-section technical tender packages',
      'Automated detection of missing certifications and compliance gaps, flagging risks prior to human evaluation',
      'Structured validation reports delivered with actionable pass/fail indicators and remediation roadmaps'
    ],
    tech: ['AI Agents', 'LLMs', 'OpenAI APIs', 'Python', 'Document Processing', 'Data Extraction'],
    impact: '82% faster review cycle · Zero missed compliance clauses · Accelerated bid evaluations'
  },
  {
    id: '03',
    client: 'ArrowAI',
    regions: 'Enterprise Knowledge Engineering',
    title: 'GraphDB Procurement Intelligence Chatbot',
    category: 'multi-agent',
    categoryLabel: 'Graph RAG & Knowledge Graphs',
    tagline: 'Create a procurement intelligence assistant powered by a knowledge graph, enabling natural language access to procurement data.',
    highlights: [
      'Designed and built a Neo4j-based procurement knowledge graph capturing entities, supplier relationships, and transactional data',
      'Conversational AI assistant answering complex procurement inquiries by traversing connected graph relationships',
      'Graph RAG (Retrieval-Augmented Generation) pipelines combining structured knowledge graph retrieval with LLM generation',
      'Automatic Cypher query synthesis using LLMs, translating complex business questions into precise graph queries',
      'Delivered real-time procurement insights through an intuitive natural language interface for business leaders'
    ],
    tech: ['AI Agents', 'RAG', 'LangChain', 'CrewAI', 'Python', 'Neo4j', 'GraphDB', 'FastAPI', 'SQL'],
    impact: 'Sub-second graph traversals · Instant supplier dependency analysis · High-fidelity answers'
  },
  {
    id: '04',
    client: 'Jewelex Pvt. Ltd.',
    regions: 'Global Precious Metals & Gems',
    title: 'Automated Real-Time Metal Rate Pipeline',
    category: 'enterprise-it',
    categoryLabel: 'Data & ETL Engineering',
    tagline: 'Develop an AI-powered automation solution to streamline daily precious metal rate processing and reporting for business stakeholders.',
    highlights: [
      'Automated collection of live precious metal rates from trusted international market sources using intelligent web scraping',
      'AI-powered validation workflow to structure and verify incoming market data for consistency and precision',
      'Applied client-specific business logic for metal rate calculations, accommodating margin tiers and custom pricing formulas',
      'Automated scheduled distribution of daily rate reports to executives and global sales desks',
      'Eliminated manual entry errors and provided instant pricing consistency across international branches'
    ],
    tech: ['AI Agents', 'OpenAI APIs', 'Python', 'Selenium', 'Scheduling Automation', 'Data Processing'],
    impact: '100% automated daily reporting · Zero pricing discrepancies · Scaled to international desks'
  },
  {
    id: '05',
    client: 'Internal Enterprise Product',
    regions: 'Supply Chain & Manufacturing',
    title: 'AI-Powered Supply Chain & Inventory Optimization System',
    category: 'enterprise-it',
    categoryLabel: 'Predictive Analytics',
    tagline: 'Comprehensive web-based platform for analyzing and optimizing inventory management using predictive analytics.',
    highlights: [
      'Full-stack Supply Chain Management system with interactive dashboards for real-time inventory telemetry',
      'Implemented Economic Order Quantity (EOQ), Safety Stock estimation, and Reorder Point algorithms',
      'Built cost breakdown and optimization engines delivering actionable recommendations to cut holding costs',
      'Developed demand pattern analysis with rolling averages and seasonality detection from historical logs',
      'Deployed as a production-ready application with Flask backend, interactive UI, and cloud-native architecture'
    ],
    tech: ['Analytics Engine', 'Python', 'Flask', 'NumPy', 'Pandas', 'Plotly', 'SQLAlchemy'],
    impact: '24% average holding cost reduction · Automated reorder triggers · Real-time inventory insights'
  },
  {
    id: '06',
    client: 'Internal Enterprise Product',
    regions: 'Computer Vision & Factory QC',
    title: 'AI Visual Quality Inspection — Defect Recognition System',
    category: 'doc-ai',
    categoryLabel: 'Computer Vision ML',
    tagline: 'Deep learning vision model for automated visual defect detection in manufacturing, classifying components in real time.',
    highlights: [
      'Developed an ML-based visual inspection system for automated defect detection using computer vision classification',
      'Custom training pipeline to train models on labeled industrial defect datasets (positive/negative anomalies)',
      'Engineered for factory quality control use cases — detecting surface micro-cracks, flaws, and structural deviations',
      'Optimized model inference pipeline for high-fps defect recognition directly from factory conveyor line cameras'
    ],
    tech: ['Machine Learning', 'Computer Vision', 'Python', 'Image Classification', 'Training Pipeline'],
    impact: '98.7% defect detection accuracy · Real-time production line inference · Zero human eye fatigue'
  },
  {
    id: '07',
    client: 'Internal Enterprise Product',
    regions: 'Six Sigma & Industrial Operations',
    title: 'Manufacturing Quality Analytics (DPMO Analyzer)',
    category: 'enterprise-it',
    categoryLabel: 'Six Sigma Quality Engine',
    tagline: 'Quality analytics engine to calculate and analyze Defects Per Million Opportunities (DPMO) — core Six Sigma metric.',
    highlights: [
      'Developed a DPMO analysis platform for tracking manufacturing quality metrics aligned with Six Sigma methodology',
      'Automated defect rate calculations and statistical sigma level assessments from production streams',
      'Built reporting capabilities for quality trend analysis across factory lines, machines, and operational shifts',
      'Designed for manufacturing floor integration, delivering immediate, actionable quality insights to plant managers'
    ],
    tech: ['Quality Analytics', 'Python', 'Six Sigma / DPMO', 'Data Analysis', 'Reporting'],
    impact: 'Automated Six Sigma tracking · Shift-level anomaly detection · Enterprise plant floor adoption'
  }
];

export default function ProjectsShowcase({ onOpenConsultation, isDark = false }) {
  const [filter, setFilter] = useState('all');
  const [expandedId, setExpandedId] = useState('01');

  const filtered = filter === 'all' 
    ? PROJECTS 
    : PROJECTS.filter((p) => p.category === filter);

  return (
    <section id="act-4" className={`relative py-24 border-t transition-colors ${
      isDark ? 'bg-obsidian-950 border-white/5' : 'bg-white border-slate-200'
    } z-10 scroll-mt-16`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-1 rounded-full bg-blue-50 border border-blue-200 text-blue-700 text-xs font-mono uppercase tracking-widest mb-4 font-bold">
            <Layers className="w-3.5 h-3.5" />
            <span>ACT 04 // 7 PROVEN ENTERPRISE DEPLOYMENTS</span>
          </div>

          <h2 className={`text-3xl sm:text-5xl font-black font-heading tracking-tight ${
            isDark ? 'text-white' : 'text-slate-900'
          }`}>
            Production Implementations, <br />
            <span className="bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 bg-clip-text text-transparent">
              Not Empty Proof-of-Concepts
            </span>
          </h2>

          <p className={`mt-4 max-w-2xl text-sm sm:text-base ${
            isDark ? 'text-slate-400' : 'text-slate-600'
          }`}>
            From Swagelok's multi-agent procurement ERP pipelines to Shell's offshore tender compliance AI, explore our representative delivered architectures.
          </p>
        </div>

        {/* Filter Categories */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
          <button
            onClick={() => setFilter('all')}
            className={`px-4 py-2 rounded-xl text-xs font-mono uppercase tracking-wider transition-all font-semibold ${
              filter === 'all'
                ? 'bg-blue-600 text-white shadow-md'
                : (isDark ? 'bg-white/5 text-slate-300' : 'bg-slate-100 hover:bg-slate-200 text-slate-700')
            }`}
          >
            All Engagements ({PROJECTS.length})
          </button>
          <button
            onClick={() => setFilter('multi-agent')}
            className={`px-4 py-2 rounded-xl text-xs font-mono uppercase tracking-wider transition-all font-semibold ${
              filter === 'multi-agent'
                ? 'bg-blue-600 text-white shadow-md'
                : (isDark ? 'bg-white/5 text-slate-300' : 'bg-slate-100 hover:bg-slate-200 text-slate-700')
            }`}
          >
            Multi-Agent Systems & Graph RAG
          </button>
          <button
            onClick={() => setFilter('doc-ai')}
            className={`px-4 py-2 rounded-xl text-xs font-mono uppercase tracking-wider transition-all font-semibold ${
              filter === 'doc-ai'
                ? 'bg-blue-600 text-white shadow-md'
                : (isDark ? 'bg-white/5 text-slate-300' : 'bg-slate-100 hover:bg-slate-200 text-slate-700')
            }`}
          >
            Document AI & Vision ML
          </button>
          <button
            onClick={() => setFilter('enterprise-it')}
            className={`px-4 py-2 rounded-xl text-xs font-mono uppercase tracking-wider transition-all font-semibold ${
              filter === 'enterprise-it'
                ? 'bg-blue-600 text-white shadow-md'
                : (isDark ? 'bg-white/5 text-slate-300' : 'bg-slate-100 hover:bg-slate-200 text-slate-700')
            }`}
          >
            Data Pipelines & Analytics
          </button>
        </div>

        {/* Projects Accordion / Cards List */}
        <div className="space-y-4">
          {filtered.map((proj) => {
            const isExpanded = expandedId === proj.id;

            return (
              <div
                key={proj.id}
                className={`rounded-3xl transition-all duration-300 border ${
                  isExpanded
                    ? (isDark ? 'bg-gradient-to-b from-[#0f1526] to-[#090d18] border-cyan-500/40 shadow-2xl' : 'bg-white border-blue-300 shadow-lg')
                    : (isDark ? 'bg-[#0b0f1c]/70 hover:bg-[#0f1424] border-white/5' : 'bg-slate-50/80 hover:bg-white border-slate-200 shadow-sm')
                }`}
              >
                {/* Header row (clickable toggle) */}
                <div
                  onClick={() => setExpandedId(isExpanded ? null : proj.id)}
                  className="p-6 sm:p-7 cursor-pointer flex flex-col md:flex-row md:items-center justify-between gap-4 select-none"
                >
                  <div className="flex items-start md:items-center gap-4">
                    <span className="text-xl font-black font-mono text-blue-600 px-3.5 py-1.5 rounded-xl bg-blue-50 border border-blue-200 shrink-0">
                      {proj.id}
                    </span>
                    <div>
                      <div className="flex items-center gap-2.5 flex-wrap">
                        <span className={`text-xs font-mono font-bold uppercase tracking-wider ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
                          {proj.client}
                        </span>
                        <span className="text-[10px] font-mono px-2.5 py-0.5 rounded-md bg-blue-50 text-blue-700 border border-blue-200 font-semibold">
                          {proj.categoryLabel}
                        </span>
                      </div>
                      <h3 className={`text-lg sm:text-xl font-bold font-heading mt-1 ${isDark ? 'text-white' : 'text-slate-900'}`}>
                        {proj.title}
                      </h3>
                    </div>
                  </div>

                  <div className="flex items-center justify-between md:justify-end gap-4 shrink-0">
                    <div className="hidden sm:block text-right">
                      <span className="text-xs font-mono text-emerald-600 font-bold block">
                        {proj.impact.split('·')[0]}
                      </span>
                      <span className="text-[10px] font-mono text-slate-400">Documented Impact</span>
                    </div>

                    <div className={`p-2.5 rounded-xl border transition-transform duration-300 ${
                      isExpanded 
                        ? 'rotate-90 text-blue-600 bg-blue-50 border-blue-200' 
                        : 'text-slate-400 bg-slate-100 border-slate-200'
                    }`}>
                      <ChevronRight className="w-5 h-5" />
                    </div>
                  </div>
                </div>

                {/* Expanded Details Section */}
                {isExpanded && (
                  <div className={`px-6 sm:px-8 pb-8 pt-3 border-t animate-fade-in ${isDark ? 'border-white/5' : 'border-slate-100'}`}>
                    <div className={`p-4 rounded-2xl border mb-6 text-sm italic font-sans ${
                      isDark ? 'bg-[#080c16] border-white/5 text-slate-300' : 'bg-blue-50/50 border-blue-100 text-slate-700'
                    }`}>
                      &ldquo;{proj.tagline}&rdquo;
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                      
                      {/* Key Engineering Deliverables */}
                      <div className="lg:col-span-2 space-y-3">
                        <h4 className={`text-xs font-mono uppercase tracking-widest font-bold flex items-center gap-1.5 ${
                          isDark ? 'text-slate-400' : 'text-slate-600'
                        }`}>
                          <Cpu className="w-3.5 h-3.5 text-blue-600" />
                          <span>Architectural Implementation Highlights</span>
                        </h4>

                        <div className="space-y-2.5">
                          {proj.highlights.map((h, i) => (
                            <div key={i} className="flex items-start gap-2.5 text-xs sm:text-sm">
                              <CheckCircle2 className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
                              <span className={`leading-relaxed ${isDark ? 'text-slate-300' : 'text-slate-700 font-medium'}`}>{h}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Tech Stack & Quantified Impact */}
                      <div className={`p-6 rounded-2xl border flex flex-col justify-between ${
                        isDark ? 'bg-[#080c16] border-white/10' : 'bg-slate-50 border-slate-200 shadow-sm'
                      }`}>
                        <div>
                          <h4 className="text-xs font-mono uppercase tracking-widest text-slate-500 font-bold mb-3">
                            Deployed Tech Stack
                          </h4>
                          <div className="flex flex-wrap gap-1.5 mb-6">
                            {proj.tech.map((t) => (
                              <span
                                key={t}
                                className={`text-[11px] font-mono px-2.5 py-1 rounded-md border ${
                                  isDark ? 'bg-white/5 text-slate-200 border-white/10' : 'bg-white text-slate-800 border-slate-200 shadow-sm'
                                }`}
                              >
                                {t}
                              </span>
                            ))}
                          </div>
                        </div>

                        <div className={`pt-4 border-t ${isDark ? 'border-white/10' : 'border-slate-200'}`}>
                          <div className="text-[10px] font-mono uppercase tracking-widest text-slate-500 mb-1 font-semibold">
                            Verified Business Outcome
                          </div>
                          <div className="text-xs font-mono font-bold text-blue-600 leading-snug">
                            {proj.impact}
                          </div>

                          <button
                            onClick={onOpenConsultation}
                            className="mt-4 w-full py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-mono font-bold text-xs uppercase tracking-wider transition-colors shadow-sm"
                          >
                            Request Architecture Briefing
                          </button>
                        </div>
                      </div>

                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
