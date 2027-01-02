import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

// =========================================================================
// CURATED PORTFOLIO DATA — MUHAMAD HAEKAL SYUKUR
// =========================================================================
const profile = {
  brand: "</> Haekall",
  name: "Muhamad Haekal Syukur",
  handle: "@Haekalss",
  role: "FULL-STACK DEVELOPER",
  status: "AVAILABLE FOR WORK",
  bio: "I build scalable web applications, interactive 3D & real-time digital experiences, and reliable backend services with clean, maintainable code.",
  location: "Bandung, ID",
  email: "haaaekall@gmail.com",
  github: "https://github.com/Haekalss",
  linkedin: "https://www.linkedin.com/in/haekalsss/",
  avatar: "/avatar-haekal.jpg",
  resume: "/cv-muhamad-haekal-syukur.pdf"
};

// Core Stack (8 Primary Technologies — aligns cleanly into 4x2 desktop / 2x4 mobile)
const coreSkills = [
  {
    name: "TypeScript / JS",
    code: "TS",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/typescript/typescript-original.svg"
  },
  {
    name: "Next.js",
    code: "NX",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nextjs/nextjs-original.svg"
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
    name: "Tailwind CSS",
    code: "TW",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/tailwindcss/tailwindcss-original.svg"
  },
  {
    name: "MongoDB",
    code: "MG",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/mongodb/mongodb-original.svg"
  },
  {
    name: "Socket.io",
    code: "WS",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/socketio/socketio-original.svg"
  },
  {
    name: "Three.js",
    code: "3D",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/threejs/threejs-original.svg"
  }
];

// Supporting / Also Experienced In (Auto-Sliding Strip)
const supportingSkills = [
  {
    name: "Laravel",
    code: "LV",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/laravel/laravel-original.svg"
  },
  {
    name: "PHP",
    code: "PH",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/php/php-original.svg"
  },
  {
    name: "Go (Golang)",
    code: "GO",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/go/go-original-wordmark.svg"
  },
  {
    name: "Rust (Native)",
    code: "RS",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/rust/rust-original.svg"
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
    name: "Vite",
    code: "VT",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/vitejs/vitejs-original.svg"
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
  }
];

const projects = [
  {
    id: "green-profiler",
    num: "01",
    title: "Green Profiler",
    category: "RUST CLI • SYSTEMS",
    year: "2026",
    accentBg: "bg-[#FACC15]",
    tagline: "Universal Process-Level Energy & Static Code Quality Profiler",
    description:
      "Built in Pure Native Rust (v1.9.3) as a zero-dependency standalone binary. Isolates active CPU kernel execution time (Windows NT GetProcessTimes & Linux /proc/[PID]/stat) from network and I/O wait bias, while inspecting Cyclomatic Complexity and Maintainability Index.",
    highlights: [
      "Zero external runtime dependencies with sub-millisecond CLI dispatch",
      "Kernel-level CPU time isolation eliminating database/network wait noise",
      "Automated HTML audit reports & runtime accelerator checks (OPcache/JIT)"
    ],
    tech: ["Rust (Native)", "Windows NT API", "Linux /proc", "Static Analysis", "PowerShell"],
    preview: "/previews/green-profiler.png",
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
    preview: "/previews/nyumbangin.png",
    live: "https://nyumbangin-sini.vercel.app",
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
    preview: "/previews/dishy.png",
    live: "https://www.dishy.web.id/",
    repo: "https://github.com/Haekalss/-Dishy"
  },
  {
    id: "sinarjaya-courier",
    num: "04",
    title: "Sinarjaya Courier",
    category: "HD-2D VOXEL • THREE.JS",
    year: "2026",
    accentBg: "bg-[#60A5FA]",
    tagline: "HD-2D Voxel Indonesian Courier & Ojek Life Simulation",
    description:
      "Browser-based HD-2D voxel diorama simulation of a daily package courier and ojek rider set in fictional Kota Sinarjaya. Built with Three.js and TypeScript featuring procedural Web Audio, Heading-Up GPS navigation, ISO/FPP cameras, dynamic weather, and cross-device controls.",
    highlights: [
      "Instanced Three.js HD-2D voxel city with 4-way AI traffic lights, 31 shift-based street vendors, and dynamic weather/time cycles",
      "Dual Isometric & First-Person (FPP) cameras, Heading-Up GPS minimap, and keyboard, mobile touch, & Gamepad support",
      "Procedural 5-layer Web Audio synthesizer, 6 motorbike upgrade paths, and optional Gemini AI NPC dialogue director"
    ],
    tech: ["TypeScript", "Three.js", "Vite", "Web Audio API", "Gemini AI", "IndexedDB"],
    preview: "/previews/sinarjaya-courier.png",
    live: "https://sinarjaya-courier.vercel.app",
    repo: "https://github.com/Haekalss/sinarjaya-courier"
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
    preview: "/previews/solar-system.png",
    live: "https://haekalss.github.io/Solar-System/",
    repo: "https://github.com/Haekalss/Solar-System"
  }
];

const experiences = [
  {
    role: "Full-Stack Developer Intern",
    org: "Diskominfo Jabar",
    badge: "OCT 2026 – JAN 2027",
    active: false,
    desc: "Continued development of unfinished modules on an internal government web application using Next.js and Laravel. Refactored messy legacy code structures, revamped UI/UX, built a new login portal, handled Vercel & Railway deployments, and managed Git PR workflows for a 10+ member team."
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

const publications = [
  {
    title: "Step-by-Step Membuat Website Rute Angkot",
    role: "First Author",
    publisher: "Minhaj Pustaka • 2026",
    isbn: "ISBN 978-634-7597-57-1",
    url: "https://minhajpustaka.id/product/step-by-step-membuat-website-rute-angkot/"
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

// Stylized Neo-Brutalist Portrait Avatar
function ProfileAvatar({ src, alt }) {
  return (
    <div className="relative w-full h-full bg-[#2563EB]">
      <img
        src={src}
        alt={alt}
        className="w-full h-full object-cover object-top block"
      />
    </div>
  );
}

// Neo-Brutalist Browser-Framed Project Preview
function ProjectPreviewFrame({ src, title, liveUrl }) {
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setFailed(false);
  }, [src]);

  if (!src || failed) return null;

  const displayHost = liveUrl
    ? liveUrl.replace(/^https?:\/\//, "").replace(/\/$/, "")
    : title;

  return (
    <a
      href={liveUrl}
      target="_blank"
      rel="noreferrer"
      className="group block border-2 border-[#000000] shadow-[4px_4px_0_#000000] bg-[#000000] overflow-hidden"
    >
      <div className="bg-[#000000] text-[#FFFFFF] px-2.5 py-1.5 flex items-center justify-between gap-2 border-b-2 border-[#000000]">
        <div className="flex items-center gap-1.5 shrink-0">
          <span className="w-2 h-2 bg-[#FF4D00] inline-block" />
          <span className="w-2 h-2 bg-[#FACC15] inline-block" />
          <span className="w-2 h-2 bg-[#60A5FA] inline-block" />
        </div>
        <span className="font-mono text-[9px] sm:text-[10px] text-[#F4F4F0] truncate">
          {displayHost}
        </span>
        <span className="font-mono text-[9px] sm:text-[10px] font-bold text-[#FACC15] shrink-0 group-hover:underline">
          OPEN ↗
        </span>
      </div>
      <div className="aspect-[16/9] w-full bg-[#18181B] overflow-hidden">
        <img
          src={src}
          alt={`${title} preview`}
          loading="lazy"
          onError={() => setFailed(true)}
          className="w-full h-full object-cover object-top block transition-transform duration-300 group-hover:scale-[1.02]"
        />
      </div>
    </a>
  );
}

// Pure Animated Steaming Coffee Mug Decoration (Zero Text)
function HeroCoffeeDecoration() {
  return (
    <div className="py-0.5 sm:py-1 flex items-center justify-start">
      <svg
        viewBox="0 0 220 96"
        className="w-40 h-[68px] sm:w-56 sm:h-24 bg-[#F4F4F0] border-2 border-[#000000] shadow-[3px_3px_0_#000000] sm:shadow-[4px_4px_0_#000000]"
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
    <span className="w-6 h-6 sm:w-8 sm:h-8 border-2 border-[#000000] bg-white flex items-center justify-center p-0.5 sm:p-1 shrink-0">
      {!imgErr && logo ? (
        <img
          src={logo}
          alt={`${name} logo`}
          loading="lazy"
          onError={() => setImgErr(true)}
          className="w-4 h-4 sm:w-5 sm:h-5 object-contain"
        />
      ) : (
        <span className="font-mono text-[9px] sm:text-[10px] font-bold">{code}</span>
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
        // Avoid printing a truncated leading partial month at col 0 if next month starts within 2 columns
        if (colIdx === 0 && weeks[2]) {
          const w2Valid = weeks[2].find(Boolean);
          const w2Month = w2Valid ? Number(w2Valid.date.split("-")[1]) - 1 : m;
          if (w2Month !== m) {
            lastMonth = m;
            return;
          }
        }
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
      {/* MOBILE COMPACT HEADER + MATRIX (< sm) */}
      <div className="sm:hidden bg-[#FF4D00] text-[#FFFFFF] px-3 py-2 border-b-2 border-[#000000] flex items-center justify-between gap-2">
        <div className="flex items-center gap-1.5 min-w-0">
          <span className="font-mono text-[9px] font-bold bg-[#000000] text-[#FACC15] px-1.5 py-0.5 shrink-0">
            ● LIVE
          </span>
          <span className="font-display font-extrabold text-xs uppercase truncate">
            GITHUB ACTIVITY
          </span>
        </div>
        <div className="bg-[#FFFFFF] text-[#000000] border-2 border-[#000000] px-2 py-0.5 font-mono text-[10px] font-bold shrink-0">
          {calendar ? `${calendar.total} commits • ${calendar.activeDays}d` : "Syncing..."}
        </div>
      </div>

      {/* DESKTOP / TABLET Left 3 Cols: Signal Orange Summary Panel (sm+) */}
      <div className="hidden sm:flex lg:col-span-3 bg-[#FF4D00] text-[#FFFFFF] p-7 lg:border-r-[3px] border-b-[3px] lg:border-b-0 border-[#000000] flex-col justify-between space-y-4">
        <div className="space-y-1.5">
          <span className="font-mono text-[10px] font-bold uppercase tracking-wider bg-[#000000] text-[#FACC15] border-2 border-[#000000] px-2 py-0.5 inline-block">
            ● LIVE GITHUB SYNC
          </span>
          <h2 className="font-display font-extrabold text-2xl uppercase pt-1 text-[#FFFFFF]">
            CODING ACTIVITY
          </h2>
        </div>

        <div className="brutal-card-sm bg-[#FFFFFF] text-[#000000] p-3.5 space-y-2">
          <div>
            <span className="font-mono text-[10px] font-bold text-[#333333] block">
              LAST 12 MONTHS
            </span>
            <span className="font-display font-extrabold text-3xl text-[#000000] leading-none">
              {calendar ? calendar.total : "—"}
            </span>
            <span className="font-mono text-[11px] font-bold text-[#2563EB] block pt-0.5">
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

      {/* Right 9 Cols: Neutral White Contribution Matrix */}
      <div className="lg:col-span-9 bg-[#FFFFFF] p-2.5 sm:p-7 flex flex-col justify-between space-y-2 sm:space-y-4">
        <div className="flex items-center justify-between gap-1.5 font-mono text-[10px] sm:text-xs font-bold">
          <span className="text-[#333333] shrink-0">@{username}</span>
          <span className="bg-[#F4F4F0] border border-[#000000] sm:border-2 px-1.5 sm:px-2 py-0.5 text-[9px] sm:text-[11px] truncate">
            {activeDay ? formatDayLabel(activeDay) : "Tap square to inspect"}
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

        <div className="flex flex-wrap items-center justify-between gap-2 pt-1.5 sm:pt-2 border-t-2 border-[#000000]/15 font-mono text-[10px] sm:text-[11px] font-bold text-[#333333]">
          <span className="hidden sm:inline">Real-time public activity from GitHub</span>
          <span className="sm:hidden">Live GitHub commits</span>
          <div className="flex items-center gap-1 sm:gap-1.5">
            <span>Less</span>
            {GH_LEVEL_COLORS.map((cls, idx) => (
              <span key={idx} className={`w-[10px] h-[10px] sm:w-[11px] sm:h-[11px] border inline-block ${cls}`} />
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
  const [mobileRecordTab, setMobileRecordTab] = useState("exp");
  const [copiedSource, setCopiedSource] = useState(null);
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

  const copyEmail = (source) => {
    navigator.clipboard?.writeText(profile.email);
    setCopiedSource(source);
    setTimeout(() => {
      setCopiedSource((curr) => (curr === source ? null : curr));
    }, 2000);
  };

  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <div className="min-h-screen bg-[#F4F4F0] text-[#000000] py-1.5 sm:py-8 px-1.5 sm:px-6 overflow-x-hidden">
      <div className="max-w-6xl mx-auto border-[2.5px] sm:border-[3px] border-[#000000] bg-[#FFFFFF] shadow-[3px_3px_0_#000000] sm:shadow-[6px_6px_0_#000000]">
        {/* =================================================================
            1. TOP NAVIGATION BAR (SINGLE COMPACT BAR ON MOBILE, FULL GRID ON DESKTOP)
        ================================================================= */}
        <header className="border-b-[2.5px] sm:border-b-[3px] border-[#000000]">
          {/* Mobile Single-Row Compact Bar (< md) */}
          <div className="flex md:hidden items-stretch justify-between bg-[#FFFFFF]">
            <button
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              className="bg-[#FACC15] text-[#000000] border-r-2 border-[#000000] px-2.5 py-2 font-mono text-[11px] font-bold tracking-tight shrink-0 cursor-pointer"
            >
               {profile.brand}
            </button>

            <nav className="flex-1 grid grid-cols-3 divide-x divide-[#000000]/20 font-mono text-[9px] font-bold">
              {[
                { label: "WORKS", id: "works" },
                { label: "EXP", id: "experience" },
                { label: "GITHUB", id: "github-sync" }
              ].map((item) => (
                <button
                  key={item.id}
                  onClick={() => scrollTo(item.id)}
                  className="py-2 text-center hover:bg-[#F4F4F0] active:bg-[#FACC15] cursor-pointer"
                >
                  {item.label}
                </button>
              ))}
            </nav>

            <button
              onClick={() => copyEmail("header-mobile")}
              className="bg-[#000000] active:bg-[#2563EB] text-[#FACC15] border-l-2 border-[#000000] px-2.5 py-2 font-mono text-[10px] font-bold shrink-0 cursor-pointer"
            >
              {copiedSource === "header-mobile" ? "✓ COPIED" : "EMAIL →"}
            </button>
          </div>

          {/* Desktop 12-Col Navigation (md+) */}
          <div className="hidden md:grid grid-cols-12">
            <button
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              className="col-span-3 bg-[#FACC15] hover:bg-[#fde047] text-[#000000] border-r-[3px] border-[#000000] px-4 py-3.5 text-left font-mono text-sm font-bold tracking-tight cursor-pointer transition-colors"
            >
               {profile.brand}
            </button>

            <nav className="col-span-6 bg-[#FFFFFF] flex items-center justify-center gap-7 font-mono text-xs font-bold">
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
              onClick={() => copyEmail("header-desktop")}
              className="col-span-3 bg-[#000000] hover:bg-[#2563EB] text-[#FFFFFF] border-l-[3px] border-[#000000] px-4 py-3.5 font-mono text-sm font-bold tracking-wide cursor-pointer transition-colors"
            >
              {copiedSource === "header-desktop" ? "✓ COPIED" : "LET'S TALK →"}
            </button>
          </div>
        </header>

        {/* =================================================================
            2. HERO — DEDICATED BENTO DOSSIER ON MOBILE (< lg), 2-COL SPLIT ON DESKTOP (lg+)
        ================================================================= */}
        {/* MOBILE COMPACT HERO (< lg) */}
        <section className="lg:hidden border-b-[2.5px] border-[#000000] bg-brutal-grid">
          {/* Compact Top Status Strip */}
          <div className="bg-[#2563EB] border-b-2 border-[#000000] px-2.5 py-1.5 flex items-center justify-between gap-1.5 font-mono text-[9px] font-bold">
            <span className="bg-[#FACC15] text-[#000000] border border-[#000000] px-1.5 py-0.5 truncate">
              ● {profile.status}
            </span>
            <span className="bg-[#FFFFFF] text-[#000000] border border-[#000000] px-1.5 py-0.5 shrink-0">
              ULBI • GPA 3.65
            </span>
          </div>

          {/* Unified Dossier Card: Photo Left + Name/Role Right */}
          <div className="p-3 space-y-2.5">
            <div className="flex items-center gap-3">
              <div className="relative w-[82px] h-[82px] shrink-0">
                <div className="absolute -top-1 -right-1 w-full h-full bg-[#FACC15] border-2 border-[#000000]" />
                <div className="relative w-full h-full border-2 border-[#000000] shadow-[2px_2px_0_#000000] overflow-hidden">
                  <ProfileAvatar src={profile.avatar} alt={profile.name} />
                </div>
              </div>

              <div className="min-w-0 flex-1 space-y-1">
                <span className="inline-block bg-[#000000] text-[#FACC15] font-mono text-[9px] font-bold uppercase px-1.5 py-0.5">
                  {profile.name}
                </span>
                <h1 className="font-display font-extrabold text-xl leading-[0.96] tracking-tight uppercase text-[#000000]">
                  {profile.role}
                </h1>
                <p className="font-mono text-[10px] font-bold text-[#2563EB]">
                  Bandung, ID {wibTime ? `• ${wibTime} WIB` : ""}
                </p>
              </div>
            </div>

            <p className="text-[11px] text-[#333333] leading-snug">
              {profile.bio}
            </p>

            <div className="grid grid-cols-2 gap-2 pt-0.5">
              <button
                onClick={() => scrollTo("works")}
                className="brutal-btn bg-[#FACC15] text-[#000000] font-mono text-[10px] uppercase py-2 px-2 text-center cursor-pointer"
              >
                EXPLORE WORKS ↓
              </button>
              <a
                href={profile.resume}
                download="CV-Muhamad-Haekal-Syukur.pdf"
                className="brutal-btn bg-[#FFFFFF] text-[#000000] font-mono text-[10px] uppercase py-2 px-2 text-center"
              >
                RESUME PDF ↓
              </a>
            </div>
          </div>
        </section>

        {/* DESKTOP 2-COL HERO (lg+) */}
        <section className="hidden lg:grid lg:grid-cols-12 border-b-[3px] border-[#000000]">
          {/* Left: Cobalt Blue Profile Block */}
          <div className="lg:col-span-5 bg-[#2563EB] text-[#000000] p-9 border-r-[3px] border-[#000000] flex flex-col justify-between space-y-6">
            <div className="flex items-center justify-between gap-2 font-mono text-[11px] font-bold">
              <span className="bg-[#FACC15] text-[#000000] border-2 border-[#000000] px-2.5 py-0.5 shadow-[2px_2px_0_#000000]">
                ● {profile.status}
              </span>
              <span className="bg-[#FFFFFF] border-2 border-[#000000] px-2 py-0.5">
                {wibTime ? `${wibTime} WIB` : profile.location}
              </span>
            </div>

            <div className="relative mx-auto w-full max-w-[264px]">
              <div className="absolute -top-2.5 -right-2.5 w-full h-60 bg-[#FACC15] border-2 border-[#000000]" />
              <div className="relative h-60 border-2 border-[#000000] shadow-[4px_4px_0_#000000] overflow-hidden">
                <ProfileAvatar src={profile.avatar} alt={profile.name} />
              </div>
              <div className="relative -mt-6 -ml-2 bg-[#000000] text-[#FFFFFF] border-2 border-[#000000] shadow-[4px_4px_0_#FF4D00] p-3 font-mono text-[11px] leading-relaxed">
                <p className="text-[#FACC15] font-bold">&gt; haekal --profile</p>
                <p>focus: [&apos;Web Apps&apos;, &apos;3D / Three.js&apos;, &apos;APIs&apos;]</p>
                <p>base: &apos;Bandung, Indonesia&apos;</p>
              </div>
            </div>

            <div className="bg-[#FFFFFF] border-2 border-[#000000] px-3.5 py-2 flex items-center justify-between font-mono text-xs font-bold">
              <span>ULBI • D4 INFORMATICS</span>
              <span className="text-[#2563EB]">GPA 3.65</span>
            </div>
          </div>

          {/* Right: 60% Neutral Subtle Grid Canvas */}
          <div className="lg:col-span-7 bg-brutal-grid p-10 flex flex-col justify-between space-y-8">
            <div className="space-y-4">
              <span className="inline-block bg-[#000000] text-[#FACC15] border-2 border-[#000000] shadow-[3px_3px_0_#FF4D00] font-mono text-[11px] font-bold uppercase px-3 py-1">
                {profile.name}
              </span>

              <h1 className="font-display font-extrabold text-5xl leading-[0.98] tracking-tight uppercase text-[#000000]">
                {profile.role}
              </h1>

              <p className="text-base text-[#333333] leading-relaxed max-w-xl pt-1">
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
            3. TECH STACK — FLUSH 4x2 CORE GRID + SLIM ALSO USED MARQUEE
        ================================================================= */}
        <section
          id="stack"
          className="scroll-mt-14 border-b-[2.5px] sm:border-b-[3px] border-[#000000]"
        >
          {/* Row 1: Core Stack (Flush 4x2 Desktop / 2x4 Mobile Bento Grid) */}
          <div className="flex flex-col md:grid md:grid-cols-12 items-stretch border-b-2 sm:border-b-[3px] border-[#000000]">
            <div className="bg-[#FACC15] text-[#000000] border-b-2 md:border-b-0 md:border-r-[3px] border-[#000000] px-3 sm:px-4 py-2 sm:py-4 flex flex-row md:flex-col justify-between items-center md:items-start md:col-span-2">
              <span className="font-mono text-[10px] sm:text-xs font-bold tracking-wider uppercase leading-tight">
                ● CORE STACK
              </span>
              <span className="font-mono text-[9px] sm:text-[10px] font-bold bg-[#000000] text-[#FACC15] px-1.5 py-0.5 leading-tight">
                {coreSkills.length} PRIMARY
              </span>
            </div>

            <div className="md:col-span-10 grid grid-cols-2 md:grid-cols-4 gap-[2px] bg-[#000000]">
              {coreSkills.map((sk) => (
                <div
                  key={sk.name}
                  className="flex items-center gap-2 sm:gap-2.5 bg-[#FFFFFF] hover:bg-[#F4F4F0] px-3 sm:px-4 py-2.5 sm:py-3.5 transition-colors"
                >
                  <SkillLogo logo={sk.logo} name={sk.name} code={sk.code} />
                  <span className="font-mono text-[11px] sm:text-xs font-bold truncate">
                    {sk.name}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Row 2: Also Used (Slim Auto-Sliding Marquee) */}
          <div className="flex md:grid md:grid-cols-12 items-stretch">
            <div className="bg-[#000000] text-[#FACC15] border-r-2 md:border-r-[3px] border-[#000000] px-2.5 sm:px-4 py-2 sm:py-3 flex flex-col justify-center md:justify-between items-start shrink-0 md:col-span-2">
              <span className="font-mono text-[9px] sm:text-[11px] font-bold tracking-wider uppercase leading-tight">
                ALSO USED
              </span>
              <span className="font-mono text-[9px] sm:text-[10px] text-[#FFFFFF] leading-tight">
                {supportingSkills.length} ⇄
              </span>
            </div>

            <div className="flex-1 md:col-span-10 bg-[#F4F4F0] py-2 sm:py-3 overflow-hidden flex items-center min-w-0">
              <div className="skills-marquee-track">
                {[0, 1].map((dup) => (
                  <div key={dup} className="flex items-center gap-2 sm:gap-3 pr-2 sm:pr-3">
                    {supportingSkills.map((sk) => (
                      <div
                        key={`${dup}-${sk.name}`}
                        className="flex items-center gap-1.5 sm:gap-2 border-2 border-[#000000] bg-[#FFFFFF] px-2 sm:px-2.5 py-1 shrink-0"
                      >
                        <SkillLogo logo={sk.logo} name={sk.name} code={sk.code} />
                        <span className="font-mono text-[10px] sm:text-xs font-bold whitespace-nowrap">
                          {sk.name}
                        </span>
                      </div>
                    ))}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* =================================================================
            4. SELECTED WORKS (COMPACT NUMBERED SWITCHER ON MOBILE, SPLIT VIEW ON DESKTOP)
        ================================================================= */}
        <section id="works" className="scroll-mt-14 border-b-[2.5px] sm:border-b-[3px] border-[#000000]">
          <div className="px-3 sm:px-8 py-2 sm:py-5 border-b-2 sm:border-b-[3px] border-[#000000] bg-[#F4F4F0] flex items-center justify-between gap-2">
            <div className="flex sm:block items-baseline gap-2">
              <span className="hidden sm:block font-mono text-[11px] font-bold uppercase text-[#2563EB]">
                CURATED REPOSITORIES
              </span>
              <h2 className="font-display font-extrabold text-base sm:text-3xl uppercase leading-tight">
                SELECTED WORKS
              </h2>
            </div>
            <span className="font-mono text-[10px] sm:text-xs font-bold bg-[#FACC15] border-2 border-[#000000] px-2 sm:px-3 py-0.5 sm:py-1 shrink-0">
              0{selectedIdx + 1} / 0{projects.length}
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12">
            {/* MOBILE: 5-Column Equal Compact Tab Grid (All 5 visible at once, zero horizontal scroll needed) */}
            <div className="grid grid-cols-5 lg:hidden border-b-2 border-[#000000] divide-x-2 divide-[#000000] bg-[#FFFFFF]">
              {projects.map((p, idx) => {
                const active = idx === selectedIdx;
                const shortName = p.title.split(" ")[0];
                return (
                  <button
                    key={p.id}
                    onClick={() => setSelectedIdx(idx)}
                    className={`py-1.5 px-1 text-center transition-colors cursor-pointer ${
                      active ? `${p.accentBg} text-[#000000]` : "bg-[#FFFFFF] hover:bg-[#F4F4F0]"
                    }`}
                  >
                    <span className="font-mono text-[9px] font-bold block leading-none">
                      {p.num}
                    </span>
                    <span className="font-display font-extrabold text-[10px] uppercase block truncate mt-0.5">
                      {shortName}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* DESKTOP: Full Vertical Project Selector (lg+) */}
            <div className="hidden lg:block lg:col-span-4 lg:border-r-[3px] border-[#000000] divide-y-2 divide-[#000000] bg-[#FFFFFF]">
              {projects.map((p, idx) => {
                const active = idx === selectedIdx;
                return (
                  <button
                    key={p.id}
                    onClick={() => setSelectedIdx(idx)}
                    className={`w-full text-left px-5 py-4 flex items-center justify-between gap-2.5 transition-colors cursor-pointer ${
                      active ? `${p.accentBg} text-[#000000]` : "hover:bg-[#F4F4F0]"
                    }`}
                  >
                    <div className="min-w-0">
                      <span className="font-mono text-[10px] font-bold block text-[#333333] truncate">
                        {p.num} — {p.category}
                      </span>
                      <span className="font-display font-extrabold text-lg uppercase block truncate">
                        {p.title}
                      </span>
                    </div>
                    <span className="font-mono text-sm font-bold shrink-0">
                      {active ? "●" : "→"}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Project Detail Stage */}
            <div className="lg:col-span-8 p-3 sm:p-9 bg-[#FFFFFF] flex flex-col justify-between">
              <AnimatePresence mode="wait">
                <motion.article
                  key={activeProject.id}
                  initial={{ opacity: 0, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  transition={{ duration: 0.16 }}
                  className="space-y-2.5 sm:space-y-6"
                >
                  <div
                    className={`brutal-card ${activeProject.accentBg} text-[#000000] p-2.5 sm:p-6 flex items-start justify-between gap-2`}
                  >
                    <div className="space-y-0.5 sm:space-y-1 min-w-0">
                      <span className="font-mono text-[9px] sm:text-[11px] font-bold bg-[#FFFFFF] border border-[#000000] sm:border-2 px-1.5 sm:px-2 py-0.5 inline-block">
                        {activeProject.category} • {activeProject.year}
                      </span>
                      <h3 className="font-display font-extrabold text-lg sm:text-4xl uppercase pt-0.5 leading-tight">
                        {activeProject.title}
                      </h3>
                      <p className="font-mono text-[10px] sm:text-xs font-bold leading-snug">
                        {activeProject.tagline}
                      </p>
                    </div>
                  </div>

                  <ProjectPreviewFrame
                    src={activeProject.preview}
                    title={activeProject.title}
                    liveUrl={activeProject.live}
                  />

                  <p className="text-[11px] sm:text-base text-[#333333] leading-snug sm:leading-relaxed">
                    {activeProject.description}
                  </p>

                  <div className="bg-[#F4F4F0] border-2 border-[#000000] p-2.5 sm:p-4 space-y-1 sm:space-y-2">
                    <p className="font-mono text-[9px] sm:text-[10px] font-bold uppercase tracking-wider text-[#333333]">
                      KEY HIGHLIGHTS
                    </p>
                    <ul className="space-y-1 sm:space-y-1.5 font-mono text-[10px] sm:text-xs text-[#000000]">
                      {activeProject.highlights.map((h, i) => (
                        <li key={i} className="flex items-start gap-1.5 leading-snug">
                          <span className="font-bold text-[#FF4D00]">▸</span>
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="flex flex-col sm:flex-row sm:flex-wrap sm:items-center justify-between gap-2.5 sm:gap-4 pt-0.5 sm:pt-2">
                    <div className="flex flex-wrap gap-1 sm:gap-1.5">
                      {activeProject.tech.map((t) => (
                        <span
                          key={t}
                          className="font-mono text-[9px] sm:text-[11px] font-bold bg-[#F4F4F0] border border-[#000000] sm:border-2 px-1.5 sm:px-2.5 py-0.5"
                        >
                          {t}
                        </span>
                      ))}
                    </div>

                    <div className="grid grid-cols-2 sm:flex gap-2 sm:gap-2.5 w-full sm:w-auto">
                      {activeProject.live && (
                        <a
                          href={activeProject.live}
                          target="_blank"
                          rel="noreferrer"
                          className="brutal-btn text-center bg-[#FACC15] text-[#000000] font-mono text-[10px] sm:text-xs uppercase px-2.5 sm:px-4 py-1.5 sm:py-2"
                        >
                          LIVE SITE ↗
                        </a>
                      )}
                      <a
                        href={activeProject.repo}
                        target="_blank"
                        rel="noreferrer"
                        className={`brutal-btn text-center bg-[#FFFFFF] text-[#000000] font-mono text-[10px] sm:text-xs uppercase px-2.5 sm:px-4 py-1.5 sm:py-2 ${
                          !activeProject.live ? "col-span-2" : ""
                        }`}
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
            5. EXPERIENCE & CREDENTIALS
               - MOBILE (< lg): COMPACT SEGMENTED TABS (EXPERIENCE | EDUCATION & CERTS)
               - DESKTOP (lg+): SIDE-BY-SIDE 7/5 COLUMNS
        ================================================================= */}
        <div id="experience" className="scroll-mt-14">
        {/* MOBILE TABBED EXPERIENCE + CERTS (< lg) */}
        <section className="lg:hidden border-b-[2.5px] border-[#000000]">
          <div className="grid grid-cols-2 border-b-2 border-[#000000] divide-x-2 divide-[#000000] font-mono text-[10px] font-bold">
            <button
              onClick={() => setMobileRecordTab("exp")}
              className={`py-2 px-2 text-center uppercase transition-colors cursor-pointer ${
                mobileRecordTab === "exp"
                  ? "bg-[#2563EB] text-[#FFFFFF]"
                  : "bg-[#F4F4F0] text-[#000000]"
              }`}
            >
              ● EXPERIENCE ({experiences.length})
            </button>
            <button
              onClick={() => setMobileRecordTab("certs")}
              className={`py-2 px-2 text-center uppercase transition-colors cursor-pointer ${
                mobileRecordTab === "certs"
                  ? "bg-[#FACC15] text-[#000000]"
                  : "bg-[#F4F4F0] text-[#000000]"
              }`}
            >
              ◆ CREDENTIALS ({certifications.length + publications.length + 1})
            </button>
          </div>

          {mobileRecordTab === "exp" ? (
            <div className="p-3 bg-[#FFFFFF] space-y-2.5">
              {experiences.map((exp) => (
                <div
                  key={exp.org}
                  className="border-2 border-[#000000] bg-[#F4F4F0] p-2.5 space-y-1"
                >
                  <div className="flex items-center justify-between gap-1.5">
                    <h3 className="font-mono text-[11px] font-bold uppercase truncate">
                      {exp.role}
                    </h3>
                    <span
                      className={`font-mono text-[9px] font-bold px-1.5 py-0.5 border border-[#000000] shrink-0 ${
                        exp.active ? "bg-[#FACC15]" : "bg-[#FFFFFF]"
                      }`}
                    >
                      {exp.badge}
                    </span>
                  </div>
                  <p className="font-mono text-[10px] font-bold text-[#2563EB]">
                    {exp.org}
                  </p>
                  <p className="text-[11px] text-[#333333] leading-snug">
                    {exp.desc}
                  </p>
                </div>
              ))}
            </div>
          ) : (
            <div className="p-3 bg-[#FACC15] space-y-2">
              <div className="border-2 border-[#000000] bg-[#FFFFFF] p-2.5 flex items-center justify-between gap-2">
                <div>
                  <span className="font-mono text-[9px] font-bold text-[#2563EB] block">
                    ULBI BANDUNG
                  </span>
                  <p className="font-display font-extrabold text-xs uppercase">
                    D4 Informatics Engineering
                  </p>
                </div>
                <span className="font-mono text-[10px] font-bold bg-[#F4F4F0] border border-[#000000] px-1.5 py-0.5 shrink-0">
                  GPA 3.65
                </span>
              </div>

              {publications.map((pub) => (
                <a
                  key={pub.isbn}
                  href={pub.url}
                  target="_blank"
                  rel="noreferrer"
                  className="border-2 border-[#000000] bg-[#FFFFFF] active:bg-[#60A5FA] p-2.5 flex items-center justify-between gap-2"
                >
                  <div className="min-w-0">
                    <span className="font-mono text-[9px] font-bold text-[#FF4D00] block">
                      PUBLISHED BOOK • {pub.isbn}
                    </span>
                    <p className="font-display font-extrabold text-xs leading-snug">
                      {pub.title}
                    </p>
                    <p className="font-mono text-[9px] text-[#333333] mt-0.5">
                      {pub.role} • {pub.publisher}
                    </p>
                  </div>
                  <span className="font-mono text-[9px] font-bold bg-[#000000] text-[#FACC15] border border-[#000000] px-1.5 py-1 shrink-0">
                    BOOK ↗
                  </span>
                </a>
              ))}

              {certifications.map((cert) => (
                <a
                  key={cert.title}
                  href={cert.file}
                  target="_blank"
                  rel="noreferrer"
                  className="border-2 border-[#000000] bg-[#F4F4F0] active:bg-[#60A5FA] p-2.5 flex items-center justify-between gap-2"
                >
                  <div className="min-w-0">
                    <span className="font-mono text-[9px] font-bold text-[#333333] block">
                      {cert.issuer}
                    </span>
                    <p className="font-display font-extrabold text-xs">
                      {cert.title}
                    </p>
                    <p className="font-mono text-[9px] text-[#333333] leading-snug mt-0.5">
                      {cert.scope}
                    </p>
                  </div>
                  <span className="font-mono text-[9px] font-bold bg-[#FFFFFF] border border-[#000000] px-1.5 py-1 shrink-0">
                    PDF ↗
                  </span>
                </a>
              ))}
            </div>
          )}
        </section>

        {/* DESKTOP SIDE-BY-SIDE EXPERIENCE & CREDENTIALS (lg+) */}
        <section className="hidden lg:grid lg:grid-cols-12 border-b-[3px] border-[#000000]">
          {/* Left 7 Cols: Neutral White Experience Timeline */}
          <div className="lg:col-span-7 p-9 border-r-[3px] border-[#000000] bg-[#FFFFFF] space-y-6">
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
                    <h3 className="font-mono text-sm font-bold uppercase">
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
                  <p className="text-sm text-[#333333] leading-relaxed">
                    {exp.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Right 5 Cols: Bold Gold Certifications Column */}
          <aside
            id="credentials"
            className="lg:col-span-5 bg-[#FACC15] text-[#000000] p-9 flex flex-col justify-between space-y-6"
          >
            <div className="space-y-4">
              <div>
                <span className="font-mono text-[11px] font-bold uppercase">
                  EDUCATION • PUBLICATION • CERTS
                </span>
                <h2 className="font-display font-extrabold text-2xl uppercase">
                  CREDENTIALS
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

              {publications.map((pub) => (
                <a
                  key={pub.isbn}
                  href={pub.url}
                  target="_blank"
                  rel="noreferrer"
                  className="brutal-card-sm block bg-[#FFFFFF] hover:bg-[#60A5FA] p-4 transition-colors group"
                >
                  <div className="flex items-center justify-between font-mono text-[10px] font-bold">
                    <span className="text-[#FF4D00] group-hover:text-[#000000]">
                      PUBLISHED BOOK • {pub.isbn}
                    </span>
                    <span>VIEW BOOK ↗</span>
                  </div>
                  <p className="font-display font-extrabold text-base mt-1 leading-snug">
                    {pub.title}
                  </p>
                  <p className="font-mono text-[11px] text-[#333333] mt-0.5">
                    {pub.role} • {pub.publisher}
                  </p>
                </a>
              ))}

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
        </div>

        {/* =================================================================
            6. REAL-TIME GITHUB ACTIVITY (SIGNAL ORANGE + WHITE MATRIX)
        ================================================================= */}
        <div id="github-sync" className="scroll-mt-14">
          <GitHubContributionGraph username="Haekalss" />
        </div>

        {/* =================================================================
            7. PITCH BLACK FOOTER CTA BANNER
        ================================================================= */}
        <section className="bg-brutal-grid-purple text-[#FFFFFF] p-3 sm:p-9 border-b-[2.5px] sm:border-b-[3px] border-[#000000] flex flex-col md:flex-row items-start md:items-center justify-between gap-2.5 sm:gap-5">
          <div className="space-y-0.5 sm:space-y-1">
            <p className="font-mono text-[9px] sm:text-xs font-bold text-[#FACC15] uppercase">
              DIRECT CONTACT
            </p>
            <h2 className="font-display font-extrabold text-sm sm:text-3xl uppercase leading-snug">
              LET&apos;S BUILD SOMETHING AMAZING TOGETHER.
            </h2>
          </div>

          <div className="grid grid-cols-2 sm:flex sm:flex-wrap gap-2 sm:gap-3 w-full md:w-auto shrink-0">
            <button
              onClick={() => copyEmail("contact")}
              className="brutal-btn bg-[#FACC15] text-[#000000] font-mono text-[10px] sm:text-xs uppercase px-2.5 sm:px-5 py-2 sm:py-3 text-center cursor-pointer col-span-2 sm:col-span-1"
            >
              {copiedSource === "contact" ? (
                "✓ COPIED!"
              ) : (
                <>
                  <span className="sm:hidden">COPY EMAIL</span>
                  <span className="hidden sm:inline">COPY {profile.email}</span>
                </>
              )}
            </button>
            <a
              href={`mailto:${profile.email}`}
              className="brutal-btn bg-[#FFFFFF] text-[#000000] font-mono text-[10px] sm:text-xs uppercase px-2.5 sm:px-4 py-2 sm:py-3 text-center"
            >
              SEND MAIL ↗
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noreferrer"
              className="brutal-btn bg-[#60A5FA] text-[#000000] font-mono text-[10px] sm:text-xs uppercase px-2.5 sm:px-4 py-2 sm:py-3 text-center"
            >
              LINKEDIN ↗
            </a>
          </div>
        </section>

        {/* =================================================================
            8. FOOTER BAR
        ================================================================= */}
        <footer className="grid grid-cols-12 items-center bg-[#FFFFFF]">
          <div className="col-span-5 sm:col-span-4 bg-[#FACC15] border-r-2 sm:border-r-[3px] border-[#000000] px-2.5 sm:px-4 py-2 sm:py-3 font-mono text-[10px] sm:text-xs font-bold truncate">
             {profile.brand}
          </div>

          <div className="hidden sm:block sm:col-span-4 text-center font-mono text-[11px] text-[#333333]">
            © {new Date().getFullYear()} {profile.name}
          </div>

          <div className="col-span-7 sm:col-span-4 sm:border-l-[3px] border-[#000000] px-2.5 sm:px-4 py-1.5 sm:py-2 flex justify-end">
            <a
              href={profile.github}
              target="_blank"
              rel="noreferrer"
              className="brutal-btn bg-[#F4F4F0] hover:bg-[#60A5FA] px-2 sm:px-3 py-1 font-mono text-[10px] sm:text-xs"
            >
              GitHub {profile.handle} ↗
            </a>
          </div>
        </footer>
      </div>
    </div>
  );
}
