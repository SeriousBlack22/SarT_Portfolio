import React, { useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Linkedin,
  Mail,
  Menu,
  MessageSquare,
  Phone,
  Sparkles,
  X,
} from 'lucide-react';
import {
  CursorAura,
  EditorialHero3D,
  RevealSection,
  ScrollAmbientParticles,
  ScrollProgressBar,
} from './components/Interactive3D';
import AISolutionFinder from './components/AISolutionFinder';

const EMERALD_THEME = {
  id: 'emeraldDark',
  isDark: true,
  pageBg: 'bg-[#0a0e0d] text-stone-100',
  navBg: 'bg-[#0a0e0d]/85 border-white/10',
  heading: 'text-stone-50',
  muted: 'text-stone-400',
  subtle: 'text-stone-500',
  border: 'border-white/10',
  divide: 'divide-white/10',
  accentText: 'text-emerald-400',
  accentSecondary: 'text-amber-300',
  accentBorder: 'border-emerald-400/50',
  headlineGradient: 'from-emerald-300 via-teal-200 to-amber-200',
  barClass: 'from-emerald-400 via-teal-300 to-amber-300',
  ctaBg: 'bg-emerald-400 hover:bg-amber-300',
  ctaText: 'text-zinc-950',
  ghostBtn: 'border-white/15 hover:border-emerald-400 text-stone-100',
  surface: 'bg-white/[0.03]',
  surfaceActive: 'bg-emerald-500/15',
  inputBg: 'bg-white/[0.04]',
  dotBg: 'bg-emerald-400',
  glowA: 'bg-emerald-600/15',
  glowB: 'bg-amber-500/10',
  fadeFrom: 'from-[#0a0e0d]',
  modalBg: 'bg-[#101614]',
  stickyBg: 'bg-[#101614]/90 border-white/15',
  threePrimary: 0x10b981,
  threeSecondary: 0xfbbf24,
};

const COMPANIES = [
  { name: 'Shell', sector: 'Energy' },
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
  { name: 'K2S2 Digistrat', sector: 'Strategy' },
];

const CAPABILITIES = [
  {
    num: '01',
    title: 'Core AI, Machine Learning & Deep Learning',
    desc: 'Custom neural networks, Computer Vision defect detection, demand forecasting, NLP, and LLM fine-tuning trained for your exact data.',
  },
  {
    num: '02',
    title: 'Automate Repetitive Office Work',
    desc: 'Smart systems that read incoming emails, PDFs, invoices, and tenders — and enter verified data straight into SAP, Excel, or your CRM.',
  },
  {
    num: '03',
    title: 'Websites, Dashboards & Custom Software',
    desc: 'Fast, responsive web platforms, real-time analytics dashboards, and reliable APIs built around how your team actually works.',
  },
  {
    num: '04',
    title: 'Job Consultancy & 1-on-1 Tech Support',
    desc: 'Mock interviews, system design coaching, resume storytelling, and confidential live support to unblock tough day-to-day work tickets.',
  },
];

const PROJECTS = [
  {
    id: 'swagelok',
    num: '01',
    category: 'automation',
    client: 'Swagelok · Global Distributors',
    title: 'Automated Purchase Order to SAP Entry',
    result: '85% less manual work',
    problem: 'Staff spent hours every day reading emailed customer orders and manually typing them into SAP.',
    solution: 'Built an AI workflow that reads incoming order emails, verifies fields, and creates Sales Orders in SAP automatically.',
    tech: ['Python', 'OpenAI', 'LangChain', 'FastAPI', 'SAP Service Layer', 'OCR'],
  },
  {
    id: 'shell',
    num: '02',
    category: 'automation',
    client: 'Shell Global',
    title: 'Smart Tender Document Checker',
    result: '82% faster reviews',
    problem: 'Reviewing huge, multi-section tender documents took days and risked missing key compliance requirements.',
    solution: 'Created an AI document analyzer that checks tender files against rules and flags missing items in minutes.',
    tech: ['Python', 'LLMs', 'OpenAI APIs', 'Document AI'],
  },
  {
    id: 'arrowai',
    num: '03',
    category: 'automation',
    client: 'ArrowAI',
    title: 'Plain-English Company Data Assistant',
    result: 'Instant answers',
    problem: 'Business teams could not easily get answers from complex procurement databases without waiting on analysts.',
    solution: 'Built a chat assistant connected to a Neo4j knowledge graph so anyone can ask questions in plain English.',
    tech: ['Neo4j', 'Graph RAG', 'LangChain', 'CrewAI', 'FastAPI'],
  },
  {
    id: 'vision',
    num: '04',
    category: 'software',
    client: 'Manufacturing QC',
    title: 'Camera-Based Defect Detection (DL)',
    result: 'Real-time QC',
    problem: 'Manually inspecting manufactured parts for cracks and surface flaws was slow and inconsistent.',
    solution: 'Trained a Deep Learning computer vision model that inspects production-line images and flags defective parts in real time.',
    tech: ['Python', 'PyTorch', 'Computer Vision', 'Image Classification'],
  },
  {
    id: 'supply',
    num: '05',
    category: 'software',
    client: 'Supply Chain App',
    title: 'Inventory & Reorder Forecasting (ML)',
    result: 'Lower holding costs',
    problem: 'Businesses struggled with overstocking slow items or running out of high-demand stock.',
    solution: 'Designed and built a web dashboard that tracks demand patterns and calculates optimal reorder points.',
    tech: ['Python', 'Scikit-Learn', 'Flask', 'Pandas', 'Plotly'],
  },
  {
    id: 'consultancy',
    num: '06',
    category: 'consultancy',
    client: 'Job Consultancy',
    title: 'Interview Prep & Live Job Support',
    result: '10+ guided',
    problem: 'Skilled engineers often struggle to clear system design rounds or get blocked by tough production tickets.',
    solution: 'Provided 1-on-1 mock interviews, resume structuring, and confidential real-time technical support.',
    tech: ['System Design', 'AI/ML Interviews', 'Python', 'Full-Stack'],
  },
];

const TECH_GROUPS = [
  {
    title: 'Core AI, ML & DL',
    items: ['PyTorch', 'TensorFlow', 'Scikit-Learn', 'OpenAI / LLMs', 'LangChain & CrewAI', 'Computer Vision / OCR'],
  },
  {
    title: 'Websites & APIs',
    items: ['React', 'Next.js', 'Tailwind CSS', 'Python', 'FastAPI', 'Flask'],
  },
  {
    title: 'Data & ERPs',
    items: ['SAP Service Layer', 'PostgreSQL', 'MongoDB', 'Neo4j GraphDB', 'SQL'],
  },
  {
    title: 'Cloud & DevOps',
    items: ['AWS', 'Docker', 'GitHub CI/CD', 'Vercel', 'REST APIs'],
  },
];

export default function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeFounderIdx, setActiveFounderIdx] = useState(0);
  const [activeProjectIdx, setActiveProjectIdx] = useState(0);
  const [projectFilter, setProjectFilter] = useState('all');
  const [contactOpen, setContactOpen] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [sending, setSending] = useState(false);
  const [sendError, setSendError] = useState('');
  const [inquiryType, setInquiryType] = useState('Freelance Project (AI / ML / DL)');
  const [formData, setFormData] = useState({ name: '', email: '', details: '' });

  const theme = EMERALD_THEME;
  const logoSrc = '/logo-light.png';

  const filteredProjects = PROJECTS.filter((p) =>
    projectFilter === 'all' ? true : p.category === projectFilter
  );
  const activeProject = filteredProjects[activeProjectIdx] || filteredProjects[0];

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
    <div className={`min-h-screen ${theme.pageBg} relative overflow-x-hidden transition-colors duration-300`}>
      <ScrollProgressBar barClass={theme.barClass} />
      <CursorAura />
      <ScrollAmbientParticles />

      {/* Subtle Ambient Radial Glows */}
      <div className={`pointer-events-none fixed -top-40 left-1/4 w-[520px] h-[520px] rounded-full ${theme.glowA} blur-[130px] z-0 transition-colors duration-500`} />
      <div className={`pointer-events-none fixed top-1/3 -right-32 w-[460px] h-[460px] rounded-full ${theme.glowB} blur-[130px] z-0 transition-colors duration-500`} />

      {/* Minimal Glass Navbar */}
      <header className={`sticky top-0 z-40 ${theme.navBg} backdrop-blur-xl border-b transition-colors duration-300`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <a href="#" className="flex items-center gap-3">
            <img src={logoSrc} alt="sarT" className="h-6 sm:h-7 w-auto object-contain" />
            <span className={`hidden sm:inline-block text-xs font-medium ${theme.muted} border-l ${theme.border} pl-3`}>
              Aman &amp; Swaraj
            </span>
          </a>

          <nav className={`hidden md:flex items-center gap-7 text-xs font-medium uppercase tracking-wider ${theme.muted}`}>
            <a href="#founders" className={`hover:${theme.heading} transition-colors`}>About Us</a>
            <a href="#what-we-do" className={`hover:${theme.heading} transition-colors`}>Capabilities</a>
            <a href="#work" className={`hover:${theme.heading} transition-colors`}>Selected Work</a>
            <a href="#tech" className={`hover:${theme.heading} transition-colors`}>Stack</a>
          </nav>

          <div className="flex items-center gap-3">
            <button
              onClick={() => { setSubmitted(false); setSendError(''); setContactOpen(true); }}
              className={`px-4 py-2 rounded-full ${theme.ctaBg} ${theme.ctaText} text-xs font-bold transition-colors`}
            >
              Book a Call
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className={`md:hidden p-2 rounded-full border ${theme.border} ${theme.muted}`}
              aria-label="Toggle Menu"
            >
              {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <div className={`md:hidden border-t ${theme.border} ${theme.pageBg} px-4 py-4 flex flex-col gap-3 text-sm font-medium ${theme.muted}`}>
            <a href="#founders" onClick={() => setMobileMenuOpen(false)}>About Us</a>
            <a href="#what-we-do" onClick={() => setMobileMenuOpen(false)}>Capabilities</a>
            <a href="#work" onClick={() => setMobileMenuOpen(false)}>Selected Work</a>
            <a href="#tech" onClick={() => setMobileMenuOpen(false)}>Stack</a>
          </div>
        )}
      </header>

      <main className="relative z-10">
        {/* FULL-BLEED EDITORIAL 3D HERO */}
        <section className="relative pt-8 pb-16 sm:pt-16 sm:pb-24 lg:pt-20 lg:pb-28 overflow-hidden">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-4 items-center">
              {/* Borderless 3D Particle sarT "S" Core */}
              <div className="lg:col-span-5 lg:order-2 relative">
                <EditorialHero3D
                  primaryHex={theme.threePrimary}
                  secondaryHex={theme.threeSecondary}
                  className="h-[250px] sm:h-[340px] lg:h-[460px] w-full"
                />
              </div>

              {/* Editorial Typography */}
              <div className="lg:col-span-7 lg:order-1">
                <div className={`inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest ${theme.accentText} mb-5 animate-fade-up`}>
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>sarT · Steering Visions into Reality</span>
                </div>

                <h1 className={`text-4xl sm:text-6xl xl:text-[66px] font-extrabold font-heading tracking-tight ${theme.heading} leading-[1.04] mb-6 animate-fade-up-d1`}>
                  We engineer{' '}
                  <span className={`bg-gradient-to-r ${theme.headlineGradient} bg-clip-text text-transparent`}>
                    AI, ML &amp; Deep Learning
                  </span>{' '}
                  that moves business forward.
                </h1>

                <p className={`text-sm sm:text-lg ${theme.muted} max-w-xl leading-relaxed mb-8 animate-fade-up-d2`}>
                  Built together by <strong className={theme.heading}>Aman Gupta</strong> &amp; <strong className={theme.heading}>Swaraj Borse</strong> — AI/ML Engineers with <strong className={theme.heading}>6+ years of combined experience</strong> (3+ years each). We automate manual work, build custom software, and coach tech careers.
                </p>

                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 mb-12 animate-fade-up-d3">
                  <button
                    onClick={() => { setSubmitted(false); setSendError(''); setContactOpen(true); }}
                    className={`px-7 py-3.5 rounded-full ${theme.ctaBg} ${theme.ctaText} font-bold text-sm inline-flex items-center justify-center gap-2 transition-colors`}
                  >
                    <span>Start a Project</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                  <a
                    href="#work"
                    className={`px-7 py-3.5 rounded-full border ${theme.ghostBtn} font-semibold text-sm inline-flex items-center justify-center gap-2 transition-colors`}
                  >
                    <span>Explore Selected Work</span>
                  </a>
                </div>

                {/* Minimal Hairline KPI Strip */}
                <div className={`grid grid-cols-3 gap-4 max-w-lg pt-6 border-t ${theme.border}`}>
                  <div>
                    <div className={`text-xl sm:text-3xl font-extrabold font-heading ${theme.accentText}`}>6+ Yrs</div>
                    <div className={`text-[11px] sm:text-xs ${theme.subtle}`}>Combined Exp</div>
                  </div>
                  <div>
                    <div className={`text-xl sm:text-3xl font-extrabold font-heading ${theme.heading}`}>15+</div>
                    <div className={`text-[11px] sm:text-xs ${theme.subtle}`}>Projects Shipped</div>
                  </div>
                  <div>
                    <div className={`text-xl sm:text-3xl font-extrabold font-heading ${theme.heading}`}>10+</div>
                    <div className={`text-[11px] sm:text-xs ${theme.subtle}`}>Companies Served</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* BORDERLESS SINGLE-LINE TYPOGRAPHIC COMPANY MARQUEE */}
        <section id="clients" className="py-6 sm:py-7 border-y border-emerald-400/20 bg-emerald-950/20 overflow-hidden">
          <div className="text-center text-[10px] font-bold uppercase tracking-[0.2em] text-emerald-400/90 mb-4 px-4">
            Trusted Across 14+ Global &amp; Fast-Growing Teams
          </div>
          <div className="relative marquee-wrapper">
            <div className={`pointer-events-none absolute inset-y-0 left-0 w-16 sm:w-32 bg-gradient-to-r ${theme.fadeFrom} to-transparent z-10`} />
            <div className={`pointer-events-none absolute inset-y-0 right-0 w-16 sm:w-32 bg-gradient-to-l ${theme.fadeFrom} to-transparent z-10`} />

            <div className="animate-marquee-left items-center gap-8 sm:gap-12">
              {[...COMPANIES, ...COMPANIES].map((c, idx) => (
                <div key={`c-${idx}`} className="flex items-center gap-2.5 shrink-0 group cursor-default">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.75)] shrink-0" />
                  <span className="text-base sm:text-xl font-bold font-heading tracking-tight text-stone-100 group-hover:text-emerald-300 transition-colors whitespace-nowrap">
                    {c.name}
                  </span>
                  <span className="text-[10px] font-semibold uppercase tracking-widest text-emerald-300/70 whitespace-nowrap">
                    {c.sector}
                  </span>
                  <span className="text-emerald-500/30 ml-3 sm:ml-5">·</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* MEET AMAN & SWARAJ */}
        <section id="founders" className="py-16 md:py-24">
          <RevealSection className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl mb-10 md:mb-14">
              <p className={`text-xs font-semibold uppercase tracking-widest ${theme.accentText} mb-2`}>Two Minds, One Studio</p>
              <h2 className={`text-3xl sm:text-5xl font-extrabold font-heading tracking-tight ${theme.heading} mb-3`}>
                Meet Aman &amp; Swaraj
              </h2>
              <p className={`${theme.muted} text-sm sm:text-base`}>
                Both AI/ML Engineers working together on every build — Swaraj shapes the product &amp; client vision, and Aman leads deep technical architecture.
              </p>
            </div>

            {/* Mobile Switcher */}
            <div className={`md:hidden flex border-b ${theme.border} mb-6`}>
              <button
                onClick={() => setActiveFounderIdx(0)}
                className={`flex-1 pb-3 text-xs font-semibold transition-all border-b-2 ${
                  activeFounderIdx === 0
                    ? `border-current ${theme.heading}`
                    : `border-transparent ${theme.subtle}`
                }`}
              >
                Aman Gupta · Tech Lead
              </button>
              <button
                onClick={() => setActiveFounderIdx(1)}
                className={`flex-1 pb-3 text-xs font-semibold transition-all border-b-2 ${
                  activeFounderIdx === 1
                    ? `border-current ${theme.heading}`
                    : `border-transparent ${theme.subtle}`
                }`}
              >
                Swaraj Borse · Product PM
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
              {/* Aman */}
              <div className={`${activeFounderIdx === 0 ? 'block' : 'hidden md:block'} p-6 sm:p-8 rounded-3xl bg-white/[0.03] border border-white/10 hover:border-emerald-400/40 transition-all`}>
                <div className="flex items-start justify-between gap-4 mb-5">
                  <div>
                    <span className={`text-xs font-semibold uppercase tracking-widest ${theme.accentText}`}>01 · Technical Lead</span>
                    <h3 className={`text-2xl sm:text-3xl font-bold font-heading ${theme.heading} mt-1`}>Aman Gupta</h3>
                    <p className={`text-sm ${theme.muted}`}>AI/ML Engineer &amp; System Architect</p>
                  </div>
                  <a
                    href="https://www.linkedin.com/in/aman-gupta-595253256/"
                    target="_blank"
                    rel="noreferrer"
                    aria-label="Aman Gupta LinkedIn"
                    className={`p-2.5 rounded-full border ${theme.border} ${theme.muted} hover:${theme.heading} hover:border-emerald-400/50 transition-colors`}
                  >
                    <Linkedin className="w-4 h-4" />
                  </a>
                </div>

                <p className={`text-sm ${theme.muted} leading-relaxed mb-6`}>
                  Owns deep technical architecture, AI/ML &amp; Deep Learning model pipelines, multi-agent automation, and production backend engineering.
                </p>

                <ul className={`space-y-2.5 mb-6 text-sm ${theme.heading}`}>
                  {[
                    'End-to-end AI, LLM & Deep Learning architectures',
                    'Computer Vision, RAG & multi-agent workflows',
                    'High-performance FastAPI & backend systems',
                  ].map((item, i) => (
                    <li key={i} className="flex items-center gap-2.5">
                      <CheckCircle2 className={`w-4 h-4 ${theme.accentText} shrink-0`} />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="flex flex-wrap gap-2 pt-4 border-t border-white/10">
                  {['Python', 'PyTorch', 'LLMs & RAG', 'FastAPI', 'Computer Vision'].map((s, i) => (
                    <span key={i} className="text-xs font-medium px-2.5 py-1 rounded-lg bg-white/[0.04] border border-white/10 text-stone-300">
                      {s}
                    </span>
                  ))}
                </div>
              </div>

              {/* Swaraj */}
              <div className={`${activeFounderIdx === 1 ? 'block' : 'hidden md:block'} p-6 sm:p-8 rounded-3xl bg-white/[0.03] border border-white/10 hover:border-amber-300/40 transition-all`}>
                <div className="flex items-start justify-between gap-4 mb-5">
                  <div>
                    <span className={`text-xs font-semibold uppercase tracking-widest ${theme.accentSecondary}`}>02 · Product &amp; Delivery</span>
                    <h3 className={`text-2xl sm:text-3xl font-bold font-heading ${theme.heading} mt-1`}>Swaraj Borse</h3>
                    <p className={`text-sm ${theme.muted}`}>Technical Product Manager &amp; AI/ML Engineer</p>
                  </div>
                  <a
                    href="https://www.linkedin.com/in/swaraj-rajendra-borse-99b24b236/"
                    target="_blank"
                    rel="noreferrer"
                    aria-label="Swaraj Borse LinkedIn"
                    className={`p-2.5 rounded-full border ${theme.border} ${theme.muted} hover:${theme.heading} hover:border-amber-300/50 transition-colors`}
                  >
                    <Linkedin className="w-4 h-4" />
                  </a>
                </div>

                <p className={`text-sm ${theme.muted} leading-relaxed mb-6`}>
                  Bridges business &amp; engineering — leading client pitching, requirement gathering, product roadmaps, and SAP/ERP &amp; data integrations.
                </p>

                <ul className={`space-y-2.5 mb-6 text-sm ${theme.heading}`}>
                  {[
                    'Client pitching, requirement gathering & roadmaps',
                    'Translating non-tech goals into clear product specs',
                    'Graph RAG, Neo4j & SAP/ERP system integrations',
                  ].map((item, i) => (
                    <li key={i} className="flex items-center gap-2.5">
                      <CheckCircle2 className={`w-4 h-4 ${theme.accentSecondary} shrink-0`} />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="flex flex-wrap gap-2 pt-4 border-t border-white/10">
                  {['Product Management', 'Client Pitching', 'Graph RAG', 'SAP & ERP', 'SQL & Neo4j'].map((s, i) => (
                    <span key={i} className="text-xs font-medium px-2.5 py-1 rounded-lg bg-white/[0.04] border border-white/10 text-stone-300">
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* 3-Step Process Cards */}
            <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6">
              {[
                { step: '01', title: 'Discovery Call (Swaraj)', desc: 'Tell us your goal in plain English. Zero tech jargon required.' },
                { step: '02', title: 'Plan & Architecture (Together)', desc: 'Swaraj maps the roadmap; Aman designs the AI & backend architecture.' },
                { step: '03', title: 'Build, Launch & Support', desc: 'We ship production software together and stay on for ongoing support.' },
              ].map((st) => (
                <div key={st.step} className="p-5 sm:p-6 rounded-2xl bg-white/[0.02] border border-white/10">
                  <span className={`text-xs font-bold ${theme.accentText}`}>STEP {st.step}</span>
                  <h4 className={`text-sm sm:text-base font-bold font-heading ${theme.heading} mt-1.5 mb-1.5`}>{st.title}</h4>
                  <p className={`text-xs sm:text-sm ${theme.muted} leading-relaxed`}>{st.desc}</p>
                </div>
              ))}
            </div>
          </RevealSection>
        </section>

        {/* WHAT WE DO */}
        <section id="what-we-do" className={`py-16 md:py-24 border-t ${theme.border}`}>
          <RevealSection className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl mb-10 md:mb-12">
              <p className={`text-xs font-semibold uppercase tracking-widest ${theme.accentText} mb-2`}>Capabilities</p>
              <h2 className={`text-3xl sm:text-5xl font-extrabold font-heading tracking-tight ${theme.heading}`}>
                What we actually build
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
              {CAPABILITIES.map((cap) => (
                <div
                  key={cap.num}
                  className="p-6 sm:p-8 rounded-3xl bg-white/[0.03] border border-white/10 hover:border-emerald-400/40 transition-all"
                >
                  <div className={`text-xs font-bold ${theme.accentText} mb-3`}>{cap.num}</div>
                  <h3 className={`text-lg sm:text-2xl font-bold font-heading ${theme.heading} mb-2.5`}>
                    {cap.title}
                  </h3>
                  <p className={`text-xs sm:text-sm ${theme.muted} leading-relaxed`}>{cap.desc}</p>
                </div>
              ))}
            </div>
          </RevealSection>
        </section>

        {/* SELECTED WORK */}
        <section id="work" className={`py-16 md:py-24 border-t ${theme.border}`}>
          <RevealSection className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 mb-10">
              <div>
                <p className={`text-xs font-semibold uppercase tracking-widest ${theme.accentText} mb-2`}>Selected Work</p>
                <h2 className={`text-3xl sm:text-5xl font-extrabold font-heading tracking-tight ${theme.heading}`}>
                  Projects built together
                </h2>
              </div>

              <div className={`flex flex-wrap gap-4 border-b ${theme.border} pb-2 text-xs font-semibold`}>
                {[
                  { id: 'all', label: 'All' },
                  { id: 'automation', label: 'AI & Automation' },
                  { id: 'software', label: 'DL & Apps' },
                  { id: 'consultancy', label: 'Consultancy' },
                ].map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => { setProjectFilter(tab.id); setActiveProjectIdx(0); }}
                    className={`transition-colors ${
                      projectFilter === tab.id ? theme.accentText : `${theme.subtle} hover:${theme.heading}`
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              <div className={`lg:col-span-6 divide-y ${theme.divide} border-y ${theme.border}`}>
                {filteredProjects.map((proj, idx) => {
                  const isActive = idx === activeProjectIdx;
                  return (
                    <div key={proj.id} className="py-4 sm:py-5">
                      <button
                        type="button"
                        onClick={() => setActiveProjectIdx(idx)}
                        onMouseEnter={() => setActiveProjectIdx(idx)}
                        className="w-full text-left flex items-center justify-between gap-4 group"
                      >
                        <div className="flex items-baseline gap-4 min-w-0">
                          <span className={`text-xs font-bold shrink-0 ${isActive ? theme.accentText : theme.subtle}`}>
                            {proj.num}
                          </span>
                          <div className="min-w-0">
                            <div className={`text-base sm:text-xl font-bold font-heading truncate transition-colors ${
                              isActive ? theme.heading : `${theme.muted} group-hover:${theme.heading}`
                            }`}>
                              {proj.title}
                            </div>
                            <div className={`text-xs ${theme.subtle} mt-0.5`}>{proj.client}</div>
                          </div>
                        </div>

                        <div className="flex items-center gap-3 shrink-0">
                          <span className="hidden sm:inline text-xs font-semibold text-emerald-500">
                            {proj.result}
                          </span>
                          <ArrowUpRight className={`w-4 h-4 transition-transform ${
                            isActive ? `${theme.accentText} translate-x-0.5 -translate-y-0.5` : theme.subtle
                          }`} />
                        </div>
                      </button>

                      {isActive && (
                        <div className="lg:hidden mt-4 pl-7 space-y-3 text-xs leading-relaxed">
                          <div className="text-emerald-500 font-semibold">{proj.result}</div>
                          <p className={theme.muted}>
                            <strong className={theme.heading}>Problem: </strong>
                            {proj.problem}
                          </p>
                          <p className={theme.heading}>
                            <strong>Solution: </strong>
                            {proj.solution}
                          </p>
                          <div className={`flex flex-wrap gap-x-3 gap-y-1 text-[11px] ${theme.subtle} pt-1`}>
                            {proj.tech.map((t, i) => (
                              <span key={i}>· {t}</span>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>

              {activeProject && (
                <div className="hidden lg:block lg:col-span-6 p-8 rounded-3xl bg-white/[0.03] border border-white/10 sticky top-24">
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className={`text-xs font-semibold uppercase tracking-widest ${theme.accentSecondary}`}>
                      {activeProject.client}
                    </span>
                    <span className="text-xs font-semibold px-3 py-1 rounded-full bg-emerald-500/15 border border-emerald-400/30 text-emerald-300">
                      {activeProject.result}
                    </span>
                  </div>

                  <h3 className={`text-3xl font-bold font-heading ${theme.heading} mb-6`}>{activeProject.title}</h3>

                  <div className="space-y-4 text-sm leading-relaxed mb-7">
                    <div className="p-4 rounded-2xl bg-white/[0.03] border border-white/10">
                      <span className={`block text-xs font-semibold uppercase tracking-wider ${theme.subtle} mb-1.5`}>
                        The Problem
                      </span>
                      <p className={theme.muted}>{activeProject.problem}</p>
                    </div>
                    <div className="p-4 rounded-2xl bg-emerald-500/[0.07] border border-emerald-400/25">
                      <span className={`block text-xs font-semibold uppercase tracking-wider ${theme.accentText} mb-1.5`}>
                        What We Built Together
                      </span>
                      <p className={theme.heading}>{activeProject.solution}</p>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-2 pt-4 border-t border-white/10">
                    {activeProject.tech.map((t, i) => (
                      <span key={i} className="text-xs font-medium px-2.5 py-1 rounded-lg bg-white/[0.04] border border-white/10 text-stone-300">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </RevealSection>
        </section>

        {/* INTERACTIVE AI SOLUTION FINDER */}
        <AISolutionFinder theme={theme} onBookCall={() => { setSubmitted(false); setSendError(''); setContactOpen(true); }} />

        {/* TECH STACK */}
        <section id="tech" className={`py-16 md:py-24 border-t ${theme.border}`}>
          <RevealSection className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl mb-10 md:mb-12">
              <p className={`text-xs font-semibold uppercase tracking-widest ${theme.accentText} mb-2`}>Technology</p>
              <h2 className={`text-3xl sm:text-5xl font-extrabold font-heading tracking-tight ${theme.heading}`}>
                Tools we ship with
              </h2>
            </div>

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
              {TECH_GROUPS.map((grp, i) => (
                <div key={i} className="p-5 sm:p-6 rounded-2xl bg-white/[0.03] border border-white/10 hover:border-emerald-400/35 transition-all">
                  <h3 className={`text-sm font-bold font-heading ${theme.heading} mb-3`}>{grp.title}</h3>
                  <div className="flex flex-wrap gap-1.5">
                    {grp.items.map((item, idx) => (
                      <span key={idx} className="text-[11px] sm:text-xs font-medium px-2.5 py-1 rounded-lg bg-white/[0.04] border border-white/10 text-stone-300">
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </RevealSection>
        </section>
      </main>

      {/* CLEAN EDITORIAL FOOTER */}
      <footer className={`pt-14 pb-24 md:py-20 border-t ${theme.border} relative z-10`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center md:items-end justify-between gap-6 md:gap-8 mb-10 text-center md:text-left">
            <div className="max-w-xl">
              <h2 className={`text-3xl sm:text-5xl font-extrabold font-heading tracking-tight ${theme.heading} mb-3`}>
                Let&apos;s build something that works.
              </h2>
              <p className={`text-sm sm:text-base ${theme.muted}`}>
                Book a free 15-minute chat with Swaraj &amp; Aman. Tell us what you need — we&apos;ll give you an honest, clear plan.
              </p>
            </div>

            <div className="hidden md:flex flex-wrap items-center gap-3">
              <button
                onClick={() => { setSubmitted(false); setSendError(''); setContactOpen(true); }}
                className={`px-6 py-3 rounded-full ${theme.ctaBg} ${theme.ctaText} font-bold text-xs inline-flex items-center gap-2 transition-colors`}
              >
                <MessageSquare className="w-3.5 h-3.5" />
                <span>Book a Call</span>
              </button>
              <a
                href="https://wa.me/917499664465"
                target="_blank"
                rel="noreferrer"
                className={`px-6 py-3 rounded-full border ${theme.ghostBtn} font-semibold text-xs inline-flex items-center gap-2 transition-colors`}
              >
                <Phone className="w-3.5 h-3.5 text-emerald-500" />
                <span>+91 74996 64465</span>
              </a>
              <a
                href="mailto:swarajrborse22@gmail.com,amanaman70888@gmail.com?subject=Project%20Inquiry%20for%20sarT"
                className={`px-6 py-3 rounded-full border ${theme.ghostBtn} font-semibold text-xs inline-flex items-center gap-2 transition-colors`}
              >
                <Mail className={`w-3.5 h-3.5 ${theme.accentText}`} />
                <span>Email Us</span>
              </a>
            </div>

            <div className="md:hidden flex flex-wrap items-center justify-center gap-2.5">
              <a
                href="mailto:swarajrborse22@gmail.com,amanaman70888@gmail.com?subject=Project%20Inquiry%20for%20sarT"
                className={`px-4 py-2 rounded-full border ${theme.ghostBtn} font-semibold text-xs inline-flex items-center gap-1.5`}
              >
                <Mail className={`w-3.5 h-3.5 ${theme.accentText}`} />
                <span>Email Us</span>
              </a>
              <a
                href="https://www.linkedin.com/in/aman-gupta-595253256/"
                target="_blank"
                rel="noreferrer"
                className={`px-3.5 py-2 rounded-full border ${theme.border} ${theme.muted} text-xs inline-flex items-center gap-1.5`}
              >
                <Linkedin className={`w-3.5 h-3.5 ${theme.accentText}`} />
                <span>Aman</span>
              </a>
              <a
                href="https://www.linkedin.com/in/swaraj-rajendra-borse-99b24b236/"
                target="_blank"
                rel="noreferrer"
                className={`px-3.5 py-2 rounded-full border ${theme.border} ${theme.muted} text-xs inline-flex items-center gap-1.5`}
              >
                <Linkedin className={`w-3.5 h-3.5 ${theme.accentSecondary}`} />
                <span>Swaraj</span>
              </a>
            </div>
          </div>

          <div className={`pt-7 border-t ${theme.border} flex flex-col md:flex-row items-center justify-between gap-4 text-xs ${theme.subtle} text-center md:text-left`}>
            <div className="flex items-center gap-2.5">
              <img src={logoSrc} alt="sarT" className="h-4 w-auto object-contain" />
              <span>· Aman Gupta &amp; Swaraj Borse</span>
            </div>

            <div className={`hidden md:flex items-center gap-5 ${theme.muted}`}>
              <a
                href="https://www.linkedin.com/in/aman-gupta-595253256/"
                target="_blank"
                rel="noreferrer"
                className={`inline-flex items-center gap-1.5 hover:${theme.heading} transition-colors`}
              >
                <Linkedin className={`w-3.5 h-3.5 ${theme.accentText}`} />
                <span>Aman</span>
              </a>
              <a
                href="https://www.linkedin.com/in/swaraj-rajendra-borse-99b24b236/"
                target="_blank"
                rel="noreferrer"
                className={`inline-flex items-center gap-1.5 hover:${theme.heading} transition-colors`}
              >
                <Linkedin className={`w-3.5 h-3.5 ${theme.accentSecondary}`} />
                <span>Swaraj</span>
              </a>
            </div>

            <div className="flex items-center justify-center">
              <a href="tel:+917499664465" className={`hover:${theme.heading} transition-colors whitespace-nowrap`}>
                +91 74996 64465
              </a>
            </div>
          </div>
        </div>
      </footer>

      {/* Sticky Mobile Bottom Bar */}
      <div className={`md:hidden fixed bottom-3 inset-x-3 z-40 p-1.5 rounded-full ${theme.stickyBg} backdrop-blur-xl border shadow-2xl flex items-center gap-2`}>
        <a
          href="https://wa.me/917499664465"
          target="_blank"
          rel="noreferrer"
          className="flex-1 py-2.5 rounded-full bg-emerald-500 text-zinc-950 text-xs font-bold flex items-center justify-center gap-1.5"
        >
          <Phone className="w-3.5 h-3.5" />
          <span>WhatsApp</span>
        </a>
        <button
          onClick={() => { setSubmitted(false); setSendError(''); setContactOpen(true); }}
          className={`flex-1 py-2.5 rounded-full ${theme.ctaBg} ${theme.ctaText} text-xs font-bold flex items-center justify-center gap-1.5`}
        >
          <MessageSquare className="w-3.5 h-3.5" />
          <span>Book a Call</span>
        </button>
      </div>

      {/* Contact Modal */}
      {contactOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-md">
          <div className="absolute inset-0" onClick={() => setContactOpen(false)} />
          <div className={`relative w-full max-w-lg rounded-3xl ${theme.modalBg} p-6 sm:p-8 shadow-2xl border ${theme.border} z-10`}>
            <button
              onClick={() => setContactOpen(false)}
              className={`absolute top-5 right-5 p-2 rounded-full ${theme.muted} hover:${theme.heading}`}
            >
              <X className="w-5 h-5" />
            </button>

            {!submitted ? (
              <form onSubmit={handleContactSubmit} className="space-y-4">
                <div>
                  <h3 className={`text-2xl font-bold font-heading ${theme.heading}`}>Let&apos;s Talk</h3>
                  <p className={`text-sm ${theme.muted} mt-1`}>
                    Tell us what you&apos;re looking for and we&apos;ll reply within 12 hours.
                  </p>
                </div>

                <div>
                  <label className={`block text-xs font-semibold ${theme.muted} mb-1.5`}>I need help with:</label>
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
                        className={`text-xs font-medium px-3 py-1.5 rounded-full border transition-all ${
                          inquiryType === opt
                            ? `${theme.ctaBg} ${theme.ctaText} border-transparent`
                            : `${theme.inputBg} ${theme.muted} ${theme.border}`
                        }`}
                      >
                        {opt}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className={`block text-xs font-semibold ${theme.muted} mb-1`}>Your Name</label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="e.g., Rahul Sharma"
                    className={`w-full px-3.5 py-2.5 rounded-xl border text-sm focus:outline-none ${theme.inputBg} ${theme.border} ${theme.heading}`}
                  />
                </div>

                <div>
                  <label className={`block text-xs font-semibold ${theme.muted} mb-1`}>Email or Phone / WhatsApp</label>
                  <input
                    type="text"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="you@company.com or +91..."
                    className={`w-full px-3.5 py-2.5 rounded-xl border text-sm focus:outline-none ${theme.inputBg} ${theme.border} ${theme.heading}`}
                  />
                </div>

                <div>
                  <label className={`block text-xs font-semibold ${theme.muted} mb-1`}>Briefly describe what you need</label>
                  <textarea
                    rows={3}
                    required
                    value={formData.details}
                    onChange={(e) => setFormData({ ...formData, details: e.target.value })}
                    placeholder="No tech jargon needed — just tell us your goal."
                    className={`w-full px-3.5 py-2.5 rounded-xl border text-sm focus:outline-none ${theme.inputBg} ${theme.border} ${theme.heading}`}
                  />
                </div>

                {sendError && (
                  <p className="text-xs font-medium text-red-400 bg-red-500/10 border border-red-500/30 rounded-lg px-3 py-2">
                    {sendError}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={sending}
                  className={`w-full py-3 rounded-full ${theme.ctaBg} ${theme.ctaText} disabled:opacity-60 font-bold text-sm transition-colors`}
                >
                  {sending ? 'Sending...' : 'Send Message'}
                </button>

                <div className={`pt-2 flex items-center justify-between text-xs ${theme.muted}`}>
                  <a href="tel:+917499664465" className={`hover:${theme.heading} font-medium`}>
                    WhatsApp / Call: +91 74996 64465
                  </a>
                  <a
                    href="mailto:swarajrborse22@gmail.com,amanaman70888@gmail.com"
                    className={`hover:${theme.heading} font-medium`}
                  >
                    Direct Email
                  </a>
                </div>
              </form>
            ) : (
              <div className="py-8 text-center">
                <div className="w-12 h-12 rounded-full bg-emerald-500/20 text-emerald-500 flex items-center justify-center mx-auto mb-4">
                  <CheckCircle2 className="w-6 h-6" />
                </div>
                <h3 className={`text-xl font-bold font-heading ${theme.heading} mb-2`}>Thanks, {formData.name}!</h3>
                <p className={`text-sm ${theme.muted} mb-6`}>
                  Your inquiry for <strong className={theme.heading}>{inquiryType}</strong> has been sent. Swaraj &amp; Aman will reach out shortly.
                </p>
                <button
                  onClick={() => setContactOpen(false)}
                  className={`px-6 py-2.5 rounded-full ${theme.ctaBg} ${theme.ctaText} text-sm font-bold`}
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
