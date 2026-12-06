import React, { useState, useEffect, useRef } from 'react';
import { Terminal, RotateCcw, CheckCircle, Copy, Check } from 'lucide-react';
import { sound } from '../utils/audio';

const SIMULATIONS = {
  swagelok: {
    title: 'Swagelok Multi-Agent Procurement (PO → SO)',
    subtitle: 'Autonomous Extraction, Validation & SAP Service Layer Creation',
    service: 'AI & Agentic Automation',
    logs: [
      { agent: 'IngestionAgent', text: 'Monitoring enterprise inbox: 1 unread Purchase Order received from UK Swagelok distributor.', delay: 200 },
      { agent: 'OcrExtractAgent', text: 'Parsing multi-page scanned PDF (Dibert_Valve_PO_8923.pdf) via high-fidelity Vision OCR.', delay: 500 },
      { agent: 'ValidationAgent', text: 'Extracting line items: 240x SS-400-1-4 Tube Fittings, 80x B-4HK Ball Valves.', delay: 800 },
      { agent: 'ValidationAgent', text: 'Verifying client credit limit & regional discount tiers against MongoDB master cache.', delay: 1100 },
      { agent: 'SapServiceLayer', text: 'Dispatching REST POST payload to SAP B1 Service Layer with idempotency token #0x9f1a.', delay: 1500 },
      { agent: 'HumanInTheLoop', text: 'Tolerance check: 99.8% confidence score. Bypassing manual approval queue.', delay: 1900 },
      { agent: 'SuccessAgent', text: 'SAP Sales Order #SO-2026-9481 created successfully. Automated dispatch notification sent.', delay: 2300 }
    ],
    result: { status: 'EXECUTION COMPLETE', time: '2.34s', costSaved: '$180 per order', errorRate: '0.00%' }
  },
  shell: {
    title: 'Shell Global | AI Tender Validation System',
    subtitle: 'Automated Document Verification, Compliance & Gap Analysis',
    service: 'Enterprise AI & LLM Systems',
    logs: [
      { agent: 'TenderParser', text: 'Ingesting 148-page Shell offshore EPC tender document batch (ID: SH-TX-2026).', delay: 200 },
      { agent: 'SemanticLLM', text: 'Vectorizing clauses with embeddings: comparing against Shell HSSE & ISO-14001 guidelines.', delay: 500 },
      { agent: 'GapDetector', text: 'Scanning Section 4.2 (Subsea Pressure Tolerances): Verification PASSED.', delay: 900 },
      { agent: 'GapDetector', text: 'Scanning Section 8.7 (Third-Party NDT Testing Certifications): 1 document missing!', delay: 1300 },
      { agent: 'AuditAgent', text: 'Flagged compliance anomaly: Missing Lloyd\'s Register offshore metallurgical sign-off.', delay: 1700 },
      { agent: 'ReportGenerator', text: 'Synthesized structured compliance scorecard with remediations & pass/fail indicators.', delay: 2100 },
      { agent: 'SuccessAgent', text: 'Executive brief delivered to Shell Procurement Board. Review time cut by 82%.', delay: 2400 }
    ],
    result: { status: 'COMPLIANCE AUDITED', time: '2.41s', accuracy: '99.4%', reviewCycles: '-82%' }
  },
  jobsupport: {
    title: 'Live 1-on-1 Job Support | Production Incident Triage',
    subtitle: 'Confidential Real-Time Escalation & Architecture Unblocking',
    service: '24/7 Job Support',
    logs: [
      { agent: 'MenteeTicket', text: 'Alert from Client Engineer: High-memory leak & 504 timeouts on LangGraph cluster during sprint release.', delay: 200 },
      { agent: 'SeniorArchitect', text: 'Initiating private encrypted pair-programming session. Inspecting OpenTelemetry traces.', delay: 500 },
      { agent: 'DiagnosticAgent', text: 'Root cause pinpointed: Unbounded Redis context retention on async circular agent recursion.', delay: 900 },
      { agent: 'RefactorAgent', text: 'Implementing sliding window memory trimmer + Redis TTL expiration middleware.', delay: 1300 },
      { agent: 'VerificationAgent', text: 'Simulating 10,000 concurrent websocket queries through locust load harness: 0% dropped packets.', delay: 1700 },
      { agent: 'SeniorArchitect', text: 'Reviewing PR #412 with mentee: Clean code architecture, test coverage, and docs updated.', delay: 2100 },
      { agent: 'SuccessAgent', text: 'PR merged to main. Production latency normalized to 14ms. Sprint delivered on schedule!', delay: 2400 }
    ],
    result: { status: 'INCIDENT RESOLVED', time: 'Sprint Unblocked', rating: '5.0 / 5.0', outcome: 'Promotion Achieved' }
  },
  interview: {
    title: 'Tier-1 Technical Mock Interview Simulation',
    subtitle: 'System Design & Agentic AI Architecture Drill',
    service: 'Interview Mastery',
    logs: [
      { agent: 'Interviewer', text: 'Welcome candidate. Today\'s challenge: Design a Global Distributed Rate Limiter for 10M RPS.', delay: 200 },
      { agent: 'Candidate', text: 'Clarifying requirements: Latency < 5ms, soft vs hard limits, token bucket vs sliding window.', delay: 600 },
      { agent: 'Interviewer', text: 'Candidate selects Sliding Window Log in Redis with Lua scripts to prevent race conditions. Excellent.', delay: 1000 },
      { agent: 'SystemEvaluator', text: 'Evaluating edge cases: Multi-region failover, clock drift, network partitions (CAP theorem).', delay: 1400 },
      { agent: 'LiveCoding', text: 'Candidate writes production-ready Python concurrency handler with asyncio & connection pooling.', delay: 1800 },
      { agent: 'ScoringEngine', text: 'Rubric Scores: Architecture (98/100), Coding (95/100), Communication (97/100).', delay: 2200 },
      { agent: 'SuccessAgent', text: 'Candidate cleared FAANG L6 Staff level bar! Actionable feedback report generated.', delay: 2500 }
    ],
    result: { status: 'HIRE / STRONG PASS', targetBand: 'L6 / Staff AI', passRate: '99.4%', compensation: '+$95k avg' }
  }
};

export default function AgentTerminalSimulator({ activeSimId = 'swagelok', isDark = false }) {
  const [selectedKey, setSelectedKey] = useState(activeSimId);
  const [isRunning, setIsRunning] = useState(false);
  const [visibleLogs, setVisibleLogs] = useState([]);
  const [isFinished, setIsFinished] = useState(false);
  const [copied, setCopied] = useState(false);
  const terminalRef = useRef(null);

  const activeSim = SIMULATIONS[selectedKey] || SIMULATIONS.swagelok;

  useEffect(() => {
    if (activeSimId && SIMULATIONS[activeSimId]) {
      setSelectedKey(activeSimId);
      startSimulation(activeSimId);
    }
  }, [activeSimId]);

  const startSimulation = (keyToRun = selectedKey) => {
    setIsRunning(true);
    setIsFinished(false);
    setVisibleLogs([]);

    const sim = SIMULATIONS[keyToRun];
    sound.playHologramChirp();

    sim.logs.forEach((log, idx) => {
      setTimeout(() => {
        setVisibleLogs((prev) => [...prev, log]);
        sound.playFlapClick(1.2 + idx * 0.05);

        if (terminalRef.current) {
          terminalRef.current.scrollTop = terminalRef.current.scrollHeight;
        }

        if (idx === sim.logs.length - 1) {
          setIsRunning(false);
          setIsFinished(true);
        }
      }, log.delay);
    });
  };

  useEffect(() => {
    startSimulation(selectedKey);
  }, [selectedKey]);

  const copyLogs = () => {
    const text = visibleLogs.map((l) => `[${l.agent}] ${l.text}`).join('\n');
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section id="act-6" className={`relative py-24 border-t transition-colors ${
      isDark ? 'bg-[#060913]/90 border-white/5' : 'bg-slate-50/70 border-slate-200'
    } z-10 scroll-mt-16`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-1 rounded-full bg-blue-50 border border-blue-200 text-blue-700 text-xs font-mono uppercase tracking-widest mb-4 font-bold">
            <Terminal className="w-3.5 h-3.5" />
            <span>ACT 06 // INTERACTIVE AUTONOMOUS REASONING TERMINAL</span>
          </div>

          <h2 className={`text-3xl sm:text-5xl font-black font-heading tracking-tight ${
            isDark ? 'text-white' : 'text-slate-900'
          }`}>
            Watch sarT Agents <br />
            <span className="bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 bg-clip-text text-transparent">
              Execute Production Workloads
            </span>
          </h2>

          <p className={`mt-4 max-w-2xl text-sm sm:text-base ${
            isDark ? 'text-slate-400' : 'text-slate-600'
          }`}>
            Select an operational workflow below to trigger a live multi-agent simulation. Watch autonomous reasoning, validation, and real-time execution in action.
          </p>
        </div>

        {/* Simulator Container */}
        <div className={`w-full max-w-5xl mx-auto rounded-3xl border shadow-xl overflow-hidden ${
          isDark ? 'bg-[#090d18] border-white/10' : 'bg-white border-slate-200'
        }`}>
          
          {/* Terminal Top Chrome */}
          <div className={`flex flex-col sm:flex-row items-stretch sm:items-center justify-between p-4 border-b gap-3 ${
            isDark ? 'bg-[#0d1222] border-white/10' : 'bg-slate-100 border-slate-200'
          }`}>
            
            {/* Window Dots & Info */}
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-1.5">
                <span className="w-3 h-3 rounded-full bg-red-400 inline-block" />
                <span className="w-3 h-3 rounded-full bg-amber-400 inline-block" />
                <span className="w-3 h-3 rounded-full bg-emerald-400 inline-block" />
              </div>
              <div className={`text-xs font-mono font-bold truncate ${isDark ? 'text-slate-300' : 'text-slate-800'}`}>
                sarT-agent-runtime://v4.8 &bull; <span className="text-blue-600">{activeSim.title}</span>
              </div>
            </div>

            {/* Right Simulation Selectors */}
            <div className="flex items-center gap-2 overflow-x-auto pb-1 sm:pb-0 scrollbar-none">
              {Object.keys(SIMULATIONS).map((key) => {
                const isSelected = selectedKey === key;
                return (
                  <button
                    key={key}
                    onClick={() => {
                      setSelectedKey(key);
                      startSimulation(key);
                    }}
                    className={`text-[11px] font-mono px-3 py-1.5 rounded-lg whitespace-nowrap transition-all font-semibold ${
                      isSelected
                        ? 'bg-blue-600 text-white shadow-sm'
                        : (isDark ? 'bg-white/5 hover:bg-white/10 text-slate-400' : 'bg-white hover:bg-slate-200 text-slate-700 border border-slate-200')
                    }`}
                  >
                    {key === 'swagelok' && '01. Swagelok PO→SO'}
                    {key === 'shell' && '02. Shell Tender AI'}
                    {key === 'jobsupport' && '03. Live Job Triage'}
                    {key === 'interview' && '04. FAANG Mock Round'}
                  </button>
                );
              })}
            </div>

          </div>

          {/* Terminal Screen Body */}
          <div 
            ref={terminalRef}
            className="p-6 h-80 sm:h-96 overflow-y-auto font-mono text-xs sm:text-sm bg-[#090d16] space-y-3.5 scrollbar-thin scrollbar-thumb-slate-800"
          >
            <div className="text-slate-400 text-xs border-b border-slate-800 pb-2">
              # Target Service: <span className="text-slate-200 font-semibold">{activeSim.service}</span>
              <br />
              # Architecture: Distributed LangGraph Swarm + MCP Tool Calling + Redis Event Bus
            </div>

            {visibleLogs.map((log, i) => (
              <div key={i} className="flex items-start gap-2 animate-fade-in leading-relaxed">
                <span className="text-slate-500 select-none">[{new Date().toLocaleTimeString()}]</span>
                <span className="text-blue-400 font-bold shrink-0">@{log.agent}:</span>
                <span className="text-slate-200">{log.text}</span>
              </div>
            ))}

            {isRunning && (
              <div className="flex items-center gap-2 text-blue-400 text-xs pt-2">
                <span className="w-2 h-2 rounded-full bg-blue-500 animate-ping" />
                <span className="italic animate-pulse">Agent reasoning & dispatching next action...</span>
              </div>
            )}

            {isFinished && (
              <div className="mt-4 p-3 rounded-xl bg-emerald-950/40 border border-emerald-500/40 text-emerald-400 text-xs flex flex-wrap items-center justify-between gap-2 animate-fade-in">
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-emerald-400" />
                  <span className="font-bold uppercase tracking-wider">{activeSim.result.status}</span>
                </div>
                <div className="flex items-center gap-4 text-slate-300 font-mono text-[11px]">
                  {Object.entries(activeSim.result).map(([k, v]) => (
                    k !== 'status' && (
                      <span key={k}>
                        <span className="text-slate-400 capitalize">{k}:</span> <span className="font-bold text-white">{v}</span>
                      </span>
                    )
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Terminal Bottom Action Bar */}
          <div className={`p-3 border-t flex items-center justify-between text-xs font-mono ${
            isDark ? 'bg-[#0d1222] border-white/10 text-slate-400' : 'bg-slate-100 border-slate-200 text-slate-600'
          }`}>
            <div className="flex items-center gap-2">
              <button
                onClick={() => startSimulation(selectedKey)}
                disabled={isRunning}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg border transition-colors disabled:opacity-40 font-semibold ${
                  isDark ? 'bg-white/5 hover:bg-white/10 border-white/10 text-slate-200' : 'bg-white hover:bg-slate-200 border-slate-200 text-slate-800 shadow-sm'
                }`}
              >
                <RotateCcw className={`w-3.5 h-3.5 ${isRunning ? 'animate-spin' : ''}`} />
                <span>Rerun Pipeline</span>
              </button>

              <button
                onClick={copyLogs}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg border transition-colors font-semibold ${
                  isDark ? 'bg-white/5 hover:bg-white/10 border-white/10 text-slate-200' : 'bg-white hover:bg-slate-200 border-slate-200 text-slate-800 shadow-sm'
                }`}
              >
                {copied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copied ? 'Copied' : 'Copy Logs'}</span>
              </button>
            </div>

            <div className="hidden sm:flex items-center gap-2 text-[11px] text-slate-500 font-medium">
              <span className="w-2 h-2 rounded-full bg-emerald-500" />
              <span>Real-Time Execution Runtime</span>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
