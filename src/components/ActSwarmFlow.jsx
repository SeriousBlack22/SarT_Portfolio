import React, { useState } from 'react';
import { Network, Bot, Eye, CheckCheck, Database, ShieldAlert, Code2 } from 'lucide-react';
import { sound } from '../utils/audio';

const NODES = [
  {
    id: 'ingest',
    num: '01',
    name: 'Ingestion Watcher',
    role: 'Autonomous Inbound Monitor',
    icon: Eye,
    color: 'text-blue-600',
    borderColor: 'border-blue-300',
    bg: 'bg-blue-50',
    description: 'Continuously polls distributor inboxes & webhooks, categorizing PO formats and routing into processing queues.',
    telemetry: { p99: '45ms', throughput: '12,000 req/min', protocol: 'IMAP / Webhook' },
    samplePayload: `{\n  "event": "PO_RECEIVED",\n  "distributor": "UK Swagelok",\n  "payload_type": "PDF_SCAN",\n  "filesize": "2.4MB"\n}`
  },
  {
    id: 'ocr',
    num: '02',
    name: 'Vision OCR Extraction',
    role: 'Multi-Modal Layout Analysis',
    icon: Bot,
    color: 'text-purple-600',
    borderColor: 'border-purple-300',
    bg: 'bg-purple-50',
    description: 'Deconstructs skewed scans, rotated tables, and handwritten signatures into structured line-item JSON arrays.',
    telemetry: { p99: '420ms', confidence: '99.8%', model: 'Vision-LLM v4.2' },
    samplePayload: `{\n  "po_number": "DVT-9401",\n  "line_items": 42,\n  "extracted_items": ["SS-400-1-4", "B-4HK"],\n  "subtotal": 14200.00\n}`
  },
  {
    id: 'validate',
    num: '03',
    name: 'Semantic Business Logic',
    role: 'Rules & Constraint Reasoning',
    icon: CheckCheck,
    color: 'text-emerald-600',
    borderColor: 'border-emerald-300',
    bg: 'bg-emerald-50',
    description: 'Queries client catalog caches, verifies tax exemptions, credit limits, and regional discount rules.',
    telemetry: { p99: '18ms', ruleSets: '148 Active', cache: 'Redis Vector DB' },
    samplePayload: `{\n  "credit_check": "APPROVED",\n  "discount_applied": "TIER_A_12%",\n  "stock_availability": "100% IN_STOCK"\n}`
  },
  {
    id: 'erp',
    num: '04',
    name: 'SAP Service Layer Sync',
    role: 'Transactional ERP Dispatcher',
    icon: Database,
    color: 'text-amber-600',
    borderColor: 'border-amber-300',
    bg: 'bg-amber-50',
    description: 'Constructs idempotent REST payloads directly to SAP B1 Service Layer, committing Sales Orders instantly.',
    telemetry: { p99: '85ms', idempotency: 'Enforced', system: 'SAP Business One' },
    samplePayload: `{\n  "sap_doc_entry": 948120,\n  "sales_order_id": "SO-2026-9481",\n  "status": "COMMITTED"\n}`
  },
  {
    id: 'heal',
    num: '05',
    name: 'Self-Healing Loop',
    role: 'Human-in-the-Loop Gateway',
    icon: ShieldAlert,
    color: 'text-rose-600',
    borderColor: 'border-rose-300',
    bg: 'bg-rose-50',
    description: 'If price delta > 2% or address mismatch occurs, isolates transaction to an executive micro-review cockpit.',
    telemetry: { p99: 'Real-time', fallbackRate: '0.2%', reviewSLA: '< 2 mins' },
    samplePayload: `{\n  "confidence_delta": 0.002,\n  "resolution": "AUTO_REMEDIED_VIA_HISTORICAL_MATCH"\n}`
  }
];

export default function ActSwarmFlow({ isDark = false }) {
  const [selectedNode, setSelectedNode] = useState(NODES[0]);

  const handleNodeClick = (node) => {
    setSelectedNode(node);
    sound.playFlapClick(1.2);
  };

  return (
    <section id="act-2" className={`relative py-28 border-t transition-colors ${
      isDark ? 'bg-[#070b16] border-white/5' : 'bg-white border-slate-200'
    } z-10 scroll-mt-16`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Act Header */}
        <div className="flex flex-col items-center text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1 rounded-full bg-blue-50 border border-blue-200 text-blue-700 text-xs font-mono uppercase tracking-widest mb-4 font-bold">
            <Network className="w-3.5 h-3.5 text-blue-600" />
            <span>ACT 02 // THE AGENTIC MATRIX</span>
          </div>

          <h2 className={`text-3xl sm:text-5xl font-black font-heading tracking-tight max-w-4xl ${
            isDark ? 'text-white' : 'text-slate-900'
          }`}>
            Inside the sarT Multi-Agent Swarm: <br />
            <span className="bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 bg-clip-text text-transparent">
              How Zero-Touch Automation Happens
            </span>
          </h2>

          <p className={`mt-4 max-w-2xl text-sm sm:text-base leading-relaxed ${
            isDark ? 'text-slate-400' : 'text-slate-600'
          }`}>
            Click on any agent node below to inspect its live reasoning loop, telemetry parameters, and data payload transformations.
          </p>
        </div>

        {/* Visual Pipeline Nodes Ribbon */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 mb-10">
          {NODES.map((node) => {
            const Icon = node.icon;
            const isSelected = selectedNode.id === node.id;

            return (
              <button
                key={node.id}
                onClick={() => handleNodeClick(node)}
                className={`p-4 rounded-2xl border text-left transition-all duration-300 relative group ${
                  isSelected
                    ? (isDark ? 'border-cyber-cyan bg-[#0e1628] shadow-lg scale-[1.02]' : 'border-blue-500 bg-blue-50/50 shadow-md scale-[1.02]')
                    : (isDark ? 'border-white/10 bg-[#080c18] hover:bg-[#0c1220]' : 'border-slate-200 bg-white hover:bg-slate-50 shadow-sm')
                }`}
              >
                <div className="flex items-center justify-between mb-3">
                  <div className={`p-2 rounded-xl ${node.bg} ${node.color}`}>
                    <Icon className="w-4 h-4" />
                  </div>
                  <span className="text-[10px] font-mono text-slate-500 font-bold">
                    STEP {node.num}
                  </span>
                </div>

                <div className={`text-xs font-bold font-heading truncate ${isDark ? 'text-white' : 'text-slate-900'}`}>
                  {node.name}
                </div>
                <div className="text-[10px] font-mono text-slate-500 truncate mt-0.5">
                  {node.role}
                </div>

                {isSelected && (
                  <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-6 h-1 bg-blue-600 rounded-full shadow-sm" />
                )}
              </button>
            );
          })}
        </div>

        {/* Active Node Deep-Dive Cockpit */}
        <div className={`p-6 sm:p-8 rounded-3xl border shadow-xl grid grid-cols-1 lg:grid-cols-12 gap-8 items-center ${
          isDark 
            ? 'bg-gradient-to-b from-[#0b1020] to-[#070a14] border-white/10' 
            : 'bg-gradient-to-b from-slate-50 to-white border-slate-200'
        }`}>
          
          {/* Left: Narrative Overview */}
          <div className="lg:col-span-7 space-y-4">
            <div className="flex items-center gap-3">
              <span className={`text-xs font-mono font-bold px-3 py-1 rounded-lg ${selectedNode.bg} ${selectedNode.color} border border-blue-200`}>
                AGENT PROTOCOL #{selectedNode.num}
              </span>
              <span className="text-xs font-mono text-slate-500 font-semibold">
                STATUS: <span className="text-emerald-600 font-bold">ACTIVE DEPLOYMENT</span>
              </span>
            </div>

            <h3 className={`text-2xl font-bold font-heading ${isDark ? 'text-white' : 'text-slate-900'}`}>
              {selectedNode.name} &bull; <span className="text-slate-500 font-normal text-lg">{selectedNode.role}</span>
            </h3>

            <p className={`text-sm leading-relaxed font-sans ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>
              {selectedNode.description}
            </p>

            {/* Telemetry Strip */}
            <div className="grid grid-cols-3 gap-3 pt-3">
              {Object.entries(selectedNode.telemetry).map(([k, v]) => (
                <div key={k} className={`p-3 rounded-xl border font-mono ${
                  isDark ? 'bg-white/5 border-white/5' : 'bg-white border-slate-200 shadow-sm'
                }`}>
                  <div className="text-[10px] uppercase text-slate-500 font-semibold">{k}</div>
                  <div className="text-xs font-bold text-blue-600 mt-0.5">{v}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Live Terminal Payload View */}
          <div className="lg:col-span-5 rounded-2xl bg-[#090d16] border border-slate-800 p-5 font-mono text-xs overflow-hidden shadow-2xl">
            <div className="flex items-center justify-between pb-3 mb-3 border-b border-slate-800 text-slate-400 text-[11px]">
              <span className="flex items-center gap-1.5 text-blue-400 font-bold">
                <Code2 className="w-3.5 h-3.5" />
                <span>telemetry_stream.json</span>
              </span>
              <span>256-bit signed</span>
            </div>

            <pre className="text-slate-200 overflow-x-auto text-[11px] leading-relaxed scrollbar-none">
              <code>{selectedNode.samplePayload}</code>
            </pre>
          </div>

        </div>

      </div>
    </section>
  );
}
