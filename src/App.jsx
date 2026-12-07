import React, { useState } from 'react';
import { Tilt3DCard, Neural3DOrb, ScrollProgressBar, RevealSection } from './components/Interactive3D';
import AISolutionFinder from './components/AISolutionFinder';
import {
  ArrowRight,
  Bot,
  Briefcase,
  Building2,
  CheckCircle2,
  Clock,
  Code2,
  Database,
  FileCheck2,
  Globe,
  Layers,
  Linkedin,
  Mail,
  Menu,
  MessageSquare,
  Phone,
  Sparkles,
  TrendingUp,
  Users,
  X,
  Zap,
} from 'lucide-react';

const HERO_DEMOS = [
  {
    id: 'orders',
    label: 'Order Automation',
    client: 'Swagelok',
    beforeTitle: 'Manual Email & PDF Entry',
    beforeDesc: 'Staff spent 4+ hours daily reading emailed orders and typing them into SAP.',
    afterTitle: 'Automated Order Pipeline',
    afterDesc: 'System reads emails, checks numbers, and creates SAP orders in seconds.',
    metric: '85% Less Manual Work',
  },
  {
    id: 'tenders',
    label: 'Document Review',
    client: 'Shell',
    beforeTitle: 'Slow Manual Checking',
    beforeDesc: 'Teams took days reviewing long tender documents and risked missing rules.',
    afterTitle: 'Instant AI Compliance Check',
    afterDesc: 'Scans multi-page tenders and flags missing items in minutes.',
    metric: '82% Faster Reviews',
  },
  {
    id: 'careers',
    label: 'Job Consultancy',
    client: '10+ Professionals',
    beforeTitle: 'Stuck in Interviews or Tasks',
    beforeDesc: 'Talented engineers struggling with system design rounds or tough tickets.',
    afterTitle: '1-on-1 Coaching & Support',
    afterDesc: 'Mock interviews, resume structuring, and live technical guidance.',
    metric: '10+ Engineers Guided',
  },
];

const COMPANIES = [
  { name: 'Shell', sector: 'Global Energy' },
  { name: 'Swagelok', sector: 'Manufacturing' },
  { name: 'Caterpillar', sector: 'Heavy Industry' },
  { name: 'Snorkel AI', sector: 'AI Research' },
  { name: 'Turing', sector: 'Tech Talent' },
  { name: 'Outlier AI', sector: 'LLM Alignment' },
  { name: 'Micro1', sector: 'Engineering' },
  { name: 'ArrowAI', sector: 'Knowledge AI' },
  { name: 'Handshake AI', sector: 'Automation' },
  { name: 'Alligner', sector: 'AI Systems' },
  { name: 'Decoding Emotions', sector: 'Web Platform' },
  { name: 'Sairaj Enterprises', sector: 'E-Commerce' },
  { name: 'Terac', sector: 'Infrastructure' },
  { name: 'K2S2 Digistrat', sector: 'Digital Strategy' },
];

const SERVICES = [
  {
    icon: Bot,
    tag: 'Core AI / ML / DL',
    title: 'Custom AI, Machine Learning & Deep Learning',
    plainDesc:
      'We build and train custom Machine Learning and Deep Learning models from scratch — from camera-based defect detection and demand forecasting to NLP and fine-tuned language models.',
    examples: [
      'Computer Vision & Image Detection (Deep Learning)',
      'Predictive Analytics & Forecasting (Machine Learning)',
      'Custom NLP, RAG & LLM Model Fine-Tuning',
    ],
    gradient: 'from-blue-600 to-cyan-600',
  },
  {
    icon: Zap,
    tag: 'For Businesses',
    title: 'Automate Repetitive Office Work',
    plainDesc:
      'We build smart tools that read your emails, PDFs, invoices, and tender documents automatically — and enter the data straight into your company software.',
    examples: ['Email-to-SAP order entry', 'Tender & compliance checking', 'Automated daily reporting'],
    gradient: 'from-blue-600 to-indigo-600',
  },
  {
    icon: Globe,
    tag: 'For Startups & Teams',
    title: 'Websites, Dashboards & Custom Software',
    plainDesc:
      'We design and build fast, reliable websites, internal dashboards, and backend APIs tailored to how your business actually operates.',
    examples: ['Company websites & portals', 'Inventory & analytics dashboards', 'Custom APIs & integrations'],
    gradient: 'from-indigo-600 to-violet-600',
  },
  {
    icon: Briefcase,
    tag: 'For Job Seekers & Engineers',
    title: 'Job Consultancy & 1-on-1 Tech Support',
    plainDesc:
      'We help engineers crack technical interviews, build strong project resumes, and solve tough day-to-day tasks in their current tech job.',
    examples: ['Mock interviews & system design', 'Resume & portfolio guidance', 'Confidential 1-on-1 job support'],
    gradient: 'from-emerald-600 to-teal-600',
  },
];

const PROJECTS = [
  {
    id: 'swagelok',
    category: 'automation',
    client: 'Swagelok · Multi-Region',
    title: 'Automated Purchase Order to SAP Entry',
    problem: 'Staff spent hours every day reading emailed customer orders and manually typing them into SAP.',
    solution: 'Built an AI workflow that reads incoming order emails, verifies fields, and creates Sales Orders in SAP automatically.',
    result: '85% less manual work',
    tech: ['Python', 'OpenAI', 'LangChain', 'FastAPI', 'SAP Service Layer', 'OCR'],
  },
  {
    id: 'shell',
    category: 'automation',
    client: 'Shell Global',
    title: 'Smart Tender Document Checker',
    problem: 'Reviewing huge, multi-section tender documents took days and risked missing key compliance requirements.',
    solution: 'Created an AI document analyzer that checks tender files against rules and flags missing items in minutes.',
    result: '82% faster tender reviews',
    tech: ['Python', 'LLMs', 'OpenAI APIs', 'Document AI'],
  },
  {
    id: 'arrowai',
    category: 'automation',
    client: 'ArrowAI',
    title: 'Plain-English Company Data Assistant',
    problem: 'Business teams could not easily get answers from complex procurement databases without waiting on analysts.',
    solution: 'Built a chat assistant connected to a Neo4j knowledge graph so anyone can ask questions in plain English.',
    result: 'Instant answers in seconds',
    tech: ['Neo4j', 'Graph RAG', 'LangChain', 'CrewAI', 'FastAPI'],
  },
  {
    id: 'vision',
    category: 'software',
    client: 'Manufacturing QC',
    title: 'Camera-Based Defect Detection',
    problem: 'Manually inspecting manufactured parts for cracks and surface flaws was slow and inconsistent.',
    solution: 'Trained a computer vision model that inspects production-line images and flags defective parts in real time.',
    result: 'Automated real-time QC',
    tech: ['Python', 'Computer Vision', 'PyTorch', 'Image Classification'],
  },
  {
    id: 'supply',
    category: 'software',
    client: 'Supply Chain Web App',
    title: 'Inventory & Reorder Forecasting Dashboard',
    problem: 'Businesses struggled with overstocking slow items or running out of high-demand stock.',
    solution: 'Designed and built a web dashboard that tracks demand patterns and calculates optimal reorder points.',
    result: 'Lower holding costs',
    tech: ['Python', 'Flask', 'Pandas', 'Plotly', 'SQLAlchemy'],
  },
  {
    id: 'consultancy',
    category: 'consultancy',
    client: 'Job Consultancy & Mentorship',
    title: 'Interview Prep & Live Job Support',
    problem: 'Skilled engineers often struggle to clear system design rounds or get blocked by tough production tickets.',
    solution: 'Provided 1-on-1 mock interviews, resume structuring, and confidential real-time technical support.',
    result: '10+ professionals guided',
    tech: ['System Design', 'AI/ML Interviews', 'Python', 'Full-Stack'],
  },
];

const TECH_GROUPS = [
  {
    icon: Code2,
    title: 'Websites & Apps',
    subtitle: 'Clean interfaces and fast backends',
    items: ['React', 'Next.js', 'Tailwind CSS', 'Python', 'FastAPI', 'Flask'],
  },
  {
    icon: Bot,
    title: 'Core AI, ML & Deep Learning',
    subtitle: 'Training models, vision & language AI',
    items: ['PyTorch', 'TensorFlow', 'Scikit-Learn', 'OpenAI / LLMs', 'LangChain & CrewAI', 'Computer Vision / OCR'],
  },
  {
    icon: Database,
    title: 'Business Data & ERPs',
    subtitle: 'Connecting to your existing tools',
    items: ['SAP Service Layer', 'PostgreSQL', 'MongoDB', 'Neo4j GraphDB', 'SQL'],
  },
  {
    icon: Layers,
    title: 'Cloud & Deployment',
    subtitle: 'Hosting, reliability & scaling',
    items: ['AWS', 'Docker', 'GitHub CI/CD', 'Vercel', 'REST APIs'],
  },
];

export default function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeDemoIdx, setActiveDemoIdx] = useState(0);
  const [activeServiceIdx, setActiveServiceIdx] = useState(0);
  const [activeFounderIdx, setActiveFounderIdx] = useState(0);
  const [showAllProjectsMobile, setShowAllProjectsMobile] = useState(false);
  const [revealedProjects, setRevealedProjects] = useState({});
  const [projectFilter, setProjectFilter] = useState('all');

  const toggleProjectReveal = (id) => {
    setRevealedProjects((prev) => ({ ...prev, [id]: !prev[id] }));
  };
  const [contactOpen, setContactOpen] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [sending, setSending] = useState(false);
  const [sendError, setSendError] = useState('');
  const [inquiryType, setInquiryType] = useState('Freelance Project (AI / ML / DL)');
  const [formData, setFormData] = useState({ name: '', email: '', details: '' });

  const activeDemo = HERO_DEMOS[activeDemoIdx];

  const filteredProjects = PROJECTS.filter((p) =>
    projectFilter === 'all' ? true : p.category === projectFilter
  );

  const handleContactSubmit = async (e) => {
    e.preventDefault();
    setSending(true);
    setSendError('');
    try {
      const res = await fetch('https://formsubmit.co/ajax/swarajrborse22@gmail.com', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          _subject: `New sarT Inquiry: ${inquiryType} — ${formData.name}`,
          _cc: 'amanaman70888@gmail.com',
          _template: 'table',
          service: inquiryType,
          name: formData.name,
          contact: formData.email,
          message: formData.details,
        }),
      });
      if (!res.ok) throw new Error('Submission failed');
      setSubmitted(true);
    } catch {
      setSendError('Could not send automatically. Please use WhatsApp or Email below.');
    } finally {
      setSending(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#f8fafc] text-slate-900 relative overflow-x-hidden">
      <ScrollProgressBar />
      {/* Subtle Architectural Grid & Soft Ambient Glow */}
      <div className="fixed inset-0 motion-grid-bg pointer-events-none z-0 opacity-70" />
      <div className="fixed inset-0 iridescent-mesh pointer-events-none z-0 opacity-80" />

      {/* Sticky Glass Navbar */}
      <header className="sticky top-0 z-40 bg-white/85 backdrop-blur-lg border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <a href="#" className="flex items-center gap-3">
            <img src="/logo-dark.png" alt="sarT" className="h-7 w-auto object-contain" />
            <span className="hidden sm:inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 border-l border-slate-200 pl-3">
              Aman Gupta &amp; Swaraj Borse
            </span>
          </a>

          <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-slate-600">
            <a href="#clients" className="hover:text-blue-600 transition-colors">Companies</a>
            <a href="#founders" className="hover:text-blue-600 transition-colors">Aman &amp; Swaraj</a>
            <a href="#what-we-do" className="hover:text-blue-600 transition-colors">What We Do</a>
            <a href="#work" className="hover:text-blue-600 transition-colors">Our Work</a>
            <a href="#tech" className="hover:text-blue-600 transition-colors">Tech Stack</a>
          </nav>

          <div className="flex items-center gap-3">
            <button
              onClick={() => { setSubmitted(false); setContactOpen(true); }}
              className="px-4 py-2 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white text-sm font-semibold transition-all shadow-sm hover:shadow-md"
            >
              Book a Free Call
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 rounded-lg border border-slate-200 bg-white text-slate-700"
              aria-label="Toggle Menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <div className="md:hidden border-t border-slate-200 bg-white px-4 py-3 flex flex-col gap-3 text-sm font-medium text-slate-700">
            <a href="#clients" onClick={() => setMobileMenuOpen(false)}>Companies</a>
            <a href="#founders" onClick={() => setMobileMenuOpen(false)}>Aman &amp; Swaraj</a>
            <a href="#what-we-do" onClick={() => setMobileMenuOpen(false)}>What We Do</a>
            <a href="#work" onClick={() => setMobileMenuOpen(false)}>Our Work</a>
            <a href="#tech" onClick={() => setMobileMenuOpen(false)}>Tech Stack</a>
          </div>
        )}
      </header>

      <main className="relative z-10">
        {/* MOBILE CINEMATIC 3D HERO STAGE (< lg) */}
        <section className="lg:hidden bg-slate-950 text-white rounded-b-[2rem] shadow-2xl relative overflow-hidden pt-5 pb-9 px-4">
          <div className="pointer-events-none absolute -top-20 -left-20 w-72 h-72 rounded-full bg-blue-600/25 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-24 -right-20 w-72 h-72 rounded-full bg-indigo-600/25 blur-3xl" />

          <div className="relative z-10 max-w-xl mx-auto">
            {/* Interactive 3D WebGL Core right at the top */}
            <div className="rounded-2xl bg-slate-900/70 border border-slate-800/90 mb-5 overflow-hidden">
              <Neural3DOrb className="h-44 w-full" />
            </div>

            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/15 border border-blue-400/30 text-blue-300 text-[11px] font-semibold mb-4">
              <Sparkles className="w-3 h-3 text-cyan-300" />
              <span>sarT · Steering Visions into Reality</span>
            </div>

            <h1 className="text-3xl sm:text-4xl font-extrabold font-heading tracking-tight text-white leading-[1.12] mb-4">
              We build{' '}
              <span className="bg-gradient-to-r from-cyan-300 via-blue-400 to-indigo-400 bg-clip-text text-transparent">
                AI, ML &amp; Deep Learning
              </span>{' '}
              systems that save businesses time.
            </h1>

            <p className="text-sm text-slate-300 leading-relaxed mb-6">
              Built together by <strong>Aman Gupta</strong> &amp; <strong>Swaraj Borse</strong> (6+ yrs combined experience). Custom AI/ML models, automation, web apps &amp; 1-on-1 career support.
            </p>

            {/* Glass KPIs */}
            <div className="grid grid-cols-3 gap-2.5 mb-6">
              <div className="p-3 rounded-2xl bg-white/5 border border-white/10 text-center">
                <div className="text-lg font-extrabold font-heading text-cyan-300">6+ Yrs</div>
                <div className="text-[10px] text-slate-400">Combined Exp</div>
              </div>
              <div className="p-3 rounded-2xl bg-white/5 border border-white/10 text-center">
                <div className="text-lg font-extrabold font-heading text-white">15+</div>
                <div className="text-[10px] text-slate-400">Projects</div>
              </div>
              <div className="p-3 rounded-2xl bg-white/5 border border-white/10 text-center">
                <div className="text-lg font-extrabold font-heading text-white">10+</div>
                <div className="text-[10px] text-slate-400">Companies</div>
              </div>
            </div>

            {/* Dual CTAs */}
            <div className="flex flex-col sm:flex-row gap-2.5">
              <button
                onClick={() => { setSubmitted(false); setSendError(''); setContactOpen(true); }}
                className="w-full py-3.5 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-semibold text-sm flex items-center justify-center gap-2 shadow-lg active:scale-[0.98] transition-transform"
              >
                <span>Hire Us for a Project</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <a
                href="#work"
                className="w-full py-3 rounded-xl bg-white/10 border border-white/15 text-white font-semibold text-sm flex items-center justify-center gap-2 active:scale-[0.98] transition-transform"
              >
                <span>Explore Our Work</span>
              </a>
            </div>
          </div>
        </section>

        {/* DESKTOP HERO SECTION (lg+) — Kept Crisp & Intact */}
        <section className="hidden lg:block pt-20 pb-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
              {/* Left Column: Clear Value Prop */}
              <div className="lg:col-span-7">
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-blue-200 text-blue-700 text-xs font-semibold shadow-sm mb-6">
                  <Sparkles className="w-3.5 h-3.5 text-blue-600" />
                  <span>sarT · Steering Visions into Reality</span>
                </div>

                <h1 className="text-4xl sm:text-5xl xl:text-[54px] font-extrabold font-heading tracking-tight text-slate-900 leading-[1.1] mb-6">
                  We build{' '}
                  <span className="bg-gradient-to-r from-blue-600 via-indigo-600 to-violet-600 bg-clip-text text-transparent">
                    AI, Machine Learning &amp; Deep Learning
                  </span>{' '}
                  systems that save businesses time.
                </h1>

                <p className="text-base sm:text-lg text-slate-600 max-w-2xl leading-relaxed mb-8">
                  Built together by <strong>Aman Gupta</strong> &amp; <strong>Swaraj Borse</strong> — AI/ML Engineers with <strong>6+ years of combined experience</strong> (3+ years each). From custom DL/ML models and workflow automation to web apps and 1-on-1 career support.
                </p>

                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 mb-10">
                  <button
                    onClick={() => { setSubmitted(false); setContactOpen(true); }}
                    className="px-7 py-3.5 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-semibold text-sm flex items-center justify-center gap-2 shadow-luminous-glow transition-all"
                  >
                    <span>Hire Us for a Project</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                  <a
                    href="#work"
                    className="px-7 py-3.5 rounded-xl bg-white hover:bg-slate-50 text-slate-800 border border-slate-300 font-semibold text-sm flex items-center justify-center gap-2 shadow-sm transition-all"
                  >
                    <span>See What We Built Together</span>
                  </a>
                </div>

                {/* Compact Trust KPIs */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-2xl pt-6 border-t border-slate-200/80">
                  <div>
                    <div className="text-2xl sm:text-3xl font-extrabold font-heading text-blue-600">6+ Yrs</div>
                    <div className="text-xs font-medium text-slate-500">Combined Exp (3+ Each)</div>
                  </div>
                  <div>
                    <div className="text-2xl sm:text-3xl font-extrabold font-heading text-slate-900">15+</div>
                    <div className="text-xs font-medium text-slate-500">Projects Delivered</div>
                  </div>
                  <div>
                    <div className="text-2xl sm:text-3xl font-extrabold font-heading text-slate-900">10+</div>
                    <div className="text-xs font-medium text-slate-500">Companies Served</div>
                  </div>
                  <div>
                    <div className="text-2xl sm:text-3xl font-extrabold font-heading text-slate-900">2-in-1</div>
                    <div className="text-xs font-medium text-slate-500">Tech Lead + PM</div>
                  </div>
                </div>
              </div>

              {/* Right Column: Live 3D AI Core + Interactive Before -> After Showcase Card */}
              <div className="lg:col-span-5">
                <div className="rounded-3xl bg-slate-900 text-white p-6 sm:p-7 shadow-2xl border border-slate-800 relative overflow-hidden">
                  {/* Live 3D Three.js Neural Core */}
                  <div className="mb-4 rounded-2xl bg-slate-950/70 border border-slate-800/90 overflow-hidden">
                    <Neural3DOrb className="h-32 sm:h-44 w-full" />
                  </div>

                  <div className="flex items-center justify-between mb-4">
                    <span className="text-xs font-semibold uppercase tracking-wider text-blue-400">
                      How It Looks in Real Life
                    </span>
                    <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-emerald-500/15 text-emerald-300 border border-emerald-500/30">
                      {activeDemo.client}
                    </span>
                  </div>

                  {/* Interactive Switcher Pills */}
                  <div className="flex flex-wrap gap-2 mb-6">
                    {HERO_DEMOS.map((demo, idx) => (
                      <button
                        key={demo.id}
                        onClick={() => setActiveDemoIdx(idx)}
                        className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                          activeDemoIdx === idx
                            ? 'bg-blue-600 text-white shadow-sm'
                            : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                        }`}
                      >
                        {demo.label}
                      </button>
                    ))}
                  </div>

                  {/* Before Card */}
                  <div className="p-4 rounded-2xl bg-slate-800/80 border border-slate-700/80 mb-3">
                    <div className="flex items-center gap-2 text-xs font-bold text-amber-300 uppercase tracking-wider mb-1">
                      <Clock className="w-3.5 h-3.5" />
                      <span>Before sarT: {activeDemo.beforeTitle}</span>
                    </div>
                    <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">{activeDemo.beforeDesc}</p>
                  </div>

                  {/* Connector */}
                  <div className="flex items-center justify-center my-1">
                    <div className="px-3 py-1 rounded-full bg-blue-600/20 border border-blue-500/30 text-[11px] font-semibold text-blue-300">
                      ↓ Built Together by Aman &amp; Swaraj
                    </div>
                  </div>

                  {/* After Card */}
                  <div className="p-4 rounded-2xl bg-gradient-to-br from-blue-600/20 to-indigo-600/20 border border-blue-500/40 mt-3">
                    <div className="flex items-center justify-between gap-2 mb-1">
                      <div className="flex items-center gap-2 text-xs font-bold text-emerald-300 uppercase tracking-wider">
                        <FileCheck2 className="w-3.5 h-3.5" />
                        <span>After sarT: {activeDemo.afterTitle}</span>
                      </div>
                    </div>
                    <p className="text-xs sm:text-sm text-slate-100 leading-relaxed mb-3">{activeDemo.afterDesc}</p>
                    <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-emerald-500/20 border border-emerald-400/30 text-emerald-300 text-xs font-bold">
                      <TrendingUp className="w-3.5 h-3.5" />
                      <span>Result: {activeDemo.metric}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* COMPANIES WE'VE SERVED — Single-Line Auto-Scrolling Marquee */}
        <section id="clients" className="py-8 md:py-12 bg-white/85 backdrop-blur-sm border-y border-slate-200/80 overflow-hidden">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-7">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <Building2 className="w-4 h-4 text-blue-600" />
                <span className="text-xs font-bold uppercase tracking-wider text-slate-600">
                  Companies &amp; Teams We&apos;ve Served Together (Past 6+ Months)
                </span>
              </div>
              <span className="text-xs font-medium text-slate-500">
                14+ global &amp; fast-growing organizations · Hover to pause
              </span>
            </div>
          </div>

          <div className="relative marquee-wrapper">
            {/* Soft left/right fade masks */}
            <div className="pointer-events-none absolute inset-y-0 left-0 w-20 sm:w-32 bg-gradient-to-r from-white to-transparent z-10" />
            <div className="pointer-events-none absolute inset-y-0 right-0 w-20 sm:w-32 bg-gradient-to-l from-white to-transparent z-10" />

            {/* Single-Line Infinite Marquee */}
            <div className="animate-marquee-left gap-4">
              {[...COMPANIES, ...COMPANIES].map((c, idx) => (
                <div
                  key={`c-${idx}`}
                  className="flex items-center gap-3 px-5 py-3 rounded-2xl bg-slate-50 hover:bg-white border border-slate-200/90 hover:border-blue-400 hover:shadow-md transition-all shrink-0 cursor-default"
                >
                  <span className="w-2.5 h-2.5 rounded-full bg-blue-600 shrink-0" />
                  <div>
                    <div className="text-sm font-bold font-heading text-slate-900 whitespace-nowrap">{c.name}</div>
                    <div className="text-[11px] font-medium text-slate-500 whitespace-nowrap">{c.sector}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* MEET AMAN & SWARAJ — Right near the top so visitors know who you are */}
        <section id="founders" className="py-12 md:py-20">
          <RevealSection className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mb-7 md:mb-12">
              <p className="text-xs font-bold uppercase tracking-wider text-blue-600 mb-1.5">Two Minds, One Team</p>
              <h2 className="text-2xl sm:text-4xl font-extrabold font-heading text-slate-900 mb-2">
                Meet Aman &amp; Swaraj — Both AI/ML Engineers
              </h2>
              <p className="text-slate-600 text-sm sm:text-base">
                Every project relies on both of us working together: Swaraj turns your business goals into a clear product plan, and Aman leads the deep technical architecture.
              </p>
            </div>

            {/* Mobile: Segmented Founder Switcher */}
            <div className="md:hidden grid grid-cols-2 gap-2 mb-4">
              <button
                onClick={() => setActiveFounderIdx(0)}
                className={`py-2.5 px-3 rounded-xl text-xs font-semibold border transition-all ${
                  activeFounderIdx === 0
                    ? 'bg-blue-600 text-white border-blue-600 shadow-sm'
                    : 'bg-white text-slate-700 border-slate-200'
                }`}
              >
                Aman Gupta (Tech Lead)
              </button>
              <button
                onClick={() => setActiveFounderIdx(1)}
                className={`py-2.5 px-3 rounded-xl text-xs font-semibold border transition-all ${
                  activeFounderIdx === 1
                    ? 'bg-indigo-600 text-white border-indigo-600 shadow-sm'
                    : 'bg-white text-slate-700 border-slate-200'
                }`}
              >
                Swaraj Borse (Product PM)
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
              {/* Aman */}
              <div className={activeFounderIdx === 0 ? 'block' : 'hidden md:block'}>
              <Tilt3DCard className="h-full p-6 sm:p-8 rounded-3xl border border-slate-200 bg-white shadow-luminous-card hover:shadow-luminous-glow flex flex-col justify-between">
                <div>
                  <div className="flex items-start justify-between gap-4 mb-4 sm:mb-5">
                    <div className="flex items-center gap-3.5 sm:gap-4">
                      <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-gradient-to-br from-blue-600 to-indigo-600 text-white font-heading font-extrabold text-lg sm:text-xl flex items-center justify-center shadow-md shrink-0">
                        AG
                      </div>
                      <div>
                        <h3 className="text-xl sm:text-2xl font-bold font-heading text-slate-900">Aman Gupta</h3>
                        <p className="text-xs sm:text-sm font-semibold text-blue-600">Technical Lead &amp; AI/ML Engineer</p>
                      </div>
                    </div>
                    <a
                      href="https://www.linkedin.com/in/aman-gupta-595253256/"
                      target="_blank"
                      rel="noreferrer"
                      aria-label="Aman Gupta LinkedIn"
                      className="p-2.5 rounded-xl bg-slate-100 hover:bg-blue-600 text-slate-700 hover:text-white transition-colors shrink-0"
                    >
                      <Linkedin className="w-4 h-4" />
                    </a>
                  </div>

                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-5">
                    Deeply technical AI/ML engineer who owns system architecture, AI/ML models, automation workflows, and backend engineering — making sure every system is fast, accurate, and production-ready.
                  </p>

                  <ul className="space-y-2 mb-5">
                    {[
                      'Designs end-to-end AI, LLM & backend architectures',
                      'Builds multi-agent automation, RAG & Computer Vision models',
                      'Solves complex technical & performance bottlenecks',
                      'Mentors engineers on coding, AI/ML & system design',
                    ].map((item, i) => (
                      <li key={i} className="flex items-start gap-2 text-xs sm:text-sm text-slate-700">
                        <CheckCircle2 className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-4 border-t border-slate-100 flex flex-wrap gap-1.5">
                  {['Python', 'AI / ML & LLMs', 'LangChain & CrewAI', 'FastAPI', 'Computer Vision', 'System Architecture'].map((s, i) => (
                    <span key={i} className="text-[11px] sm:text-xs font-medium px-2.5 py-1 rounded-lg bg-slate-100 text-slate-700">
                      {s}
                    </span>
                  ))}
                </div>
              </Tilt3DCard>
              </div>

              {/* Swaraj */}
              <div className={activeFounderIdx === 1 ? 'block' : 'hidden md:block'}>
              <Tilt3DCard className="h-full p-6 sm:p-8 rounded-3xl border border-slate-200 bg-white shadow-luminous-card hover:shadow-luminous-glow flex flex-col justify-between">
                <div>
                  <div className="flex items-start justify-between gap-4 mb-4 sm:mb-5">
                    <div className="flex items-center gap-3.5 sm:gap-4">
                      <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-gradient-to-br from-indigo-600 to-violet-600 text-white font-heading font-extrabold text-lg sm:text-xl flex items-center justify-center shadow-md shrink-0">
                        SB
                      </div>
                      <div>
                        <h3 className="text-xl sm:text-2xl font-bold font-heading text-slate-900">Swaraj Borse</h3>
                        <p className="text-xs sm:text-sm font-semibold text-indigo-600">Technical Product Manager &amp; AI/ML Engineer</p>
                      </div>
                    </div>
                    <a
                      href="https://www.linkedin.com/in/swaraj-rajendra-borse-99b24b236/"
                      target="_blank"
                      rel="noreferrer"
                      aria-label="Swaraj Borse LinkedIn"
                      className="p-2.5 rounded-xl bg-slate-100 hover:bg-indigo-600 text-slate-700 hover:text-white transition-colors shrink-0"
                    >
                      <Linkedin className="w-4 h-4" />
                    </a>
                  </div>

                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-5">
                    Combines an AI/ML engineering background with product management — leading client pitching, requirement gathering, ERP/data integration, and keeping every project on track from day one.
                  </p>

                  <ul className="space-y-2 mb-5">
                    {[
                      'Pitches solutions & gathers clear business requirements',
                      'Translates non-tech client needs into product roadmaps',
                      'Builds data pipelines, Graph RAG & SAP/ERP integrations',
                      'Guides freelance clients & job consultancy candidates',
                    ].map((item, i) => (
                      <li key={i} className="flex items-start gap-2 text-xs sm:text-sm text-slate-700">
                        <CheckCircle2 className="w-4 h-4 text-indigo-600 shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-4 border-t border-slate-100 flex flex-wrap gap-1.5">
                  {['Product Management', 'Requirement Gathering', 'Client Pitching', 'AI/ML & Graph RAG', 'SAP & ERP Sync', 'SQL & Neo4j'].map((s, i) => (
                    <span key={i} className="text-[11px] sm:text-xs font-medium px-2.5 py-1 rounded-lg bg-slate-100 text-slate-700">
                      {s}
                    </span>
                  ))}
                </div>
              </Tilt3DCard>
              </div>
            </div>

            {/* Compact 3-Step Delivery Bar */}
            <div className="mt-8 p-6 sm:p-8 rounded-3xl bg-slate-900 text-white shadow-xl">
              <div className="mb-5">
                <p className="text-xs font-bold uppercase tracking-wider text-blue-400 mb-1">How We Deliver Together</p>
                <h3 className="text-xl sm:text-2xl font-bold font-heading">From Your Idea to Working Software in 3 Steps</h3>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6">
                {[
                  {
                    step: '01',
                    title: 'Discovery Call (with Swaraj)',
                    desc: 'Explain your business problem or career goal in plain English. Zero tech jargon required.',
                  },
                  {
                    step: '02',
                    title: 'Plan & Architecture (Together)',
                    desc: 'Swaraj maps the product roadmap while Aman designs the technical architecture and timeline.',
                  },
                  {
                    step: '03',
                    title: 'Build, Launch & Support',
                    desc: 'We build it together, test with your team, and stay available for ongoing updates or support.',
                  },
                ].map((st) => (
                  <div key={st.step} className="p-4 sm:p-5 rounded-2xl bg-slate-800/75 border border-slate-700">
                    <span className="text-xs font-bold text-blue-400">STEP {st.step}</span>
                    <h4 className="text-sm sm:text-base font-bold font-heading mt-1 mb-1.5">{st.title}</h4>
                    <p className="text-xs text-slate-300 leading-relaxed">{st.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </RevealSection>
        </section>

        {/* WHAT WE DO — Clean Tab Switcher on Mobile, 2x2 Grid on Desktop */}
        <section id="what-we-do" className="py-12 md:py-20 bg-white border-y border-slate-200/80">
          <RevealSection className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl mb-6 md:mb-12">
              <p className="text-xs font-bold uppercase tracking-wider text-blue-600 mb-1.5">What We Do</p>
              <h2 className="text-2xl sm:text-4xl font-extrabold font-heading text-slate-900 mb-2">
                Simple, practical solutions — zero tech jargon.
              </h2>
              <p className="text-slate-600 text-sm sm:text-base">
                Delivered jointly by our team so you get clear communication and rock-solid engineering.
              </p>
            </div>

            {/* Mobile: Segmented Tabs (Zero horizontal clipping, zero scroll bloat) */}
            <div className="md:hidden">
              <div className="grid grid-cols-2 gap-2 mb-4">
                {[
                  { label: 'Core AI / ML / DL', idx: 0 },
                  { label: 'Office Automation', idx: 1 },
                  { label: 'Websites & Apps', idx: 2 },
                  { label: 'Job Consultancy', idx: 3 },
                ].map((tab) => (
                  <button
                    key={tab.idx}
                    onClick={() => setActiveServiceIdx(tab.idx)}
                    className={`px-3 py-2.5 rounded-xl text-xs font-semibold border transition-all text-center ${
                      activeServiceIdx === tab.idx
                        ? 'bg-blue-600 text-white border-blue-600 shadow-sm'
                        : 'bg-slate-50 text-slate-700 border-slate-200'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>

              {(() => {
                const svc = SERVICES[activeServiceIdx];
                const Icon = svc.icon;
                return (
                  <div className="p-6 rounded-3xl border border-slate-200 bg-[#f8fafc] shadow-sm">
                    <div className="flex items-center justify-between mb-4">
                      <div className={`w-11 h-11 rounded-2xl bg-gradient-to-br ${svc.gradient} text-white flex items-center justify-center shadow-md`}>
                        <Icon className="w-5 h-5" />
                      </div>
                      <span className="text-xs font-semibold px-3 py-1 rounded-full bg-white border border-slate-200 text-slate-700">
                        {svc.tag}
                      </span>
                    </div>
                    <h3 className="text-lg font-bold font-heading text-slate-900 mb-2">{svc.title}</h3>
                    <p className="text-sm text-slate-600 leading-relaxed mb-5">{svc.plainDesc}</p>
                    <div className="pt-4 border-t border-slate-200/80 space-y-2">
                      {svc.examples.map((ex, i) => (
                        <div key={i} className="flex items-center gap-2 text-xs font-semibold text-slate-700">
                          <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                          <span>{ex}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                );
              })()}
            </div>

            {/* Desktop: Full 2x2 Grid with 3D Tilt */}
            <div className="hidden md:grid md:grid-cols-2 gap-7">
              {SERVICES.map((svc, idx) => {
                const Icon = svc.icon;
                return (
                  <Tilt3DCard
                    key={idx}
                    className="p-7 rounded-3xl border border-slate-200 bg-[#f8fafc] hover:bg-white shadow-luminous-card hover:shadow-luminous-glow flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center justify-between mb-5">
                        <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${svc.gradient} text-white flex items-center justify-center shadow-md`}>
                          <Icon className="w-6 h-6" />
                        </div>
                        <span className="text-xs font-semibold px-3 py-1 rounded-full bg-white border border-slate-200 text-slate-700">
                          {svc.tag}
                        </span>
                      </div>
                      <h3 className="text-xl font-bold font-heading text-slate-900 mb-3">{svc.title}</h3>
                      <p className="text-sm text-slate-600 leading-relaxed mb-6">{svc.plainDesc}</p>
                    </div>

                    <div className="pt-4 border-t border-slate-200/80 space-y-2.5">
                      {svc.examples.map((ex, i) => (
                        <div key={i} className="flex items-center gap-2.5 text-xs font-semibold text-slate-700">
                          <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                          <span>{ex}</span>
                        </div>
                      ))}
                    </div>
                  </Tilt3DCard>
                );
              })}
            </div>
          </RevealSection>
        </section>

        {/* OUR WORK — Clean Stack with "Show more" on Mobile, Full Grid on Desktop */}
        <section id="work" className="py-12 md:py-20">
          <RevealSection className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 md:gap-6 mb-7 md:mb-10">
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-blue-600 mb-1.5">Our Portfolio</p>
                <h2 className="text-2xl sm:text-4xl font-extrabold font-heading text-slate-900">
                  Projects we built together
                </h2>
                <p className="text-slate-600 text-xs sm:text-base mt-1.5">
                  Real business problems, how we solved them, and the measurable results.
                </p>
              </div>

              {/* Filter by Category */}
              <div className="grid grid-cols-2 sm:inline-flex p-1 rounded-xl bg-white border border-slate-200 shadow-sm gap-1 sm:gap-0 self-stretch sm:self-start">
                {[
                  { id: 'all', label: 'All Projects' },
                  { id: 'automation', label: 'AI & Automation' },
                  { id: 'software', label: 'Apps & Vision AI' },
                  { id: 'consultancy', label: 'Job Consultancy' },
                ].map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => { setProjectFilter(tab.id); setShowAllProjectsMobile(false); }}
                    className={`px-3 py-2 rounded-lg text-xs font-semibold transition-all ${
                      projectFilter === tab.id
                        ? 'bg-blue-600 text-white shadow-sm'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-7">
              {filteredProjects.map((proj, idx) => (
                <div
                  key={proj.id}
                  className={idx >= 2 && !showAllProjectsMobile ? 'hidden md:block' : 'block'}
                >
                  <Tilt3DCard className="h-full p-5 sm:p-6 rounded-3xl bg-white border border-slate-200/90 shadow-luminous-card hover:shadow-luminous-glow flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-3">
                        <span className="text-xs font-bold text-blue-600 uppercase tracking-wide">{proj.client}</span>
                        <span className="text-[11px] font-bold px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 shrink-0">
                          {proj.result}
                        </span>
                      </div>

                      <h3 className="text-lg font-bold font-heading text-slate-900 mb-3">{proj.title}</h3>

                      <div className="space-y-2.5 text-xs leading-relaxed">
                        <div className="p-3 rounded-2xl bg-slate-50 border border-slate-200/80">
                          <span className="font-bold text-slate-900">The Problem: </span>
                          <span className="text-slate-600">{proj.problem}</span>
                        </div>

                        {/* Interactive Tap-to-Reveal on Mobile, Always visible on Desktop */}
                        <button
                          type="button"
                          onClick={() => toggleProjectReveal(proj.id)}
                          className="md:hidden w-full py-2 px-3 rounded-xl bg-blue-50 border border-blue-200 text-blue-700 font-semibold text-xs flex items-center justify-between active:scale-[0.99] transition-all"
                        >
                          <span>{revealedProjects[proj.id] ? 'Hide Solution' : 'Tap to see how we solved it'}</span>
                          <ArrowRight className={`w-3.5 h-3.5 transition-transform ${revealedProjects[proj.id] ? 'rotate-90' : ''}`} />
                        </button>

                        <div className={`${revealedProjects[proj.id] ? 'block' : 'hidden'} md:block p-3 rounded-2xl bg-blue-50/70 border border-blue-100`}>
                          <span className="font-bold text-slate-900">What We Built: </span>
                          <span className="text-slate-700">{proj.solution}</span>
                        </div>
                      </div>
                    </div>

                    <div className={`${revealedProjects[proj.id] ? 'block' : 'hidden'} md:block mt-5 pt-4 border-t border-slate-100 space-y-2.5`}>
                      <div className="flex items-center gap-1.5 text-[11px] font-semibold text-indigo-700">
                        <Users className="w-3.5 h-3.5" />
                        <span>Built Together · Aman &amp; Swaraj</span>
                      </div>
                      <div className="flex flex-wrap gap-1.5">
                        {proj.tech.map((t, i) => (
                          <span
                            key={i}
                            className="text-[11px] font-medium px-2.5 py-0.5 rounded-md bg-slate-100 text-slate-600"
                          >
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>
                  </Tilt3DCard>
                </div>
              ))}
            </div>

            {filteredProjects.length > 2 && (
              <div className="mt-6 text-center md:hidden">
                <button
                  onClick={() => setShowAllProjectsMobile(!showAllProjectsMobile)}
                  className="px-5 py-2.5 rounded-xl bg-white border border-slate-300 text-xs font-semibold text-slate-800 shadow-sm"
                >
                  {showAllProjectsMobile
                    ? 'Show fewer projects'
                    : `View all ${filteredProjects.length} projects (${filteredProjects.length - 2} more)`}
                </button>
              </div>
            )}
          </RevealSection>
        </section>

        {/* INTERACTIVE AI SOLUTION FINDER */}
        <AISolutionFinder onBookCall={() => { setSubmitted(false); setContactOpen(true); }} />

        {/* TECH STACK */}
        <section id="tech" className="py-12 md:py-20 bg-white border-t border-slate-200/80">
          <RevealSection className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl mb-8 md:mb-12">
              <p className="text-xs font-bold uppercase tracking-wider text-blue-600 mb-1.5">Tools &amp; Tech Stack</p>
              <h2 className="text-2xl sm:text-4xl font-extrabold font-heading text-slate-900 mb-2">
                Technologies we use
              </h2>
              <p className="text-slate-600 text-sm sm:text-base">
                Grouped by what they actually do for your business.
              </p>
            </div>

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-6">
              {TECH_GROUPS.map((grp, i) => {
                const Icon = grp.icon;
                return (
                  <div key={i} className="motion-card p-4 sm:p-6 rounded-2xl sm:rounded-3xl bg-[#f8fafc] border border-slate-200 shadow-sm hover:bg-white hover:shadow-md">
                    <div className="w-11 h-11 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center mb-4 border border-blue-100">
                      <Icon className="w-5 h-5" />
                    </div>
                    <h3 className="text-base font-bold font-heading text-slate-900">{grp.title}</h3>
                    <p className="text-xs text-slate-500 mb-4">{grp.subtitle}</p>
                    <div className="flex flex-wrap gap-1.5">
                      {grp.items.map((item, idx) => (
                        <span
                          key={idx}
                          className="text-xs font-medium px-2.5 py-1 rounded-lg bg-white border border-slate-200 text-slate-700"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          </RevealSection>
        </section>
      </main>

      {/* Final CTA & Footer */}
      <footer className="pt-14 pb-24 md:py-16 bg-slate-900 text-white relative z-10">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 text-center">
          <h2 className="text-3xl sm:text-4xl font-extrabold font-heading mb-4">
            Have a project or career goal in mind?
          </h2>
          <p className="text-slate-300 text-base max-w-xl mx-auto mb-8">
            Book a free 15-minute chat with Swaraj &amp; Aman. Tell us what you need — we&apos;ll give you an honest, clear plan.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3.5 mb-8">
            <button
              onClick={() => { setSubmitted(false); setSendError(''); setContactOpen(true); }}
              className="px-7 py-3.5 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-semibold text-sm inline-flex items-center gap-2 shadow-lg transition-all"
            >
              <MessageSquare className="w-4 h-4" />
              <span>Send Project Inquiry</span>
            </button>

            <a
              href="https://wa.me/917499664465"
              target="_blank"
              rel="noreferrer"
              className="px-6 py-3.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-sm inline-flex items-center gap-2 shadow-lg transition-all"
            >
              <Phone className="w-4 h-4" />
              <span>WhatsApp / Call: +91 74996 64465</span>
            </a>

            <a
              href="mailto:swarajrborse22@gmail.com,amanaman70888@gmail.com?subject=Project%20Inquiry%20for%20sarT"
              className="px-6 py-3.5 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-white font-semibold text-sm inline-flex items-center gap-2 transition-all"
            >
              <Mail className="w-4 h-4 text-blue-400" />
              <span>Email Us</span>
            </a>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-6 text-xs text-slate-300 mb-10">
            <a
              href="https://www.linkedin.com/in/aman-gupta-595253256/"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 hover:text-blue-400 transition-colors"
            >
              <Linkedin className="w-4 h-4 text-blue-400" />
              <span>Aman Gupta (LinkedIn)</span>
            </a>
            <a
              href="https://www.linkedin.com/in/swaraj-rajendra-borse-99b24b236/"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 hover:text-blue-400 transition-colors"
            >
              <Linkedin className="w-4 h-4 text-indigo-400" />
              <span>Swaraj Borse (LinkedIn)</span>
            </a>
          </div>

          <div className="pt-8 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
            <div className="flex items-center gap-2.5">
              <img src="/logo-light.png" alt="sarT" className="h-5 w-auto object-contain" />
              <span>· Aman Gupta &amp; Swaraj Borse · Steering Visions into Reality</span>
            </div>
            <div>swarajrborse22@gmail.com · amanaman70888@gmail.com · +91 74996 64465</div>
          </div>
        </div>
      </footer>

      {/* Sticky Mobile Bottom CTA Bar */}
      <div className="md:hidden fixed bottom-3 inset-x-3 z-40 p-2 rounded-2xl bg-white/90 backdrop-blur-lg border border-slate-200/90 shadow-xl flex items-center gap-2">
        <a
          href="https://wa.me/917499664465"
          target="_blank"
          rel="noreferrer"
          className="flex-1 py-2.5 rounded-xl bg-emerald-600 text-white text-xs font-semibold flex items-center justify-center gap-1.5"
        >
          <Phone className="w-3.5 h-3.5" />
          <span>WhatsApp</span>
        </a>
        <button
          onClick={() => { setSubmitted(false); setSendError(''); setContactOpen(true); }}
          className="flex-1 py-2.5 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 text-white text-xs font-semibold flex items-center justify-center gap-1.5"
        >
          <MessageSquare className="w-3.5 h-3.5" />
          <span>Book a Call</span>
        </button>
      </div>

      {/* Contact Modal */}
      {contactOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
          <div className="absolute inset-0" onClick={() => setContactOpen(false)} />
          <div className="relative w-full max-w-lg rounded-3xl bg-white p-6 sm:p-8 shadow-2xl border border-slate-200 z-10">
            <button
              onClick={() => setContactOpen(false)}
              className="absolute top-5 right-5 p-2 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100"
            >
              <X className="w-5 h-5" />
            </button>

            {!submitted ? (
              <form onSubmit={handleContactSubmit} className="space-y-4">
                <div>
                  <h3 className="text-2xl font-bold font-heading text-slate-900">Let&apos;s Talk</h3>
                  <p className="text-sm text-slate-600 mt-1">
                    Tell us what you&apos;re looking for and we&apos;ll get back to you within 12 hours.
                  </p>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1.5">I need help with:</label>
                  <div className="flex flex-wrap gap-2">
                    {[
                      'Freelance Project (AI / ML / DL)',
                      'Website / Dashboard',
                      'Job Consultancy / Interview Prep',
                      '1-on-1 Job Support',
                    ].map((opt) => (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => setInquiryType(opt)}
                        className={`text-xs font-medium px-3 py-1.5 rounded-lg border transition-all ${
                          inquiryType === opt
                            ? 'bg-blue-600 text-white border-blue-600'
                            : 'bg-slate-50 text-slate-700 border-slate-200 hover:border-slate-300'
                        }`}
                      >
                        {opt}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Your Name</label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="e.g., Rahul Sharma"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-blue-600"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Email or Phone / WhatsApp</label>
                  <input
                    type="text"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="you@company.com or +91..."
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-blue-600"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Briefly describe what you need</label>
                  <textarea
                    rows={3}
                    required
                    value={formData.details}
                    onChange={(e) => setFormData({ ...formData, details: e.target.value })}
                    placeholder="No tech jargon needed — just tell us your goal."
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-blue-600"
                  />
                </div>

                {sendError && (
                  <p className="text-xs font-medium text-red-600 bg-red-50 border border-red-200 rounded-lg px-3 py-2">
                    {sendError}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={sending}
                  className="w-full py-3 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 disabled:opacity-60 text-white font-semibold text-sm transition-all"
                >
                  {sending ? 'Sending to Swaraj & Aman...' : 'Send Message to Both Founders'}
                </button>

                <div className="pt-2 flex items-center justify-between text-xs text-slate-500">
                  <a href="tel:+917499664465" className="hover:text-blue-600 font-medium">
                    Call / WhatsApp: +91 74996 64465
                  </a>
                  <a
                    href="mailto:swarajrborse22@gmail.com,amanaman70888@gmail.com"
                    className="hover:text-blue-600 font-medium"
                  >
                    Direct Email
                  </a>
                </div>
              </form>
            ) : (
              <div className="py-8 text-center">
                <div className="w-12 h-12 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto mb-4">
                  <CheckCircle2 className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold font-heading text-slate-900 mb-2">Thanks, {formData.name}!</h3>
                <p className="text-sm text-slate-600 mb-6">
                  Your inquiry for <strong>{inquiryType}</strong> has been noted. Swaraj &amp; Aman will reach out shortly.
                </p>
                <button
                  onClick={() => setContactOpen(false)}
                  className="px-6 py-2.5 rounded-xl bg-slate-900 text-white text-sm font-semibold"
                >
                  Done
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
