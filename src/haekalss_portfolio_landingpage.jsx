import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

// =========================================================================
// CURATED PORTFOLIO DATA — MUHAMAD HAEKAL SYUKUR (EXCLUDING APTIKA)
// =========================================================================
const profile = {
  brand: "</> Haekall",
  name: "Muhamad Haekal Syukur",
  handle: "@Haekalss",
  role: "FULL-STACK DEVELOPER",
  status: "INTERNING @ DISKOMINFO JABAR",
  bio: "I build scalable web applications, interactive digital experiences, and reliable backend services with clean, maintainable code.",
  location: "Bandung, ID",
  email: "haaaekall@gmail.com",
  github: "https://github.com/Haekalss",
  resume: "/cv-muhamad-haekal-syukur.pdf",
  photo: "/profile-photo.jpg"
};

// Auto-sliding skills strip items with verified official brand logos
const slidingSkills = [
  {
    name: "Rust (Native)",
    code: "RS",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/rust/rust-original.svg"
  },
  {
    name: "Next.js",
    code: "NX",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nextjs/nextjs-original.svg"
  },
  {
    name: "TypeScript",
    code: "TS",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/typescript/typescript-original.svg"
  },
  {
    name: "Go (Golang)",
    code: "GO",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/go/go-original-wordmark.svg"
  },
  {
    name: "PHP",
    code: "PH",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/php/php-original.svg"
  },
  {
    name: "Laravel",
    code: "LV",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/laravel/laravel-original.svg"
  },
  {
    name: "C#",
    code: "C#",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/csharp/csharp-original.svg"
  },
  {
    name: "React",
    code: "RE",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/react/react-original.svg"
  },
  {
    name: "Node.js",
    code: "ND",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nodejs/nodejs-original.svg"
  },
  {
    name: "Express.js",
    code: "EX",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/express/express-original.svg"
  },
  {
    name: "Flutter",
    code: "FL",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/flutter/flutter-original.svg"
  },
  {
    name: "Dart",
    code: "DT",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/dart/dart-original.svg"
  },
  {
    name: "Tailwind CSS",
    code: "TW",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/tailwindcss/tailwindcss-original.svg"
  },
  {
    name: "Socket.io",
    code: "WS",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/socketio/socketio-original.svg"
  },
  {
    name: "MongoDB",
    code: "MG",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/mongodb/mongodb-original.svg"
  },
  {
    name: "Firebase",
    code: "FB",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/firebase/firebase-original.svg"
  },
  {
    name: "Framer Motion",
    code: "FM",
    logo: "https://cdn.simpleicons.org/framer/000000"
  },
  {
    name: "GSAP",
    code: "GS",
    logo: "https://cdn.simpleicons.org/greensock/000000"
  },
  {
    name: "NextAuth.js",
    code: "AU",
    logo: "https://authjs.dev/img/etc/logo-sm.webp"
  },
  {
    name: "Three.js",
    code: "3D",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/threejs/threejs-original.svg"
  },
  {
    name: "Gemini AI",
    code: "AI",
    logo: "https://cdn.simpleicons.org/googlegemini/2563EB"
  },
  {
    name: "Chart.js",
    code: "CH",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/chartjs/chartjs-original.svg"
  },
  {
    name: "Python",
    code: "PY",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/python/python-original.svg"
  },
  {
    name: "Windows NT API",
    code: "NT",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/windows11/windows11-original.svg"
  },
  {
    name: "Linux /proc",
    code: "LX",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/linux/linux-original.svg"
  },
  {
    name: "Git & GitHub",
    code: "GT",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/git/git-original.svg"
  },
  {
    name: "Vercel CI",
    code: "VC",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/vercel/vercel-original.svg"
  },
  {
    name: "Railway",
    code: "RW",
    logo: "https://cdn.simpleicons.org/railway/000000"
  },
  {
    name: "Wasmer",
    code: "WM",
    logo: "https://cdn.simpleicons.org/wasmer/000000"
  }
];

const projects = [
  {
    id: "green-profiler",
    num: "01",
    title: "Green Profiler",
    category: "RUST CLI • SYSTEMS",
    year: "2025",
    accentBg: "bg-[#FACC15]",
    tagline: "Universal Process-Level Energy & Static Code Quality Profiler",
    description:
      "Built in Pure Native Rust (v1.9.2) as a zero-dependency standalone binary. Isolates active CPU kernel execution time (Windows NT GetProcessTimes & Linux /proc/[PID]/stat) from network and I/O wait bias, while inspecting Cyclomatic Complexity and Maintainability Index.",
    highlights: [
      "Zero external runtime dependencies with sub-millisecond CLI dispatch",
      "Kernel-level CPU time isolation eliminating database/network wait noise",
      "Automated HTML audit reports & runtime accelerator checks (OPcache/JIT)"
    ],
    tech: ["Rust (Native)", "Windows NT API", "Linux /proc", "Static Analysis", "PowerShell"],
    live: "https://greenprofiler.github.io",
    repo: "https://github.com/greenprofiler/greenprofiler"
  },
  {
    id: "nyumbangin",
    num: "02",
    title: "Nyumbangin",
    category: "FULL-STACK • REAL-TIME",
    year: "2025",
    accentBg: "bg-[#60A5FA]",
    tagline: "Livestream Creator Monetization & OBS Overlay Platform",
    description:
      "Full-stack donation platform built for Indonesian streamers. Orchestrates real-time Socket.io alert overlays straight into OBS canvases (<100ms latency) paired with HMAC-verified Midtrans payment webhooks.",
    highlights: [
      "Sub-100ms bidirectional WebSocket alert broadcast to OBS",
      "Automated Midtrans payment verification via HMAC signatures",
      "Creator dashboard with live feeds, custom alerts, and Chart.js analytics"
    ],
    tech: ["Next.js", "MongoDB", "Mongoose", "Socket.io", "NextAuth.js", "GSAP", "Midtrans"],
    live: "https://www.nyumbangin.web.id/",
    repo: "https://github.com/Haekalss/Nyumbangin"
  },
  {
    id: "dishy",
    num: "03",
    title: "Dishy",
    category: "CREATIVE WEB • MOTION",
    year: "2025",
    accentBg: "bg-[#FACC15]",
    tagline: "Interactive Digital Presence for the Band Dishy",
    description:
      "Visual-first showcase featuring discography previews, tour schedules, and merchandise. Engineered with TypeScript, Next.js static asset optimization, and fluid Framer Motion transitions.",
    highlights: [
      "Gesture-driven layout transitions with Framer Motion",
      "Optimized static delivery for fast mobile performance",
      "Modular discography, tour schedule, and merch components"
    ],
    tech: ["Next.js", "TypeScript", "Tailwind CSS", "Framer Motion"],
    live: "https://www.dishy.web.id/",
    repo: "https://github.com/Haekalss/-Dishy"
  },
  {
    id: "translator-agent",
    num: "04",
    title: "Translator Agent",
    category: "AI MICROSERVICE • MAS",
    year: "2025",
    accentBg: "bg-[#60A5FA]",
    tagline: "Autonomous AI Translation Microservice for Multi-Agent Systems",
    description:
      "Microservice-based AI translation agent engineered for a Multi-Agent System (MAS) ecosystem. Uses Gemini AI with a strict TypeScript validation pipeline to automatically parse target language and writing tone.",
    highlights: [
      "Autonomous intent parsing for target language and tone without separate form fields",
      "Strict TypeScript payload validator and translation quality checker",
      "Standardized Orchestrator REST API contract with dynamic HTTP status mapping"
    ],
    tech: ["TypeScript", "Next.js", "Gemini AI", "REST API", "Vercel"],
    live: "https://translator-agent-one.vercel.app/",
    repo: "https://github.com/Haekalss/translator-agent"
  },
  {
    id: "solar-system",
    num: "05",
    title: "Solar System",
    category: "3D WEBGL • THREE.JS",
    year: "2025",
    accentBg: "bg-[#FACC15]",
    tagline: "Interactive 3D Planetary Orbit Simulation in the Browser",
    description:
      "Real-time 3D solar system simulation built for the web using Three.js and OrbitControls, letting users freely explore planetary orbits, surface textures, and spatial camera angles.",
    highlights: [
      "Real-time 3D WebGL scene and planetary orbital mechanics with Three.js",
      "Free-roam 360° camera zoom, pan, and rotation via OrbitControls",
      "Textured celestial bodies with custom lighting and responsive canvas sizing"
    ],
    tech: ["JavaScript", "Three.js", "WebGL", "OrbitControls", "HTML5 / CSS3"],
    live: "https://haekalss.github.io/Solar-System/",
    repo: "https://github.com/Haekalss/Solar-System"
  }
];

const experiences = [
  {
    role: "Full-Stack Developer Intern",
    org: "Diskominfo Jabar",
    badge: "CURRENT",
    active: true,
    desc: "Developing full-stack web features across frontend and backend services while managing institutional Git repositories, branching strategies, and pull request hygiene."
  },
  {
    role: "Project Manager",
    org: "HIMA IF — LKMM 2",
    badge: "LEADERSHIP",
    active: false,
    desc: "Directed master timelines, budget allocation, and 30+ committee members across divisions for Informatics student leadership training."
  },
  {
    role: "Secretary",
    org: "HIMA IF — MORRIS IF",
    badge: "ORGANIZATION",
    active: false,
    desc: "Handled official institutional correspondence, statutory documentation, and structured digital archives for Informatics orientation."
  }
];

const certifications = [
  {
    title: "Learn Go (Golang) Course",
    issuer: "Codecademy • 2024",
    scope: "Goroutines, channels, pointers, structs & web APIs",
    file: "/GO (code academy).pdf"
  },
  {
    title: "Java Certification Exam",
    issuer: "Oracle Academy • 2024",
    scope: "Object-oriented architecture, algorithms & data structures",
    file: "/JAVA Exam.pdf"
  }
];

// Pixelated Portrait Renderer (Canvas downscale -> nearest-neighbor upscale)
function PixelatedPhoto({ src, alt }) {
  const canvasRef = useRef(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let active = true;
    const img = new Image();
    img.src = src;
    img.onload = () => {
      if (!active || !canvasRef.current) return;
      const canvas = canvasRef.current;
      const ctx = canvas.getContext("2d");

      // Crop centered around face & shoulders (skip empty top wall)
      const size = Math.min(img.width, img.height * 0.72);
      const sx = (img.width - size) / 2;
      const sy = img.height * 0.25;

      // Subtle pixel resolution (84x84 blocks so face stays clear & recognizable)
      const pxGrid = 84;
      const off = document.createElement("canvas");
      off.width = pxGrid;
      off.height = pxGrid;
      const offCtx = off.getContext("2d");
      offCtx.imageSmoothingEnabled = true;
      offCtx.drawImage(img, sx, sy, size, size, 0, 0, pxGrid, pxGrid);

      canvas.width = 264;
      canvas.height = 264;
      ctx.imageSmoothingEnabled = false;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(off, 0, 0, pxGrid, pxGrid, 0, 0, canvas.width, canvas.height);
      setReady(true);
    };
    return () => {
      active = false;
    };
  }, [src]);

  return (
    <div className="relative w-full h-full bg-[#F4F4F0]">
      <canvas
        ref={canvasRef}
        aria-label={alt}
        className={`w-full h-full object-cover pixel-canvas ${ready ? "block" : "hidden"}`}
      />
      {!ready && (
        <img
          src={src}
          alt={alt}
          className="w-full h-full object-cover object-[50%_68%] scale-[1.28]"
        />
      )}
    </div>
  );
}

// Pure Animated Steaming Coffee Mug Decoration (Zero Text)
function HeroCoffeeDecoration() {
  return (
    <div className="py-1 flex items-center justify-start">
      <svg
        viewBox="0 0 220 96"
        className="w-56 h-24 bg-[#F4F4F0] border-2 border-[#000000] shadow-[4px_4px_0_#000000]"
        aria-hidden="true"
      >
        <line x1="0" y1="76" x2="220" y2="76" stroke="#000000" strokeWidth="2" />
        <rect x="0" y="77" width="220" height="19" fill="#FACC15" />

        {[92, 108, 124].map((x, idx) => (
          <motion.path
            key={x}
            d={`M${x} 28 Q${x - 5} 20 ${x} 12`}
            fill="none"
            stroke="#000000"
            strokeWidth="2.2"
            strokeLinecap="round"
            animate={{ y: [0, -5, 0], opacity: [0.3, 1, 0.3] }}
            transition={{ duration: 2.2, repeat: Infinity, delay: idx * 0.45, ease: "easeInOut" }}
          />
        ))}

        <rect x="66" y="72" width="84" height="5" fill="#FFFFFF" stroke="#000000" strokeWidth="2" />
        <path d="M134 42 H146 V64 H134" fill="none" stroke="#000000" strokeWidth="3" />
        <rect x="82" y="34" width="52" height="38" fill="#FF4D00" stroke="#000000" strokeWidth="2.5" />
        <rect x="88" y="42" width="40" height="6" fill="#000000" />
        <rect x="36" y="66" width="10" height="6" fill="#000000" />
        <rect x="172" y="66" width="10" height="6" fill="#000000" />
      </svg>
    </div>
  );
}

function SkillLogo({ logo, name, code }) {
  const [imgErr, setImgErr] = useState(false);

  return (
    <span className="w-8 h-8 border-2 border-[#000000] bg-white flex items-center justify-center p-1 shrink-0">
      {!imgErr && logo ? (
        <img
          src={logo}
          alt={`${name} logo`}
          loading="lazy"
          onError={() => setImgErr(true)}
          className="w-5 h-5 object-contain"
        />
      ) : (
        <span className="font-mono text-[10px] font-bold">{code}</span>
      )}
    </span>
  );
}

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const GH_LEVEL_COLORS = [
  "bg-[#F4F4F0] border-[#000000]/20",
  "bg-[#d9f99d] border-[#000000]/40",
  "bg-[#bef264] border-[#000000]/60",
  "bg-[#A3E635] border-[#000000]/80",
  "bg-[#65a30d] border-[#000000]"
];

function GitHubContributionGraph({ username }) {
  const [data, setData] = useState(null);
  const [failed, setFailed] = useState(false);
  const [activeDay, setActiveDay] = useState(null);

  useEffect(() => {
    let cancelled = false;
    fetch(`https://github-contributions-api.jogruber.de/v4/${username}?y=last`)
      .then((res) => {
        if (!res.ok) throw new Error("Failed");
        return res.json();
      })
      .then((json) => {
        if (!cancelled && json && Array.isArray(json.contributions)) {
          setData(json);
        }
      })
      .catch(() => {
        if (!cancelled) setFailed(true);
      });
    return () => {
      cancelled = true;
    };
  }, [username]);

  const calendar = React.useMemo(() => {
    if (!data || !data.contributions.length) return null;
    const days = data.contributions;
    const [fy, fm, fd] = days[0].date.split("-").map(Number);
    const firstDow = new Date(Date.UTC(fy, fm - 1, fd)).getUTCDay();

    let activeDays = 0;
    let peakCount = 0;
    days.forEach((d) => {
      if (d.count > 0) activeDays += 1;
      if (d.count > peakCount) peakCount = d.count;
    });

    const padded = [...Array(firstDow).fill(null), ...days];
    const weeks = [];
    for (let i = 0; i < padded.length; i += 7) {
      weeks.push(padded.slice(i, i + 7));
    }

    const monthLabels = [];
    let lastMonth = -1;
    let lastCol = -10;
    weeks.forEach((week, colIdx) => {
      const firstValid = week.find(Boolean);
      if (!firstValid) return;
      const m = Number(firstValid.date.split("-")[1]) - 1;
      if (m !== lastMonth) {
        if (colIdx - lastCol >= 3) {
          monthLabels.push({ colIdx, label: MONTHS[m] });
          lastCol = colIdx;
        }
        lastMonth = m;
      }
    });

    return {
      weeks,
      monthLabels,
      total: data.total?.lastYear ?? 0,
      activeDays,
      peakCount
    };
  }, [data]);

  const formatDayLabel = (d) => {
    if (!d) return "";
    const [y, m, day] = d.date.split("-").map(Number);
    return `${d.count} contribution${d.count === 1 ? "" : "s"} on ${MONTHS[m - 1]} ${day}, ${y}`;
  };

  return (
    <section className="grid grid-cols-1 lg:grid-cols-12 border-b-[3px] border-[#000000]">
      {/* Left 3 Cols: Signal Orange Summary Panel */}
      <div className="lg:col-span-3 bg-[#FF4D00] text-[#FFFFFF] p-6 sm:p-7 lg:border-r-[3px] border-b-[3px] lg:border-b-0 border-[#000000] flex flex-col justify-between space-y-4">
        <div className="space-y-1.5">
          <span className="font-mono text-[10px] font-bold uppercase tracking-wider bg-[#000000] text-[#FACC15] border-2 border-[#000000] px-2 py-0.5 inline-block">
            ● LIVE GITHUB SYNC
          </span>
          <h2 className="font-display font-extrabold text-xl sm:text-2xl uppercase pt-1 text-[#FFFFFF]">
            CODING ACTIVITY
          </h2>
        </div>

        <div className="brutal-card-sm bg-[#FFFFFF] text-[#000000] p-3.5 space-y-2">
          <div>
            <span className="font-mono text-[10px] font-bold text-[#333333] block">
              LAST 12 MONTHS
            </span>
            <span className="font-display font-extrabold text-3xl text-[#000000]">
              {calendar ? calendar.total : "—"}
            </span>
            <span className="font-mono text-[11px] font-bold text-[#2563EB] block">
              CONTRIBUTIONS
            </span>
          </div>

          {calendar && (
            <div className="grid grid-cols-2 gap-2 pt-2 border-t-2 border-[#000000] font-mono text-[10px] font-bold">
              <div>
                <span className="text-[#333333] block">ACTIVE DAYS</span>
                <span>{calendar.activeDays}d</span>
              </div>
              <div>
                <span className="text-[#333333] block">PEAK DAY</span>
                <span>{calendar.peakCount} commits</span>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Right 9 Cols: Neutral White Contribution Matrix (60% Neutral Rule) */}
      <div className="lg:col-span-9 bg-[#FFFFFF] p-5 sm:p-7 flex flex-col justify-between space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-xs font-bold">
          <span className="text-[#333333]">@{username} • 53-Week Matrix</span>
          <span className="bg-[#F4F4F0] border-2 border-[#000000] px-2.5 py-0.5 text-[11px]">
            {activeDay ? formatDayLabel(activeDay) : "Hover or tap a square to inspect date"}
          </span>
        </div>

        {calendar ? (
          <div className="overflow-x-auto pb-1">
            <div className="inline-block min-w-max">
              <div className="flex items-center pl-9 mb-1.5 h-4 relative font-mono text-[11px] font-bold text-[#333333]">
                {calendar.monthLabels.map((m) => (
                  <span
                    key={`${m.label}-${m.colIdx}`}
                    style={{ left: `${36 + m.colIdx * 14}px` }}
                    className="absolute"
                  >
                    {m.label}
                  </span>
                ))}
              </div>

              <div className="flex items-start gap-2">
                <div className="grid grid-rows-7 gap-[3px] font-mono text-[10px] font-bold text-[#333333] pr-1 leading-[11px]">
                  <span className="h-[11px]" />
                  <span className="h-[11px]">Mon</span>
                  <span className="h-[11px]" />
                  <span className="h-[11px]">Wed</span>
                  <span className="h-[11px]" />
                  <span className="h-[11px]">Fri</span>
                  <span className="h-[11px]" />
                </div>

                <div className="flex gap-[3px]">
                  {calendar.weeks.map((week, wIdx) => (
                    <div key={wIdx} className="grid grid-rows-7 gap-[3px]">
                      {Array.from({ length: 7 }).map((_, dIdx) => {
                        const cell = week[dIdx];
                        if (!cell) {
                          return <span key={dIdx} className="w-[11px] h-[11px]" />;
                        }
                        const lvl = Math.min(4, Math.max(0, cell.level || 0));
                        return (
                          <button
                            type="button"
                            key={cell.date}
                            onMouseEnter={() => setActiveDay(cell)}
                            onFocus={() => setActiveDay(cell)}
                            onClick={() => setActiveDay(cell)}
                            title={formatDayLabel(cell)}
                            aria-label={formatDayLabel(cell)}
                            className={`w-[11px] h-[11px] border ${GH_LEVEL_COLORS[lvl]} cursor-pointer`}
                          />
                        );
                      })}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        ) : failed ? (
          <div className="overflow-x-auto py-2">
            <img
              src={`https://ghchart.rshah.org/65a30d/${username}`}
              alt={`${username} GitHub contributions`}
              className="min-w-[660px] w-full"
            />
          </div>
        ) : (
          <div className="h-28 flex items-center justify-center font-mono text-xs text-[#333333]">
            Syncing real-time contribution graph from GitHub...
          </div>
        )}

        <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t-2 border-[#000000]/15 font-mono text-[11px] font-bold text-[#333333]">
          <span>Real-time public activity from GitHub</span>
          <div className="flex items-center gap-1.5">
            <span>Less</span>
            {GH_LEVEL_COLORS.map((cls, idx) => (
              <span key={idx} className={`w-[11px] h-[11px] border inline-block ${cls}`} />
            ))}
            <span>More</span>
          </div>
        </div>
      </div>
    </section>
  );
}

export default function HaekalPortfolio() {
  const [selectedIdx, setSelectedIdx] = useState(0);
  const [copied, setCopied] = useState(false);
  const [wibTime, setWibTime] = useState("");

  useEffect(() => {
    const tick = () => {
      setWibTime(
        new Date().toLocaleTimeString("en-GB", {
          timeZone: "Asia/Jakarta",
          hour: "2-digit",
          minute: "2-digit"
        })
      );
    };
    tick();
    const t = setInterval(tick, 15000);
    return () => clearInterval(t);
  }, []);

  const activeProject = projects[selectedIdx];

  const copyEmail = () => {
    navigator.clipboard?.writeText(profile.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <div className="min-h-screen bg-[#F4F4F0] text-[#000000] py-3 sm:py-8 px-3 sm:px-6 overflow-x-hidden">
      <div className="max-w-6xl mx-auto border-[3px] border-[#000000] bg-[#FFFFFF] shadow-[4px_4px_0_#000000] sm:shadow-[6px_6px_0_#000000]">
        {/* =================================================================
            1. TOP NAVIGATION BAR (GOLD / WHITE / BLACK)
        ================================================================= */}
        <header className="border-b-[3px] border-[#000000]">
          <div className="grid grid-cols-12">
            <button
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              className="col-span-6 md:col-span-3 bg-[#FACC15] hover:bg-[#fde047] text-[#000000] border-r-[3px] border-[#000000] px-3.5 sm:px-4 py-3.5 text-left font-mono text-xs sm:text-sm font-bold tracking-tight cursor-pointer transition-colors"
            >
               {profile.brand}
            </button>

            <nav className="hidden md:flex col-span-6 bg-[#FFFFFF] items-center justify-center gap-7 font-mono text-xs font-bold">
              {[
                { label: "STACK", id: "stack" },
                { label: "WORKS", id: "works" },
                { label: "EXPERIENCE", id: "experience" },
                { label: "CREDENTIALS", id: "credentials" }
              ].map((item) => (
                <button
                  key={item.id}
                  onClick={() => scrollTo(item.id)}
                  className="hover:text-[#2563EB] transition-colors cursor-pointer"
                >
                  {item.label}
                </button>
              ))}
            </nav>

            <button
              onClick={copyEmail}
              className="col-span-6 md:col-span-3 bg-[#000000] hover:bg-[#2563EB] text-[#FFFFFF] md:border-l-[3px] border-[#000000] px-3.5 sm:px-4 py-3.5 font-mono text-xs sm:text-sm font-bold tracking-wide cursor-pointer transition-colors"
            >
              {copied ? "✓ COPIED" : "LET'S TALK →"}
            </button>
          </div>

          <nav className="flex md:hidden items-center justify-around border-t-[3px] border-[#000000] bg-[#FFFFFF] px-2 py-2.5 font-mono text-[11px] font-bold">
            {[
              { label: "STACK", id: "stack" },
              { label: "WORKS", id: "works" },
              { label: "EXP", id: "experience" },
              { label: "CERTS", id: "credentials" }
            ].map((item) => (
              <button
                key={item.id}
                onClick={() => scrollTo(item.id)}
                className="px-2 py-1 hover:text-[#2563EB] cursor-pointer"
              >
                {item.label}
              </button>
            ))}
          </nav>
        </header>

        {/* =================================================================
            2. HERO (COBALT BLUE PIXEL PROFILE + NEUTRAL GRID CANVAS)
        ================================================================= */}
        <section className="grid grid-cols-1 lg:grid-cols-12 border-b-[3px] border-[#000000]">
          {/* Left: Cobalt Blue Profile Block */}
          <div className="lg:col-span-5 bg-[#2563EB] text-[#000000] p-5 sm:p-9 lg:border-r-[3px] border-b-[3px] lg:border-b-0 border-[#000000] flex flex-col justify-between space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[10px] sm:text-[11px] font-bold">
              <span className="bg-[#FACC15] text-[#000000] border-2 border-[#000000] px-2.5 py-0.5 shadow-[2px_2px_0_#000000]">
                ● {profile.status}
              </span>
              <span className="bg-[#FFFFFF] border-2 border-[#000000] px-2 py-0.5">
                {wibTime ? `${wibTime} WIB` : profile.location}
              </span>
            </div>

            <div className="relative mx-auto w-full max-w-[264px]">
              {/* Offset Gold Frame */}
              <div className="absolute -top-2.5 -right-2.5 w-full h-60 bg-[#FACC15] border-2 border-[#000000]" />

              {/* Pixelated Portrait Canvas */}
              <div className="relative h-60 border-2 border-[#000000] shadow-[4px_4px_0_#000000] overflow-hidden">
                <PixelatedPhoto src={profile.photo} alt={profile.name} />
              </div>

              {/* Overlapping Pitch Black Code Card */}
              <div className="relative -mt-6 -ml-2 bg-[#000000] text-[#FFFFFF] border-2 border-[#000000] shadow-[4px_4px_0_#FF4D00] p-3 font-mono text-[11px] leading-relaxed">
                <p className="text-[#FACC15] font-bold">&gt; haekal --profile</p>
                <p>focus: [&apos;Web Apps&apos;, &apos;APIs&apos;, &apos;Clean Code&apos;]</p>
                <p>base: &apos;Bandung, Indonesia&apos;</p>
              </div>
            </div>

            <div className="bg-[#FFFFFF] border-2 border-[#000000] px-3.5 py-2 flex items-center justify-between font-mono text-xs font-bold">
              <span>ULBI • D4 INFORMATICS</span>
              <span className="text-[#2563EB]">GPA 3.65</span>
            </div>
          </div>

          {/* Right: 60% Neutral Subtle Grid Canvas */}
          <div className="lg:col-span-7 bg-brutal-grid p-6 sm:p-10 flex flex-col justify-between space-y-8">
            <div className="space-y-4">
              <span className="inline-block bg-[#000000] text-[#FACC15] border-2 border-[#000000] shadow-[3px_3px_0_#FF4D00] font-mono text-[11px] font-bold uppercase px-3 py-1">
                {profile.name}
              </span>

              <h1 className="font-display font-extrabold text-3xl sm:text-5xl leading-[0.98] tracking-tight uppercase text-[#000000]">
                {profile.role}
              </h1>

              <p className="text-sm sm:text-base text-[#333333] leading-relaxed max-w-xl pt-1">
                {profile.bio}
              </p>

              <HeroCoffeeDecoration />
            </div>

            <div className="space-y-3">
              <div className="flex flex-wrap gap-3">
                <button
                  onClick={() => scrollTo("works")}
                  className="brutal-btn bg-[#FACC15] text-[#000000] font-mono text-xs uppercase px-5 py-3 cursor-pointer"
                >
                  EXPLORE WORKS ↓
                </button>
                <a
                  href={profile.resume}
                  download="CV-Muhamad-Haekal-Syukur.pdf"
                  className="brutal-btn bg-[#FFFFFF] text-[#000000] font-mono text-xs uppercase px-5 py-3"
                >
                  DOWNLOAD RESUME ↓
                </a>
              </div>

              <p className="font-mono text-[11px] text-[#333333]">
                Hover the skill strip below to pause • Click any project to inspect
              </p>
            </div>
          </div>
        </section>

        {/* =================================================================
            3. AUTO-SLIDING TECH STACK (PURPLE LABEL + WHITE STRIP)
        ================================================================= */}
        <section id="stack" className="scroll-mt-16 grid grid-cols-1 md:grid-cols-12 border-b-[3px] border-[#000000]">
          <div className="md:col-span-2 bg-[#000000] text-[#FACC15] md:border-r-[3px] border-b-[3px] md:border-b-0 border-[#000000] px-4 py-4 flex md:flex-col justify-between items-center md:items-start">
            <span className="font-mono text-xs font-bold tracking-wider uppercase">
              TECH STACK
            </span>
            <span className="font-mono text-[10px] text-[#FFFFFF]">
              {slidingSkills.length} TOOLS ⇄
            </span>
          </div>

          <div className="md:col-span-10 bg-[#FFFFFF] py-4 overflow-hidden flex items-center">
            <div className="skills-marquee-track">
              {[0, 1].map((dup) => (
                <div key={dup} className="flex items-center gap-4 pr-4">
                  {slidingSkills.map((sk) => (
                    <div
                      key={`${dup}-${sk.name}`}
                      className="flex items-center gap-2.5 border-2 border-[#000000] bg-[#F4F4F0] px-3 py-2 shadow-[3px_3px_0_#000000] shrink-0"
                    >
                      <SkillLogo logo={sk.logo} name={sk.name} code={sk.code} />
                      <span className="font-mono text-xs font-bold whitespace-nowrap">
                        {sk.name}
                      </span>
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* =================================================================
            4. SELECTED WORKS (NEUTRAL PAPER + POP TRIADIC ACCENTS)
        ================================================================= */}
        <section id="works" className="scroll-mt-16 border-b-[3px] border-[#000000]">
          <div className="px-6 sm:px-8 py-5 border-b-[3px] border-[#000000] bg-[#F4F4F0] flex flex-wrap items-center justify-between gap-3">
            <div>
              <span className="font-mono text-[11px] font-bold uppercase text-[#2563EB]">
                CURATED REPOSITORIES
              </span>
              <h2 className="font-display font-extrabold text-2xl sm:text-3xl uppercase">
                SELECTED WORKS
              </h2>
            </div>
            <span className="font-mono text-xs font-bold bg-[#FACC15] border-2 border-[#000000] px-3 py-1">
              0{selectedIdx + 1} / 0{projects.length}
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12">
            {/* Project Selector */}
            <div className="lg:col-span-4 lg:border-r-[3px] border-b-[3px] lg:border-b-0 border-[#000000] grid grid-cols-2 lg:grid-cols-1 bg-[#FFFFFF]">
              {projects.map((p, idx) => {
                const active = idx === selectedIdx;
                return (
                  <button
                    key={p.id}
                    onClick={() => setSelectedIdx(idx)}
                    className={`w-full text-left px-3.5 sm:px-5 py-3.5 sm:py-4 border-b-2 odd:border-r-2 last:col-span-2 last:border-r-0 last:border-b-0 lg:last:col-span-1 lg:odd:border-r-0 border-[#000000] flex items-center justify-between gap-2 transition-colors cursor-pointer ${
                      active ? `${p.accentBg} text-[#000000]` : "hover:bg-[#F4F4F0]"
                    }`}
                  >
                    <div className="min-w-0">
                      <span className="font-mono text-[9px] sm:text-[10px] font-bold block text-[#333333] truncate">
                        {p.num} — {p.category}
                      </span>
                      <span className="font-display font-extrabold text-sm sm:text-lg uppercase block truncate">
                        {p.title}
                      </span>
                    </div>
                    <span className="font-mono text-xs sm:text-sm font-bold shrink-0">
                      {active ? "●" : "→"}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Project Detail Stage */}
            <div className="lg:col-span-8 p-6 sm:p-9 bg-[#FFFFFF] flex flex-col justify-between">
              <AnimatePresence mode="wait">
                <motion.article
                  key={activeProject.id}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.18 }}
                  className="space-y-6"
                >
                  <div
                    className={`brutal-card ${activeProject.accentBg} text-[#000000] p-5 sm:p-6 flex flex-wrap items-end justify-between gap-4`}
                  >
                    <div className="space-y-1">
                      <span className="font-mono text-[11px] font-bold bg-[#FFFFFF] border-2 border-[#000000] px-2 py-0.5">
                        {activeProject.category} • {activeProject.year}
                      </span>
                      <h3 className="font-display font-extrabold text-2xl sm:text-4xl uppercase pt-1">
                        {activeProject.title}
                      </h3>
                      <p className="font-mono text-xs font-bold">
                        {activeProject.tagline}
                      </p>
                    </div>
                  </div>

                  <p className="text-sm sm:text-base text-[#333333] leading-relaxed">
                    {activeProject.description}
                  </p>

                  <div className="bg-[#F4F4F0] border-2 border-[#000000] p-4 space-y-2">
                    <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#333333]">
                      KEY ARCHITECTURE HIGHLIGHTS
                    </p>
                    <ul className="space-y-1.5 font-mono text-xs text-[#000000]">
                      {activeProject.highlights.map((h, i) => (
                        <li key={i} className="flex items-start gap-2">
                          <span className="font-bold text-[#FF4D00]">▸</span>
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                    <div className="flex flex-wrap gap-1.5">
                      {activeProject.tech.map((t) => (
                        <span
                          key={t}
                          className="font-mono text-[11px] font-bold bg-[#F4F4F0] border-2 border-[#000000] px-2.5 py-0.5"
                        >
                          {t}
                        </span>
                      ))}
                    </div>

                    <div className="flex flex-wrap gap-2.5">
                      {activeProject.live && (
                        <a
                          href={activeProject.live}
                          target="_blank"
                          rel="noreferrer"
                          className="brutal-btn bg-[#FACC15] text-[#000000] font-mono text-xs uppercase px-4 py-2"
                        >
                          LIVE SITE ↗
                        </a>
                      )}
                      <a
                        href={activeProject.repo}
                        target="_blank"
                        rel="noreferrer"
                        className="brutal-btn bg-[#FFFFFF] text-[#000000] font-mono text-xs uppercase px-4 py-2"
                      >
                        SOURCE REPO ↗
                      </a>
                    </div>
                  </div>
                </motion.article>
              </AnimatePresence>
            </div>
          </div>
        </section>

        {/* =================================================================
            5. EXPERIENCE (WHITE TIMELINE) & CREDENTIALS (LIME GREEN BLOCK)
        ================================================================= */}
        <section
          id="experience"
          className="scroll-mt-16 grid grid-cols-1 lg:grid-cols-12 border-b-[3px] border-[#000000]"
        >
          {/* Left 7 Cols: Neutral White Experience Timeline */}
          <div className="lg:col-span-7 p-6 sm:p-9 lg:border-r-[3px] border-b-[3px] lg:border-b-0 border-[#000000] bg-[#FFFFFF] space-y-6">
            <div>
              <span className="font-mono text-[11px] font-bold uppercase text-[#FF4D00]">
                FIELD RECORD
              </span>
              <h2 className="font-display font-extrabold text-2xl uppercase">
                EXPERIENCE &amp; LEADERSHIP
              </h2>
            </div>

            <div className="relative pl-6 space-y-6 before:content-[''] before:absolute before:left-[5px] before:top-2 before:bottom-2 before:w-[2px] before:bg-[#000000]">
              {experiences.map((exp) => (
                <div key={exp.org} className="relative space-y-1.5">
                  <span
                    className={`absolute -left-[24px] top-1.5 h-3.5 w-3.5 border-2 border-[#000000] ${
                      exp.active ? "bg-[#FF4D00]" : "bg-[#FACC15]"
                    }`}
                  />
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="font-mono text-xs sm:text-sm font-bold uppercase">
                      {exp.role}
                    </h3>
                    <span
                      className={`font-mono text-[10px] font-bold px-2 py-0.5 border border-[#000000] ${
                        exp.active ? "bg-[#FACC15]" : "bg-[#F4F4F0]"
                      }`}
                    >
                      {exp.badge}
                    </span>
                  </div>
                  <p className="font-mono text-xs font-bold text-[#2563EB]">
                    {exp.org}
                  </p>
                  <p className="text-xs sm:text-sm text-[#333333] leading-relaxed">
                    {exp.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Right 5 Cols: Bold Gold Certifications Column */}
          <aside
            id="credentials"
            className="lg:col-span-5 bg-[#FACC15] text-[#000000] p-6 sm:p-9 flex flex-col justify-between space-y-6"
          >
            <div className="space-y-4">
              <div>
                <span className="font-mono text-[11px] font-bold uppercase">
                  ACCREDITATIONS
                </span>
                <h2 className="font-display font-extrabold text-2xl uppercase">
                  EDUCATION &amp; CERTS
                </h2>
              </div>

              <div className="brutal-card-sm bg-[#FFFFFF] p-4 space-y-1">
                <div className="flex items-center justify-between font-mono text-[10px] font-bold text-[#2563EB]">
                  <span>ULBI BANDUNG</span>
                  <span>GPA 3.65 / 4.00</span>
                </div>
                <p className="font-display font-extrabold text-base uppercase">
                  D4 Informatics Engineering
                </p>
              </div>

              {certifications.map((cert) => (
                <a
                  key={cert.title}
                  href={cert.file}
                  target="_blank"
                  rel="noreferrer"
                  className="brutal-card-sm block bg-[#F4F4F0] hover:bg-[#60A5FA] p-4 transition-colors group"
                >
                  <div className="flex items-center justify-between font-mono text-[10px] font-bold">
                    <span>{cert.issuer}</span>
                    <span>OPEN PDF ↗</span>
                  </div>
                  <p className="font-display font-extrabold text-base mt-1">
                    {cert.title}
                  </p>
                  <p className="font-mono text-[11px] text-[#333333] mt-0.5">
                    {cert.scope}
                  </p>
                </a>
              ))}
            </div>
          </aside>
        </section>

        {/* =================================================================
            6. REAL-TIME GITHUB ACTIVITY (CORAL PINK + WHITE MATRIX)
        ================================================================= */}
        <GitHubContributionGraph username="Haekalss" />

        {/* =================================================================
            7. PITCH BLACK FOOTER CTA BANNER
        ================================================================= */}
        <section className="bg-brutal-grid-purple text-[#FFFFFF] p-6 sm:p-9 border-b-[3px] border-[#000000] flex flex-col md:flex-row items-start md:items-center justify-between gap-5">
          <div className="space-y-1">
            <p className="font-mono text-xs font-bold text-[#FACC15] uppercase">
              DIRECT CONTACT
            </p>
            <h2 className="font-display font-extrabold text-2xl sm:text-3xl uppercase">
              LET&apos;S BUILD SOMETHING AMAZING TOGETHER.
            </h2>
          </div>

          <div className="flex flex-wrap gap-3 shrink-0">
            <button
              onClick={copyEmail}
              className="brutal-btn bg-[#FACC15] text-[#000000] font-mono text-xs uppercase px-5 py-3 cursor-pointer"
            >
              {copied ? "✓ EMAIL COPIED!" : `COPY ${profile.email}`}
            </button>
            <a
              href={`mailto:${profile.email}`}
              className="brutal-btn bg-[#FFFFFF] text-[#000000] font-mono text-xs uppercase px-4 py-3"
            >
              SEND MAIL ↗
            </a>
          </div>
        </section>

        {/* =================================================================
            8. FOOTER BAR
        ================================================================= */}
        <footer className="grid grid-cols-12 items-center bg-[#FFFFFF]">
          <div className="col-span-6 sm:col-span-4 bg-[#FACC15] border-r-[3px] border-[#000000] px-4 py-3 font-mono text-xs font-bold">
             {profile.brand}
          </div>

          <div className="hidden sm:block sm:col-span-4 text-center font-mono text-[11px] text-[#333333]">
            © {new Date().getFullYear()} {profile.name}
          </div>

          <div className="col-span-6 sm:col-span-4 sm:border-l-[3px] border-[#000000] px-4 py-2 flex justify-end">
            <a
              href={profile.github}
              target="_blank"
              rel="noreferrer"
              className="brutal-btn bg-[#F4F4F0] hover:bg-[#60A5FA] px-3 py-1 font-mono text-xs"
            >
              GitHub {profile.handle} ↗
            </a>
          </div>
        </footer>
      </div>
    </div>
  );
}
