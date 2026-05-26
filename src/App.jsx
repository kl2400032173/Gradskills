import { useState, useEffect, useRef } from "react";

// ─── CONSTANTS ──────────────────────────────────────────────────────────────
const COLORS = {
  bg: "#0A0A0F",
  bgCard: "#111118",
  bgGlass: "rgba(255,255,255,0.04)",
  border: "rgba(255,255,255,0.08)",
  borderHover: "rgba(139,92,246,0.4)",
  purple: "#8B5CF6",
  purpleLight: "#A78BFA",
  purpleDark: "#6D28D9",
  purpleGlow: "rgba(139,92,246,0.15)",
  text: "#F1F0FB",
  textMuted: "#9B99B5",
  textDim: "#5C5A7A",
  green: "#10B981",
  amber: "#F59E0B",
  red: "#EF4444",
  blue: "#3B82F6",
  cyan: "#06B6D4",
};

const FONTS = `
  @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;500;600;700;800&family=DM+Sans:wght@300;400;500;600&display=swap');
`;

// ─── GLOBAL STYLES ──────────────────────────────────────────────────────────
const GlobalStyles = () => (
  <style>{`
    ${FONTS}
    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
    body { background: ${COLORS.bg}; color: ${COLORS.text}; font-family: 'DM Sans', sans-serif; }
    ::-webkit-scrollbar { width: 4px; }
    ::-webkit-scrollbar-track { background: ${COLORS.bg}; }
    ::-webkit-scrollbar-thumb { background: ${COLORS.purpleDark}; border-radius: 2px; }
    
    .syne { font-family: 'Syne', sans-serif; }
    
    .glass {
      background: ${COLORS.bgGlass};
      border: 1px solid ${COLORS.border};
      backdrop-filter: blur(12px);
    }
    .glass-card {
      background: ${COLORS.bgCard};
      border: 1px solid ${COLORS.border};
      border-radius: 16px;
      transition: border-color 0.2s, transform 0.2s;
    }
    .glass-card:hover { border-color: ${COLORS.borderHover}; }
    
    .btn-primary {
      background: linear-gradient(135deg, ${COLORS.purple}, ${COLORS.purpleDark});
      color: white;
      border: none;
      padding: 10px 20px;
      border-radius: 10px;
      font-family: 'DM Sans', sans-serif;
      font-weight: 500;
      font-size: 14px;
      cursor: pointer;
      transition: opacity 0.2s, transform 0.1s;
    }
    .btn-primary:hover { opacity: 0.9; transform: translateY(-1px); }
    .btn-primary:active { transform: scale(0.98); }
    
    .btn-ghost {
      background: transparent;
      color: ${COLORS.textMuted};
      border: 1px solid ${COLORS.border};
      padding: 10px 20px;
      border-radius: 10px;
      font-family: 'DM Sans', sans-serif;
      font-weight: 500;
      font-size: 14px;
      cursor: pointer;
      transition: all 0.2s;
    }
    .btn-ghost:hover { border-color: ${COLORS.purple}; color: ${COLORS.text}; }
    
    .input-field {
      background: rgba(255,255,255,0.04);
      border: 1px solid ${COLORS.border};
      border-radius: 10px;
      padding: 12px 16px;
      color: ${COLORS.text};
      font-family: 'DM Sans', sans-serif;
      font-size: 14px;
      width: 100%;
      outline: none;
      transition: border-color 0.2s;
    }
    .input-field:focus { border-color: ${COLORS.purple}; }
    .input-field::placeholder { color: ${COLORS.textDim}; }
    
    .progress-bar {
      background: rgba(255,255,255,0.08);
      border-radius: 100px;
      height: 6px;
      overflow: hidden;
    }
    .progress-fill {
      background: linear-gradient(90deg, ${COLORS.purple}, ${COLORS.cyan});
      height: 100%;
      border-radius: 100px;
      transition: width 0.8s ease;
    }
    
    .badge {
      display: inline-flex;
      align-items: center;
      gap: 4px;
      padding: 3px 10px;
      border-radius: 100px;
      font-size: 11px;
      font-weight: 500;
    }
    .badge-purple { background: rgba(139,92,246,0.15); color: ${COLORS.purpleLight}; }
    .badge-green { background: rgba(16,185,129,0.15); color: ${COLORS.green}; }
    .badge-amber { background: rgba(245,158,11,0.15); color: ${COLORS.amber}; }
    .badge-red { background: rgba(239,68,68,0.15); color: ${COLORS.red}; }
    .badge-blue { background: rgba(59,130,246,0.15); color: ${COLORS.blue}; }
    
    .sidebar-link {
      display: flex;
      align-items: center;
      gap: 12px;
      padding: 10px 14px;
      border-radius: 10px;
      color: ${COLORS.textMuted};
      cursor: pointer;
      transition: all 0.18s;
      font-size: 14px;
      font-weight: 400;
      text-decoration: none;
    }
    .sidebar-link:hover { background: rgba(139,92,246,0.08); color: ${COLORS.text}; }
    .sidebar-link.active {
      background: rgba(139,92,246,0.15);
      color: ${COLORS.purpleLight};
      font-weight: 500;
    }
    
    @keyframes fadeIn { from { opacity:0; transform: translateY(8px); } to { opacity:1; transform: translateY(0); } }
    @keyframes pulse { 0%,100%{opacity:1} 50%{opacity:0.5} }
    @keyframes shimmer { 0%{background-position:200% 0} 100%{background-position:-200% 0} }
    @keyframes float { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-8px)} }
    @keyframes glow { 0%,100%{box-shadow:0 0 20px rgba(139,92,246,0.2)} 50%{box-shadow:0 0 40px rgba(139,92,246,0.4)} }
    
    .animate-in { animation: fadeIn 0.4s ease both; }
    .animate-float { animation: float 3s ease-in-out infinite; }
    .animate-glow { animation: glow 2s ease-in-out infinite; }
    
    .stat-card {
      background: ${COLORS.bgCard};
      border: 1px solid ${COLORS.border};
      border-radius: 16px;
      padding: 20px;
      transition: all 0.2s;
    }
    .stat-card:hover { border-color: ${COLORS.borderHover}; transform: translateY(-2px); }
    
    .tab-btn {
      padding: 8px 18px;
      border-radius: 8px;
      border: 1px solid transparent;
      background: transparent;
      color: ${COLORS.textMuted};
      font-family: 'DM Sans', sans-serif;
      font-size: 13px;
      cursor: pointer;
      transition: all 0.2s;
    }
    .tab-btn.active {
      background: rgba(139,92,246,0.12);
      border-color: rgba(139,92,246,0.3);
      color: ${COLORS.purpleLight};
    }
    .tab-btn:hover:not(.active) { color: ${COLORS.text}; }
    
    .ai-chat-bubble {
      padding: 12px 16px;
      border-radius: 12px;
      font-size: 14px;
      line-height: 1.6;
      max-width: 85%;
      animation: fadeIn 0.3s ease;
    }
    .ai-chat-bubble.assistant {
      background: rgba(139,92,246,0.12);
      border: 1px solid rgba(139,92,246,0.2);
      color: ${COLORS.text};
      border-radius: 4px 12px 12px 12px;
    }
    .ai-chat-bubble.user {
      background: rgba(255,255,255,0.06);
      border: 1px solid ${COLORS.border};
      color: ${COLORS.text};
      border-radius: 12px 4px 12px 12px;
      margin-left: auto;
    }
    
    .course-card {
      background: ${COLORS.bgCard};
      border: 1px solid ${COLORS.border};
      border-radius: 16px;
      overflow: hidden;
      transition: all 0.25s;
      cursor: pointer;
    }
    .course-card:hover { border-color: ${COLORS.borderHover}; transform: translateY(-4px); box-shadow: 0 20px 40px rgba(0,0,0,0.4); }
    
    .notification-item {
      display: flex;
      align-items: flex-start;
      gap: 12px;
      padding: 14px;
      border-radius: 10px;
      transition: background 0.15s;
    }
    .notification-item:hover { background: rgba(255,255,255,0.03); }
    .notification-dot { width:8px; height:8px; border-radius:50%; flex-shrink:0; margin-top:5px; }
    
    .leaderboard-row {
      display: flex;
      align-items: center;
      gap: 14px;
      padding: 12px 16px;
      border-radius: 10px;
      transition: background 0.15s;
    }
    .leaderboard-row:hover { background: rgba(255,255,255,0.03); }
    
    select.input-field option { background: #1a1a28; }
    
    .divider { border: none; border-top: 1px solid ${COLORS.border}; }
    
    .gradient-text {
      background: linear-gradient(135deg, ${COLORS.purpleLight}, ${COLORS.cyan});
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-clip: text;
    }
  `}</style>
);

// ─── ICONS (inline SVG) ──────────────────────────────────────────────────────
const Icon = ({ name, size = 18, color = "currentColor", style = {} }) => {
  const icons = {
    home: <path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z"/>,
    book: <><path d="M4 19.5A2.5 2.5 0 016.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 014 19.5v-15A2.5 2.5 0 016.5 2z"/></>,
    users: <><path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 00-3-3.87"/><path d="M16 3.13a4 4 0 010 7.75"/></>,
    chart: <><line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/></>,
    star: <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>,
    bell: <><path d="M18 8A6 6 0 006 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 01-3.46 0"/></>,
    cpu: <><rect x="4" y="4" width="16" height="16" rx="2"/><rect x="9" y="9" width="6" height="6"/><line x1="9" y1="1" x2="9" y2="4"/><line x1="15" y1="1" x2="15" y2="4"/><line x1="9" y1="20" x2="9" y2="23"/><line x1="15" y1="20" x2="15" y2="23"/><line x1="20" y1="9" x2="23" y2="9"/><line x1="20" y1="14" x2="23" y2="14"/><line x1="1" y1="9" x2="4" y2="9"/><line x1="1" y1="14" x2="4" y2="14"/></>,
    upload: <><polyline points="16 16 12 12 8 16"/><line x1="12" y1="12" x2="12" y2="21"/><path d="M20.39 18.39A5 5 0 0018 9h-1.26A8 8 0 103 16.3"/></>,
    award: <><circle cx="12" cy="8" r="7"/><polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88"/></>,
    menu: <><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="18" x2="21" y2="18"/></>,
    x: <><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></>,
    send: <><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></>,
    plus: <><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></>,
    check: <polyline points="20 6 9 17 4 12"/>,
    clock: <><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></>,
    play: <polygon points="5 3 19 12 5 21 5 3"/>,
    download: <><polyline points="8 17 12 21 16 17"/><line x1="12" y1="12" x2="12" y2="21"/><path d="M20.88 18.09A5 5 0 0018 9h-1.26A8 8 0 103 16.3"/></>,
    edit: <><path d="M11 4H4a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 013 3L12 15l-4 1 1-4 9.5-9.5z"/></>,
    trash: <><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 01-2 2H7a2 2 0 01-2-2V6m3 0V4a1 1 0 011-1h4a1 1 0 011 1v2"/></>,
    settings: <><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 00.33 1.82l.06.06a2 2 0 010 2.83 2 2 0 01-2.83 0l-.06-.06a1.65 1.65 0 00-1.82-.33 1.65 1.65 0 00-1 1.51V21a2 2 0 01-2 2 2 2 0 01-2-2v-.09A1.65 1.65 0 009 19.4a1.65 1.65 0 00-1.82.33l-.06.06a2 2 0 01-2.83 0 2 2 0 010-2.83l.06-.06A1.65 1.65 0 004.68 15a1.65 1.65 0 00-1.51-1H3a2 2 0 01-2-2 2 2 0 012-2h.09A1.65 1.65 0 004.6 9a1.65 1.65 0 00-.33-1.82l-.06-.06a2 2 0 010-2.83 2 2 0 012.83 0l.06.06A1.65 1.65 0 009 4.68a1.65 1.65 0 001-1.51V3a2 2 0 012-2 2 2 0 012 2v.09a1.65 1.65 0 001 1.51 1.65 1.65 0 001.82-.33l.06-.06a2 2 0 012.83 0 2 2 0 010 2.83l-.06.06A1.65 1.65 0 0019.4 9a1.65 1.65 0 001.51 1H21a2 2 0 012 2 2 2 0 01-2 2h-.09a1.65 1.65 0 00-1.51 1z"/></>,
    logout: <><path d="M9 21H5a2 2 0 01-2-2V5a2 2 0 012-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/></>,
    sparkles: <><path d="M12 2l1.5 4.5L18 8l-4.5 1.5L12 14l-1.5-4.5L6 8l4.5-1.5z"/><path d="M19 15l1 3 3 1-3 1-1 3-1-3-3-1 3-1z"/><path d="M3 15l1 3 3 1-3 1-1 3-1-3-3-1 3-1z"/></>,
    zap: <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>,
    trending: <><polyline points="23 6 13.5 15.5 8.5 10.5 1 18"/><polyline points="17 6 23 6 23 12"/></>,
    shield: <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>,
    globe: <><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 014 10 15.3 15.3 0 01-4 10 15.3 15.3 0 01-4-10 15.3 15.3 0 014-10z"/></>,
    layers: <><polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/></>,
    target: <><circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/></>,
    briefcase: <><rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 21V5a2 2 0 00-2-2h-4a2 2 0 00-2 2v16"/></>,
    file: <><path d="M13 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V9z"/><polyline points="13 2 13 9 20 9"/></>,
    video: <><polygon points="23 7 16 12 23 17 23 7"/><rect x="1" y="5" width="15" height="14" rx="2"/></>,
    chevronRight: <polyline points="9 18 15 12 9 6"/>,
    chevronDown: <polyline points="6 9 12 15 18 9"/>,
    arrowRight: <><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></>,
    info: <><circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></>,
    mail: <><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></>,
    activity: <polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/>,
    creditCard: <><rect x="1" y="4" width="22" height="16" rx="2"/><line x1="1" y1="10" x2="23" y2="10"/></>,
    messageSquare: <><path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z"/></>,
    alertCircle: <><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></>,
    user: <><path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2"/><circle cx="12" cy="7" r="4"/></>,
    eye: <><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></>,
    lock: <><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0110 0v4"/></>,
    refresh: <><polyline points="23 4 23 10 17 10"/><polyline points="1 20 1 14 7 14"/><path d="M3.51 9a9 9 0 0114.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0020.49 15"/></>,
    percent: <><line x1="19" y1="5" x2="5" y2="19"/><circle cx="6.5" cy="6.5" r="2.5"/><circle cx="17.5" cy="17.5" r="2.5"/></>,
  };
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: 0, ...style }}>
      {icons[name] || null}
    </svg>
  );
};

// ─── AVATAR ──────────────────────────────────────────────────────────────────
const Avatar = ({ name, size = 36, color = COLORS.purple }) => {
  const initials = name?.split(" ").map(w => w[0]).slice(0, 2).join("").toUpperCase() || "?";
  return (
    <div style={{ width: size, height: size, borderRadius: "50%", background: `${color}22`, border: `1.5px solid ${color}44`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: size * 0.33, fontWeight: 600, color, flexShrink: 0, fontFamily: "'Syne',sans-serif" }}>
      {initials}
    </div>
  );
};

// ─── SPARKLINE CHART ─────────────────────────────────────────────────────────
const Sparkline = ({ data, color = COLORS.purple, width = 80, height = 32 }) => {
  if (!data?.length) return null;
  const max = Math.max(...data), min = Math.min(...data);
  const range = max - min || 1;
  const pts = data.map((v, i) => `${(i / (data.length - 1)) * width},${height - ((v - min) / range) * (height - 4) - 2}`).join(" ");
  return (
    <svg width={width} height={height}>
      <polyline points={pts} fill="none" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
};

// ─── MINI DONUT ──────────────────────────────────────────────────────────────
const Donut = ({ pct, color = COLORS.purple, size = 56 }) => {
  const r = 22, c = size / 2, circ = 2 * Math.PI * r;
  return (
    <svg width={size} height={size}>
      <circle cx={c} cy={c} r={r} fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="5" />
      <circle cx={c} cy={c} r={r} fill="none" stroke={color} strokeWidth="5"
        strokeDasharray={circ} strokeDashoffset={circ * (1 - pct / 100)}
        strokeLinecap="round" transform={`rotate(-90 ${c} ${c})`} />
      <text x={c} y={c + 4} textAnchor="middle" fill={color} fontSize="11" fontWeight="600" fontFamily="'DM Sans',sans-serif">{pct}%</text>
    </svg>
  );
};

// ─── COURSE THUMBNAIL ────────────────────────────────────────────────────────
const CourseThumbnail = ({ title, color1 = "#6D28D9", color2 = "#06B6D4", icon = "layers" }) => (
  <div style={{ height: 120, background: `linear-gradient(135deg, ${color1}44, ${color2}33)`, borderBottom: `1px solid ${COLORS.border}`, display: "flex", alignItems: "center", justifyContent: "center", position: "relative", overflow: "hidden" }}>
    <div style={{ position: "absolute", top: -20, right: -20, width: 100, height: 100, borderRadius: "50%", background: `${color2}15` }} />
    <div style={{ position: "absolute", bottom: -30, left: -10, width: 80, height: 80, borderRadius: "50%", background: `${color1}15` }} />
    <Icon name={icon} size={40} color={color2} />
  </div>
);

// ─── LANDING PAGE ────────────────────────────────────────────────────────────
const LandingPage = ({ onNavigate }) => {
  const [activeTestimonial, setActiveTestimonial] = useState(0);
  const testimonials = [
    { name: "Priya Sharma", role: "Final Year CS Student", text: "GradSkills completely transformed how I learn. The AI study assistant explained concepts I'd struggled with for months in minutes.", avatar: "PS" },
    { name: "Rahul Mehta", role: "Software Engineer", text: "The AI quiz generator is a game changer. I used it to prep for my certification and aced it on the first attempt.", avatar: "RM" },
    { name: "Ananya Patel", role: "Data Science Student", text: "The course recommendations are eerily accurate. It's like having a personal learning advisor available 24/7.", avatar: "AP" },
  ];
  const features = [
    { icon: "cpu", title: "AI Study Assistant", desc: "Ask doubts, get instant explanations, and generate summaries with our Gemini-powered AI.", color: COLORS.purple },
    { icon: "zap", title: "Smart Quiz Gen", desc: "Automatically generate quizzes from your notes or any course material in seconds.", color: COLORS.cyan },
    { icon: "target", title: "Personalized Paths", desc: "AI-driven course recommendations tailored to your learning style and career goals.", color: COLORS.green },
    { icon: "shield", title: "Secure & Scalable", desc: "Enterprise-grade JWT security with role-based access for students, faculty, and admins.", color: COLORS.amber },
    { icon: "layers", title: "Rich Course Builder", desc: "Upload videos, PDFs, and assignments. Faculty can build comprehensive courses with ease.", color: COLORS.blue },
    { icon: "activity", title: "Real-time Analytics", desc: "Track progress, attendance, and performance with beautiful dashboard visualizations.", color: "#E879F9" },
  ];
  const stats = [{ v: "12K+", l: "Active Students" }, { v: "850+", l: "Courses" }, { v: "98%", l: "Satisfaction" }, { v: "4.9★", l: "Rating" }];
  const plans = [
    { name: "Starter", price: "Free", desc: "For individual learners", features: ["5 courses/month", "AI Assistant (10 queries/day)", "Basic analytics", "Certificate generation"], cta: "Get Started" },
    { name: "Pro", price: "₹499", desc: "For serious learners", features: ["Unlimited courses", "AI Assistant (unlimited)", "Advanced analytics", "Priority support", "Offline downloads"], cta: "Start Pro", popular: true },
    { name: "Institution", price: "Custom", desc: "For colleges & institutes", features: ["Everything in Pro", "Custom branding", "Bulk user management", "Dedicated account manager", "API access"], cta: "Contact Sales" },
  ];

  return (
    <div style={{ minHeight: "100vh", background: COLORS.bg }}>
      {/* NAV */}
      <nav style={{ position: "sticky", top: 0, zIndex: 100, borderBottom: `1px solid ${COLORS.border}`, backdropFilter: "blur(20px)", background: "rgba(10,10,15,0.8)", padding: "0 5%" }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", height: 64, maxWidth: 1200, margin: "0 auto" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <div style={{ width: 32, height: 32, borderRadius: 8, background: `linear-gradient(135deg, ${COLORS.purple}, ${COLORS.cyan})`, display: "flex", alignItems: "center", justifyContent: "center" }}>
              <Icon name="layers" size={16} color="white" />
            </div>
            <span className="syne" style={{ fontWeight: 700, fontSize: 18, letterSpacing: -0.5 }}>GradSkills</span>
          </div>
          <div style={{ display: "flex", gap: 8 }}>
            <button className="btn-ghost" onClick={() => onNavigate("login")} style={{ padding: "8px 18px" }}>Login</button>
            <button className="btn-primary" onClick={() => onNavigate("register")} style={{ padding: "8px 18px" }}>Get Started</button>
          </div>
        </div>
      </nav>

      {/* HERO */}
      <section style={{ maxWidth: 1200, margin: "0 auto", padding: "80px 5% 60px", textAlign: "center" }}>
        <div className="badge badge-purple" style={{ marginBottom: 24, display: "inline-flex" }}>
          <Icon name="sparkles" size={12} color={COLORS.purpleLight} />
          AI-Powered Learning Platform
        </div>
        <h1 className="syne" style={{ fontSize: "clamp(36px,6vw,72px)", fontWeight: 800, lineHeight: 1.1, letterSpacing: -2, marginBottom: 24 }}>
          Learn Smarter,<br />
          <span className="gradient-text">Not Harder</span>
        </h1>
        <p style={{ fontSize: 18, color: COLORS.textMuted, maxWidth: 520, margin: "0 auto 40px", lineHeight: 1.7 }}>
          GradSkills combines AI-powered tutoring with world-class course content to supercharge your learning journey.
        </p>
        <div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
          <button className="btn-primary animate-glow" onClick={() => onNavigate("register")} style={{ padding: "14px 32px", fontSize: 16 }}>
            Start Learning Free →
          </button>
          <button className="btn-ghost" onClick={() => onNavigate("login")} style={{ padding: "14px 32px", fontSize: 16 }}>
            Watch Demo
          </button>
        </div>
        {/* Mock Dashboard Preview */}
        <div style={{ marginTop: 60, borderRadius: 20, border: `1px solid ${COLORS.border}`, overflow: "hidden", maxWidth: 800, marginLeft: "auto", marginRight: "auto", boxShadow: `0 40px 80px rgba(0,0,0,0.6)` }}>
          <div style={{ background: COLORS.bgCard, padding: "12px 20px", borderBottom: `1px solid ${COLORS.border}`, display: "flex", gap: 6 }}>
            {["#EF4444","#F59E0B","#10B981"].map(c => <div key={c} style={{ width: 10, height: 10, borderRadius: "50%", background: c }} />)}
          </div>
          <div style={{ background: COLORS.bgCard, padding: 24, display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 16 }}>
            {[["Courses", "12", COLORS.purple, "book"], ["Progress", "78%", COLORS.cyan, "trending"], ["Streak", "14d", COLORS.amber, "zap"], ["Rank", "#23", COLORS.green, "award"]].map(([l, v, c, ic]) => (
              <div key={l} style={{ background: `${c}11`, border: `1px solid ${c}22`, borderRadius: 12, padding: "16px 14px", textAlign: "left" }}>
                <Icon name={ic} size={18} color={c} />
                <div style={{ fontSize: 22, fontWeight: 700, color: c, fontFamily: "'Syne',sans-serif", marginTop: 8 }}>{v}</div>
                <div style={{ fontSize: 12, color: COLORS.textMuted, marginTop: 2 }}>{l}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* STATS */}
      <section style={{ background: `${COLORS.purple}08`, borderTop: `1px solid ${COLORS.border}`, borderBottom: `1px solid ${COLORS.border}`, padding: "48px 5%" }}>
        <div style={{ maxWidth: 900, margin: "0 auto", display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 32, textAlign: "center" }}>
          {stats.map(({ v, l }) => (
            <div key={l}>
              <div className="syne" style={{ fontSize: 40, fontWeight: 800, color: COLORS.purpleLight }}>{v}</div>
              <div style={{ color: COLORS.textMuted, fontSize: 14, marginTop: 4 }}>{l}</div>
            </div>
          ))}
        </div>
      </section>

      {/* FEATURES */}
      <section style={{ maxWidth: 1200, margin: "0 auto", padding: "80px 5%" }}>
        <div style={{ textAlign: "center", marginBottom: 56 }}>
          <div className="badge badge-purple" style={{ marginBottom: 16, display: "inline-flex" }}>Features</div>
          <h2 className="syne" style={{ fontSize: 40, fontWeight: 800, letterSpacing: -1 }}>Everything you need to excel</h2>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(300px,1fr))", gap: 20 }}>
          {features.map(({ icon, title, desc, color }) => (
            <div key={title} className="glass-card" style={{ padding: 28 }}>
              <div style={{ width: 44, height: 44, borderRadius: 12, background: `${color}18`, display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 18 }}>
                <Icon name={icon} size={22} color={color} />
              </div>
              <h3 className="syne" style={{ fontSize: 18, fontWeight: 700, marginBottom: 10 }}>{title}</h3>
              <p style={{ color: COLORS.textMuted, fontSize: 14, lineHeight: 1.7 }}>{desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section style={{ maxWidth: 900, margin: "0 auto", padding: "0 5% 80px", textAlign: "center" }}>
        <h2 className="syne" style={{ fontSize: 36, fontWeight: 800, marginBottom: 48, letterSpacing: -1 }}>Loved by learners</h2>
        <div className="glass-card" style={{ padding: 40, position: "relative" }}>
          <div style={{ fontSize: 60, color: COLORS.purple, fontFamily: "Georgia, serif", position: "absolute", top: 20, left: 30, lineHeight: 1, opacity: 0.4 }}>"</div>
          <p style={{ fontSize: 18, lineHeight: 1.8, color: COLORS.text, marginBottom: 24 }}>{testimonials[activeTestimonial].text}</p>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 12 }}>
            <Avatar name={testimonials[activeTestimonial].name} />
            <div style={{ textAlign: "left" }}>
              <div style={{ fontWeight: 600, fontSize: 15 }}>{testimonials[activeTestimonial].name}</div>
              <div style={{ fontSize: 13, color: COLORS.textMuted }}>{testimonials[activeTestimonial].role}</div>
            </div>
          </div>
          <div style={{ display: "flex", gap: 8, justifyContent: "center", marginTop: 24 }}>
            {testimonials.map((_, i) => (
              <button key={i} onClick={() => setActiveTestimonial(i)}
                style={{ width: i === activeTestimonial ? 24 : 8, height: 8, borderRadius: 4, background: i === activeTestimonial ? COLORS.purple : COLORS.border, border: "none", cursor: "pointer", transition: "all 0.2s" }} />
            ))}
          </div>
        </div>
      </section>

      {/* PRICING */}
      <section style={{ maxWidth: 1200, margin: "0 auto", padding: "0 5% 80px" }}>
        <div style={{ textAlign: "center", marginBottom: 56 }}>
          <h2 className="syne" style={{ fontSize: 36, fontWeight: 800, letterSpacing: -1 }}>Simple, transparent pricing</h2>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(260px,1fr))", gap: 20 }}>
          {plans.map(({ name, price, desc, features: fs, cta, popular }) => (
            <div key={name} style={{ background: COLORS.bgCard, border: `1px solid ${popular ? COLORS.purple : COLORS.border}`, borderRadius: 20, padding: 32, position: "relative", transform: popular ? "scale(1.03)" : "none", boxShadow: popular ? `0 0 40px ${COLORS.purpleGlow}` : "none" }}>
              {popular && <div className="badge badge-purple" style={{ position: "absolute", top: -12, left: "50%", transform: "translateX(-50%)", whiteSpace: "nowrap" }}>Most Popular</div>}
              <div className="syne" style={{ fontSize: 20, fontWeight: 700, marginBottom: 4 }}>{name}</div>
              <div style={{ color: COLORS.textMuted, fontSize: 13, marginBottom: 20 }}>{desc}</div>
              <div style={{ display: "flex", alignItems: "baseline", gap: 4, marginBottom: 24 }}>
                <span className="syne" style={{ fontSize: 36, fontWeight: 800, color: popular ? COLORS.purpleLight : COLORS.text }}>{price}</span>
                {price !== "Free" && price !== "Custom" && <span style={{ color: COLORS.textMuted, fontSize: 13 }}>/month</span>}
              </div>
              <ul style={{ listStyle: "none", marginBottom: 28 }}>
                {fs.map(f => (
                  <li key={f} style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 12, fontSize: 14, color: COLORS.textMuted }}>
                    <Icon name="check" size={14} color={COLORS.green} /> {f}
                  </li>
                ))}
              </ul>
              <button className={popular ? "btn-primary" : "btn-ghost"} style={{ width: "100%", padding: "12px" }} onClick={() => onNavigate("register")}>{cta}</button>
            </div>
          ))}
        </div>
      </section>

      {/* FOOTER */}
      <footer style={{ borderTop: `1px solid ${COLORS.border}`, padding: "40px 5%", textAlign: "center" }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 8, marginBottom: 16 }}>
          <div style={{ width: 28, height: 28, borderRadius: 7, background: `linear-gradient(135deg, ${COLORS.purple}, ${COLORS.cyan})`, display: "flex", alignItems: "center", justifyContent: "center" }}>
            <Icon name="layers" size={14} color="white" />
          </div>
          <span className="syne" style={{ fontWeight: 700, fontSize: 16 }}>GradSkills LMS</span>
        </div>
        <p style={{ color: COLORS.textDim, fontSize: 13 }}>© 2025 GradSkills. Built for hackathon with ❤️ using React + Spring Boot + Gemini AI.</p>
      </footer>
    </div>
  );
};

// ─── AUTH PAGES ──────────────────────────────────────────────────────────────
const AuthPage = ({ mode, onNavigate, onLogin }) => {
  const [form, setForm] = useState({ email: "", password: "", name: "", role: "student" });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async () => {
    if (!form.email || !form.password) { setError("Please fill in all fields"); return; }
    setLoading(true); setError("");
    await new Promise(r => setTimeout(r, 1000));
    setLoading(false);
    onLogin({ name: form.name || form.email.split("@")[0], email: form.email, role: form.role });
  };

  return (
    <div style={{ minHeight: "100vh", background: COLORS.bg, display: "flex", alignItems: "center", justifyContent: "center", padding: 24, position: "relative" }}>
      <div style={{ position: "absolute", top: "20%", left: "10%", width: 300, height: 300, borderRadius: "50%", background: `${COLORS.purple}08`, filter: "blur(60px)", pointerEvents: "none" }} />
      <div style={{ position: "absolute", bottom: "20%", right: "10%", width: 250, height: 250, borderRadius: "50%", background: `${COLORS.cyan}06`, filter: "blur(60px)", pointerEvents: "none" }} />
      <div className="animate-in" style={{ width: "100%", maxWidth: 440 }}>
        <div style={{ textAlign: "center", marginBottom: 40 }}>
          <button onClick={() => onNavigate("landing")} style={{ background: "none", border: "none", cursor: "pointer", display: "inline-flex", alignItems: "center", gap: 8, color: COLORS.textMuted, fontSize: 14, marginBottom: 32 }}>
            ← Back to home
          </button>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 10, marginBottom: 24 }}>
            <div style={{ width: 36, height: 36, borderRadius: 9, background: `linear-gradient(135deg, ${COLORS.purple}, ${COLORS.cyan})`, display: "flex", alignItems: "center", justifyContent: "center" }}>
              <Icon name="layers" size={18} color="white" />
            </div>
            <span className="syne" style={{ fontWeight: 700, fontSize: 20 }}>GradSkills</span>
          </div>
          <h1 className="syne" style={{ fontSize: 28, fontWeight: 800, marginBottom: 8 }}>{mode === "login" ? "Welcome back" : "Create account"}</h1>
          <p style={{ color: COLORS.textMuted, fontSize: 14 }}>{mode === "login" ? "Sign in to continue learning" : "Join thousands of learners today"}</p>
        </div>
        <div className="glass-card" style={{ padding: 36 }}>
          {mode === "register" && (
            <div style={{ marginBottom: 20 }}>
              <label style={{ fontSize: 13, color: COLORS.textMuted, display: "block", marginBottom: 8 }}>Full Name</label>
              <input className="input-field" placeholder="Rahul Sharma" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} />
            </div>
          )}
          <div style={{ marginBottom: 20 }}>
            <label style={{ fontSize: 13, color: COLORS.textMuted, display: "block", marginBottom: 8 }}>Email Address</label>
            <input className="input-field" type="email" placeholder="you@example.com" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} />
          </div>
          <div style={{ marginBottom: 20 }}>
            <label style={{ fontSize: 13, color: COLORS.textMuted, display: "block", marginBottom: 8 }}>Password</label>
            <input className="input-field" type="password" placeholder="••••••••" value={form.password} onChange={e => setForm({ ...form, password: e.target.value })} />
          </div>
          {mode === "register" && (
            <div style={{ marginBottom: 20 }}>
              <label style={{ fontSize: 13, color: COLORS.textMuted, display: "block", marginBottom: 8 }}>I am a...</label>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 8 }}>
                {[["student", "user", "Student"], ["faculty", "briefcase", "Faculty"], ["admin", "shield", "Admin"]].map(([v, ic, l]) => (
                  <button key={v} onClick={() => setForm({ ...form, role: v })}
                    style={{ padding: "10px 8px", borderRadius: 10, border: `1px solid ${form.role === v ? COLORS.purple : COLORS.border}`, background: form.role === v ? `${COLORS.purple}18` : "transparent", color: form.role === v ? COLORS.purpleLight : COLORS.textMuted, cursor: "pointer", fontSize: 13, display: "flex", flexDirection: "column", alignItems: "center", gap: 6, transition: "all 0.15s" }}>
                    <Icon name={ic} size={16} color={form.role === v ? COLORS.purpleLight : COLORS.textMuted} />
                    {l}
                  </button>
                ))}
              </div>
            </div>
          )}
          {error && <div style={{ padding: "10px 14px", background: `${COLORS.red}15`, border: `1px solid ${COLORS.red}30`, borderRadius: 8, marginBottom: 16, fontSize: 13, color: COLORS.red }}>{error}</div>}
          <button className="btn-primary" style={{ width: "100%", padding: "13px", fontSize: 15 }} onClick={handleSubmit} disabled={loading}>
            {loading ? "Please wait..." : mode === "login" ? "Sign In" : "Create Account"}
          </button>
          <hr className="divider" style={{ margin: "24px 0" }} />
          <p style={{ textAlign: "center", fontSize: 14, color: COLORS.textMuted }}>
            {mode === "login" ? "Don't have an account? " : "Already have an account? "}
            <button onClick={() => onNavigate(mode === "login" ? "register" : "login")}
              style={{ background: "none", border: "none", color: COLORS.purpleLight, cursor: "pointer", fontSize: 14, fontWeight: 500 }}>
              {mode === "login" ? "Sign up" : "Sign in"}
            </button>
          </p>
          {mode === "login" && (
            <div style={{ marginTop: 20, padding: 16, background: `${COLORS.purple}08`, borderRadius: 10, border: `1px solid ${COLORS.border}` }}>
              <p style={{ fontSize: 12, color: COLORS.textDim, marginBottom: 8 }}>Demo Accounts:</p>
              {[["Student", "student"], ["Faculty", "faculty"], ["Admin", "admin"]].map(([l, r]) => (
                <button key={r} onClick={() => onLogin({ name: `Demo ${l}`, email: `demo@${r}.com`, role: r })}
                  style={{ display: "block", width: "100%", textAlign: "left", padding: "6px 0", background: "none", border: "none", cursor: "pointer", fontSize: 12, color: COLORS.textMuted }}>
                  → Login as <span style={{ color: COLORS.purpleLight }}>{l}</span>
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

// ─── SIDEBAR ─────────────────────────────────────────────────────────────────
const Sidebar = ({ user, activeTab, setActiveTab, onLogout, collapsed, setCollapsed }) => {
  const studentNav = [
    { id: "overview", icon: "home", label: "Overview" },
    { id: "courses", icon: "book", label: "My Courses" },
    { id: "assignments", icon: "file", label: "Assignments" },
    { id: "ai", icon: "cpu", label: "AI Assistant" },
    { id: "leaderboard", icon: "award", label: "Leaderboard" },
    { id: "notifications", icon: "bell", label: "Notifications" },
    { id: "certificates", icon: "star", label: "Certificates" },
  ];
  const facultyNav = [
    { id: "overview", icon: "home", label: "Overview" },
    { id: "courses", icon: "book", label: "My Courses" },
    { id: "students", icon: "users", label: "Students" },
    { id: "assignments", icon: "file", label: "Assignments" },
    { id: "ai", icon: "cpu", label: "AI Quiz Gen" },
    { id: "analytics", icon: "chart", label: "Analytics" },
    { id: "notifications", icon: "bell", label: "Announcements" },
  ];
  const adminNav = [
    { id: "overview", icon: "home", label: "Overview" },
    { id: "users", icon: "users", label: "Users" },
    { id: "courses", icon: "book", label: "Courses" },
    { id: "analytics", icon: "chart", label: "Analytics" },
    { id: "revenue", icon: "creditCard", label: "Revenue" },
    { id: "notifications", icon: "bell", label: "Notifications" },
    { id: "settings", icon: "settings", label: "Settings" },
  ];
  const nav = user.role === "faculty" ? facultyNav : user.role === "admin" ? adminNav : studentNav;

  return (
    <aside style={{ width: collapsed ? 64 : 220, flexShrink: 0, background: COLORS.bgCard, borderRight: `1px solid ${COLORS.border}`, display: "flex", flexDirection: "column", height: "100vh", position: "sticky", top: 0, overflow: "hidden", transition: "width 0.25s ease" }}>
      {/* Logo */}
      <div style={{ padding: "20px 16px", borderBottom: `1px solid ${COLORS.border}`, display: "flex", alignItems: "center", gap: 10 }}>
        <div style={{ width: 32, height: 32, borderRadius: 8, background: `linear-gradient(135deg, ${COLORS.purple}, ${COLORS.cyan})`, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
          <Icon name="layers" size={16} color="white" />
        </div>
        {!collapsed && <span className="syne" style={{ fontWeight: 700, fontSize: 16, whiteSpace: "nowrap" }}>GradSkills</span>}
      </div>

      {/* Nav */}
      <nav style={{ flex: 1, padding: "16px 10px", overflowY: "auto" }}>
        {nav.map(({ id, icon, label }) => (
          <button key={id} onClick={() => setActiveTab(id)} className={`sidebar-link ${activeTab === id ? "active" : ""}`} style={{ width: "100%", justifyContent: collapsed ? "center" : "flex-start", padding: collapsed ? "10px" : "10px 14px" }}>
            <Icon name={icon} size={17} color={activeTab === id ? COLORS.purpleLight : COLORS.textMuted} />
            {!collapsed && <span style={{ whiteSpace: "nowrap" }}>{label}</span>}
          </button>
        ))}
      </nav>

      {/* User + Collapse */}
      <div style={{ padding: "12px 10px", borderTop: `1px solid ${COLORS.border}` }}>
        <button onClick={() => setCollapsed(!collapsed)} className="sidebar-link" style={{ width: "100%", justifyContent: collapsed ? "center" : "flex-start", marginBottom: 8, padding: collapsed ? "10px" : "10px 14px" }}>
          <Icon name={collapsed ? "chevronRight" : "menu"} size={17} color={COLORS.textMuted} />
          {!collapsed && <span style={{ fontSize: 12 }}>Collapse</span>}
        </button>
        {!collapsed && (
          <div style={{ display: "flex", alignItems: "center", gap: 10, padding: "10px 12px", borderRadius: 10, background: COLORS.bgGlass, border: `1px solid ${COLORS.border}` }}>
            <Avatar name={user.name} size={30} />
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ fontSize: 13, fontWeight: 500, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{user.name}</div>
              <div className="badge badge-purple" style={{ fontSize: 10, padding: "1px 6px", marginTop: 2 }}>{user.role}</div>
            </div>
            <button onClick={onLogout} style={{ background: "none", border: "none", cursor: "pointer", color: COLORS.textMuted, padding: 4 }}>
              <Icon name="logout" size={14} />
            </button>
          </div>
        )}
      </div>
    </aside>
  );
};

// ─── TOP BAR ─────────────────────────────────────────────────────────────────
const TopBar = ({ title, user, notifCount = 3 }) => (
  <div style={{ height: 64, borderBottom: `1px solid ${COLORS.border}`, display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0 28px", background: COLORS.bgCard, flexShrink: 0, position: "sticky", top: 0, zIndex: 10 }}>
    <h1 className="syne" style={{ fontSize: 20, fontWeight: 700 }}>{title}</h1>
    <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
      <div style={{ position: "relative", display: "flex", alignItems: "center", gap: 8, background: COLORS.bgGlass, border: `1px solid ${COLORS.border}`, borderRadius: 10, padding: "8px 14px" }}>
        <Icon name="eye" size={14} color={COLORS.textDim} />
        <input style={{ background: "none", border: "none", outline: "none", color: COLORS.text, fontSize: 13, width: 160, fontFamily: "'DM Sans',sans-serif" }} placeholder="Search..." />
      </div>
      <div style={{ position: "relative" }}>
        <button style={{ background: COLORS.bgGlass, border: `1px solid ${COLORS.border}`, borderRadius: 10, padding: "8px 10px", cursor: "pointer", display: "flex", alignItems: "center" }}>
          <Icon name="bell" size={16} color={COLORS.textMuted} />
        </button>
        {notifCount > 0 && <div style={{ position: "absolute", top: -4, right: -4, width: 16, height: 16, borderRadius: "50%", background: COLORS.red, fontSize: 9, color: "white", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 700 }}>{notifCount}</div>}
      </div>
      <Avatar name={user?.name} size={34} />
    </div>
  </div>
);

// ─── STUDENT DASHBOARD ───────────────────────────────────────────────────────
const StudentOverview = () => {
  const courses = [
    { title: "Advanced React & Next.js", progress: 72, icon: "layers", c1: "#6D28D9", c2: "#06B6D4", instructor: "Dr. Priya Nair" },
    { title: "Machine Learning Fundamentals", progress: 45, icon: "cpu", c1: "#0F766E", c2: "#10B981", instructor: "Prof. Arjun Das" },
    { title: "System Design Masterclass", progress: 88, icon: "globe", c1: "#B45309", c2: "#F59E0B", instructor: "Kiran Rao" },
    { title: "Data Structures & Algorithms", progress: 60, icon: "activity", c1: "#BE185D", c2: "#E879F9", instructor: "Dr. Sneha Gupta" },
  ];
  const deadlines = [
    { title: "DSA Assignment #4", due: "Tomorrow", type: "urgent" },
    { title: "ML Lab Report", due: "In 3 days", type: "warning" },
    { title: "React Project Demo", due: "Next week", type: "normal" },
  ];
  const stats = [
    { label: "Enrolled Courses", value: "6", icon: "book", color: COLORS.purple, spark: [3,5,4,6,5,6] },
    { label: "Avg. Progress", value: "66%", icon: "trending", color: COLORS.cyan, spark: [40,50,55,60,62,66] },
    { label: "Attendance", value: "91%", icon: "check", color: COLORS.green, spark: [88,89,90,91,90,91] },
    { label: "Assignments Done", value: "18/22", icon: "file", color: COLORS.amber, spark: [10,12,14,16,17,18] },
  ];

  return (
    <div className="animate-in" style={{ padding: 28, display: "flex", flexDirection: "column", gap: 24 }}>
      {/* Stats */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(200px,1fr))", gap: 16 }}>
        {stats.map(({ label, value, icon, color, spark }) => (
          <div key={label} className="stat-card">
            <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between" }}>
              <div>
                <div style={{ fontSize: 12, color: COLORS.textMuted, marginBottom: 8 }}>{label}</div>
                <div className="syne" style={{ fontSize: 28, fontWeight: 800, color }}>{value}</div>
              </div>
              <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end", gap: 6 }}>
                <div style={{ background: `${color}18`, padding: 8, borderRadius: 8 }}>
                  <Icon name={icon} size={16} color={color} />
                </div>
                <Sparkline data={spark} color={color} width={64} height={28} />
              </div>
            </div>
          </div>
        ))}
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 300px", gap: 20 }}>
        {/* Current Courses */}
        <div className="glass-card" style={{ padding: 24 }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
            <h3 className="syne" style={{ fontWeight: 700, fontSize: 16 }}>Continue Learning</h3>
            <button className="btn-ghost" style={{ padding: "6px 14px", fontSize: 12 }}>View All</button>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            {courses.map(({ title, progress, icon, c1, c2, instructor }) => (
              <div key={title} style={{ display: "flex", gap: 14, alignItems: "center", padding: "14px", borderRadius: 12, background: COLORS.bgGlass, border: `1px solid ${COLORS.border}`, cursor: "pointer", transition: "border-color 0.2s" }}>
                <div style={{ width: 48, height: 48, borderRadius: 10, background: `linear-gradient(135deg, ${c1}44, ${c2}33)`, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                  <Icon name={icon} size={20} color={c2} />
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontSize: 14, fontWeight: 500, marginBottom: 2, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{title}</div>
                  <div style={{ fontSize: 12, color: COLORS.textMuted, marginBottom: 8 }}>{instructor}</div>
                  <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                    <div className="progress-bar" style={{ flex: 1 }}>
                      <div className="progress-fill" style={{ width: `${progress}%` }} />
                    </div>
                    <span style={{ fontSize: 12, color: COLORS.textMuted, minWidth: 32 }}>{progress}%</span>
                  </div>
                </div>
                <Donut pct={progress} color={c2} size={48} />
              </div>
            ))}
          </div>
        </div>

        {/* Right Column */}
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          {/* Upcoming Deadlines */}
          <div className="glass-card" style={{ padding: 20 }}>
            <h3 className="syne" style={{ fontWeight: 700, fontSize: 15, marginBottom: 16, display: "flex", alignItems: "center", gap: 8 }}>
              <Icon name="clock" size={15} color={COLORS.amber} /> Deadlines
            </h3>
            {deadlines.map(({ title, due, type }) => (
              <div key={title} style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 12, padding: "10px 12px", borderRadius: 10, background: COLORS.bgGlass, border: `1px solid ${COLORS.border}` }}>
                <div style={{ width: 8, height: 8, borderRadius: "50%", background: type === "urgent" ? COLORS.red : type === "warning" ? COLORS.amber : COLORS.textDim, flexShrink: 0 }} />
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 13, fontWeight: 500, marginBottom: 2 }}>{title}</div>
                  <div style={{ fontSize: 11, color: type === "urgent" ? COLORS.red : COLORS.textMuted }}>{due}</div>
                </div>
              </div>
            ))}
          </div>

          {/* Quick AI */}
          <div className="glass-card" style={{ padding: 20, background: `linear-gradient(135deg, ${COLORS.purple}10, ${COLORS.bgCard})`, borderColor: `${COLORS.purple}30` }}>
            <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 12 }}>
              <div style={{ width: 32, height: 32, borderRadius: 8, background: `${COLORS.purple}25`, display: "flex", alignItems: "center", justifyContent: "center" }}>
                <Icon name="sparkles" size={15} color={COLORS.purpleLight} />
              </div>
              <div>
                <div style={{ fontSize: 14, fontWeight: 600 }}>AI Study Assistant</div>
                <div style={{ fontSize: 11, color: COLORS.textMuted }}>Ask anything</div>
              </div>
            </div>
            <div style={{ fontSize: 12, color: COLORS.textMuted, marginBottom: 12, lineHeight: 1.6 }}>
              "Explain the difference between useEffect and useLayoutEffect in React..."
            </div>
            <div style={{ display: "flex", gap: 6 }}>
              {["Summarize notes", "Generate quiz", "Explain concept"].map(q => (
                <div key={q} className="badge badge-purple" style={{ fontSize: 10, cursor: "pointer" }}>{q}</div>
              ))}
            </div>
          </div>

          {/* Rank Card */}
          <div className="glass-card" style={{ padding: 20 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 12 }}>
              <div style={{ width: 40, height: 40, borderRadius: "50%", background: `${COLORS.amber}18`, display: "flex", alignItems: "center", justifyContent: "center" }}>
                <Icon name="award" size={18} color={COLORS.amber} />
              </div>
              <div>
                <div style={{ fontSize: 13, color: COLORS.textMuted }}>Your Rank</div>
                <div className="syne" style={{ fontSize: 24, fontWeight: 800, color: COLORS.amber }}>#23</div>
              </div>
            </div>
            <div className="progress-bar">
              <div className="progress-fill" style={{ width: "72%", background: `linear-gradient(90deg, ${COLORS.amber}, ${COLORS.amber}80)` }} />
            </div>
            <div style={{ fontSize: 12, color: COLORS.textMuted, marginTop: 8 }}>Top 15% of your batch</div>
          </div>
        </div>
      </div>
    </div>
  );
};

// ─── AI ASSISTANT PAGE ───────────────────────────────────────────────────────
const AIAssistantPage = ({ userRole = "student" }) => {
  const [messages, setMessages] = useState([
    { role: "assistant", text: "Hi! I'm your AI study assistant powered by Gemini. I can help you understand concepts, summarize notes, generate quizzes, and provide personalized study suggestions. What would you like to explore today?" },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [activeMode, setActiveMode] = useState("chat");
  const [quizQ, setQuizQ] = useState(null);
  const [quizAns, setQuizAns] = useState(null);
  const messagesEndRef = useRef(null);

  const quickPrompts = userRole === "faculty"
    ? ["Generate a 10-question quiz on React Hooks", "Create an MCQ set for linked lists", "Summarize this chapter for students", "Generate assignment rubric"]
    : ["Explain Big O notation simply", "Summarize my DSA notes", "Generate a practice quiz", "What are the key React patterns?"];

  const callGemini = async (userMsg) => {
    setLoading(true);
    try {
      const response = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          model: "claude-sonnet-4-20250514",
          max_tokens: 1000,
          system: `You are an AI study assistant for GradSkills LMS. You help ${userRole === "faculty" ? "faculty create quizzes, assignments, and course content" : "students understand concepts, summarize notes, and practice with quizzes"}. Keep responses concise, educational, and engaging. Use emojis sparingly for clarity.`,
          messages: [...messages.filter(m => m.role !== "system").map(m => ({ role: m.role, content: m.text })), { role: "user", content: userMsg }]
        })
      });
      const data = await response.json();
      const reply = data.content?.[0]?.text || "I apologize, I couldn't process that request. Please try again.";
      setMessages(prev => [...prev, { role: "assistant", text: reply }]);
    } catch {
      setMessages(prev => [...prev, { role: "assistant", text: "I'm having trouble connecting right now. Please check your API connection and try again." }]);
    }
    setLoading(false);
  };

  const sendMessage = async () => {
    if (!input.trim()) return;
    const msg = input.trim();
    setInput("");
    setMessages(prev => [...prev, { role: "user", text: msg }]);
    await callGemini(msg);
    setTimeout(() => messagesEndRef.current?.scrollIntoView({ behavior: "smooth" }), 100);
  };

  const generateQuiz = async () => {
    setLoading(true);
    setActiveMode("quiz");
    try {
      const response = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          model: "claude-sonnet-4-20250514",
          max_tokens: 1000,
          system: "Generate a single multiple-choice quiz question for a CS student. Respond ONLY with valid JSON, no markdown: {\"question\": \"...\", \"options\": [\"A) ...\", \"B) ...\", \"C) ...\", \"D) ...\"], \"answer\": \"A\", \"explanation\": \"...\"}",
          messages: [{ role: "user", content: "Generate an interesting CS/programming MCQ question." }]
        })
      });
      const data = await response.json();
      const text = data.content?.[0]?.text || "{}";
      const clean = text.replace(/```json|```/g, "").trim();
      try {
        const q = JSON.parse(clean);
        setQuizQ(q);
        setQuizAns(null);
      } catch {
        setQuizQ({ question: "What does 'Big O' notation describe?", options: ["A) Algorithm speed in seconds", "B) Worst-case growth rate of an algorithm", "C) Memory usage only", "D) Best-case performance"], answer: "B", explanation: "Big O notation describes the worst-case time or space complexity growth rate of an algorithm as input size grows." });
      }
    } catch {
      setQuizQ({ question: "What is a closure in JavaScript?", options: ["A) A loop construct", "B) A way to end a function", "C) A function that retains access to its lexical scope", "D) A type of variable"], answer: "C", explanation: "A closure is a function that has access to variables from its outer scope even after the outer function has returned." });
    }
    setLoading(false);
  };

  return (
    <div className="animate-in" style={{ padding: 28 }}>
      <div style={{ display: "flex", gap: 8, marginBottom: 24 }}>
        {[["chat", "messageSquare", "Chat"], ["quiz", "zap", "Quiz Gen"], ["summarize", "file", "Summarize"]].map(([m, ic, l]) => (
          <button key={m} className={`tab-btn ${activeMode === m ? "active" : ""}`} onClick={() => { setActiveMode(m); if (m === "quiz") generateQuiz(); }} style={{ display: "flex", alignItems: "center", gap: 7 }}>
            <Icon name={ic} size={14} /> {l}
          </button>
        ))}
      </div>

      {activeMode === "chat" && (
        <div style={{ display: "grid", gridTemplateColumns: "1fr 280px", gap: 20, height: "calc(100vh - 200px)" }}>
          <div className="glass-card" style={{ display: "flex", flexDirection: "column", overflow: "hidden", padding: 0 }}>
            <div style={{ flex: 1, overflowY: "auto", padding: "20px 24px", display: "flex", flexDirection: "column", gap: 16 }}>
              {messages.map((m, i) => (
                <div key={i} style={{ display: "flex", flexDirection: m.role === "user" ? "row-reverse" : "row", gap: 10 }}>
                  {m.role === "assistant" && (
                    <div style={{ width: 32, height: 32, borderRadius: 8, background: `${COLORS.purple}25`, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, marginTop: 2 }}>
                      <Icon name="cpu" size={15} color={COLORS.purpleLight} />
                    </div>
                  )}
                  <div className={`ai-chat-bubble ${m.role}`}>{m.text}</div>
                </div>
              ))}
              {loading && (
                <div style={{ display: "flex", gap: 10 }}>
                  <div style={{ width: 32, height: 32, borderRadius: 8, background: `${COLORS.purple}25`, display: "flex", alignItems: "center", justifyContent: "center" }}>
                    <Icon name="cpu" size={15} color={COLORS.purpleLight} />
                  </div>
                  <div className="ai-chat-bubble assistant" style={{ display: "flex", gap: 6, alignItems: "center" }}>
                    {[0, 0.2, 0.4].map((d, i) => <div key={i} style={{ width: 6, height: 6, borderRadius: "50%", background: COLORS.purpleLight, animation: `pulse 1s ${d}s infinite` }} />)}
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>
            <div style={{ padding: "16px 24px", borderTop: `1px solid ${COLORS.border}`, display: "flex", gap: 12 }}>
              <input className="input-field" value={input} onChange={e => setInput(e.target.value)} onKeyDown={e => e.key === "Enter" && sendMessage()} placeholder="Ask anything about your courses..." style={{ borderRadius: 10 }} />
              <button className="btn-primary" onClick={sendMessage} style={{ padding: "10px 16px", flexShrink: 0 }}>
                <Icon name="send" size={16} color="white" />
              </button>
            </div>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            <div className="glass-card" style={{ padding: 20 }}>
              <h3 style={{ fontSize: 13, fontWeight: 600, marginBottom: 14, color: COLORS.textMuted }}>QUICK PROMPTS</h3>
              {quickPrompts.map(p => (
                <button key={p} onClick={() => { setInput(p); }} className="btn-ghost" style={{ width: "100%", textAlign: "left", marginBottom: 8, padding: "10px 14px", fontSize: 12 }}>{p}</button>
              ))}
            </div>
            <div className="glass-card" style={{ padding: 20 }}>
              <h3 style={{ fontSize: 13, fontWeight: 600, marginBottom: 14, color: COLORS.textMuted }}>CAPABILITIES</h3>
              {[["sparkles", "Explain concepts"], ["file", "Summarize content"], ["zap", "Generate quizzes"], ["target", "Study suggestions"], ["book", "Course Q&A"]].map(([ic, l]) => (
                <div key={l} style={{ display: "flex", gap: 10, marginBottom: 10, alignItems: "center" }}>
                  <Icon name={ic} size={13} color={COLORS.purple} />
                  <span style={{ fontSize: 13, color: COLORS.textMuted }}>{l}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {activeMode === "quiz" && (
        <div style={{ maxWidth: 640 }}>
          {loading ? (
            <div className="glass-card" style={{ padding: 40, textAlign: "center" }}>
              <div style={{ width: 48, height: 48, borderRadius: "50%", background: `${COLORS.purple}18`, display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 16px" }}>
                <Icon name="zap" size={22} color={COLORS.purpleLight} />
              </div>
              <p style={{ color: COLORS.textMuted }}>Generating question with AI...</p>
            </div>
          ) : quizQ ? (
            <div className="glass-card animate-in" style={{ padding: 32 }}>
              <div className="badge badge-purple" style={{ marginBottom: 20 }}>AI-Generated Quiz</div>
              <h2 className="syne" style={{ fontSize: 20, fontWeight: 700, marginBottom: 28, lineHeight: 1.4 }}>{quizQ.question}</h2>
              <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                {quizQ.options?.map((opt, i) => {
                  const letter = opt.split(")")[0];
                  const isCorrect = letter === quizQ.answer;
                  const selected = quizAns === letter;
                  return (
                    <button key={i} onClick={() => !quizAns && setQuizAns(letter)}
                      style={{ padding: "14px 20px", borderRadius: 12, textAlign: "left", border: `1.5px solid ${quizAns ? (isCorrect ? COLORS.green : selected ? COLORS.red : COLORS.border) : COLORS.border}`, background: quizAns ? (isCorrect ? `${COLORS.green}10` : selected ? `${COLORS.red}10` : "transparent") : "transparent", cursor: "pointer", color: quizAns ? (isCorrect ? COLORS.green : selected ? COLORS.red : COLORS.textMuted) : COLORS.text, fontSize: 14, transition: "all 0.2s", fontFamily: "'DM Sans',sans-serif" }}>
                      {opt}
                    </button>
                  );
                })}
              </div>
              {quizAns && (
                <div className="animate-in" style={{ marginTop: 24, padding: 16, borderRadius: 12, background: `${COLORS.green}0D`, border: `1px solid ${COLORS.green}30` }}>
                  <div style={{ fontSize: 13, color: COLORS.green, fontWeight: 500, marginBottom: 6 }}>
                    {quizAns === quizQ.answer ? "✓ Correct!" : "✗ Not quite"}
                  </div>
                  <div style={{ fontSize: 13, color: COLORS.textMuted, lineHeight: 1.6 }}>{quizQ.explanation}</div>
                </div>
              )}
              <button className="btn-primary" style={{ marginTop: 20 }} onClick={generateQuiz}>Next Question →</button>
            </div>
          ) : null}
        </div>
      )}

      {activeMode === "summarize" && (
        <div style={{ maxWidth: 700 }}>
          <div className="glass-card" style={{ padding: 28 }}>
            <h3 className="syne" style={{ fontSize: 18, fontWeight: 700, marginBottom: 20 }}>Notes Summarizer</h3>
            <textarea className="input-field" style={{ height: 200, resize: "vertical", marginBottom: 16 }} placeholder="Paste your notes, article, or any text here to get an AI-generated summary..." />
            <button className="btn-primary" onClick={async () => {
              const ta = document.querySelector("textarea");
              if (!ta?.value.trim()) return;
              setLoading(true);
              const userMsg = `Please summarize the following notes concisely with key points:\n\n${ta.value}`;
              setMessages(prev => [...prev, { role: "user", text: `[Summarize request]` }]);
              setActiveMode("chat");
              await callGemini(userMsg);
              setLoading(false);
            }}>
              Generate Summary with AI
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

// ─── COURSES PAGE ─────────────────────────────────────────────────────────────
const CoursesPage = ({ role }) => {
  const [view, setView] = useState("grid");
  const courses = [
    { title: "Advanced React & Next.js", instructor: "Dr. Priya Nair", students: 342, lessons: 48, progress: 72, level: "Advanced", icon: "layers", c1: "#6D28D9", c2: "#06B6D4", category: "Web Dev" },
    { title: "Machine Learning Fundamentals", instructor: "Prof. Arjun Das", students: 521, lessons: 64, progress: 45, level: "Intermediate", icon: "cpu", c1: "#0F766E", c2: "#10B981", category: "AI/ML" },
    { title: "System Design Masterclass", instructor: "Kiran Rao", students: 289, lessons: 36, progress: 88, level: "Advanced", icon: "globe", c1: "#B45309", c2: "#F59E0B", category: "Architecture" },
    { title: "Data Structures & Algorithms", instructor: "Dr. Sneha Gupta", students: 678, lessons: 72, progress: 60, level: "Intermediate", icon: "activity", c1: "#BE185D", c2: "#E879F9", category: "CS Fundamentals" },
    { title: "Cloud Architecture & AWS", instructor: "Rajan Pillai", students: 234, lessons: 42, progress: 30, level: "Intermediate", icon: "shield", c1: "#1D4ED8", c2: "#60A5FA", category: "Cloud" },
    { title: "DevOps & CI/CD Pipeline", instructor: "Anita Roy", students: 189, lessons: 28, progress: 15, level: "Beginner", icon: "refresh", c1: "#065F46", c2: "#34D399", category: "DevOps" },
  ];

  return (
    <div className="animate-in" style={{ padding: 28 }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 24 }}>
        <div style={{ display: "flex", gap: 8 }}>
          {["All", "Web Dev", "AI/ML", "Cloud", "DevOps"].map(c => (
            <button key={c} className="tab-btn active" style={{ fontSize: 12 }}>{c}</button>
          ))}
        </div>
        <div style={{ display: "flex", gap: 8 }}>
          {role === "faculty" && <button className="btn-primary" style={{ display: "flex", gap: 8, alignItems: "center" }}><Icon name="plus" size={14} /> Create Course</button>}
          <button className="btn-ghost" style={{ padding: "8px 12px" }}><Icon name="layers" size={16} /></button>
        </div>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(280px,1fr))", gap: 20 }}>
        {courses.map(({ title, instructor, students, lessons, progress, level, icon, c1, c2, category }) => (
          <div key={title} className="course-card">
            <CourseThumbnail title={title} color1={c1} color2={c2} icon={icon} />
            <div style={{ padding: 20 }}>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 10 }}>
                <div className="badge badge-purple" style={{ fontSize: 10 }}>{category}</div>
                <div className="badge badge-green" style={{ fontSize: 10 }}>{level}</div>
              </div>
              <h3 style={{ fontSize: 15, fontWeight: 600, marginBottom: 8, lineHeight: 1.4 }}>{title}</h3>
              <p style={{ fontSize: 12, color: COLORS.textMuted, marginBottom: 14 }}>{instructor}</p>
              <div style={{ display: "flex", gap: 14, marginBottom: 16 }}>
                <div style={{ display: "flex", gap: 5, alignItems: "center", fontSize: 12, color: COLORS.textMuted }}>
                  <Icon name="users" size={12} /> {students}
                </div>
                <div style={{ display: "flex", gap: 5, alignItems: "center", fontSize: 12, color: COLORS.textMuted }}>
                  <Icon name="play" size={12} /> {lessons} lessons
                </div>
              </div>
              {role === "student" && (
                <>
                  <div className="progress-bar" style={{ marginBottom: 6 }}>
                    <div className="progress-fill" style={{ width: `${progress}%` }} />
                  </div>
                  <div style={{ fontSize: 11, color: COLORS.textMuted }}>{progress}% complete</div>
                </>
              )}
              <button className="btn-primary" style={{ width: "100%", marginTop: 14, padding: "10px" }}>
                {role === "student" ? (progress > 0 ? "Continue Learning" : "Start Course") : "Manage Course"}
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

// ─── ASSIGNMENTS PAGE ─────────────────────────────────────────────────────────
const AssignmentsPage = ({ role }) => {
  const assignments = [
    { title: "React Hooks Deep Dive", course: "Advanced React", due: "Tomorrow", status: "pending", marks: null, maxMarks: 100 },
    { title: "Binary Tree Traversal", course: "DSA", due: "Jun 5", status: "submitted", marks: null, maxMarks: 50 },
    { title: "Linear Regression Lab", course: "Machine Learning", due: "Jun 8", status: "graded", marks: 45, maxMarks: 50 },
    { title: "System Architecture Design", course: "System Design", due: "Jun 12", status: "graded", marks: 88, maxMarks: 100 },
    { title: "K-means Clustering", course: "Machine Learning", due: "Jun 15", status: "pending", marks: null, maxMarks: 60 },
  ];
  const statusColor = { pending: COLORS.amber, submitted: COLORS.blue, graded: COLORS.green };
  const statusBadge = { pending: "badge-amber", submitted: "badge-blue", graded: "badge-green" };

  return (
    <div className="animate-in" style={{ padding: 28 }}>
      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 24 }}>
        <div style={{ display: "flex", gap: 8 }}>
          {["All", "Pending", "Submitted", "Graded"].map(s => (
            <button key={s} className="tab-btn active" style={{ fontSize: 12 }}>{s}</button>
          ))}
        </div>
        {role === "faculty" && <button className="btn-primary" style={{ display: "flex", gap: 8, alignItems: "center" }}><Icon name="plus" size={14} /> New Assignment</button>}
      </div>
      <div className="glass-card" style={{ overflow: "hidden", padding: 0 }}>
        <div style={{ padding: "14px 20px", borderBottom: `1px solid ${COLORS.border}`, display: "grid", gridTemplateColumns: "2fr 1.5fr 1fr 1fr 1fr", gap: 12 }}>
          {["Assignment", "Course", "Due Date", "Status", "Marks"].map(h => (
            <div key={h} style={{ fontSize: 11, fontWeight: 600, color: COLORS.textDim, textTransform: "uppercase", letterSpacing: 0.5 }}>{h}</div>
          ))}
        </div>
        {assignments.map(({ title, course, due, status, marks, maxMarks }) => (
          <div key={title} style={{ padding: "16px 20px", borderBottom: `1px solid ${COLORS.border}`, display: "grid", gridTemplateColumns: "2fr 1.5fr 1fr 1fr 1fr", gap: 12, alignItems: "center", transition: "background 0.15s", cursor: "pointer" }}
            onMouseEnter={e => e.currentTarget.style.background = "rgba(255,255,255,0.02)"}
            onMouseLeave={e => e.currentTarget.style.background = "transparent"}>
            <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
              <div style={{ width: 36, height: 36, borderRadius: 8, background: `${statusColor[status]}18`, display: "flex", alignItems: "center", justifyContent: "center" }}>
                <Icon name="file" size={16} color={statusColor[status]} />
              </div>
              <span style={{ fontSize: 14, fontWeight: 500 }}>{title}</span>
            </div>
            <span style={{ fontSize: 13, color: COLORS.textMuted }}>{course}</span>
            <span style={{ fontSize: 13, color: status === "pending" ? COLORS.amber : COLORS.textMuted }}>{due}</span>
            <div className={`badge ${statusBadge[status]}`} style={{ width: "fit-content", textTransform: "capitalize" }}>{status}</div>
            <div>
              {marks !== null ? (
                <span style={{ fontSize: 14, fontWeight: 600, color: marks / maxMarks >= 0.7 ? COLORS.green : COLORS.amber }}>{marks}/{maxMarks}</span>
              ) : status === "pending" ? (
                role === "student" ? <button className="btn-primary" style={{ padding: "6px 14px", fontSize: 12 }}>Submit</button> : <span style={{ fontSize: 12, color: COLORS.textMuted }}>Not submitted</span>
              ) : (
                <span style={{ fontSize: 12, color: COLORS.textMuted }}>Awaiting</span>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

// ─── LEADERBOARD PAGE ────────────────────────────────────────────────────────
const LeaderboardPage = () => {
  const students = [
    { name: "Ananya Krishnan", rank: 1, score: 9840, streak: 28, courses: 8, badge: "🏆" },
    { name: "Rohan Mehta", rank: 2, score: 9420, streak: 21, courses: 7, badge: "🥈" },
    { name: "Priya Singh", rank: 3, score: 9110, streak: 19, courses: 9, badge: "🥉" },
    { name: "Karthik Nair", rank: 4, score: 8760, streak: 15, courses: 6, badge: "" },
    { name: "Divya Patel", rank: 5, score: 8540, streak: 12, courses: 7, badge: "" },
    { name: "Demo Student", rank: 23, score: 6200, streak: 14, courses: 6, badge: "⭐", isMe: true },
  ];
  const top3 = students.slice(0, 3);
  const rest = students.slice(3);
  const podiumHeights = [80, 110, 60];
  const podiumColors = [COLORS.amber, COLORS.purpleLight, "#CD7F32"];

  return (
    <div className="animate-in" style={{ padding: 28 }}>
      <div style={{ textAlign: "center", marginBottom: 40 }}>
        <h2 className="syne" style={{ fontSize: 28, fontWeight: 800, marginBottom: 8 }}>Leaderboard</h2>
        <p style={{ color: COLORS.textMuted, fontSize: 14 }}>Top performers this month</p>
      </div>

      {/* Podium */}
      <div style={{ display: "flex", justifyContent: "center", alignItems: "flex-end", gap: 12, marginBottom: 40, height: 200 }}>
        {[1, 0, 2].map(idx => (
          <div key={idx} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 8 }}>
            <div style={{ fontSize: 24 }}>{top3[idx].badge}</div>
            <Avatar name={top3[idx].name} size={48} color={podiumColors[idx]} />
            <div style={{ fontSize: 13, fontWeight: 600, textAlign: "center", maxWidth: 90 }}>{top3[idx].name.split(" ")[0]}</div>
            <div style={{ width: 80, height: podiumHeights[idx], background: `${podiumColors[idx]}20`, border: `1px solid ${podiumColors[idx]}40`, borderRadius: "8px 8px 0 0", display: "flex", alignItems: "flex-start", justifyContent: "center", paddingTop: 8 }}>
              <span className="syne" style={{ fontSize: 18, fontWeight: 800, color: podiumColors[idx] }}>#{top3[idx].rank}</span>
            </div>
          </div>
        ))}
      </div>

      <div className="glass-card" style={{ overflow: "hidden", padding: 0 }}>
        <div style={{ padding: "14px 20px", borderBottom: `1px solid ${COLORS.border}`, display: "grid", gridTemplateColumns: "50px 1fr 100px 100px 80px", gap: 12 }}>
          {["Rank", "Student", "Score", "Streak", "Courses"].map(h => (
            <div key={h} style={{ fontSize: 11, fontWeight: 600, color: COLORS.textDim, textTransform: "uppercase" }}>{h}</div>
          ))}
        </div>
        {[...top3, ...rest].map(({ name, rank, score, streak, courses, badge, isMe }) => (
          <div key={name} className="leaderboard-row" style={{ borderBottom: `1px solid ${COLORS.border}`, display: "grid", gridTemplateColumns: "50px 1fr 100px 100px 80px", gap: 12, background: isMe ? `${COLORS.purple}08` : "transparent", borderLeft: isMe ? `3px solid ${COLORS.purple}` : "3px solid transparent" }}>
            <div className="syne" style={{ fontWeight: 800, color: rank <= 3 ? podiumColors[rank - 1] : COLORS.textMuted, fontSize: rank <= 3 ? 18 : 14 }}>#{rank}</div>
            <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
              <Avatar name={name} size={32} color={isMe ? COLORS.purple : COLORS.textDim} />
              <div>
                <div style={{ fontSize: 14, fontWeight: 500 }}>{name} {badge} {isMe && <span className="badge badge-purple" style={{ fontSize: 10 }}>You</span>}</div>
              </div>
            </div>
            <div className="syne" style={{ fontSize: 15, fontWeight: 700, color: COLORS.purpleLight }}>{score.toLocaleString()}</div>
            <div style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 14, color: COLORS.amber }}>
              <Icon name="zap" size={13} color={COLORS.amber} /> {streak}d
            </div>
            <div style={{ fontSize: 14, color: COLORS.textMuted }}>{courses}</div>
          </div>
        ))}
      </div>
    </div>
  );
};

// ─── NOTIFICATIONS PAGE ───────────────────────────────────────────────────────
const NotificationsPage = () => {
  const notifs = [
    { icon: "file", color: COLORS.red, title: "Assignment Due Tomorrow", desc: "React Hooks Deep Dive - due at 11:59 PM", time: "1h ago", unread: true },
    { icon: "star", color: COLORS.green, title: "Grade Posted", desc: "Linear Regression Lab: 45/50 — Excellent work!", time: "3h ago", unread: true },
    { icon: "book", color: COLORS.blue, title: "New Course Available", desc: "Kubernetes & Container Orchestration is now live", time: "Yesterday", unread: true },
    { icon: "bell", color: COLORS.purple, title: "Faculty Announcement", desc: "DSA class rescheduled to Friday 2 PM", time: "2d ago", unread: false },
    { icon: "award", color: COLORS.amber, title: "Certificate Earned", desc: "You've completed System Design Basics!", time: "3d ago", unread: false },
    { icon: "users", color: COLORS.cyan, title: "Study Group Invite", desc: "Priya Sharma invited you to ML Study Group", time: "4d ago", unread: false },
  ];

  return (
    <div className="animate-in" style={{ padding: 28, maxWidth: 700 }}>
      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 20 }}>
        <div className="badge badge-purple">{notifs.filter(n => n.unread).length} unread</div>
        <button className="btn-ghost" style={{ padding: "6px 14px", fontSize: 12 }}>Mark all read</button>
      </div>
      <div className="glass-card" style={{ padding: 8 }}>
        {notifs.map(({ icon, color, title, desc, time, unread }, i) => (
          <div key={i} className="notification-item" style={{ borderLeft: unread ? `2px solid ${color}` : "2px solid transparent" }}>
            <div style={{ width: 40, height: 40, borderRadius: 10, background: `${color}18`, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
              <Icon name={icon} size={18} color={color} />
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 14, fontWeight: unread ? 600 : 400, marginBottom: 3 }}>{title}</div>
              <div style={{ fontSize: 13, color: COLORS.textMuted, lineHeight: 1.5 }}>{desc}</div>
              <div style={{ fontSize: 11, color: COLORS.textDim, marginTop: 6 }}>{time}</div>
            </div>
            {unread && <div className="notification-dot" style={{ background: color, marginTop: 8 }} />}
          </div>
        ))}
      </div>
    </div>
  );
};

// ─── CERTIFICATES PAGE ────────────────────────────────────────────────────────
const CertificatesPage = () => {
  const certs = [
    { title: "System Design Basics", date: "May 2025", issuer: "GradSkills", c1: "#6D28D9", c2: "#06B6D4" },
    { title: "JavaScript Fundamentals", date: "Apr 2025", issuer: "GradSkills", c1: "#0F766E", c2: "#10B981" },
    { title: "Python for Data Science", date: "Mar 2025", issuer: "GradSkills", c1: "#B45309", c2: "#F59E0B" },
  ];

  return (
    <div className="animate-in" style={{ padding: 28 }}>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(300px,1fr))", gap: 20 }}>
        {certs.map(({ title, date, issuer, c1, c2 }) => (
          <div key={title} style={{ background: `linear-gradient(135deg, ${c1}22, ${c2}11)`, border: `1px solid ${c1}44`, borderRadius: 16, padding: 28, position: "relative", overflow: "hidden" }}>
            <div style={{ position: "absolute", top: -20, right: -20, width: 100, height: 100, borderRadius: "50%", background: `${c2}10` }} />
            <Icon name="award" size={32} color={c2} style={{ marginBottom: 16 }} />
            <div className="syne" style={{ fontSize: 16, fontWeight: 700, marginBottom: 8 }}>{title}</div>
            <div style={{ fontSize: 13, color: COLORS.textMuted, marginBottom: 20 }}>Issued by {issuer} • {date}</div>
            <button className="btn-ghost" style={{ fontSize: 12, padding: "8px 16px" }}>
              <Icon name="download" size={12} /> Download PDF
            </button>
          </div>
        ))}
        <div style={{ border: `2px dashed ${COLORS.border}`, borderRadius: 16, padding: 28, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", minHeight: 160, color: COLORS.textDim }}>
          <Icon name="plus" size={24} color={COLORS.textDim} />
          <div style={{ marginTop: 12, fontSize: 14 }}>Complete more courses to earn certificates</div>
        </div>
      </div>
    </div>
  );
};

// ─── FACULTY OVERVIEW ─────────────────────────────────────────────────────────
const FacultyOverview = () => {
  const stats = [
    { label: "Active Courses", value: "7", icon: "book", color: COLORS.purple, spark: [4,5,5,6,6,7] },
    { label: "Total Students", value: "1,234", icon: "users", color: COLORS.cyan, spark: [900,1000,1100,1150,1200,1234] },
    { label: "Assignments", value: "34", icon: "file", color: COLORS.amber, spark: [20,24,28,30,32,34] },
    { label: "Avg. Score", value: "78%", icon: "trending", color: COLORS.green, spark: [70,72,74,76,77,78] },
  ];
  const recentSubmissions = [
    { student: "Ananya K.", assignment: "React Hooks", submitted: "2h ago", score: null },
    { student: "Rohan M.", assignment: "DSA Assignment #3", submitted: "4h ago", score: 92 },
    { student: "Priya S.", assignment: "ML Lab Report", submitted: "Yesterday", score: 88 },
    { student: "Karthik N.", assignment: "System Design", submitted: "Yesterday", score: null },
  ];

  return (
    <div className="animate-in" style={{ padding: 28, display: "flex", flexDirection: "column", gap: 24 }}>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(200px,1fr))", gap: 16 }}>
        {stats.map(({ label, value, icon, color, spark }) => (
          <div key={label} className="stat-card">
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
              <div>
                <div style={{ fontSize: 12, color: COLORS.textMuted, marginBottom: 8 }}>{label}</div>
                <div className="syne" style={{ fontSize: 28, fontWeight: 800, color }}>{value}</div>
              </div>
              <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end", gap: 8 }}>
                <div style={{ background: `${color}18`, padding: 8, borderRadius: 8 }}>
                  <Icon name={icon} size={16} color={color} />
                </div>
                <Sparkline data={spark} color={color} />
              </div>
            </div>
          </div>
        ))}
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 320px", gap: 20 }}>
        <div className="glass-card" style={{ padding: 24 }}>
          <h3 className="syne" style={{ fontWeight: 700, fontSize: 16, marginBottom: 20 }}>Recent Submissions</h3>
          {recentSubmissions.map(({ student, assignment, submitted, score }) => (
            <div key={student + assignment} style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 14, padding: "12px 14px", borderRadius: 10, background: COLORS.bgGlass, border: `1px solid ${COLORS.border}` }}>
              <Avatar name={student} size={34} />
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 14, fontWeight: 500 }}>{student}</div>
                <div style={{ fontSize: 12, color: COLORS.textMuted }}>{assignment} • {submitted}</div>
              </div>
              {score !== null ? (
                <div className="badge badge-green">{score}/100</div>
              ) : (
                <button className="btn-primary" style={{ padding: "6px 14px", fontSize: 12 }}>Grade</button>
              )}
            </div>
          ))}
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          <div className="glass-card" style={{ padding: 20 }}>
            <h3 className="syne" style={{ fontWeight: 700, fontSize: 15, marginBottom: 16 }}>Quick Actions</h3>
            {[["plus", "Create Course", COLORS.purple], ["file", "New Assignment", COLORS.blue], ["cpu", "Generate Quiz", COLORS.cyan], ["bell", "Send Announcement", COLORS.amber]].map(([ic, l, c]) => (
              <button key={l} className="btn-ghost" style={{ width: "100%", display: "flex", gap: 10, alignItems: "center", marginBottom: 10, padding: "11px 14px", justifyContent: "flex-start", fontSize: 13 }}>
                <Icon name={ic} size={14} color={c} /> {l}
              </button>
            ))}
          </div>
          <div className="glass-card" style={{ padding: 20 }}>
            <h3 className="syne" style={{ fontWeight: 700, fontSize: 15, marginBottom: 14 }}>Attendance Today</h3>
            <Donut pct={84} color={COLORS.green} size={80} />
            <div style={{ fontSize: 13, color: COLORS.textMuted, marginTop: 8, textAlign: "center" }}>84% attendance across all classes</div>
          </div>
        </div>
      </div>
    </div>
  );
};

// ─── ADMIN OVERVIEW ───────────────────────────────────────────────────────────
const AdminOverview = () => {
  const stats = [
    { label: "Total Users", value: "3,847", icon: "users", color: COLORS.purple, change: "+12%" },
    { label: "Active Courses", value: "142", icon: "book", color: COLORS.cyan, change: "+5%" },
    { label: "Revenue (MRR)", value: "₹2.4L", icon: "creditCard", color: COLORS.green, change: "+18%" },
    { label: "Avg. Completion", value: "67%", icon: "trending", color: COLORS.amber, change: "+3%" },
  ];
  const recentUsers = [
    { name: "Rahul Mehta", role: "student", joined: "2h ago", plan: "Pro" },
    { name: "Dr. Kavitha S.", role: "faculty", joined: "5h ago", plan: "Inst." },
    { name: "Ananya P.", role: "student", joined: "Yesterday", plan: "Free" },
    { name: "Vikram Nair", role: "student", joined: "Yesterday", plan: "Pro" },
  ];
  const monthlyRevenue = [180000, 195000, 210000, 198000, 225000, 240000];

  return (
    <div className="animate-in" style={{ padding: 28, display: "flex", flexDirection: "column", gap: 24 }}>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(200px,1fr))", gap: 16 }}>
        {stats.map(({ label, value, icon, color, change }) => (
          <div key={label} className="stat-card">
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 12 }}>
              <div style={{ background: `${color}18`, padding: 8, borderRadius: 8 }}>
                <Icon name={icon} size={16} color={color} />
              </div>
              <div className="badge badge-green" style={{ fontSize: 10 }}>{change}</div>
            </div>
            <div className="syne" style={{ fontSize: 28, fontWeight: 800, color, marginBottom: 4 }}>{value}</div>
            <div style={{ fontSize: 12, color: COLORS.textMuted }}>{label}</div>
          </div>
        ))}
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 320px", gap: 20 }}>
        {/* Revenue Chart */}
        <div className="glass-card" style={{ padding: 24 }}>
          <h3 className="syne" style={{ fontWeight: 700, fontSize: 16, marginBottom: 20 }}>Monthly Revenue</h3>
          <div style={{ display: "flex", alignItems: "flex-end", gap: 12, height: 140 }}>
            {monthlyRevenue.map((v, i) => {
              const max = Math.max(...monthlyRevenue);
              const pct = (v / max) * 100;
              const months = ["Jan","Feb","Mar","Apr","May","Jun"];
              return (
                <div key={i} style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", gap: 8 }}>
                  <div style={{ width: "100%", height: `${pct}%`, background: i === 5 ? `linear-gradient(180deg, ${COLORS.purple}, ${COLORS.purpleDark})` : `${COLORS.purple}30`, borderRadius: "4px 4px 0 0", transition: "height 0.5s ease", minHeight: 20, position: "relative" }}>
                    {i === 5 && <div style={{ position: "absolute", top: -22, width: "100%", textAlign: "center", fontSize: 10, color: COLORS.purpleLight, fontWeight: 600 }}>₹{(v/1000).toFixed(0)}K</div>}
                  </div>
                  <div style={{ fontSize: 10, color: COLORS.textDim }}>{months[i]}</div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Recent Users */}
        <div className="glass-card" style={{ padding: 20 }}>
          <h3 className="syne" style={{ fontWeight: 700, fontSize: 15, marginBottom: 16 }}>New Users</h3>
          {recentUsers.map(({ name, role, joined, plan }) => (
            <div key={name} style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 14 }}>
              <Avatar name={name} size={32} color={role === "faculty" ? COLORS.cyan : COLORS.purple} />
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 13, fontWeight: 500 }}>{name}</div>
                <div style={{ fontSize: 11, color: COLORS.textMuted, textTransform: "capitalize" }}>{role} • {joined}</div>
              </div>
              <div className={`badge ${plan === "Pro" ? "badge-purple" : plan === "Inst." ? "badge-green" : "badge-amber"}`} style={{ fontSize: 10 }}>{plan}</div>
            </div>
          ))}
          <button className="btn-ghost" style={{ width: "100%", padding: "8px", fontSize: 12, marginTop: 4 }}>View All Users →</button>
        </div>
      </div>

      {/* User Distribution */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 16 }}>
        {[["Students", 3124, COLORS.purple], ["Faculty", 287, COLORS.cyan], ["Admins", 12, COLORS.green]].map(([l, n, c]) => (
          <div key={l} className="stat-card" style={{ display: "flex", alignItems: "center", gap: 16 }}>
            <Donut pct={Math.round(n/38.47)} color={c} size={56} />
            <div>
              <div style={{ fontSize: 12, color: COLORS.textMuted, marginBottom: 4 }}>{l}</div>
              <div className="syne" style={{ fontSize: 22, fontWeight: 800, color: c }}>{n.toLocaleString()}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

// ─── ANALYTICS PAGE ───────────────────────────────────────────────────────────
const AnalyticsPage = ({ role }) => {
  const data = [65, 72, 68, 85, 78, 90, 88, 92, 87, 95, 91, 98];
  const months = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
  const max = Math.max(...data);

  return (
    <div className="animate-in" style={{ padding: 28 }}>
      <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr", gap: 20 }}>
        <div className="glass-card" style={{ padding: 24 }}>
          <h3 className="syne" style={{ fontWeight: 700, fontSize: 16, marginBottom: 24 }}>
            {role === "faculty" ? "Student Performance Trend" : "Platform Growth"}
          </h3>
          <div style={{ height: 200, display: "flex", alignItems: "flex-end", gap: 8 }}>
            {data.map((v, i) => (
              <div key={i} style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", gap: 6 }}>
                <div style={{ width: "100%", height: `${(v / max) * 180}px`, background: `linear-gradient(180deg, ${COLORS.purple}, ${COLORS.purpleDark}44)`, borderRadius: "3px 3px 0 0", transition: "height 0.5s" }} />
                <div style={{ fontSize: 9, color: COLORS.textDim, transform: "rotate(-45deg)", transformOrigin: "top left", whiteSpace: "nowrap" }}>{months[i]}</div>
              </div>
            ))}
          </div>
        </div>
        <div className="glass-card" style={{ padding: 24 }}>
          <h3 className="syne" style={{ fontWeight: 700, fontSize: 16, marginBottom: 24 }}>Category Distribution</h3>
          {[["Web Dev", 35, COLORS.purple], ["AI/ML", 28, COLORS.cyan], ["Cloud", 20, COLORS.amber], ["Other", 17, COLORS.green]].map(([l, p, c]) => (
            <div key={l} style={{ marginBottom: 16 }}>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}>
                <span style={{ fontSize: 13, color: COLORS.textMuted }}>{l}</span>
                <span style={{ fontSize: 13, fontWeight: 600, color: c }}>{p}%</span>
              </div>
              <div className="progress-bar">
                <div className="progress-fill" style={{ width: `${p}%`, background: `linear-gradient(90deg, ${c}, ${c}80)` }} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

// ─── USERS / REVENUE PAGES ────────────────────────────────────────────────────
const UsersPage = () => {
  const users = [
    { name: "Ananya Krishnan", email: "ananya@example.com", role: "student", plan: "Pro", status: "active", joined: "Jan 2025" },
    { name: "Dr. Kavitha S.", email: "kavitha@college.edu", role: "faculty", plan: "Inst.", status: "active", joined: "Dec 2024" },
    { name: "Rahul Mehta", email: "rahul@example.com", role: "student", plan: "Free", status: "active", joined: "May 2025" },
    { name: "Priya Singh", email: "priya@example.com", role: "student", plan: "Pro", status: "active", joined: "Feb 2025" },
    { name: "Vikram Nair", email: "vikram@example.com", role: "student", plan: "Pro", status: "inactive", joined: "Mar 2025" },
  ];
  return (
    <div className="animate-in" style={{ padding: 28 }}>
      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 20 }}>
        <input className="input-field" placeholder="Search users..." style={{ maxWidth: 300 }} />
        <button className="btn-primary" style={{ display: "flex", gap: 8, alignItems: "center" }}><Icon name="plus" size={14} /> Add User</button>
      </div>
      <div className="glass-card" style={{ overflow: "hidden", padding: 0 }}>
        <div style={{ padding: "14px 20px", borderBottom: `1px solid ${COLORS.border}`, display: "grid", gridTemplateColumns: "2fr 2fr 1fr 1fr 1fr 80px", gap: 12 }}>
          {["Name", "Email", "Role", "Plan", "Status", "Actions"].map(h => (
            <div key={h} style={{ fontSize: 11, fontWeight: 600, color: COLORS.textDim, textTransform: "uppercase" }}>{h}</div>
          ))}
        </div>
        {users.map(({ name, email, role, plan, status, joined }) => (
          <div key={name} style={{ padding: "14px 20px", borderBottom: `1px solid ${COLORS.border}`, display: "grid", gridTemplateColumns: "2fr 2fr 1fr 1fr 1fr 80px", gap: 12, alignItems: "center" }}>
            <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
              <Avatar name={name} size={32} color={role === "faculty" ? COLORS.cyan : COLORS.purple} />
              <span style={{ fontSize: 13, fontWeight: 500 }}>{name}</span>
            </div>
            <span style={{ fontSize: 13, color: COLORS.textMuted }}>{email}</span>
            <div className={`badge ${role === "faculty" ? "badge-blue" : role === "admin" ? "badge-red" : "badge-purple"}`} style={{ width: "fit-content", textTransform: "capitalize" }}>{role}</div>
            <div className={`badge ${plan === "Pro" ? "badge-purple" : plan === "Inst." ? "badge-green" : "badge-amber"}`} style={{ width: "fit-content" }}>{plan}</div>
            <div className={`badge ${status === "active" ? "badge-green" : "badge-red"}`} style={{ width: "fit-content", textTransform: "capitalize" }}>{status}</div>
            <div style={{ display: "flex", gap: 6 }}>
              <button style={{ background: "none", border: "none", cursor: "pointer", color: COLORS.textMuted, padding: 4 }}><Icon name="edit" size={14} /></button>
              <button style={{ background: "none", border: "none", cursor: "pointer", color: COLORS.red, padding: 4 }}><Icon name="trash" size={14} /></button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

const RevenuePage = () => (
  <div className="animate-in" style={{ padding: 28 }}>
    <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 16, marginBottom: 24 }}>
      {[["MRR", "₹2,40,000", COLORS.green, "+18%"], ["ARR", "₹28,80,000", COLORS.purple, "+22%"], ["New MRR", "₹42,000", COLORS.cyan, "+9%"], ["Churn", "2.1%", COLORS.amber, "-0.3%"]].map(([l, v, c, ch]) => (
        <div key={l} className="stat-card">
          <div style={{ fontSize: 12, color: COLORS.textMuted, marginBottom: 8 }}>{l}</div>
          <div className="syne" style={{ fontSize: 24, fontWeight: 800, color, marginBottom: 4 }}>{v}</div>
          <div className="badge badge-green" style={{ fontSize: 10 }}>{ch}</div>
        </div>
      ))}
    </div>
    <div className="glass-card" style={{ padding: 24 }}>
      <h3 className="syne" style={{ fontWeight: 700, fontSize: 16, marginBottom: 20 }}>Subscription Breakdown</h3>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 20 }}>
        {[["Free", 2180, COLORS.textDim, "56.6%"], ["Pro", 1340, COLORS.purple, "34.8%"], ["Institution", 327, COLORS.green, "8.5%"]].map(([plan, users, color, pct]) => (
          <div key={plan} style={{ textAlign: "center", padding: 24, borderRadius: 12, background: `${color}08`, border: `1px solid ${color}20` }}>
            <Donut pct={parseInt(pct)} color={color} size={72} />
            <div style={{ fontWeight: 600, fontSize: 15, marginTop: 12 }}>{plan}</div>
            <div style={{ fontSize: 13, color: COLORS.textMuted }}>{users.toLocaleString()} users</div>
          </div>
        ))}
      </div>
    </div>
  </div>
);

const SettingsPage = () => (
  <div className="animate-in" style={{ padding: 28, maxWidth: 640 }}>
    <div className="glass-card" style={{ padding: 28, marginBottom: 20 }}>
      <h3 className="syne" style={{ fontWeight: 700, fontSize: 16, marginBottom: 20 }}>Platform Settings</h3>
      {[["Platform Name", "GradSkills LMS"], ["Support Email", "support@gradskills.io"], ["Max Users per Plan", "10,000"]].map(([l, v]) => (
        <div key={l} style={{ marginBottom: 20 }}>
          <label style={{ fontSize: 13, color: COLORS.textMuted, display: "block", marginBottom: 8 }}>{l}</label>
          <input className="input-field" defaultValue={v} />
        </div>
      ))}
      <button className="btn-primary">Save Changes</button>
    </div>
    <div className="glass-card" style={{ padding: 28 }}>
      <h3 className="syne" style={{ fontWeight: 700, fontSize: 16, marginBottom: 20 }}>AI Configuration</h3>
      <div style={{ marginBottom: 20 }}>
        <label style={{ fontSize: 13, color: COLORS.textMuted, display: "block", marginBottom: 8 }}>Gemini API Key</label>
        <input className="input-field" type="password" defaultValue="••••••••••••••••••••" />
      </div>
      <div style={{ marginBottom: 20 }}>
        <label style={{ fontSize: 13, color: COLORS.textMuted, display: "block", marginBottom: 8 }}>Daily AI Query Limit (Free Plan)</label>
        <input className="input-field" defaultValue="10" type="number" />
      </div>
      <button className="btn-primary">Update AI Settings</button>
    </div>
  </div>
);

// ─── STUDENTS PAGE (Faculty) ──────────────────────────────────────────────────
const StudentsPage = () => {
  const students = [
    { name: "Ananya Krishnan", course: "Advanced React", progress: 88, attendance: 94, score: 91 },
    { name: "Rohan Mehta", course: "DSA", progress: 72, attendance: 88, score: 84 },
    { name: "Priya Singh", course: "Machine Learning", progress: 65, attendance: 91, score: 78 },
    { name: "Karthik Nair", course: "System Design", progress: 55, attendance: 82, score: 70 },
    { name: "Divya Patel", course: "Advanced React", progress: 79, attendance: 96, score: 85 },
  ];
  return (
    <div className="animate-in" style={{ padding: 28 }}>
      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 20 }}>
        <input className="input-field" placeholder="Search students..." style={{ maxWidth: 300 }} />
        <button className="btn-primary" style={{ display: "flex", gap: 8, alignItems: "center" }}><Icon name="bell" size={14} /> Send Announcement</button>
      </div>
      <div className="glass-card" style={{ overflow: "hidden", padding: 0 }}>
        <div style={{ padding: "14px 20px", borderBottom: `1px solid ${COLORS.border}`, display: "grid", gridTemplateColumns: "2fr 2fr 1fr 1fr 1fr", gap: 12 }}>
          {["Student", "Course", "Progress", "Attendance", "Avg Score"].map(h => (
            <div key={h} style={{ fontSize: 11, fontWeight: 600, color: COLORS.textDim, textTransform: "uppercase" }}>{h}</div>
          ))}
        </div>
        {students.map(({ name, course, progress, attendance, score }) => (
          <div key={name} style={{ padding: "14px 20px", borderBottom: `1px solid ${COLORS.border}`, display: "grid", gridTemplateColumns: "2fr 2fr 1fr 1fr 1fr", gap: 12, alignItems: "center" }}>
            <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
              <Avatar name={name} size={32} />
              <span style={{ fontSize: 13, fontWeight: 500 }}>{name}</span>
            </div>
            <span style={{ fontSize: 13, color: COLORS.textMuted }}>{course}</span>
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <div className="progress-bar" style={{ flex: 1 }}>
                <div className="progress-fill" style={{ width: `${progress}%` }} />
              </div>
              <span style={{ fontSize: 12, color: COLORS.textMuted, minWidth: 32 }}>{progress}%</span>
            </div>
            <div style={{ fontSize: 14, color: attendance >= 90 ? COLORS.green : COLORS.amber, fontWeight: 500 }}>{attendance}%</div>
            <div style={{ fontSize: 14, color: score >= 80 ? COLORS.green : score >= 60 ? COLORS.amber : COLORS.red, fontWeight: 600 }}>{score}%</div>
          </div>
        ))}
      </div>
    </div>
  );
};

// ─── MAIN APP SHELL ───────────────────────────────────────────────────────────
const DashboardShell = ({ user, onLogout }) => {
  const [activeTab, setActiveTab] = useState("overview");
  const [collapsed, setCollapsed] = useState(false);

  const tabTitles = {
    overview: "Dashboard Overview",
    courses: "Courses",
    assignments: "Assignments",
    ai: "AI Assistant",
    leaderboard: "Leaderboard",
    notifications: "Notifications",
    certificates: "Certificates",
    analytics: "Analytics",
    students: "Students",
    users: "User Management",
    revenue: "Revenue & Billing",
    settings: "Settings",
  };

  const renderContent = () => {
    if (user.role === "student") {
      switch (activeTab) {
        case "overview": return <StudentOverview />;
        case "courses": return <CoursesPage role="student" />;
        case "assignments": return <AssignmentsPage role="student" />;
        case "ai": return <AIAssistantPage userRole="student" />;
        case "leaderboard": return <LeaderboardPage />;
        case "notifications": return <NotificationsPage />;
        case "certificates": return <CertificatesPage />;
        default: return <StudentOverview />;
      }
    }
    if (user.role === "faculty") {
      switch (activeTab) {
        case "overview": return <FacultyOverview />;
        case "courses": return <CoursesPage role="faculty" />;
        case "students": return <StudentsPage />;
        case "assignments": return <AssignmentsPage role="faculty" />;
        case "ai": return <AIAssistantPage userRole="faculty" />;
        case "analytics": return <AnalyticsPage role="faculty" />;
        case "notifications": return <NotificationsPage />;
        default: return <FacultyOverview />;
      }
    }
    if (user.role === "admin") {
      switch (activeTab) {
        case "overview": return <AdminOverview />;
        case "users": return <UsersPage />;
        case "courses": return <CoursesPage role="admin" />;
        case "analytics": return <AnalyticsPage role="admin" />;
        case "revenue": return <RevenuePage />;
        case "notifications": return <NotificationsPage />;
        case "settings": return <SettingsPage />;
        default: return <AdminOverview />;
      }
    }
  };

  return (
    <div style={{ display: "flex", height: "100vh", background: COLORS.bg, overflow: "hidden" }}>
      <Sidebar user={user} activeTab={activeTab} setActiveTab={setActiveTab} onLogout={onLogout} collapsed={collapsed} setCollapsed={setCollapsed} />
      <div style={{ flex: 1, display: "flex", flexDirection: "column", overflow: "hidden" }}>
        <TopBar title={tabTitles[activeTab] || "Dashboard"} user={user} />
        <main style={{ flex: 1, overflowY: "auto" }}>
          {renderContent()}
        </main>
      </div>
    </div>
  );
};

// ─── ROOT APP ─────────────────────────────────────────────────────────────────
export default function App() {
  const [page, setPage] = useState("landing");
  const [user, setUser] = useState(null);

  const handleLogin = (userData) => {
    setUser(userData);
    setPage("dashboard");
  };
  const handleLogout = () => {
    setUser(null);
    setPage("landing");
  };

  return (
    <>
      <GlobalStyles />
      {page === "landing" && <LandingPage onNavigate={setPage} />}
      {page === "login" && <AuthPage mode="login" onNavigate={setPage} onLogin={handleLogin} />}
      {page === "register" && <AuthPage mode="register" onNavigate={setPage} onLogin={handleLogin} />}
      {page === "dashboard" && user && <DashboardShell user={user} onLogout={handleLogout} />}
    </>
  );
}
