import React, { useState, useEffect, useCallback, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

// =========================================================================
// RETRO TVA AUDIO ENGINE (Web Audio API - Synthesized Retro CRT Sounds)
// =========================================================================
class TVASoundEngine {
  constructor() {
    this.ctx = null;
    this.enabled = typeof window !== 'undefined' ? localStorage.getItem('tva_sfx') !== 'false' : true;
  }

  init() {
    if (!this.ctx && typeof window !== 'undefined') {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) this.ctx = new AudioCtx();
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
  }

  toggle() {
    this.enabled = !this.enabled;
    if (typeof window !== 'undefined') {
      localStorage.setItem('tva_sfx', this.enabled ? 'true' : 'false');
    }
    return this.enabled;
  }

  click() {
    if (!this.enabled) return;
    try {
      this.init();
      if (!this.ctx) return;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(620, this.ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(140, this.ctx.currentTime + 0.04);
      gain.gain.setValueAtTime(0.04, this.ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + 0.04);
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start();
      osc.stop(this.ctx.currentTime + 0.04);
    } catch (e) {}
  }

  prune() {
    if (!this.enabled) return;
    try {
      this.init();
      if (!this.ctx) return;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(520, this.ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(30, this.ctx.currentTime + 0.5);
      gain.gain.setValueAtTime(0.12, this.ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + 0.5);
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start();
      osc.stop(this.ctx.currentTime + 0.5);
    } catch (e) {}
  }

  portal() {
    if (!this.enabled) return;
    try {
      this.init();
      if (!this.ctx) return;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(220, this.ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(880, this.ctx.currentTime + 0.3);
      gain.gain.setValueAtTime(0.06, this.ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + 0.35);
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start();
      osc.stop(this.ctx.currentTime + 0.35);
    } catch (e) {}
  }
}

const sfx = new TVASoundEngine();

// =========================================================================
// REAL DATA ARCHIVE - OPERATIVE HAEKAL SYUKUR
// =========================================================================
const operativeProfile = {
  name: "Muhamad Haekal Syukur",
  variantId: "HS-9097",
  title: "Full-Stack Web Developer",
  degree: "D4 Informatics Engineering",
  academy: "Universitas Logistik & Bisnis Internasional (ULBI)",
  gpa: "3.65 / 4.00",
  location: "Bandung, Indonesia",
  email: "haaaekall@gmail.com",
  status: "Available for Internship & Full-Time",
  summary: "Web Developer with full-stack capability and high engineering discipline. Experienced in constructing real-time WebSocket pipelines, payment gateway webhooks, RESTful API micro-architectures, and high-performance responsive frontend interfaces.",
  coreTags: [
    "Next.js & React",
    "Node.js & Express",
    "Go (Golang)",
    "MongoDB & Mongoose",
    "Socket.io Real-Time",
    "Midtrans Gateway",
    "Tailwind CSS"
  ]
};

const caseFiles = [
  {
    code: "CASE-01",
    title: "Nyumbangin",
    tagline: "Live-Stream Creator Monetization Platform",
    category: "Full-Stack Web Application",
    year: "2025",
    desc: "A digital monetization platform built for Indonesian livestreamers and creators. Solves the challenge of instantaneous on-stream donation feedback by orchestrating real-time WebSocket overlays with automated payment verification.",
    tech: ["Next.js", "MongoDB", "Socket.io", "OAuth 2.0", "Midtrans"],
    website: "https://nyumbangin.web.id",
    url: "https://github.com/Haekalss/Nyumbangin",
    highlights: [
      "Real-time Socket.io broadcaster streaming donation alerts straight to OBS stream canvases (<100ms latency).",
      "Automated Midtrans payment gateway verification via secure HMAC webhook signatures.",
      "Creator dashboard for live transaction feeds, alert customizer, and automated balance payouts.",
      "Optimized MongoDB indexing and aggregation pipelines to sustain peak livestream traffic."
    ]
  },
  {
    code: "CASE-02",
    title: "TakoType",
    tagline: "Typing Practice & Analytics Platform",
    category: "Interactive Web Application",
    year: "2025",
    desc: "A high-precision diagnostic typing platform that calculates keystroke metrics in real time. Designed with zero-input latency to provide instantaneous visual feedback and historical improvement charts.",
    tech: ["React.js", "Express.js", "Tailwind CSS", "Chart.js"],
    website: "https://takotype.web.id",
    url: "https://github.com/Haekalss/TakoType",
    highlights: [
      "Sub-millisecond key-event listeners calculating raw WPM, net WPM, and error accuracy without DOM stutter.",
      "Live visual syntax feedback highlighting accuracy anomalies as the user strikes each key.",
      "Chart.js data visualizers to track performance curves and historical progress.",
      "Express.js backend providing user statistics caching and profile history."
    ]
  },
  {
    code: "CASE-03",
    title: "Dishy",
    tagline: "Music Collective Showcase Website",
    category: "Creative Web Experience",
    year: "2025",
    desc: "A visual-first interactive landing page engineered for an experimental music collective. Features fluid Framer Motion micro-interactions, discography streaming previews, and performance-tuned mobile loading.",
    tech: ["Next.js", "Tailwind CSS", "Framer Motion"],
    website: "https://dishy.web.id",
    url: "https://github.com/Haekalss/Dishy",
    highlights: [
      "Fluid layout transitions and gesture controls powered by Framer Motion micro-interactions.",
      "Next.js static asset optimization ensuring ultra-lightweight delivery on mobile viewports.",
      "Modern brutalist aesthetic combined with responsive audio visualizer previews.",
      "Modular design system with zero-latency page transitions."
    ]
  }
];

const technicalArsenal = [
  {
    category: "Languages & Runtimes",
    skills: [
      { name: "JavaScript (ES6+)", level: 85, note: "Async/await, event loops, DOM, state management" },
      { name: "Go (Golang)", level: 55, note: "Goroutines, channel concurrency, structs, backend APIs" },
      { name: "Node.js", level: 80, note: "Event-driven runtime, WebSocket servers, CLI tooling" }
    ]
  },
  {
    category: "Frontend Architecture",
    skills: [
      { name: "React.js", level: 80, note: "Functional architecture, custom hooks, reactive state" },
      { name: "Next.js (App Router)", level: 85, note: "SSR/SSG, Server Actions, Edge middleware" },
      { name: "Tailwind CSS", level: 85, note: "Design tokens, bespoke responsive layouts, theme systems" }
    ]
  },
  {
    category: "Backend & Databases",
    skills: [
      { name: "Express.js", level: 75, note: "RESTful API routes, middleware chains, CORS, JWT auth" },
      { name: "MongoDB / Mongoose", level: 75, note: "Document schema modeling, aggregations, query indexing" },
      { name: "Socket.io", level: 80, note: "Bidirectional WebSocket streaming, OBS alert broadcast" }
    ]
  },
  {
    category: "Integrations & Tools",
    skills: [
      { name: "Midtrans Gateway", level: 80, note: "HMAC webhook verification, automated payout flow" },
      { name: "Git & GitHub", level: 85, note: "Branching strategies, commit hygiene, automated workflows" },
      { name: "Vercel Cloud CI", level: 80, note: "Continuous deployments, edge caching, serverless hosting" }
    ]
  }
];

const accreditedDecrees = [
  {
    id: "DECREE-01",
    title: "Learn Go (Golang) Course",
    issuer: "Codecademy",
    year: "2024",
    file: "/GO (code academy).pdf",
    category: "Backend & Systems",
    desc: "Covers Go systems programming: structs, slices, maps, pointers, goroutines, channel communication, and backend web APIs."
  },
  {
    id: "DECREE-02",
    title: "Java Certification Exam",
    issuer: "Oracle Academy",
    year: "2024",
    file: "/JAVA Exam.pdf",
    category: "Object-Oriented Programming",
    desc: "Validates proficiency in object-oriented architecture, algorithms, data structures, exception handling, and enterprise software foundations."
  }
];

const bureaucraticService = [
  {
    role: "Project Manager",
    event: "LKMM 2 (Student Management Skills Training)",
    org: "HIMA IF (Informatics Student Association)",
    overview: "Annual leadership and organizational management training program for Informatics Engineering students.",
    actions: [
      "Led master timelines, budget allocation, and coordinated 30+ committee members across divisions.",
      "Facilitated leadership workshops, discussions, and practical management problem-solving case studies.",
      "Supervised on-site event operations ensuring zero operational hitch."
    ]
  },
  {
    role: "Secretary",
    event: "MORRIS IF (Orientation Program)",
    org: "HIMA IF (Informatics Student Association)",
    overview: "Official orientation program for incoming Informatics students introducing academic ethics and campus community.",
    actions: [
      "Drafted official institutional letters, event proposals, permits, and statutory legal documentation.",
      "Recorded meeting minutes and maintained structured digital archival databases.",
      "Managed committee correspondence and administrative workflows with faculty advisors."
    ]
  }
];

// =========================================================================
// SACRED TIMELINE LOOM (Continuous Multi-Branch Wave Visualizer)
// =========================================================================
function SacredLoomOscilloscope({ branchLevel = 0, onPrune, onTrigger }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let frameId;
    let offset = 0;

    const render = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const w = canvas.width;
      const h = canvas.height;
      const mid = h / 2;

      // Draw faint Red Line Threshold markers (critical bounds)
      if (branchLevel >= 2) {
        ctx.save();
        ctx.setLineDash([4, 6]);
        ctx.strokeStyle = branchLevel >= 4 ? 'rgba(239, 68, 68, 0.75)' : 'rgba(239, 68, 68, 0.28)';
        ctx.lineWidth = 1;
        // Upper Red Line
        ctx.beginPath();
        ctx.moveTo(0, 5);
        ctx.lineTo(w, 5);
        ctx.stroke();
        // Lower Red Line
        ctx.beginPath();
        ctx.moveTo(0, h - 5);
        ctx.lineTo(w, h - 5);
        ctx.stroke();
        ctx.restore();
      }

      // Exact Sacred Wave Formula
      const freq = 0.022;
      const amp = 5.5 + Math.min(branchLevel, 4) * 1.2;
      const getMainY = (x) => mid + Math.sin((x + offset) * freq) * amp;

      // 1. Draw Primary Sacred Timeline Line
      ctx.beginPath();
      ctx.lineWidth = 2.4;
      ctx.strokeStyle = branchLevel >= 4 ? '#ef4444' : (branchLevel > 0 ? '#f59e0b' : '#fbbf24');
      ctx.shadowBlur = branchLevel >= 4 ? 14 : 7;
      ctx.shadowColor = branchLevel >= 4 ? '#ef4444' : '#f59e0b';

      for (let x = 0; x < w; x++) {
        const y = getMainY(x);
        if (x === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();

      // Branch 1 (Level >= 1): Branches smoothly upward early at x = 0.16 * w
      let getB1Y = null;
      if (branchLevel >= 1) {
        const startX1 = Math.round(w * 0.16);
        const ramp = 45;
        getB1Y = (px) => {
          if (px < startX1) return getMainY(px);
          const dist = px - startX1;
          const t = Math.min(1, Math.max(0, dist / ramp));
          const ease = t * t * (3 - 2 * t);
          const prog = (px - startX1) / (w - startX1);
          const wave = Math.sin((px + offset * 1.3) * 0.026) * 4;
          const target = getMainY(px) - 12 - (prog * 3) + wave;
          return getMainY(px) + (target - getMainY(px)) * ease;
        };

        ctx.beginPath();
        ctx.lineWidth = 1.9;
        ctx.strokeStyle = '#fb923c';
        ctx.shadowBlur = 9;
        ctx.shadowColor = '#fb923c';

        for (let x = startX1; x < w; x++) {
          const y = getB1Y(x);
          if (x === startX1) ctx.moveTo(x, getMainY(startX1));
          else ctx.lineTo(x, y);
        }
        ctx.stroke();

        // Nexus Origin Marker
        ctx.beginPath();
        ctx.arc(startX1, getMainY(startX1), 2.5, 0, Math.PI * 2);
        ctx.fillStyle = '#fb923c';
        ctx.shadowBlur = 10;
        ctx.shadowColor = '#fb923c';
        ctx.fill();
      }

      // Branch 2 (Level >= 2): Branches smoothly downward at x = 0.32 * w
      let getB2Y = null;
      if (branchLevel >= 2) {
        const startX2 = Math.round(w * 0.32);
        const ramp = 45;
        getB2Y = (px) => {
          if (px < startX2) return getMainY(px);
          const dist = px - startX2;
          const t = Math.min(1, Math.max(0, dist / ramp));
          const ease = t * t * (3 - 2 * t);
          const prog = (px - startX2) / (w - startX2);
          const wave = Math.cos((px + offset * 1.4) * 0.029) * 3.8;
          const target = getMainY(px) + 12 + (prog * 3) + wave;
          return getMainY(px) + (target - getMainY(px)) * ease;
        };

        ctx.beginPath();
        ctx.lineWidth = 1.8;
        ctx.strokeStyle = '#f97316';
        ctx.shadowBlur = 9;
        ctx.shadowColor = '#f97316';

        for (let x = startX2; x < w; x++) {
          const y = getB2Y(x);
          if (x === startX2) ctx.moveTo(x, getMainY(startX2));
          else ctx.lineTo(x, y);
        }
        ctx.stroke();

        // Nexus Origin Marker
        ctx.beginPath();
        ctx.arc(startX2, getMainY(startX2), 2.5, 0, Math.PI * 2);
        ctx.fillStyle = '#f97316';
        ctx.shadowBlur = 10;
        ctx.shadowColor = '#f97316';
        ctx.fill();
      }

      // Branch 3 (Level >= 3): Splinters off Branch 1 upward from mid-screen (x = 0.46 * w)
      let getB3Y = null;
      if (branchLevel >= 3 && getB1Y) {
        const startX3 = Math.round(w * 0.46);
        const ramp = 40;
        getB3Y = (px) => {
          if (px < startX3) return getB1Y(px);
          const dist = px - startX3;
          const t = Math.min(1, Math.max(0, dist / ramp));
          const ease = t * t * (3 - 2 * t);
          const prog = (px - startX3) / (w - startX3);
          const wave = Math.sin((px + offset * 1.7) * 0.034) * 3;
          const target = getB1Y(px) - 9 - (prog * 3) + wave;
          return getB1Y(px) + (target - getB1Y(px)) * ease;
        };

        ctx.beginPath();
        ctx.lineWidth = 1.7;
        ctx.strokeStyle = '#f43f5e';
        ctx.shadowBlur = 10;
        ctx.shadowColor = '#f43f5e';

        for (let x = startX3; x < w; x++) {
          const y = getB3Y(x);
          if (x === startX3) ctx.moveTo(x, getB1Y(startX3));
          else ctx.lineTo(x, y);
        }
        ctx.stroke();

        // Nexus Origin Marker
        ctx.beginPath();
        ctx.arc(startX3, getB1Y(startX3), 2.5, 0, Math.PI * 2);
        ctx.fillStyle = '#f43f5e';
        ctx.shadowBlur = 10;
        ctx.shadowColor = '#f43f5e';
        ctx.fill();
      }

      // Branch 4 (Level >= 4): Splinters downward toward lower red line from x = 0.58 * w
      if (branchLevel >= 4 && getB2Y) {
        const startX4 = Math.round(w * 0.58);
        const ramp = 40;
        const getB4Y = (px) => {
          if (px < startX4) return getB2Y(px);
          const dist = px - startX4;
          const t = Math.min(1, Math.max(0, dist / ramp));
          const ease = t * t * (3 - 2 * t);
          const prog = (px - startX4) / (w - startX4);
          const wave = Math.sin((px - offset * 1.5) * 0.038) * 3;
          const target = getB2Y(px) + 9 + (prog * 3) + wave;
          return getB2Y(px) + (target - getB2Y(px)) * ease;
        };

        ctx.beginPath();
        ctx.lineWidth = 1.8;
        ctx.strokeStyle = '#dc2626';
        ctx.shadowBlur = 11;
        ctx.shadowColor = '#dc2626';

        for (let x = startX4; x < w; x++) {
          const y = getB4Y(x);
          if (x === startX4) ctx.moveTo(x, getB2Y(startX4));
          else ctx.lineTo(x, y);
        }
        ctx.stroke();

        // Nexus Origin Marker
        ctx.beginPath();
        ctx.arc(startX4, getB2Y(startX4), 2.5, 0, Math.PI * 2);
        ctx.fillStyle = '#dc2626';
        ctx.shadowBlur = 10;
        ctx.shadowColor = '#dc2626';
        ctx.fill();
      }

      // Branch 5 (Level >= 5): Critical threshold breach crossing red line from x = 0.68 * w
      if (branchLevel >= 5 && getB3Y) {
        const startX5 = Math.round(w * 0.68);
        const ramp = 35;
        ctx.beginPath();
        ctx.lineWidth = 2.0;
        ctx.strokeStyle = '#ff0033';
        ctx.shadowBlur = 14;
        ctx.shadowColor = '#ff0033';

        for (let x = startX5; x < w; x++) {
          const dist = x - startX5;
          const t = Math.min(1, Math.max(0, dist / ramp));
          const ease = t * t * (3 - 2 * t);
          const jitter = Math.sin((x + offset * 3.2) * 0.09) * 3.5;
          const target = Math.max(3, getB3Y(x) - 7 + jitter);
          const y = getB3Y(x) + (target - getB3Y(x)) * ease;
          if (x === startX5) ctx.moveTo(x, getB3Y(startX5));
          else ctx.lineTo(x, y);
        }
        ctx.stroke();

        // Nexus Origin Marker
        ctx.beginPath();
        ctx.arc(startX5, getB3Y(startX5), 3, 0, Math.PI * 2);
        ctx.fillStyle = '#ff0033';
        ctx.shadowBlur = 12;
        ctx.shadowColor = '#ff0033';
        ctx.fill();
      }

      offset += branchLevel > 0 ? (1.4 + branchLevel * 0.35) : 1.1;
      frameId = requestAnimationFrame(render);
    };

    render();
    return () => cancelAnimationFrame(frameId);
  }, [branchLevel]);

  // Telemetry status descriptors
  const statusDescriptors = [
    { text: 'HARMONIC STATUS: 0.00% VARIANCE', badge: 'bg-emerald-500/20 text-emerald-400 border-emerald-800/60', isAlert: false },
    { text: '⚠ 1 NEXUS BRANCH DETECTED (24% VARIANCE)', badge: 'bg-amber-950/60 text-amber-300 border-amber-700', isAlert: true },
    { text: '⚠ 2 BRANCHES MULTIPLYING (48% VARIANCE)', badge: 'bg-orange-950/60 text-orange-300 border-orange-600', isAlert: true },
    { text: '⚠ 3 BRANCHES SPREADING (72% VARIANCE)', badge: 'bg-orange-950/80 text-orange-400 border-orange-500', isAlert: true },
    { text: '🚨 4 BRANCHES // NEAR RED LINE (91% VARIANCE)', badge: 'bg-red-950/80 text-red-300 border-red-500', isAlert: true },
    { text: '🚨 5 BRANCHES // RED LINE BREACHED (100% COLLAPSE)', badge: 'bg-red-900 text-white border-red-400 animate-pulse', isAlert: true }
  ];

  const currentStatus = statusDescriptors[Math.min(branchLevel, 5)];

  return (
    <div 
      className={`w-full bg-[#0a0704]/95 border rounded-xl p-3 sm:p-3.5 transition-all ${
        branchLevel >= 4
          ? 'border-red-500 shadow-[0_0_30px_rgba(239,68,68,0.45)]' 
          : branchLevel > 0
          ? 'border-amber-600 shadow-[0_0_20px_rgba(245,158,11,0.25)]'
          : 'border-amber-900/60 shadow-[inset_0_0_20px_rgba(245,158,11,0.05)]'
      }`}
    >
      <div className="flex flex-wrap justify-between items-center gap-2 text-[9px] font-mono mb-2">
        <div className="flex items-center gap-2 font-bold tracking-wider text-amber-400">
          <span className={`w-2.5 h-2.5 rounded-full ${branchLevel > 0 ? 'bg-red-500 animate-ping' : 'bg-emerald-400'}`} />
          <span>SACRED TIMELINE TELEMETRY</span>
          {branchLevel === 0 && (
            <span className="text-[7.5px] text-amber-600 font-normal hidden sm:inline">
              (Branches multiply automatically if unpruned)
            </span>
          )}
        </div>

        <div className="flex items-center gap-2">
          <span className={`font-mono text-[9px] font-bold px-2 py-0.5 rounded border ${currentStatus.badge}`}>
            {currentStatus.text}
          </span>
          {branchLevel > 0 ? (
            <button
              onClick={onPrune}
              className="bg-red-600 hover:bg-red-500 text-white font-mono text-[9px] font-black px-2.5 py-1 rounded shadow-[0_0_15px_rgba(239,68,68,0.7)] cursor-pointer uppercase tracking-wider animate-bounce flex items-center gap-1.5"
            >
              <span>⚡ PRUNE ({branchLevel} {branchLevel === 1 ? 'BRANCH' : 'BRANCHES'})</span>
            </button>
          ) : (
            <button
              onClick={onTrigger}
              className="text-[8px] font-mono text-amber-500 hover:text-amber-200 border border-amber-900/60 hover:border-amber-500 px-2 py-0.5 rounded cursor-pointer transition"
              title="Manually simulate timeline variance"
            >
              [ SIMULATE NEXUS ]
            </button>
          )}
        </div>
      </div>

      <canvas ref={canvasRef} width={800} height={56} className="w-full h-11 sm:h-14 block rounded bg-black/60" />
    </div>
  );
}

// =========================================================================
// MAIN TVA TEMPAD WORKSTATION
// =========================================================================
export default function TVATempadWorkstation() {
  const [selectedCert, setSelectedCert] = useState(null);

  // Sacred timeline interactive state: branchLevel from 0 to 5
  const [branchLevel, setBranchLevel] = useState(0);
  const [pruneEffect, setPruneEffect] = useState(false);
  const [entryDoorActive, setEntryDoorActive] = useState(true);

  // Audio & Toast
  const [soundOn, setSoundOn] = useState(() => sfx.enabled);
  const [toast, setToast] = useState(null);
  const [isCopied, setIsCopied] = useState(false);
  const [timeIndex, setTimeIndex] = useState('TVA//SEC-616');

  // Contact form
  const [contactMsg, setContactMsg] = useState({ name: '', email: '', message: '' });
  const [contactSent, setContactSent] = useState(false);

  const showToast = useCallback((msg) => {
    setToast(msg);
    setTimeout(() => setToast(null), 3000);
  }, []);

  // Pruning logic resets timeline to harmonic baseline
  const handlePrune = useCallback(() => {
    sfx.prune();
    setPruneEffect(true);
    const count = branchLevel;
    setBranchLevel(0);
    showToast(count > 0 
      ? `RESET CHARGE DETONATED // ${count} BRANCHES PRUNED` 
      : "RESET CHARGE ARMED // TIMELINE HARMONIC");
    setTimeout(() => setPruneEffect(false), 500);

    // After reset, schedule next nexus event in 18s
    setTimeout(() => {
      setBranchLevel((prev) => (prev === 0 ? 1 : prev));
    }, 18000);
  }, [branchLevel, showToast]);

  const dismissEntryDoor = useCallback(() => {
    sfx.click();
    setEntryDoorActive(false);
  }, []);

  // Time Door entrance on initial site load
  useEffect(() => {
    sfx.portal();
    const timer = setTimeout(() => {
      setEntryDoorActive(false);
    }, 2200);
    return () => clearTimeout(timer);
  }, []);

  const copyEmail = () => {
    sfx.click();
    navigator.clipboard.writeText(operativeProfile.email);
    setIsCopied(true);
    showToast("EMAIL COPIED: haaaekall@gmail.com");
    setTimeout(() => setIsCopied(false), 3000);
  };

  const scrollToSection = (id) => {
    sfx.click();
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  // 1. Initial Timeline Branch spawns after 6 seconds of entering
  useEffect(() => {
    const timer = setTimeout(() => {
      setBranchLevel((prev) => (prev === 0 ? 1 : prev));
    }, 6000);
    return () => clearTimeout(timer);
  }, []);

  // 2. Progressive Branch Multiplication: If left unpruned, branches multiply over time!
  useEffect(() => {
    if (branchLevel === 0 || branchLevel >= 5) return;

    const timer = setInterval(() => {
      setBranchLevel((prev) => {
        if (prev > 0 && prev < 5) {
          return prev + 1;
        }
        return prev;
      });
    }, 6500);

    return () => clearInterval(timer);
  }, [branchLevel]);

  // Dynamic Timecode
  useEffect(() => {
    const timer = setInterval(() => {
      const d = new Date();
      const m = d.getMinutes().toString().padStart(2, '0');
      const s = d.getSeconds().toString().padStart(2, '0');
      const ms = Math.floor(Math.random() * 99).toString().padStart(2, '0');
      setTimeIndex(`TVA//SEC-616 [${m}:${s}:${ms}]`);
    }, 120);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="min-h-screen bg-[#070503] text-[#fef3c7] font-sans selection:bg-[#ea580c] selection:text-black relative overflow-x-hidden pb-10">
      
      {/* CRT Scanline Overlay */}
      <div className="scanlines fixed inset-0 z-30 pointer-events-none opacity-20" />
      <div className="fixed inset-0 pointer-events-none z-0 opacity-[0.035] bg-[radial-gradient(#f59e0b_1px,transparent_1px)] [background-size:24px_24px]" />

      {/* =================================================================
          TIME DOOR ENTRANCE SEQUENCE (Volumetric Gateway on Site Open)
      ================================================================= */}
      <AnimatePresence>
        {entryDoorActive && (
          <motion.div
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, scale: 1.15, filter: 'blur(10px)' }}
            transition={{ duration: 0.55, ease: "easeInOut" }}
            onClick={dismissEntryDoor}
            className="fixed inset-0 z-[700] bg-black flex items-center justify-center cursor-pointer select-none overflow-hidden"
          >
            {/* Background scanline & spatial glow */}
            <div className="scanlines absolute inset-0 opacity-40 pointer-events-none" />
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(245,158,11,0.25)_0%,transparent_70%)] pointer-events-none" />

            {/* Glowing Golden Prismatic Time Door */}
            <motion.div
              initial={{ scaleX: 0.08, scaleY: 0.3, opacity: 0 }}
              animate={{ scaleX: 1, scaleY: 1, opacity: 1 }}
              exit={{ scaleX: 1.8, scaleY: 1.8, opacity: 0 }}
              transition={{ duration: 0.55, ease: "easeOut" }}
              className="w-[88vw] max-w-sm sm:max-w-md h-[68vh] border-4 border-amber-300 bg-gradient-to-br from-amber-400 via-orange-500 to-amber-600 shadow-[0_0_120px_rgba(245,158,11,0.95),inset_0_0_60px_rgba(255,255,255,0.7)] rounded-xl relative flex flex-col items-center justify-between p-6 sm:p-8 text-black text-center"
            >
              {/* Door Bezel Header */}
              <div className="w-full flex justify-between items-center text-[9px] font-mono tracking-widest text-amber-950 font-bold border-b border-amber-900/40 pb-2">
                <span>TIME VARIANCE AUTHORITY</span>
                <span>SEC-616</span>
              </div>

              {/* Door Center Seal */}
              <div className="space-y-2">
                <div className="w-14 h-14 mx-auto rounded-full border-2 border-amber-950 flex items-center justify-center font-tva font-black text-xl text-amber-950 shadow-inner">
                  TVA
                </div>
                <h2 className="text-3xl sm:text-4xl font-black uppercase tracking-tight text-amber-950 font-tva">
                  TIME DOOR
                </h2>
                <p className="font-mono text-[10px] sm:text-xs font-bold text-amber-900 uppercase tracking-widest">
                  ACCESSING OPERATIVE DOSSIER HS-9097
                </p>
                <p className="font-sans text-xs text-amber-950/80 font-medium">
                  Muhamad Haekal Syukur • Full-Stack Web Developer
                </p>
              </div>

              {/* Enter Prompt */}
              <div className="w-full pt-3 border-t border-amber-900/40">
                <button
                  onClick={dismissEntryDoor}
                  className="w-full bg-[#1c1309] hover:bg-black text-amber-300 py-2.5 rounded font-mono text-xs font-black uppercase tracking-widest shadow-lg transition cursor-pointer flex items-center justify-center gap-2"
                >
                  <span>STEP THROUGH PORTAL</span>
                  <span>→</span>
                </button>
                <span className="font-mono text-[8px] text-amber-900/80 mt-1 block">
                  Click anywhere to enter immediately
                </span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Prune Shockwave Animation */}
      <AnimatePresence>
        {pruneEffect && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.25 }}
            transition={{ duration: 0.4 }}
            className="fixed inset-0 z-[600] bg-gradient-to-r from-amber-500 via-orange-600 to-purple-800 mix-blend-screen pointer-events-none flex items-center justify-center"
          >
            <div className="w-[88vw] h-[88vh] border-4 border-amber-300 shadow-[0_0_120px_#f59e0b] rounded-2xl animate-pulse" />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Toast Notification */}
      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: -20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.95 }}
            className="fixed top-4 left-1/2 -translate-x-1/2 z-[550] bg-[#1a140d]/95 border-2 border-amber-500 px-4 py-2 shadow-[0_0_30px_rgba(245,158,11,0.5)] backdrop-blur-md flex items-center gap-2.5 max-w-[92vw] rounded"
          >
            <span className="w-2 h-2 rounded-full bg-amber-400 animate-ping shrink-0" />
            <span className="font-mono text-[9px] sm:text-[10px] tracking-widest text-amber-200 uppercase font-bold truncate">
              {toast}
            </span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* =================================================================
          STICKY TOP TEMPAD HARDWARE HEADER & TELEMETRY
      ================================================================= */}
      <header className="sticky top-0 z-40 bg-[#120d08]/95 backdrop-blur-md border-b-2 border-amber-900/80 shadow-[0_4px_25px_rgba(0,0,0,0.8)] px-3 py-2 sm:px-6 sm:py-2.5">
        <div className="max-w-5xl mx-auto flex items-center justify-between gap-3">
          
          {/* Brand & Identity */}
          <div className="flex items-center gap-2.5">
            <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-full border-2 border-amber-500 bg-amber-950 flex items-center justify-center font-bold text-amber-300 text-[11px] shadow-[0_0_10px_#f59e0b] shrink-0">
              TVA
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="font-mono text-xs sm:text-sm font-black text-amber-100 tracking-[0.18em] font-tva text-amber-glow">
                  TEMPAD MK-VI
                </span>
                <span className="bg-amber-950 border border-amber-700 px-1.5 py-0.2 font-mono text-[7px] text-amber-300 rounded uppercase font-bold">
                  CENTRAL ARCHIVE
                </span>
              </div>
              <p className="font-mono text-[7px] sm:text-[8px] text-amber-500 tracking-wider">
                VARIANT HS-9097 // {timeIndex}
              </p>
            </div>
          </div>

          {/* Telemetry Actions (No section cartridge buttons) */}
          <div className="flex items-center gap-2 font-mono text-[8.5px] sm:text-[9.5px]">
            {/* Timeline status indicator */}
            <div className={`hidden sm:flex items-center gap-1.5 px-2.5 py-1 rounded border ${
              branchLevel > 0 
                ? 'bg-red-950/80 border-red-500 text-red-300 shadow-[0_0_10px_rgba(239,68,68,0.4)]' 
                : 'bg-black/60 border-emerald-900/60 text-emerald-400'
            }`}>
              <span className={`w-1.5 h-1.5 rounded-full ${branchLevel > 0 ? 'bg-red-500 animate-ping' : 'bg-emerald-400'}`} />
              <span className="font-bold">
                {branchLevel > 0 ? `${branchLevel} ${branchLevel === 1 ? 'BRANCH' : 'BRANCHES'}` : 'TIMELINE: HARMONIC'}
              </span>
            </div>

            {/* Reset Charge / Prune trigger button */}
            <button
              onClick={handlePrune}
              className={`px-2.5 py-1 sm:py-1.5 font-bold uppercase transition border rounded flex items-center gap-1.5 cursor-pointer shrink-0 ${
                branchLevel > 0
                  ? 'bg-red-950 text-red-200 border-red-500 animate-bounce shadow-[0_0_15px_red]'
                  : 'bg-[#1e150d] text-amber-400 border-amber-700 hover:border-amber-400 hover:text-white'
              }`}
              title="Detonate Reset Charge / Prune Timeline Branches"
            >
              <span className={`w-1.5 h-1.5 rounded-full ${branchLevel > 0 ? 'bg-orange-500 animate-ping' : 'bg-amber-500'}`} />
              <span>{branchLevel > 0 ? `PRUNE (${branchLevel})` : 'RESET CHARGE'}</span>
            </button>

            {/* Audio Toggle */}
            <button
              onClick={() => {
                const s = sfx.toggle();
                setSoundOn(s);
                if (s) sfx.click();
                showToast(`AUDIO: ${s ? 'ON' : 'OFF'}`);
              }}
              className="border border-amber-900 bg-black/80 px-2 py-1 sm:py-1.5 text-amber-400 hover:text-white transition cursor-pointer rounded shrink-0"
              title="Toggle retro interface audio effects"
            >
              {soundOn ? 'SFX: ON' : 'MUTE'}
            </button>
          </div>

        </div>
      </header>

      {/* =================================================================
          MAIN WORKSTATION CONTAINER
      ================================================================= */}
      <main className="max-w-5xl mx-auto px-3 sm:px-6 py-4 sm:py-6 space-y-7 sm:space-y-10">

        {/* Sacred Timeline Loom Banner */}
        <section aria-label="Sacred Timeline Telemetry">
          <SacredLoomOscilloscope 
            branchLevel={branchLevel} 
            onPrune={handlePrune} 
            onTrigger={() => setBranchLevel(prev => Math.min(prev + 1, 5))}
          />
        </section>



        {/* ===============================================================
            SECTION 01: OPERATIVE DOSSIER (HERO)
        =============================================================== */}
        <section id="dossier" className="scroll-mt-24">
          <div className="bg-[#140f09] border-2 sm:border-3 border-[#3d2c1d] rounded-xl p-4 sm:p-6 shadow-xl relative">
            
            {/* Header Stamp */}
            <div className="flex flex-wrap justify-between items-center gap-2 border-b border-amber-900/60 pb-2.5 mb-4 font-mono text-[8px] sm:text-[9px]">
              <span className="text-amber-500 font-bold uppercase tracking-widest">
                TVA CANDIDATE DOSSIER // SEC-01
              </span>
              <span className="text-green-400 font-bold flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
                CANONICAL VARIANT // VERIFIED
              </span>
            </div>

            {/* Split layout: Photo ID Badge & Core Bio */}
            <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-center">
              
              {/* Photo ID Badge */}
              <div className="md:col-span-4 flex justify-center">
                <div className="w-full max-w-[210px] bg-[#0c0906] border-2 border-amber-700/80 rounded-lg p-2 shadow-[0_0_20px_rgba(245,158,11,0.15)] group">
                  <div className="aspect-[4/5] rounded overflow-hidden relative bg-[#1c150e] border border-amber-950">
                    <img 
                      src={`${process.env.PUBLIC_URL}/profile.png`} 
                      alt="Operative Muhamad Haekal Syukur" 
                      className="w-full h-full object-cover grayscale contrast-125 brightness-95 group-hover:grayscale-0 transition-all duration-500"
                    />
                    <div className="scanlines absolute inset-0 opacity-40 pointer-events-none" />
                    <div className="absolute bottom-1.5 left-1.5 bg-black/85 border border-amber-700/80 px-1.5 py-0.5 text-[7px] font-mono text-amber-400 rounded">
                      ID: HS-9097
                    </div>
                  </div>
                  <div className="mt-2 text-center font-mono space-y-0.5 border-t border-amber-950 pt-1.5">
                    <p className="text-[10px] font-bold text-amber-200 uppercase tracking-widest font-tva">
                      HAEKAL SYUKUR
                    </p>
                    <p className="text-[7px] text-amber-500">
                      BANDUNG, WEST JAVA
                    </p>
                  </div>
                </div>
              </div>

              {/* Bio & Credentials */}
              <div className="md:col-span-8 space-y-3">
                <div>
                  <h1 className="text-2xl sm:text-3xl md:text-4xl font-black uppercase text-amber-100 font-tva text-amber-glow tracking-tight">
                    {operativeProfile.name}
                  </h1>
                  <p className="font-mono text-xs sm:text-sm text-amber-400 font-bold mt-0.5">
                    {operativeProfile.title} • {operativeProfile.academy}
                  </p>
                  <p className="font-mono text-[10px] text-amber-500">
                    {operativeProfile.degree} • GPA: <span className="text-amber-200 font-bold">{operativeProfile.gpa}</span>
                  </p>
                </div>

                <p className="text-xs sm:text-sm text-stone-300 leading-relaxed font-sans bg-[#0c0906]/60 border-l-2 border-amber-500 p-2.5 rounded-r">
                  {operativeProfile.summary}
                </p>

                {/* Core Capabilities Tags */}
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {operativeProfile.coreTags.map((tag) => (
                    <span key={tag} className="font-mono text-[8px] sm:text-[9px] bg-black border border-amber-900/80 px-2 py-0.5 text-amber-300 rounded font-bold">
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Primary Actions (Non-redundant) */}
                <div className="pt-2 flex flex-wrap gap-2 font-mono text-[10px]">
                  <button
                    onClick={() => scrollToSection('cases')}
                    className="bg-gradient-to-r from-amber-600 via-orange-600 to-amber-700 text-white font-black px-4 py-2 uppercase tracking-wider hover:from-amber-500 hover:to-orange-500 transition shadow cursor-pointer rounded flex items-center gap-1.5"
                  >
                    <span>VIEW CASE FILES</span>
                    <span>→</span>
                  </button>

                  <a
                    href={`${process.env.PUBLIC_URL}/cv-muhamad-haekal-syukur.pdf`}
                    download="CV_Muhamad_Haekal_Syukur.pdf"
                    onClick={() => {
                      sfx.click();
                      showToast("DOWNLOADING OFFICIAL RESUME...");
                    }}
                    className="border border-amber-600 bg-black/80 text-amber-300 hover:border-amber-400 hover:text-white font-bold px-4 py-2 uppercase tracking-wider transition cursor-pointer rounded flex items-center gap-1.5"
                  >
                    <span>DOWNLOAD CV</span>
                    <span>↓</span>
                  </a>

                  <button
                    onClick={() => scrollToSection('dispatch')}
                    className="border border-amber-800 bg-[#161009] text-amber-400 hover:text-white px-3.5 py-2 uppercase tracking-wider transition cursor-pointer rounded"
                  >
                    CONTACT DIRECTLY
                  </button>
                </div>

              </div>

            </div>

          </div>
        </section>

        {/* ===============================================================
            SECTION 02: CANONICAL CASE FILES (PROJECTS)
        =============================================================== */}
        <section id="cases" className="scroll-mt-24 space-y-4">
          
          <div className="flex justify-between items-end border-b border-amber-900/80 pb-2">
            <div>
              <span className="font-mono text-[8px] text-amber-500 uppercase tracking-widest font-bold">
                SECTION 02 // PRODUCTION APPLICATIONS
              </span>
              <h2 className="text-xl sm:text-2xl font-black uppercase text-amber-100 font-tva text-amber-glow mt-0.5">
                Case Files & Live Platforms
              </h2>
            </div>
            <span className="font-mono text-[8px] text-amber-400 bg-black px-2 py-0.5 border border-amber-800 rounded font-bold">
              3 LIVE APPS
            </span>
          </div>

          <div className="space-y-4">
            {caseFiles.map((c) => (
              <div
                key={c.code}
                className="bg-[#140f09] border border-amber-800/80 hover:border-amber-400 transition-all rounded-xl p-4 sm:p-5 shadow space-y-3"
              >
                {/* Header */}
                <div className="flex flex-wrap justify-between items-center gap-1.5 border-b border-amber-950 pb-2 font-mono text-[8px] sm:text-[9px]">
                  <div className="flex items-center gap-2">
                    <span className="bg-amber-950 text-amber-300 px-1.5 py-0.2 border border-amber-700 font-bold rounded">
                      {c.code}
                    </span>
                    <span className="text-amber-500 font-bold uppercase">
                      {c.category} • {c.year}
                    </span>
                  </div>
                  <span className="text-green-400 font-bold uppercase flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-green-500" />
                    LIVE ON WEB
                  </span>
                </div>

                {/* Title & Tagline */}
                <div>
                  <h3 className="text-xl sm:text-2xl font-black uppercase text-amber-100 font-tva tracking-wide">
                    {c.title}
                  </h3>
                  <p className="font-mono text-xs text-amber-400 font-bold mt-0.5">
                    {c.tagline}
                  </p>
                </div>

                {/* Description */}
                <p className="text-xs sm:text-sm text-stone-300 leading-relaxed font-sans">
                  {c.desc}
                </p>

                {/* Engineering Highlights */}
                <div className="bg-[#0b0805] border border-amber-950 p-2.5 rounded space-y-1 font-mono text-[9px] sm:text-[10px] text-stone-300">
                  <span className="text-[7px] text-amber-500 uppercase tracking-widest font-bold block mb-0.5">
                    SYSTEM ARCHITECTURE HIGHLIGHTS:
                  </span>
                  {c.highlights.map((h, idx) => (
                    <div key={idx} className="flex items-start gap-1.5 leading-relaxed">
                      <span className="text-amber-500 font-bold shrink-0">▸</span>
                      <span>{h}</span>
                    </div>
                  ))}
                </div>

                {/* Tech Stack & Direct Links */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 pt-2 border-t border-amber-950">
                  <div className="flex flex-wrap gap-1">
                    {c.tech.map((t) => (
                      <span key={t} className="font-mono text-[8px] bg-[#1a130c] border border-amber-800/70 px-2 py-0.5 text-amber-300 rounded font-bold">
                        {t}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center gap-2 font-mono text-[9px] shrink-0">
                    <a
                      href={c.website}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => sfx.click()}
                      className="bg-gradient-to-r from-amber-600 to-orange-600 hover:from-amber-500 hover:to-orange-500 text-white font-black px-3.5 py-1.5 rounded transition shadow cursor-pointer uppercase tracking-wider"
                    >
                      LIVE APP ↗
                    </a>
                    <a
                      href={c.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => sfx.click()}
                      className="border border-amber-800 bg-black/80 hover:border-amber-400 text-amber-400 hover:text-white px-3 py-1.5 rounded transition cursor-pointer uppercase"
                    >
                      GITHUB ↗
                    </a>
                  </div>
                </div>

              </div>
            ))}
          </div>

        </section>

        {/* ===============================================================
            SECTION 03: TECHNICAL ARSENAL (SKILLS)
        =============================================================== */}
        <section id="arsenal" className="scroll-mt-24 space-y-4">
          
          <div className="flex justify-between items-end border-b border-amber-900/80 pb-2">
            <div>
              <span className="font-mono text-[8px] text-amber-500 uppercase tracking-widest font-bold">
                SECTION 03 // TECHNICAL CIRCUITRY
              </span>
              <h2 className="text-xl sm:text-2xl font-black uppercase text-amber-100 font-tva text-amber-glow mt-0.5">
                Technical Arsenal
              </h2>
            </div>
            <span className="font-mono text-[8px] text-amber-400 bg-black px-2 py-0.5 border border-amber-800 rounded font-bold">
              12 TECHNOLOGIES
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            {technicalArsenal.map((group, idx) => (
              <div 
                key={idx}
                className="bg-[#140f09] border border-amber-900/80 rounded-xl p-3.5 space-y-2.5 shadow"
              >
                <div className="flex justify-between items-center border-b border-amber-950 pb-1.5">
                  <h3 className="font-mono text-[11px] uppercase font-bold text-amber-400 tracking-wider">
                    {group.category}
                  </h3>
                  <span className="w-1.5 h-1.5 rounded-full bg-amber-500" />
                </div>

                <div className="space-y-2">
                  {group.skills.map((skill) => (
                    <div key={skill.name} className="space-y-0.5">
                      <div className="flex justify-between items-center text-[10px] font-mono">
                        <span className="text-amber-200 font-bold">{skill.name}</span>
                        <span className="text-amber-500 font-bold">{skill.level}%</span>
                      </div>
                      
                      <div className="w-full bg-black/90 border border-amber-950 h-1.5 rounded-full overflow-hidden p-0.5">
                        <div 
                          className="h-full bg-gradient-to-r from-amber-600 to-orange-500 rounded-full shadow-[0_0_6px_#f59e0b]"
                          style={{ width: `${skill.level}%` }}
                        />
                      </div>

                      <p className="font-mono text-[8px] text-stone-400 truncate">
                        {skill.note}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

        </section>

        {/* ===============================================================
            SECTION 04: ACCREDITED DECREES (CERTIFICATIONS)
        =============================================================== */}
        <section id="decrees" className="scroll-mt-24 space-y-4">
          
          <div className="flex justify-between items-end border-b border-amber-900/80 pb-2">
            <div>
              <span className="font-mono text-[8px] text-amber-500 uppercase tracking-widest font-bold">
                SECTION 04 // OFFICIAL CREDENTIALS
              </span>
              <h2 className="text-xl sm:text-2xl font-black uppercase text-amber-100 font-tva text-amber-glow mt-0.5">
                Accredited Decrees
              </h2>
            </div>
            <span className="font-mono text-[8px] text-amber-400 bg-black px-2 py-0.5 border border-amber-800 rounded font-bold">
              VERIFIED
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            {accreditedDecrees.map((cert) => (
              <div
                key={cert.id}
                onClick={() => {
                  sfx.click();
                  setSelectedCert(cert);
                }}
                className="bg-[#140f09] border border-amber-800/80 hover:border-amber-400 p-3.5 rounded-xl transition cursor-pointer flex flex-col justify-between gap-2.5 shadow group"
              >
                <div>
                  <div className="flex justify-between items-center text-[7px] font-mono border-b border-amber-950 pb-1 mb-1.5">
                    <span className="text-amber-500 font-bold uppercase">{cert.id}</span>
                    <span className="text-green-400 font-bold">OFFICIAL SEAL</span>
                  </div>

                  <h3 className="text-base font-black uppercase text-amber-100 font-tva group-hover:text-amber-300 transition-colors">
                    {cert.title}
                  </h3>

                  <p className="font-mono text-[9px] text-amber-400 mt-0.5">
                    Issuer: {cert.issuer} ({cert.year})
                  </p>

                  <p className="text-[11px] text-stone-300 mt-1 leading-relaxed font-sans">
                    {cert.desc}
                  </p>
                </div>

                <div className="pt-2 border-t border-amber-950 flex justify-between items-center font-mono">
                  <span className="text-[7px] text-stone-500 uppercase">PDF DOCUMENT</span>
                  <span className="text-[8px] uppercase tracking-wider bg-amber-950 px-2.5 py-1 text-amber-300 border border-amber-700 rounded font-bold group-hover:bg-amber-900 transition">
                    VIEW PDF ↗
                  </span>
                </div>
              </div>
            ))}
          </div>

        </section>

        {/* ===============================================================
            SECTION 05: BUREAUCRATIC SERVICE (ORGANIZATION)
        =============================================================== */}
        <section id="service" className="scroll-mt-24 space-y-4">
          
          <div className="flex justify-between items-end border-b border-amber-900/80 pb-2">
            <div>
              <span className="font-mono text-[8px] text-amber-500 uppercase tracking-widest font-bold">
                SECTION 05 // ORGANIZATIONAL LEADERSHIP
              </span>
              <h2 className="text-xl sm:text-2xl font-black uppercase text-amber-100 font-tva text-amber-glow mt-0.5">
                Bureaucratic Service
              </h2>
            </div>
            <span className="font-mono text-[8px] text-amber-400 bg-black px-2 py-0.5 border border-amber-800 rounded font-bold">
              HIMA IF RECORD
            </span>
          </div>

          <div className="space-y-3">
            {bureaucraticService.map((d, i) => (
              <div 
                key={i} 
                className="bg-[#140f09] border border-amber-800/80 rounded-xl p-3.5 sm:p-4 space-y-2 shadow"
              >
                <div className="flex flex-wrap justify-between items-center gap-1.5 border-b border-amber-950 pb-1 text-[8px] font-mono">
                  <span className="bg-amber-950 text-amber-300 border border-amber-700 px-1.5 py-0.2 font-bold uppercase rounded">
                    {d.role} • {d.org}
                  </span>
                  <span className="text-amber-400 font-bold">VERIFIED DIRECTIVE</span>
                </div>

                <h3 className="text-lg font-black uppercase text-amber-100 font-tva">
                  {d.event}
                </h3>

                <p className="text-xs text-stone-300 leading-relaxed font-sans border-l-2 border-amber-500 pl-2.5">
                  {d.overview}
                </p>

                <div className="space-y-1 pt-0.5 font-mono text-[9px] text-stone-300">
                  {d.actions.map((act, idx) => (
                    <div key={idx} className="flex items-start gap-1.5">
                      <span className="text-amber-500 font-bold shrink-0">✔</span>
                      <span>{act}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

        </section>

        {/* ===============================================================
            SECTION 06: CITADEL DISPATCH (CONTACT & RESUME)
        =============================================================== */}
        <section id="dispatch" className="scroll-mt-24 space-y-4">
          
          <div className="flex justify-between items-end border-b border-amber-900/80 pb-2">
            <div>
              <span className="font-mono text-[8px] text-amber-500 uppercase tracking-widest font-bold">
                SECTION 06 // DIRECT TRANSMISSION
              </span>
              <h2 className="text-xl sm:text-2xl font-black uppercase text-amber-100 font-tva text-amber-glow mt-0.5">
                Citadel Dispatch & Contact
              </h2>
            </div>
            <span className="font-mono text-[8px] text-green-400 bg-black border border-green-800 px-2 py-0.5 rounded font-bold">
              OPEN FOR WORK
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
            
            {/* Quick Contact & CV Details */}
            <div className="md:col-span-6 bg-[#140f09] border border-amber-800/80 rounded-xl p-4 space-y-3.5 shadow">
              <h3 className="text-base font-black uppercase text-amber-100 font-tva border-b border-amber-950 pb-1.5">
                Transmission Coordinates
              </h3>

              <div className="space-y-2 font-mono text-[10px]">
                <div className="flex justify-between border-b border-amber-950 pb-1.5">
                  <span className="text-amber-500">EMAIL:</span>
                  <span className="text-amber-200 font-bold">{operativeProfile.email}</span>
                </div>
                <div className="flex justify-between border-b border-amber-950 pb-1.5">
                  <span className="text-amber-500">LOCATION:</span>
                  <span className="text-amber-200 font-bold">{operativeProfile.location}</span>
                </div>
                <div className="flex justify-between border-b border-amber-950 pb-1.5">
                  <span className="text-amber-500">STATUS:</span>
                  <span className="text-green-400 font-bold">{operativeProfile.status}</span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="pt-1 flex flex-col sm:flex-row gap-2 font-mono">
                <a
                  href={`${process.env.PUBLIC_URL}/cv-muhamad-haekal-syukur.pdf`}
                  download="CV_Muhamad_Haekal_Syukur.pdf"
                  onClick={() => sfx.click()}
                  className="flex-1 bg-gradient-to-r from-amber-600 to-orange-600 text-white py-2 text-center text-[10px] font-black uppercase tracking-wider hover:from-amber-500 hover:to-orange-500 transition shadow cursor-pointer rounded"
                >
                  Download Resume ↓
                </a>

                <button
                  onClick={copyEmail}
                  className={`flex-1 border py-2 text-center text-[10px] uppercase tracking-wider transition cursor-pointer font-bold rounded ${
                    isCopied
                      ? 'bg-amber-500 text-black border-amber-300 shadow-[0_0_15px_#f59e0b]'
                      : 'border-amber-700 bg-black/80 text-amber-300 hover:border-amber-400 hover:text-white'
                  }`}
                >
                  {isCopied ? "✓ COPIED!" : "Copy Email"}
                </button>
              </div>

              {/* Social Conduits */}
              <div className="pt-2 border-t border-amber-950 flex justify-around font-mono text-[9px] uppercase">
                <a 
                  href="https://github.com/Haekalss" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="text-amber-400 hover:text-white border-b border-amber-800 pb-0.5"
                >
                  GitHub ↗
                </a>
                <a 
                  href="https://www.linkedin.com/in/muhamad-haekal-syukur-4b2018328/" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="text-amber-400 hover:text-white border-b border-amber-800 pb-0.5"
                >
                  LinkedIn ↗
                </a>
                <a 
                  href="https://www.instagram.com/haekalsss_/" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="text-amber-400 hover:text-white border-b border-amber-800 pb-0.5"
                >
                  Instagram ↗
                </a>
              </div>
            </div>

            {/* Simulated Transmission Message Form */}
            <div className="md:col-span-6 bg-[#140f09] border border-amber-800/80 rounded-xl p-4 space-y-2.5 shadow">
              <h3 className="text-base font-black uppercase text-amber-100 font-tva border-b border-amber-950 pb-1.5">
                Send Direct Transmission
              </h3>

              {contactSent ? (
                <div className="bg-black/80 border border-green-500 p-4 rounded text-center space-y-1.5 font-mono">
                  <span className="w-2.5 h-2.5 rounded-full bg-green-500 inline-block animate-ping" />
                  <h4 className="text-green-300 text-xs font-bold uppercase">
                    TRANSMISSION RECORDED
                  </h4>
                  <p className="text-[9px] text-stone-300">
                    Operative Haekal has received your coordinates and will respond promptly.
                  </p>
                  <button
                    onClick={() => setContactSent(false)}
                    className="text-[8px] text-amber-400 underline uppercase cursor-pointer pt-1 block mx-auto"
                  >
                    Send another dispatch
                  </button>
                </div>
              ) : (
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    sfx.click();
                    setContactSent(true);
                    showToast("TRANSMISSION LOGGED!");
                  }}
                  className="space-y-2 font-mono text-[9px]"
                >
                  <div>
                    <label className="text-amber-500 block mb-0.5">SENDER NAME / RECRUITER:</label>
                    <input
                      type="text"
                      required
                      value={contactMsg.name}
                      onChange={(e) => setContactMsg({ ...contactMsg, name: e.target.value })}
                      placeholder="Your Name or Company"
                      className="w-full bg-black/80 border border-amber-900 rounded p-1.5 text-amber-200 focus:outline-none focus:border-amber-400 font-sans text-xs"
                    />
                  </div>

                  <div>
                    <label className="text-amber-500 block mb-0.5">EMAIL ADDRESS:</label>
                    <input
                      type="email"
                      required
                      value={contactMsg.email}
                      onChange={(e) => setContactMsg({ ...contactMsg, email: e.target.value })}
                      placeholder="email@company.com"
                      className="w-full bg-black/80 border border-amber-900 rounded p-1.5 text-amber-200 focus:outline-none focus:border-amber-400 font-sans text-xs"
                    />
                  </div>

                  <div>
                    <label className="text-amber-500 block mb-0.5">MESSAGE:</label>
                    <textarea
                      required
                      rows={2}
                      value={contactMsg.message}
                      onChange={(e) => setContactMsg({ ...contactMsg, message: e.target.value })}
                      placeholder="Transmission regarding internship, project, or role..."
                      className="w-full bg-black/80 border border-amber-900 rounded p-1.5 text-amber-200 focus:outline-none focus:border-amber-400 font-sans text-xs"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-gradient-to-r from-amber-600 to-orange-600 hover:from-amber-500 hover:to-orange-500 text-white font-black py-2 rounded transition uppercase tracking-wider text-[10px] cursor-pointer shadow"
                  >
                    DISPATCH TRANSMISSION ↗
                  </button>
                </form>
              )}
            </div>

          </div>

        </section>

      </main>

      {/* =================================================================
          TVA RETRO FOOTER
      ================================================================= */}
      <footer className="mt-12 border-t-2 border-amber-950 bg-[#0d0905] py-6 text-center font-mono text-[8px] sm:text-[9px] text-amber-600 space-y-1.5">
        <div className="flex justify-center items-center gap-2">
          <span className="w-1.5 h-1.5 rounded-full bg-amber-500" />
          <span className="text-amber-300 font-bold uppercase tracking-[0.2em]">
            TIME VARIANCE AUTHORITY // CENTRAL ARCHIVE
          </span>
          <span className="w-1.5 h-1.5 rounded-full bg-amber-500" />
        </div>
        <p className="text-stone-400">
          Muhamad Haekal Syukur (HS-9097) • Universitas Logistik & Bisnis Internasional
        </p>
        <p className="text-[7px] text-amber-700 tracking-widest uppercase">
          FOR ALL TIME. ALWAYS.
        </p>
      </footer>

      {/* =================================================================
          MODAL CERTIFICATE DECREE INSPECTOR (PDF VIEWER)
      ================================================================= */}
      <AnimatePresence>
        {selectedCert && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedCert(null)}
            className="fixed inset-0 z-[500] bg-black/90 backdrop-blur-md flex items-center justify-center p-3 sm:p-6"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 15 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-3xl max-h-[92vh] overflow-y-auto border-2 border-amber-500 bg-[#140f09] shadow-[0_0_60px_rgba(245,158,11,0.4)] text-stone-200 rounded-xl p-4 sm:p-6 space-y-3"
            >
              <div className="border-b border-amber-950 pb-2 flex justify-between items-start">
                <div>
                  <span className="font-mono text-[8px] text-amber-500 uppercase tracking-widest font-bold">
                    TVA ACCREDITED DECREE // {selectedCert.id}
                  </span>
                  <h3 className="text-xl font-black uppercase text-amber-100 font-tva text-amber-glow mt-0.5">
                    {selectedCert.title}
                  </h3>
                  <p className="font-mono text-[10px] text-amber-400 mt-0.5">
                    Issuer: {selectedCert.issuer} ({selectedCert.year})
                  </p>
                </div>
                <button
                  onClick={() => setSelectedCert(null)}
                  className="text-amber-500 hover:text-white font-mono text-sm cursor-pointer p-1"
                >
                  ✕
                </button>
              </div>

              {/* Embedded Document Frame */}
              <div className="w-full h-80 sm:h-96 bg-black rounded border border-amber-900 overflow-hidden">
                <iframe
                  src={`${process.env.PUBLIC_URL}${selectedCert.file}`}
                  title={selectedCert.title}
                  className="w-full h-full border-0"
                />
              </div>

              <div className="flex justify-between items-center pt-1 font-mono text-[9px]">
                <p className="text-stone-400">
                  {selectedCert.category}
                </p>
                <a
                  href={`${process.env.PUBLIC_URL}${selectedCert.file}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-amber-600 hover:bg-amber-500 text-white font-bold px-3 py-1.5 rounded uppercase"
                >
                  Open in New Tab ↗
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}