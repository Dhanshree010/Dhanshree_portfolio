// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
//  DHANSHREE BHORKAR — AI/ML Portfolio + Secure Admin Panel + Cloud Sync
//  Admin Access  →  http://localhost:5173/#admin
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
import { useState, useEffect, useRef, useCallback } from "react";
import { motion, AnimatePresence, useInView } from "framer-motion";
import {
  Mail, Phone, Download, Menu, X, ChevronDown, Sun, Moon, Send,
  Brain, BarChart2, Database, Layers, Plus, Trash2, Edit2, Save,
  LogOut, Eye, EyeOff, Check, AlertTriangle, LayoutDashboard,
  FolderOpen, Award, Briefcase, BookOpen, Link2, RefreshCw,
  ExternalLink, Calendar, Building2, BadgeCheck, Image as ImageIcon, Cloud, CloudCheck
} from "lucide-react";

// ─── ⚠️ ADMIN CREDENTIALS ───────────────────────────────────────────────────
const ADMIN_USER = "Dhanshree@admin";
const ADMIN_PASS = "Dhanshree010@310504";

// ─── BACKEND API CONFIGURATION ────────────────────────────────────────────────
const BACKEND_URL = import.meta.env.VITE_BACKEND_URL || (window.location.hostname === "localhost" ? "http://localhost:5000" : "");

// Helper: sync portfolio content to MongoDB backend
async function syncContentToBackend(allData) {
  try {
    const res = await fetch(`${BACKEND_URL}/api/content`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(allData)
    });
    const data = await res.json();
    return data.success;
  } catch (err) {
    console.warn("Backend cloud sync error:", err);
    return false;
  }
}

// ─── BRAND SVG ICONS ──────────────────────────────────────────────────────────
const GithubIcon = ({ size = 20, ...p }) => (
  <svg viewBox="0 0 24 24" width={size} height={size} fill="currentColor" {...p}>
    <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z" />
  </svg>
);
const LinkedinIcon = ({ size = 20, ...p }) => (
  <svg viewBox="0 0 24 24" width={size} height={size} fill="currentColor" {...p}>
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
  </svg>
);

// ─── ACCENT + THEMES ──────────────────────────────────────────────────────────
const A = { c: "#00d4ff", p: "#a855f7", g: "#06ffa5" };
const DARK = { bg: "#060b18", nav: "rgba(6,11,24,0.92)", card: "rgba(255,255,255,0.035)", cardH: "rgba(255,255,255,0.065)", border: "rgba(255,255,255,0.07)", text: "#e2e8f0", muted: "#94a3b8", dim: "#4a5568" };
const LIGHT = { bg: "#f0f6ff", nav: "rgba(240,246,255,0.92)", card: "rgba(255,255,255,0.7)", cardH: "rgba(255,255,255,0.96)", border: "rgba(0,0,0,0.07)", text: "#0f172a", muted: "#475569", dim: "#94a3b8" };
const gt = (d) => (d ? DARK : LIGHT);

// ─── CATEGORY ACCENT COLORS ───────────────────────────────────────────────────
const CAT_COLOR = {
  "AI/ML": "#00d4ff",
  "Programming": "#a855f7",
  "Analytics": "#06ffa5",
  "Tools": "#f472b6",
  "Databases": "#fb923c",
  "Other": "#94a3b8",
};
const ACLR = ["#00d4ff", "#a855f7", "#06ffa5", "#f472b6", "#fb923c"];
const ACCENT_OPTS = [
  { ac: "#00d4ff", bg: "linear-gradient(135deg,rgba(0,212,255,0.12),rgba(6,255,165,0.04))" },
  { ac: "#a855f7", bg: "linear-gradient(135deg,rgba(168,85,247,0.12),rgba(255,107,157,0.04))" },
  { ac: "#06ffa5", bg: "linear-gradient(135deg,rgba(6,255,165,0.12),rgba(0,212,255,0.04))" },
  { ac: "#f472b6", bg: "linear-gradient(135deg,rgba(244,114,182,0.12),rgba(168,85,247,0.04))" },
  { ac: "#fb923c", bg: "linear-gradient(135deg,rgba(251,146,60,0.12),rgba(244,114,182,0.04))" },
];

// ─── DEFAULT DATA ─────────────────────────────────────────────────────────────
const DEF_SKILLS = [
  { id: 1, name: "Python", category: "Programming", icon: "🐍" },
  { id: 2, name: "Machine Learning", category: "AI/ML", icon: "🤖" },
  { id: 3, name: "Deep Learning", category: "AI/ML", icon: "🧠" },
  { id: 4, name: "Data Analysis", category: "Analytics", icon: "📊" },
  { id: 5, name: "SQL", category: "Databases", icon: "🗄️" },
  { id: 6, name: "EDA", category: "Analytics", icon: "🔍" },
  { id: 7, name: "Data Visualization", category: "Analytics", icon: "📈" },
  { id: 8, name: "TensorFlow", category: "AI/ML", icon: "🔥" },
  { id: 9, name: "Pandas", category: "AI/ML", icon: "🐼" },
  { id: 10, name: "Scikit-learn", category: "AI/ML", icon: "⚙️" },
  { id: 11, name: "NumPy", category: "AI/ML", icon: "🔢" },
  { id: 12, name: "Seaborn", category: "Analytics", icon: "🎨" },
  { id: 13, name: "Matplotlib", category: "Analytics", icon: "📉" },
  { id: 14, name: "Keras", category: "AI/ML", icon: "🔬" },
  { id: 15, name: "OpenCV", category: "AI/ML", icon: "👁️" },
  { id: 16, name: "Jupyter Notebook", category: "Tools", icon: "📓" },
  { id: 17, name: "Google Colab", category: "Tools", icon: "☁️" },
  { id: 18, name: "Power BI", category: "Tools", icon: "💡" },
  { id: 19, name: "Git / GitHub", category: "Tools", icon: "🐙" },
  { id: 20, name: "Tableau", category: "Tools", icon: "📊" },
  { id: 21, name: "MySQL", category: "Databases", icon: "💾" },
  { id: 22, name: "Excel", category: "Tools", icon: "📋" },
  { id: 23, name: "VS Code", category: "Tools", icon: "💻" },
];

const DEF_PROJECTS = [
  { id: 1, e: "🎓", title: "Student Performance Analysis & Prediction", desc: "End-to-end ML pipeline predicting academic outcomes from behavioral and study pattern data, featuring comprehensive EDA, feature engineering, and ensemble model evaluation.", tech: ["Python", "Pandas", "Scikit-learn", "Seaborn"], github: "https://github.com/Dhanshree010", demo: "", ac: A.c, bg: "linear-gradient(135deg,rgba(0,212,255,0.12),rgba(6,255,165,0.04))" },
  { id: 2, e: "📊", title: "Sales Data Analytics Dashboard", desc: "Interactive BI dashboard delivering real-time business intelligence across sales trends, regional performance metrics, and executive-level KPI tracking.", tech: ["Power BI", "SQL", "Excel"], github: "https://github.com/Dhanshree010", demo: "", ac: A.p, bg: "linear-gradient(135deg,rgba(168,85,247,0.12),rgba(255,107,157,0.04))" },
  { id: 3, e: "🧠", title: "CNN Image Classification", desc: "High-accuracy deep learning classifier using CNNs with transfer learning and data augmentation, achieving state-of-the-art results on benchmark image datasets.", tech: ["TensorFlow", "Keras", "OpenCV", "Python"], github: "https://github.com/Dhanshree010", demo: "", ac: A.g, bg: "linear-gradient(135deg,rgba(6,255,165,0.12),rgba(0,212,255,0.04))" },
];

const DEF_EXP = [
  { id: 1, title: "Android Developer Virtual Internship", role: "Android Developer Intern", org: "EduSkills AICTE", duration: "Jun 2023 – Aug 2023", desc: "Completed virtual internship in Android application development, gaining expertise in mobile frameworks, UI/UX design, and agile development practices.", certLink: "", projectLink: "", ac: A.c },
  { id: 2, title: "Microsoft Azure AI Training Program", role: "AI Trainee", org: "Microsoft", duration: "Sep 2023 – Nov 2023", desc: "Intensive Azure AI training covering cognitive services, ML deployment, cloud architecture, and enterprise-grade AI solution development.", certLink: "", projectLink: "", ac: A.p },
];

const DEF_CERTS = [
  { id: 1, n: "Database Management Systems", org: "NPTEL", yr: "2023", verifyLink: "", thumbUrl: "", ac: A.c },
  { id: 2, n: "Machine Learning", org: "NPTEL", yr: "2023", verifyLink: "", thumbUrl: "", ac: A.p },
  { id: 3, n: "Data Analytics with Python", org: "NPTEL", yr: "2023", verifyLink: "", thumbUrl: "", ac: A.g },
];

const DEF_ACHS = [
  { id: 1, ico: "🏆", title: "Top 100 – Central India Hackathon", sub: "Nagpur 3.0", desc: "Achieved elite Top 100 ranking among hundreds of teams in one of Central India's most competitive hackathons.", certLink: "", thumbUrl: "", date: "2023", extUrl: "", ac: A.c },
  { id: 2, ico: "🚀", title: "ISRO Hackathon Participant", sub: "Indian Space Research Organisation", desc: "Selected participant tackling space technology and satellite data science challenges at ISRO's prestigious national hackathon.", certLink: "", thumbUrl: "", date: "2023", extUrl: "", ac: A.p },
];

const DEF_RESUME = [
  { id: 1, l: "AI/ML Resume", d: "Machine learning projects and AI research focus", href: "#", ac: A.c },
  { id: 2, l: "Data Science Resume", d: "Data science pipeline and analytics showcase", href: "#", ac: A.p },
  { id: 3, l: "Data Analyst Resume", d: "BI tools, SQL, and visualization expertise", href: "#", ac: A.g },
];

// ─── LOCALSTORAGE HOOK ────────────────────────────────────────────────────────
function useLStorage(key, def) {
  const [val, setVal] = useState(() => {
    try { const s = localStorage.getItem(key); return s ? JSON.parse(s) : def; }
    catch { return def; }
  });
  const update = useCallback((v) => {
    setVal(prev => {
      const next = typeof v === "function" ? v(prev) : v;
      try { localStorage.setItem(key, JSON.stringify(next)); } catch (err) { console.warn("LocalStorage save error:", err); }
      return next;
    });
  }, [key]);
  return [val, update];
}

// ─── ANIMATION VARIANTS ───────────────────────────────────────────────────────
const fUp = { hidden: { opacity: 0, y: 36 }, visible: { opacity: 1, y: 0, transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] } } };
const stg = (i = 0) => ({ hidden: { opacity: 0, y: 28 }, visible: { opacity: 1, y: 0, transition: { delay: i * 0.1, duration: 0.55, ease: [0.22, 1, 0.36, 1] } } });

// ══════════════════════════════════════════════════════════════════════════════
//  ADMIN PRIMITIVES
// ══════════════════════════════════════════════════════════════════════════════
function Modal({ open, onClose, title, children, wide = false }) {
  useEffect(() => { document.body.style.overflow = open ? "hidden" : ""; return () => { document.body.style.overflow = ""; }; }, [open]);
  if (!open) return null;
  return (
    <div style={{ position: "fixed", inset: 0, zIndex: 500, display: "flex", alignItems: "center", justifyContent: "center", padding: 16 }}>
      <div style={{ position: "absolute", inset: 0, background: "rgba(0,0,0,0.78)", backdropFilter: "blur(4px)" }} onClick={onClose} />
      <motion.div initial={{ opacity: 0, scale: 0.92, y: 16 }} animate={{ opacity: 1, scale: 1, y: 0 }} transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
        style={{ position: "relative", width: "100%", maxWidth: wide ? 700 : 540, maxHeight: "88vh", overflowY: "auto", background: "#0d1526", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 18, padding: 28, boxShadow: "0 32px 64px rgba(0,0,0,0.6)" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
          <h3 style={{ fontFamily: "'Exo 2',sans-serif", fontWeight: 700, fontSize: 17, color: "#e2e8f0", margin: 0 }}>{title}</h3>
          <button onClick={onClose} style={{ background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 8, padding: 6, cursor: "pointer", color: "#94a3b8", display: "flex" }}><X size={15} /></button>
        </div>
        {children}
      </motion.div>
    </div>
  );
}

function Field({ label, value, onChange, type = "text", placeholder = "", multiline = false, rows = 3, hint = "" }) {
  const base = { width: "100%", padding: "10px 14px", borderRadius: 9, background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.1)", color: "#e2e8f0", fontFamily: "'Karla',sans-serif", fontSize: 14, outline: "none", boxSizing: "border-box", resize: "vertical", transition: "border-color 0.2s" };
  return (
    <div style={{ marginBottom: 14 }}>
      {label && <label style={{ display: "block", color: "#94a3b8", fontFamily: "'Karla',sans-serif", fontSize: 11, fontWeight: 700, letterSpacing: 1.5, textTransform: "uppercase", marginBottom: 6 }}>{label}</label>}
      {multiline
        ? <textarea value={value} onChange={e => onChange(e.target.value)} placeholder={placeholder} rows={rows} style={base} onFocus={e => e.target.style.borderColor = "#00d4ff55"} onBlur={e => e.target.style.borderColor = "rgba(255,255,255,0.1)"} />
        : <input type={type} value={value} onChange={e => onChange(e.target.value)} placeholder={placeholder} style={base} onFocus={e => e.target.style.borderColor = "#00d4ff55"} onBlur={e => e.target.style.borderColor = "rgba(255,255,255,0.1)"} />
      }
      {hint && <p style={{ color: "#4a5568", fontFamily: "'Karla',sans-serif", fontSize: 11, marginTop: 3 }}>{hint}</p>}
    </div>
  );
}

function Btn({ children, onClick, variant = "primary", sz = "md", icon, disabled = false, style = {} }) {
  const pad = sz === "sm" ? "5px 11px" : sz === "lg" ? "12px 24px" : "8px 16px";
  const fs = sz === "sm" ? 12 : sz === "lg" ? 15 : 13;
  const cfg = {
    primary: { bg: `linear-gradient(135deg,${A.c},${A.p})`, color: "#fff", border: "none" },
    ghost: { bg: "rgba(255,255,255,0.05)", color: "#94a3b8", border: "1px solid rgba(255,255,255,0.1)" },
    danger: { bg: "rgba(255,80,80,0.1)", color: "#ff6b6b", border: "1px solid rgba(255,80,80,0.25)" },
    success: { bg: "rgba(6,255,165,0.1)", color: "#06ffa5", border: "1px solid rgba(6,255,165,0.25)" },
  };
  const c = cfg[variant] || cfg.ghost;
  return (
    <motion.button onClick={onClick} disabled={disabled} whileHover={{ scale: disabled ? 1 : 1.03 }} whileTap={{ scale: 0.97 }}
      style={{ padding: pad, borderRadius: 8, border: c.border, cursor: disabled ? "not-allowed" : "pointer", background: c.bg, color: c.color, fontFamily: "'Karla',sans-serif", fontWeight: 600, fontSize: fs, display: "inline-flex", alignItems: "center", gap: 6, opacity: disabled ? 0.5 : 1, whiteSpace: "nowrap", ...style }}>
      {icon}{children}
    </motion.button>
  );
}

function Toast({ msg }) {
  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 20 }}
      style={{ position: "fixed", bottom: 28, left: "50%", transform: "translateX(-50%)", background: "rgba(6,255,165,0.14)", border: "1px solid rgba(6,255,165,0.4)", borderRadius: 100, padding: "9px 22px", display: "flex", alignItems: "center", gap: 8, zIndex: 600, backdropFilter: "blur(12px)", whiteSpace: "nowrap" }}>
      <Check size={13} color={A.g} /><span style={{ color: A.g, fontFamily: "'Karla',sans-serif", fontSize: 13, fontWeight: 700 }}>{msg}</span>
    </motion.div>
  );
}

function ColorPicker({ value, onChange }) {
  return (
    <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
      {ACLR.map(col => (
        <button key={col} onClick={() => onChange(col)} style={{ width: 28, height: 28, borderRadius: "50%", background: col, border: `3px solid ${value === col ? "#fff" : "transparent"}`, cursor: "pointer", transition: "border 0.15s", flexShrink: 0 }} />
      ))}
    </div>
  );
}

function ThumbPreview({ url, fallbackIcon = "🖼️", size = 80 }) {
  const [err, setErr] = useState(false);
  if (!url || err) return (
    <div style={{ width: size, height: size, borderRadius: 10, background: "rgba(255,255,255,0.04)", border: "1px dashed rgba(255,255,255,0.15)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 24, flexShrink: 0 }}>
      {fallbackIcon}
    </div>
  );
  return <img src={url} onError={() => setErr(true)} style={{ width: size, height: size, borderRadius: 10, objectFit: "cover", flexShrink: 0, border: "1px solid rgba(255,255,255,0.1)" }} />;
}

// ══════════════════════════════════════════════════════════════════════════════
//  EDITORS (SKILLS, PROJECTS, EXP, CERTS, ACHS, RESUME)
// ══════════════════════════════════════════════════════════════════════════════
function SkillsEditor({ skills, setSkills }) {
  const categories = ["All", ...new Set(skills.map(s => s.category))];
  const [activeCat, setActiveCat] = useState("All");
  const [modal, setModal] = useState(null);
  const [draft, setDraft] = useState({ name: "", category: "AI/ML", icon: "⚙️" });
  const [toast, setToast] = useState("");
  const show = (m) => { setToast(m); setTimeout(() => setToast(""), 2200); };

  const filtered = activeCat === "All" ? skills : skills.filter(s => s.category === activeCat);

  const save = () => {
    if (!draft.name.trim()) return;
    if (modal === "edit") {
      setSkills(skills.map(s => s.id === draft.id ? draft : s));
      show("Skill updated & synced to cloud!");
    } else {
      setSkills([...skills, { ...draft, id: Date.now() }]);
      show("Skill added & synced to cloud!");
    }
    setModal(null);
  };

  const del = (id) => { setSkills(skills.filter(s => s.id !== id)); show("Deleted & synced!"); };

  return (
    <div>
      <AnimatePresence>{toast && <Toast msg={toast} />}</AnimatePresence>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16, flexWrap: "wrap", gap: 10 }}>
        <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
          {categories.map(cat => (
            <button key={cat} onClick={() => setActiveCat(cat)}
              style={{ padding: "5px 12px", borderRadius: 20, border: `1px solid ${activeCat === cat ? A.c + "44" : "rgba(255,255,255,0.1)"}`, background: activeCat === cat ? A.c + "14" : "rgba(255,255,255,0.03)", color: activeCat === cat ? A.c : "#94a3b8", fontFamily: "'Karla',sans-serif", fontSize: 12, cursor: "pointer" }}>
              {cat} {cat === "All" ? `(${skills.length})` : `(${skills.filter(s => s.category === cat).length})`}
            </button>
          ))}
        </div>
        <Btn sz="sm" icon={<Plus size={12} />} onClick={() => { setDraft({ name: "", category: "AI/ML", icon: "⚙️" }); setModal("add"); }}>Add Skill</Btn>
      </div>

      <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
        {filtered.length === 0
          ? <div style={{ padding: 24, color: "#4a5568", fontFamily: "'Karla',sans-serif", fontSize: 14 }}>No skills in this category.</div>
          : filtered.map(s => {
            const col = CAT_COLOR[s.category] || "#94a3b8";
            return (
              <div key={s.id} style={{ display: "inline-flex", alignItems: "center", gap: 8, padding: "8px 14px", borderRadius: 10, background: `${col}12`, border: `1px solid ${col}30`, position: "relative" }}>
                <span style={{ fontSize: 16 }}>{s.icon}</span>
                <span style={{ color: "#e2e8f0", fontFamily: "'Karla',sans-serif", fontSize: 13, fontWeight: 600 }}>{s.name}</span>
                <span style={{ fontSize: 10, color: col, fontFamily: "'Karla',sans-serif", fontWeight: 700, padding: "1px 6px", borderRadius: 100, background: col + "14" }}>{s.category}</span>
                <div style={{ display: "flex", gap: 2, marginLeft: 4 }}>
                  <button onClick={() => { setDraft({ ...s }); setModal("edit"); }} style={{ background: "rgba(255,255,255,0.06)", border: "none", borderRadius: 5, padding: "2px 5px", cursor: "pointer", color: "#94a3b8", display: "flex" }}><Edit2 size={11} /></button>
                  <button onClick={() => del(s.id)} style={{ background: "rgba(255,80,80,0.1)", border: "none", borderRadius: 5, padding: "2px 5px", cursor: "pointer", color: "#ff6b6b", display: "flex" }}><Trash2 size={11} /></button>
                </div>
              </div>
            );
          })
        }
      </div>

      <Modal open={modal === "add" || modal === "edit"} onClose={() => setModal(null)} title={modal === "add" ? "Add Skill" : "Edit Skill"}>
        <div style={{ display: "grid", gridTemplateColumns: "60px 1fr", gap: 10 }}>
          <div>
            <label style={{ display: "block", color: "#94a3b8", fontFamily: "'Karla',sans-serif", fontSize: 11, fontWeight: 700, letterSpacing: 1.2, textTransform: "uppercase", marginBottom: 6 }}>Icon</label>
            <input value={draft.icon} onChange={e => setDraft({ ...draft, icon: e.target.value })}
              style={{ width: "100%", padding: 8, borderRadius: 9, background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.1)", color: "#e2e8f0", fontSize: 22, textAlign: "center", outline: "none" }} />
          </div>
          <Field label="Skill Name" value={draft.name} onChange={v => setDraft({ ...draft, name: v })} placeholder="e.g. Python, TensorFlow…" />
        </div>
        <div style={{ marginBottom: 14 }}>
          <label style={{ display: "block", color: "#94a3b8", fontFamily: "'Karla',sans-serif", fontSize: 11, fontWeight: 700, letterSpacing: 1.5, textTransform: "uppercase", marginBottom: 8 }}>Category</label>
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
            {Object.keys(CAT_COLOR).map(cat => (
              <button key={cat} onClick={() => setDraft({ ...draft, category: cat })}
                style={{ padding: "5px 12px", borderRadius: 20, border: `1px solid ${draft.category === cat ? CAT_COLOR[cat] + "55" : "rgba(255,255,255,0.1)"}`, background: draft.category === cat ? CAT_COLOR[cat] + "14" : "rgba(255,255,255,0.03)", color: draft.category === cat ? CAT_COLOR[cat] : "#94a3b8", fontFamily: "'Karla',sans-serif", fontSize: 13, cursor: "pointer" }}>
                {cat}
              </button>
            ))}
          </div>
        </div>
        <div style={{ display: "flex", gap: 8, justifyContent: "flex-end" }}>
          <Btn variant="ghost" onClick={() => setModal(null)}>Cancel</Btn>
          <Btn icon={<Save size={13} />} onClick={save}>Save Skill</Btn>
        </div>
      </Modal>
    </div>
  );
}

const createBlankProject = () => ({ id: 0, e: "🚀", title: "", desc: "", tech: [], github: "", demo: "", ac: A.c, bg: ACCENT_OPTS[0].bg });
function ProjectsEditor({ projects, setProjects }) {
  const [modal, setModal] = useState(false); const [draft, setDraft] = useState(createBlankProject);
  const [techStr, setTechStr] = useState(""); const [toast, setToast] = useState(""); const [isEdit, setIsEdit] = useState(false);
  const show = (m) => { setToast(m); setTimeout(() => setToast(""), 2200); };
  const openAdd = () => { setDraft({ ...createBlankProject(), id: Date.now() }); setTechStr(""); setIsEdit(false); setModal(true); };
  const openEdit = (p) => { setDraft({ ...p }); setTechStr(p.tech.join(", ")); setIsEdit(true); setModal(true); };
  const save = () => {
    if (!draft.title.trim()) return;
    const final = { ...draft, tech: techStr.split(",").map(t => t.trim()).filter(Boolean) };
    if (isEdit) setProjects(projects.map(p => p.id === final.id ? final : p));
    else setProjects([...projects, final]);
    setModal(false); show(isEdit ? "Updated & Synced!" : "Added & Synced!");
  };
  const del = (id) => { setProjects(projects.filter(p => p.id !== id)); show("Deleted!"); };
  const moveUp = (i) => { if (i === 0) return; const a = [...projects];[a[i - 1], a[i]] = [a[i], a[i - 1]]; setProjects(a); };
  const moveDn = (i) => { if (i === projects.length - 1) return; const a = [...projects];[a[i], a[i + 1]] = [a[i + 1], a[i]]; setProjects(a); };
  return (
    <div>
      <AnimatePresence>{toast && <Toast msg={toast} />}</AnimatePresence>
      <div style={{ display: "flex", justifyContent: "flex-end", marginBottom: 14 }}><Btn icon={<Plus size={14} />} onClick={openAdd}>Add Project</Btn></div>
      <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
        {projects.length === 0 ? <div style={{ padding: 28, textAlign: "center", color: "#4a5568", fontFamily: "'Karla',sans-serif", border: "1px dashed rgba(255,255,255,0.08)", borderRadius: 12 }}>No projects yet.</div>
          : projects.map((p, i) => (
            <div key={p.id} style={{ display: "flex", alignItems: "center", gap: 10, padding: "12px 14px", background: "rgba(255,255,255,0.02)", borderLeft: `3px solid ${p.ac}`, border: "1px solid rgba(255,255,255,0.05)", borderRadius: 12 }}>
              <span style={{ fontSize: 22, minWidth: 28 }}>{p.e}</span>
              <div style={{ flex: 1, minWidth: 0 }}>
                <p style={{ color: "#e2e8f0", fontFamily: "'Exo 2',sans-serif", fontWeight: 700, fontSize: 14, margin: "0 0 4px", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{p.title || "Untitled"}</p>
                <div style={{ display: "flex", gap: 5, flexWrap: "wrap" }}>{p.tech.slice(0, 3).map(t => <span key={t} style={{ padding: "1px 7px", borderRadius: 100, background: p.ac + "14", color: p.ac, fontFamily: "'Karla',sans-serif", fontSize: 11, fontWeight: 600 }}>{t}</span>)}{p.tech.length > 3 && <span style={{ color: "#4a5568", fontSize: 11 }}>+{p.tech.length - 3}</span>}</div>
              </div>
              <div style={{ display: "flex", gap: 4, flexShrink: 0 }}>
                <button onClick={() => moveUp(i)} style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)", borderRadius: 6, padding: "4px 7px", cursor: i === 0 ? "not-allowed" : "pointer", color: i === 0 ? "#2a3040" : "#94a3b8", fontSize: 12 }}>↑</button>
                <button onClick={() => moveDn(i)} style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)", borderRadius: 6, padding: "4px 7px", cursor: i === projects.length - 1 ? "not-allowed" : "pointer", color: i === projects.length - 1 ? "#2a3040" : "#94a3b8", fontSize: 12 }}>↓</button>
                <Btn sz="sm" variant="ghost" icon={<Edit2 size={12} />} onClick={() => openEdit(p)}>Edit</Btn>
                <Btn sz="sm" variant="danger" icon={<Trash2 size={12} />} onClick={() => del(p.id)} />
              </div>
            </div>
          ))}
      </div>
      <Modal open={modal} onClose={() => setModal(false)} title={isEdit ? "Edit Project" : "Add Project"} wide>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 60px", gap: 10 }}>
          <Field label="Project Title" value={draft.title} onChange={v => setDraft({ ...draft, title: v })} placeholder="e.g. Student Performance Analysis" />
          <div><label style={{ display: "block", color: "#94a3b8", fontFamily: "'Karla',sans-serif", fontSize: 11, fontWeight: 700, letterSpacing: 1.2, textTransform: "uppercase", marginBottom: 6 }}>Emoji</label><input value={draft.e} onChange={e => setDraft({ ...draft, e: e.target.value })} style={{ width: "100%", padding: 8, borderRadius: 9, background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.1)", color: "#e2e8f0", fontSize: 22, textAlign: "center", outline: "none" }} /></div>
        </div>
        <Field label="Description" value={draft.desc} onChange={v => setDraft({ ...draft, desc: v })} multiline rows={3} placeholder="What this project does…" />
        <Field label="Tech Stack (comma-separated)" value={techStr} onChange={setTechStr} placeholder="Python, TensorFlow, Pandas" />
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
          <Field label="GitHub URL" value={draft.github} onChange={v => setDraft({ ...draft, github: v })} placeholder="https://github.com/…" type="url" />
          <Field label="Live Demo URL" value={draft.demo} onChange={v => setDraft({ ...draft, demo: v })} placeholder="https://…" type="url" />
        </div>
        <div style={{ marginBottom: 18 }}>
          <label style={{ display: "block", color: "#94a3b8", fontFamily: "'Karla',sans-serif", fontSize: 11, fontWeight: 700, letterSpacing: 1.5, textTransform: "uppercase", marginBottom: 8 }}>Accent Color</label>
          <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>{ACCENT_OPTS.map(o => <button key={o.ac} onClick={() => setDraft({ ...draft, ac: o.ac, bg: o.bg })} style={{ width: 30, height: 30, borderRadius: "50%", background: o.ac, border: `3px solid ${draft.ac === o.ac ? "#fff" : "transparent"}`, cursor: "pointer" }} />)}</div>
        </div>
        <div style={{ display: "flex", gap: 8, justifyContent: "flex-end" }}><Btn variant="ghost" onClick={() => setModal(false)}>Cancel</Btn><Btn icon={<Save size={13} />} onClick={save}>Save</Btn></div>
      </Modal>
    </div>
  );
}

const createBlankExp = () => ({ id: 0, title: "", role: "", org: "", duration: "", desc: "", certLink: "", projectLink: "", ac: A.c });
function ExpEditor({ exp, setExp }) {
  const [modal, setModal] = useState(false); const [draft, setDraft] = useState(createBlankExp);
  const [toast, setToast] = useState(""); const [isEdit, setIsEdit] = useState(false);
  const show = (m) => { setToast(m); setTimeout(() => setToast(""), 2200); };
  const save = () => {
    if (!draft.title.trim()) return;
    if (isEdit) setExp(exp.map(e => e.id === draft.id ? draft : e));
    else setExp([...exp, draft]);
    setModal(false); show(isEdit ? "Updated & Synced!" : "Added & Synced!");
  };
  const del = (id) => { setExp(exp.filter(e => e.id !== id)); show("Deleted!"); };
  return (
    <div>
      <AnimatePresence>{toast && <Toast msg={toast} />}</AnimatePresence>
      <div style={{ display: "flex", justifyContent: "flex-end", marginBottom: 14 }}><Btn icon={<Plus size={14} />} onClick={() => { setDraft({ ...createBlankExp(), id: Date.now() }); setIsEdit(false); setModal(true); }}>Add Experience</Btn></div>
      <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
        {exp.length === 0 ? <div style={{ padding: 28, textAlign: "center", color: "#4a5568", fontFamily: "'Karla',sans-serif", border: "1px dashed rgba(255,255,255,0.08)", borderRadius: 12 }}>No experience entries yet.</div>
          : exp.map(e => (
            <div key={e.id} style={{ display: "flex", alignItems: "flex-start", gap: 10, padding: "14px", background: "rgba(255,255,255,0.02)", borderLeft: `3px solid ${e.ac}`, border: "1px solid rgba(255,255,255,0.05)", borderRadius: 12 }}>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 3, flexWrap: "wrap" }}>
                  <span style={{ color: "#e2e8f0", fontFamily: "'Exo 2',sans-serif", fontWeight: 700, fontSize: 14 }}>{e.title}</span>
                  {e.duration && <span style={{ padding: "1px 8px", borderRadius: 100, background: A.c + "12", color: A.c, fontFamily: "'Karla',sans-serif", fontSize: 11, fontWeight: 700 }}>{e.duration}</span>}
                </div>
                {e.role && <p style={{ color: e.ac, fontFamily: "'Karla',sans-serif", fontSize: 12, fontWeight: 600, margin: "0 0 2px" }}>{e.role} @ {e.org}</p>}
                <p style={{ color: "#4a5568", fontFamily: "'Karla',sans-serif", fontSize: 12, lineHeight: 1.4, margin: "0 0 6px", overflow: "hidden", display: "-webkit-box", WebkitLineClamp: 2, WebkitBoxOrient: "vertical" }}>{e.desc}</p>
                <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
                  {e.certLink && <span style={{ color: A.g, fontFamily: "'Karla',sans-serif", fontSize: 11, display: "flex", alignItems: "center", gap: 3 }}><BadgeCheck size={11} />Has Certificate</span>}
                  {e.projectLink && <span style={{ color: A.c, fontFamily: "'Karla',sans-serif", fontSize: 11, display: "flex", alignItems: "center", gap: 3 }}><Link2 size={11} />Has Project Link</span>}
                </div>
              </div>
              <div style={{ display: "flex", gap: 4, flexShrink: 0 }}>
                <Btn sz="sm" variant="ghost" icon={<Edit2 size={12} />} onClick={() => { setDraft({ ...e }); setIsEdit(true); setModal(true); }} />
                <Btn sz="sm" variant="danger" icon={<Trash2 size={12} />} onClick={() => del(e.id)} />
              </div>
            </div>
          ))}
      </div>
      <Modal open={modal} onClose={() => setModal(false)} title={isEdit ? "Edit Experience" : "Add Experience"} wide>
        <Field label="Program / Internship Title" value={draft.title} onChange={v => setDraft({ ...draft, title: v })} placeholder="e.g. Android Developer Virtual Internship" />
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
          <Field label="Role / Position" value={draft.role} onChange={v => setDraft({ ...draft, role: v })} placeholder="e.g. Android Developer Intern" />
          <Field label="Organisation / Company" value={draft.org} onChange={v => setDraft({ ...draft, org: v })} placeholder="e.g. EduSkills AICTE" />
        </div>
        <Field label="Duration" value={draft.duration} onChange={v => setDraft({ ...draft, duration: v })} placeholder="e.g. Jun 2023 – Aug 2023" />
        <Field label="Description" value={draft.desc} onChange={v => setDraft({ ...draft, desc: v })} multiline rows={3} placeholder="What did you do? What did you learn?" />
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
          <Field label="Certificate Link (optional)" value={draft.certLink} onChange={v => setDraft({ ...draft, certLink: v })} placeholder="https://…" type="url" hint="Link to your completion certificate" />
          <Field label="Project Link (optional)" value={draft.projectLink} onChange={v => setDraft({ ...draft, projectLink: v })} placeholder="https://github.com/…" type="url" hint="GitHub or live project URL" />
        </div>
        <div style={{ marginBottom: 18 }}>
          <label style={{ display: "block", color: "#94a3b8", fontFamily: "'Karla',sans-serif", fontSize: 11, fontWeight: 700, letterSpacing: 1.5, textTransform: "uppercase", marginBottom: 8 }}>Timeline Color</label>
          <ColorPicker value={draft.ac} onChange={v => setDraft({ ...draft, ac: v })} />
        </div>
        <div style={{ display: "flex", gap: 8, justifyContent: "flex-end" }}><Btn variant="ghost" onClick={() => setModal(false)}>Cancel</Btn><Btn icon={<Save size={13} />} onClick={save}>Save</Btn></div>
      </Modal>
    </div>
  );
}

const createBlankCert = () => ({ id: 0, n: "", org: "", yr: "2024", verifyLink: "", thumbUrl: "", ac: A.c });
function CertsEditor({ certs, setCerts }) {
  const [modal, setModal] = useState(false); const [draft, setDraft] = useState(createBlankCert);
  const [toast, setToast] = useState(""); const [isEdit, setIsEdit] = useState(false);
  const show = (m) => { setToast(m); setTimeout(() => setToast(""), 2200); };
  const save = () => {
    if (!draft.n.trim()) return;
    if (isEdit) setCerts(certs.map(c => c.id === draft.id ? draft : c));
    else setCerts([...certs, draft]);
    setModal(false); show(isEdit ? "Updated & Synced!" : "Added & Synced!");
  };
  const del = (id) => { setCerts(certs.filter(c => c.id !== id)); show("Deleted!"); };
  return (
    <div>
      <AnimatePresence>{toast && <Toast msg={toast} />}</AnimatePresence>
      <div style={{ display: "flex", justifyContent: "flex-end", marginBottom: 14 }}><Btn icon={<Plus size={14} />} onClick={() => { setDraft({ ...createBlankCert(), id: Date.now() }); setIsEdit(false); setModal(true); }}>Add Certification</Btn></div>
      <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
        {certs.length === 0 ? <div style={{ padding: 28, textAlign: "center", color: "#4a5568", fontFamily: "'Karla',sans-serif", border: "1px dashed rgba(255,255,255,0.08)", borderRadius: 12 }}>No certifications yet.</div>
          : certs.map(c => (
            <div key={c.id} style={{ display: "flex", alignItems: "center", gap: 12, padding: "12px 14px", background: "rgba(255,255,255,0.02)", borderLeft: `3px solid ${c.ac}`, border: "1px solid rgba(255,255,255,0.05)", borderRadius: 12 }}>
              <ThumbPreview url={c.thumbUrl} fallbackIcon="🏅" size={52} />
              <div style={{ flex: 1 }}>
                <p style={{ color: "#e2e8f0", fontFamily: "'Exo 2',sans-serif", fontWeight: 700, fontSize: 14, margin: "0 0 2px" }}>{c.n}</p>
                <span style={{ color: c.ac, fontFamily: "'Karla',sans-serif", fontSize: 12, fontWeight: 600 }}>{c.org}</span>
                <span style={{ color: "#4a5568", fontFamily: "'Karla',sans-serif", fontSize: 12, marginLeft: 8 }}>{c.yr}</span>
              </div>
              <div style={{ display: "flex", gap: 4 }}>
                <Btn sz="sm" variant="ghost" icon={<Edit2 size={12} />} onClick={() => { setDraft({ ...c }); setIsEdit(true); setModal(true); }} />
                <Btn sz="sm" variant="danger" icon={<Trash2 size={12} />} onClick={() => del(c.id)} />
              </div>
            </div>
          ))}
      </div>
      <Modal open={modal} onClose={() => setModal(false)} title={isEdit ? "Edit Certification" : "Add Certification"} wide>
        <Field label="Certificate Name" value={draft.n} onChange={v => setDraft({ ...draft, n: v })} placeholder="e.g. Machine Learning, Data Analytics with Python" />
        <div style={{ display: "grid", gridTemplateColumns: "1fr 120px", gap: 10 }}>
          <Field label="Issued By" value={draft.org} onChange={v => setDraft({ ...draft, org: v })} placeholder="e.g. NPTEL, Coursera, Google" />
          <Field label="Year" value={draft.yr} onChange={v => setDraft({ ...draft, yr: v })} placeholder="2024" />
        </div>
        <Field label="Certificate Verification Link (optional)" value={draft.verifyLink} onChange={v => setDraft({ ...draft, verifyLink: v })} placeholder="https://nptel.ac.in/verify/…" type="url" hint="Public link recruiters can use to verify this certificate" />
        <Field label="Certificate Preview Image URL (optional)" value={draft.thumbUrl} onChange={v => setDraft({ ...draft, thumbUrl: v })} placeholder="https://… (JPG/PNG of the certificate)" type="url" />
        {draft.thumbUrl && (
          <div style={{ marginBottom: 14, display: "flex", alignItems: "center", gap: 12 }}>
            <ThumbPreview url={draft.thumbUrl} size={80} />
            <span style={{ color: "#4a5568", fontFamily: "'Karla',sans-serif", fontSize: 12 }}>Preview of certificate image</span>
          </div>
        )}
        <div style={{ marginBottom: 18 }}>
          <label style={{ display: "block", color: "#94a3b8", fontFamily: "'Karla',sans-serif", fontSize: 11, fontWeight: 700, letterSpacing: 1.5, textTransform: "uppercase", marginBottom: 8 }}>Badge Color</label>
          <ColorPicker value={draft.ac} onChange={v => setDraft({ ...draft, ac: v })} />
        </div>
        <div style={{ display: "flex", gap: 8, justifyContent: "flex-end" }}><Btn variant="ghost" onClick={() => setModal(false)}>Cancel</Btn><Btn icon={<Save size={13} />} onClick={save}>Save</Btn></div>
      </Modal>
    </div>
  );
}

const createBlankAch = () => ({ id: 0, ico: "🏆", title: "", sub: "", desc: "", certLink: "", thumbUrl: "", date: "", extUrl: "", ac: A.c });
function AchsEditor({ achs, setAchs }) {
  const [modal, setModal] = useState(false); const [draft, setDraft] = useState(createBlankAch);
  const [toast, setToast] = useState(""); const [isEdit, setIsEdit] = useState(false);
  const show = (m) => { setToast(m); setTimeout(() => setToast(""), 2200); };
  const save = () => {
    if (!draft.title.trim()) return;
    if (isEdit) setAchs(achs.map(a => a.id === draft.id ? draft : a));
    else setAchs([...achs, draft]);
    setModal(false); show(isEdit ? "Updated & Synced!" : "Added & Synced!");
  };
  const del = (id) => { setAchs(achs.filter(a => a.id !== id)); show("Deleted!"); };
  return (
    <div>
      <AnimatePresence>{toast && <Toast msg={toast} />}</AnimatePresence>
      <div style={{ display: "flex", justifyContent: "flex-end", marginBottom: 14 }}><Btn icon={<Plus size={14} />} onClick={() => { setDraft({ ...createBlankAch(), id: Date.now() }); setIsEdit(false); setModal(true); }}>Add Achievement</Btn></div>
      <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
        {achs.length === 0 ? <div style={{ padding: 28, textAlign: "center", color: "#4a5568", fontFamily: "'Karla',sans-serif", border: "1px dashed rgba(255,255,255,0.08)", borderRadius: 12 }}>No achievements yet.</div>
          : achs.map(a => (
            <div key={a.id} style={{ display: "flex", alignItems: "flex-start", gap: 12, padding: "14px", background: "rgba(255,255,255,0.02)", borderLeft: `3px solid ${a.ac}`, border: "1px solid rgba(255,255,255,0.05)", borderRadius: 12 }}>
              <ThumbPreview url={a.thumbUrl} fallbackIcon={a.ico} size={60} />
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 2, flexWrap: "wrap" }}>
                  <span style={{ color: "#e2e8f0", fontFamily: "'Exo 2',sans-serif", fontWeight: 700, fontSize: 14 }}>{a.title}</span>
                  {a.date && <span style={{ padding: "1px 7px", borderRadius: 100, background: "rgba(255,255,255,0.06)", color: "#94a3b8", fontFamily: "'Karla',sans-serif", fontSize: 11 }}>{a.date}</span>}
                </div>
                <p style={{ color: a.ac, fontFamily: "'Karla',sans-serif", fontSize: 12, fontWeight: 600, margin: "0 0 4px" }}>{a.sub}</p>
              </div>
              <div style={{ display: "flex", gap: 4, flexShrink: 0 }}>
                <Btn sz="sm" variant="ghost" icon={<Edit2 size={12} />} onClick={() => { setDraft({ ...a }); setIsEdit(true); setModal(true); }} />
                <Btn sz="sm" variant="danger" icon={<Trash2 size={12} />} onClick={() => del(a.id)} />
              </div>
            </div>
          ))}
      </div>
      <Modal open={modal} onClose={() => setModal(false)} title={isEdit ? "Edit Achievement" : "Add Achievement"} wide>
        <div style={{ display: "grid", gridTemplateColumns: "60px 1fr", gap: 10 }}>
          <div><label style={{ display: "block", color: "#94a3b8", fontFamily: "'Karla',sans-serif", fontSize: 11, fontWeight: 700, letterSpacing: 1.2, textTransform: "uppercase", marginBottom: 6 }}>Icon</label><input value={draft.ico} onChange={e => setDraft({ ...draft, ico: e.target.value })} style={{ width: "100%", padding: 8, borderRadius: 9, background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.1)", color: "#e2e8f0", fontSize: 22, textAlign: "center", outline: "none" }} /></div>
          <Field label="Achievement Title" value={draft.title} onChange={v => setDraft({ ...draft, title: v })} placeholder="e.g. Top 100 – Hackathon Name" />
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 140px", gap: 10 }}>
          <Field label="Subtitle / Event Name" value={draft.sub} onChange={v => setDraft({ ...draft, sub: v })} placeholder="e.g. Nagpur 3.0, ISRO" />
          <Field label="Date / Year" value={draft.date} onChange={v => setDraft({ ...draft, date: v })} placeholder="2023" />
        </div>
        <Field label="Description" value={draft.desc} onChange={v => setDraft({ ...draft, desc: v })} multiline rows={2} placeholder="Brief description of this achievement…" />
        <Field label="Certificate / Award Image URL (optional)" value={draft.thumbUrl} onChange={v => setDraft({ ...draft, thumbUrl: v })} placeholder="https://… (direct image link)" type="url" />
        {draft.thumbUrl && <div style={{ marginBottom: 14, display: "flex", alignItems: "center", gap: 12 }}><ThumbPreview url={draft.thumbUrl} size={80} /><span style={{ color: "#4a5568", fontFamily: "'Karla',sans-serif", fontSize: 12 }}>Certificate preview</span></div>}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
          <Field label="Certificate Link (optional)" value={draft.certLink} onChange={v => setDraft({ ...draft, certLink: v })} placeholder="https://…" type="url" />
          <Field label="External URL (optional)" value={draft.extUrl} onChange={v => setDraft({ ...draft, extUrl: v })} placeholder="https://…" type="url" />
        </div>
        <div style={{ marginBottom: 18 }}>
          <label style={{ display: "block", color: "#94a3b8", fontFamily: "'Karla',sans-serif", fontSize: 11, fontWeight: 700, letterSpacing: 1.5, textTransform: "uppercase", marginBottom: 8 }}>Card Color</label>
          <ColorPicker value={draft.ac} onChange={v => setDraft({ ...draft, ac: v })} />
        </div>
        <div style={{ display: "flex", gap: 8, justifyContent: "flex-end" }}><Btn variant="ghost" onClick={() => setModal(false)}>Cancel</Btn><Btn icon={<Save size={13} />} onClick={save}>Save</Btn></div>
      </Modal>
    </div>
  );
}

const createBlankResume = () => ({ id: 0, l: "", d: "", href: "", ac: A.c });
function ResumeEditor({ resume, setResume }) {
  const [modal, setModal] = useState(false); const [draft, setDraft] = useState(createBlankResume);
  const [toast, setToast] = useState(""); const [isEdit, setIsEdit] = useState(false);
  const show = (m) => { setToast(m); setTimeout(() => setToast(""), 2200); };
  const save = () => {
    if (!draft.l.trim()) return;
    if (isEdit) setResume(resume.map(r => r.id === draft.id ? draft : r));
    else setResume([...resume, draft]);
    setModal(false); show(isEdit ? "Updated & Synced!" : "Added & Synced!");
  };
  const del = (id) => { setResume(resume.filter(r => r.id !== id)); show("Removed!"); };
  return (
    <div>
      <AnimatePresence>{toast && <Toast msg={toast} />}</AnimatePresence>
      <div style={{ background: "rgba(251,146,60,0.07)", border: "1px solid rgba(251,146,60,0.2)", borderRadius: 10, padding: "10px 14px", marginBottom: 16, display: "flex", alignItems: "center", gap: 8 }}>
        <AlertTriangle size={14} color="#fb923c" /><span style={{ color: "#fb923c", fontFamily: "'Karla',sans-serif", fontSize: 13 }}>Paste Google Drive shareable PDF links. Set sharing to "Anyone with the link".</span>
      </div>
      <div style={{ display: "flex", justifyContent: "flex-end", marginBottom: 14 }}><Btn icon={<Plus size={14} />} onClick={() => { setDraft({ ...createBlankResume(), id: Date.now() }); setIsEdit(false); setModal(true); }}>Add Resume</Btn></div>
      <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
        {resume.map(r => (
          <div key={r.id} style={{ display: "flex", alignItems: "center", gap: 12, padding: "12px 14px", background: "rgba(255,255,255,0.02)", borderLeft: `3px solid ${r.ac}`, border: "1px solid rgba(255,255,255,0.05)", borderRadius: 12 }}>
            <div style={{ flex: 1, minWidth: 0 }}>
              <p style={{ color: "#e2e8f0", fontFamily: "'Exo 2',sans-serif", fontWeight: 700, fontSize: 14, margin: "0 0 2px" }}>{r.l}</p>
              <p style={{ color: "#4a5568", fontFamily: "'Karla',sans-serif", fontSize: 12, margin: "0 0 4px" }}>{r.d}</p>
              {r.href && r.href !== "#" ? <a href={r.href} target="_blank" rel="noopener noreferrer" style={{ color: r.ac, fontFamily: "'Karla',sans-serif", fontSize: 11, display: "inline-flex", alignItems: "center", gap: 4, textDecoration: "none" }}><Link2 size={11} />{r.href.length > 55 ? r.href.substring(0, 55) + "…" : r.href}</a> : <span style={{ color: "#4a5568", fontFamily: "'Karla',sans-serif", fontSize: 11, fontStyle: "italic" }}>⚠ No link set yet</span>}
            </div>
            <div style={{ display: "flex", gap: 4 }}>
              <Btn sz="sm" variant="ghost" icon={<Edit2 size={12} />} onClick={() => { setDraft({ ...r }); setIsEdit(true); setModal(true); }}>Edit</Btn>
              <Btn sz="sm" variant="danger" icon={<Trash2 size={12} />} onClick={() => del(r.id)} />
            </div>
          </div>
        ))}
      </div>
      <Modal open={modal} onClose={() => setModal(false)} title={isEdit ? "Edit Resume" : "Add Resume"}>
        <Field label="Label" value={draft.l} onChange={v => setDraft({ ...draft, l: v })} placeholder="e.g. AI/ML Resume" />
        <Field label="Short Description" value={draft.d} onChange={v => setDraft({ ...draft, d: v })} placeholder="e.g. Machine learning projects and AI research focus" />
        <Field label="Download URL (Google Drive PDF)" value={draft.href} onChange={v => setDraft({ ...draft, href: v })} placeholder="https://drive.google.com/file/d/…" type="url" hint="Share → Anyone with the link → Copy link" />
        <div style={{ marginBottom: 18 }}>
          <label style={{ display: "block", color: "#94a3b8", fontFamily: "'Karla',sans-serif", fontSize: 11, fontWeight: 700, letterSpacing: 1.5, textTransform: "uppercase", marginBottom: 8 }}>Button Color</label>
          <ColorPicker value={draft.ac} onChange={v => setDraft({ ...draft, ac: v })} />
        </div>
        <div style={{ display: "flex", gap: 8, justifyContent: "flex-end" }}><Btn variant="ghost" onClick={() => setModal(false)}>Cancel</Btn><Btn icon={<Save size={13} />} onClick={save}>Save</Btn></div>
      </Modal>
    </div>
  );
}

// ══════════════════════════════════════════════════════════════════════════════
//  ADMIN LOGIN
// ══════════════════════════════════════════════════════════════════════════════
function AdminLogin({ onLogin, onBack }) {
  const [u, setU] = useState(""); const [p, setP] = useState("");
  const [show, setShow] = useState(false); const [err, setErr] = useState(""); const [loading, setLoading] = useState(false);
  const login = async () => {
    if (!u || !p) { setErr("Please fill both fields."); return; }
    setLoading(true); setErr("");
    await new Promise(r => setTimeout(r, 600));
    if (u === ADMIN_USER && p === ADMIN_PASS) { sessionStorage.setItem("ptf_auth", "ok"); onLogin(); }
    else setErr("Incorrect username or password.");
    setLoading(false);
  };
  const inp = { width: "100%", padding: "11px 15px", borderRadius: 10, background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.1)", color: "#e2e8f0", fontFamily: "'Karla',sans-serif", fontSize: 15, outline: "none", boxSizing: "border-box", transition: "border-color 0.2s" };
  return (
    <div style={{ minHeight: "100vh", background: "#060b18", display: "flex", alignItems: "center", justifyContent: "center", padding: 24 }}>
      <style>{`*{box-sizing:border-box;margin:0;padding:0;}input::placeholder{color:#4a5568;font-family:'Karla',sans-serif;}`}</style>
      <motion.div initial={{ opacity: 0, y: 28, scale: 0.95 }} animate={{ opacity: 1, y: 0, scale: 1 }} transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        style={{ width: "100%", maxWidth: 400, background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)", borderRadius: 20, padding: 40, backdropFilter: "blur(20px)" }}>
        <div style={{ textAlign: "center", marginBottom: 32 }}>
          <div style={{ width: 64, height: 64, borderRadius: 16, background: `linear-gradient(135deg,${A.c}20,${A.p}20)`, border: `1px solid ${A.c}30`, display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 16px", fontSize: 28 }}>🔐</div>
          <h1 style={{ fontFamily: "'Exo 2',sans-serif", fontWeight: 800, fontSize: 24, color: "#e2e8f0", margin: "0 0 6px" }}>Admin Panel</h1>
          <p style={{ color: "#94a3b8", fontFamily: "'Karla',sans-serif", fontSize: 14 }}>Dhanshree Bhorkar · Portfolio Manager</p>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          <div>
            <label style={{ display: "block", color: "#94a3b8", fontFamily: "'Karla',sans-serif", fontSize: 11, fontWeight: 700, letterSpacing: 1.5, textTransform: "uppercase", marginBottom: 6 }}>Username</label>
            <input placeholder="Enter username" value={u} onChange={e => setU(e.target.value)} style={inp} onFocus={e => e.target.style.borderColor = A.c + "55"} onBlur={e => e.target.style.borderColor = "rgba(255,255,255,0.1)"} onKeyDown={e => e.key === "Enter" && login()} />
          </div>
          <div>
            <label style={{ display: "block", color: "#94a3b8", fontFamily: "'Karla',sans-serif", fontSize: 11, fontWeight: 700, letterSpacing: 1.5, textTransform: "uppercase", marginBottom: 6 }}>Password</label>
            <div style={{ position: "relative" }}>
              <input placeholder="Enter password" type={show ? "text" : "password"} value={p} onChange={e => setP(e.target.value)} style={{ ...inp, paddingRight: 46 }} onFocus={e => e.target.style.borderColor = A.c + "55"} onBlur={e => e.target.style.borderColor = "rgba(255,255,255,0.1)"} onKeyDown={e => e.key === "Enter" && login()} />
              <button onClick={() => setShow(!show)} style={{ position: "absolute", right: 12, top: "50%", transform: "translateY(-50%)", background: "none", border: "none", cursor: "pointer", color: "#4a5568", display: "flex" }}>{show ? <EyeOff size={17} /> : <Eye size={17} />}</button>
            </div>
          </div>
          <AnimatePresence>
            {err && <motion.div initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} style={{ display: "flex", alignItems: "center", gap: 8, padding: "8px 12px", borderRadius: 8, background: "rgba(255,80,80,0.1)", border: "1px solid rgba(255,80,80,0.3)", color: "#ff6b6b", fontFamily: "'Karla',sans-serif", fontSize: 13 }}><AlertTriangle size={14} />{err}</motion.div>}
          </AnimatePresence>
          <motion.button onClick={login} disabled={loading} whileHover={{ scale: loading ? 1 : 1.02 }} whileTap={{ scale: 0.98 }}
            style={{ marginTop: 8, padding: "13px", borderRadius: 10, border: "none", cursor: loading ? "wait" : "pointer", background: `linear-gradient(135deg,${A.c},${A.p})`, color: "#fff", fontFamily: "'Karla',sans-serif", fontWeight: 700, fontSize: 15, display: "flex", alignItems: "center", justifyContent: "center", gap: 8 }}>
            {loading ? (<><motion.div animate={{ rotate: 360 }} transition={{ duration: 0.7, repeat: Infinity, ease: "linear" }} style={{ width: 16, height: 16, border: "2px solid rgba(255,255,255,0.3)", borderTopColor: "#fff", borderRadius: "50%" }} />Verifying…</>) : "Login →"}
          </motion.button>
          <button onClick={onBack} style={{ background: "none", border: "none", cursor: "pointer", color: "#4a5568", fontFamily: "'Karla',sans-serif", fontSize: 13, paddingTop: 4, textDecoration: "underline", textAlign: "center" }}>← Back to Portfolio</button>
        </div>
      </motion.div>
    </div>
  );
}

// ══════════════════════════════════════════════════════════════════════════════
//  ADMIN PANEL (With Live Cloud & MongoDB Sync)
// ══════════════════════════════════════════════════════════════════════════════
const TABS = [
  { id: "dashboard", label: "Dashboard", icon: <LayoutDashboard size={15} /> },
  { id: "skills", label: "Skills", icon: <Brain size={15} /> },
  { id: "projects", label: "Projects", icon: <FolderOpen size={15} /> },
  { id: "exp", label: "Experience", icon: <Briefcase size={15} /> },
  { id: "certs", label: "Certificates", icon: <BookOpen size={15} /> },
  { id: "achs", label: "Achievements", icon: <Award size={15} /> },
  { id: "resume", label: "Resume Links", icon: <Download size={15} /> },
];

function AdminPanel({ skills, setSkills, projects, setProjects, exp, setExp, certs, setCerts, achs, setAchs, resume, setResume, onLogout }) {
  const [tab, setTab] = useState("dashboard");
  const [resetConfirm, setResetConfirm] = useState(false);
  const resetAll = () => { setSkills(DEF_SKILLS); setProjects(DEF_PROJECTS); setExp(DEF_EXP); setCerts(DEF_CERTS); setAchs(DEF_ACHS); setResume(DEF_RESUME); setResetConfirm(false); };
  const stats = [
    { label: "Skills", n: skills.length, sub: `${[...new Set(skills.map(s => s.category))].length} categories`, tab: "skills" },
    { label: "Projects", n: projects.length, sub: "in portfolio", tab: "projects" },
    { label: "Experience", n: exp.length, sub: "entries", tab: "exp" },
    { label: "Certifications", n: certs.length, sub: "earned", tab: "certs" },
    { label: "Achievements", n: achs.length, sub: "milestones", tab: "achs" },
    { label: "Resume Links", n: resume.filter(r => r.href && r.href !== "#").length, sub: `of ${resume.length} linked`, tab: "resume" },
  ];

  return (
    <div style={{ minHeight: "100vh", background: "#060b18", color: "#e2e8f0" }}>
      <style>{`*{box-sizing:border-box;margin:0;padding:0;}::-webkit-scrollbar{width:5px;}::-webkit-scrollbar-thumb{background:#00d4ff40;border-radius:100px;}input::placeholder,textarea::placeholder{color:#4a5568;font-family:'Karla',sans-serif;}input[type=range]{cursor:pointer;}`}</style>
      <div style={{ position: "sticky", top: 0, zIndex: 100, background: "rgba(6,11,24,0.96)", borderBottom: "1px solid rgba(255,255,255,0.06)", backdropFilter: "blur(20px)" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto", padding: "0 20px", display: "flex", alignItems: "center", height: 60, gap: 12 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8, marginRight: 4, flexShrink: 0 }}>
            <span style={{ fontSize: 18 }}>🔐</span>
            <span style={{ fontFamily: "'Exo 2',sans-serif", fontWeight: 800, fontSize: 15, background: `linear-gradient(135deg,${A.c},${A.p})`, WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>Admin</span>
          </div>
          <div style={{ display: "flex", gap: 2, flex: 1, overflowX: "auto", scrollbarWidth: "none" }}>
            {TABS.map(t => (
              <button key={t.id} onClick={() => setTab(t.id)} style={{ display: "flex", alignItems: "center", gap: 5, padding: "6px 12px", borderRadius: 8, border: "none", cursor: "pointer", background: tab === t.id ? `${A.c}15` : "transparent", color: tab === t.id ? A.c : "#94a3b8", fontFamily: "'Karla',sans-serif", fontSize: 13, fontWeight: tab === t.id ? 700 : 400, whiteSpace: "nowrap", transition: "all 0.2s", flexShrink: 0 }}>
                {t.icon}{t.label}
              </button>
            ))}
          </div>
          <div style={{ display: "flex", gap: 8, flexShrink: 0, alignItems: "center" }}>
            <span style={{ display: "inline-flex", alignItems: "center", gap: 4, padding: "4px 10px", borderRadius: 100, background: "rgba(6,255,165,0.12)", border: "1px solid rgba(6,255,165,0.3)", color: A.g, fontFamily: "'Karla',sans-serif", fontSize: 11, fontWeight: 700 }}>
              <CloudCheck size={12} /> Synced to Cloud
            </span>
            <a href="/" target="_blank" style={{ display: "inline-flex", alignItems: "center", gap: 5, padding: "6px 12px", borderRadius: 8, border: "1px solid rgba(255,255,255,0.1)", background: "rgba(255,255,255,0.04)", color: "#94a3b8", textDecoration: "none", fontFamily: "'Karla',sans-serif", fontSize: 13 }}>👁 View Site</a>
            <Btn sz="sm" variant="danger" icon={<LogOut size={13} />} onClick={onLogout}>Logout</Btn>
          </div>
        </div>
      </div>
      <div style={{ maxWidth: 1100, margin: "0 auto", padding: "32px 20px" }}>
        {tab === "dashboard" && (
          <div>
            <h2 style={{ fontFamily: "'Exo 2',sans-serif", fontWeight: 800, fontSize: 24, color: "#e2e8f0", marginBottom: 6 }}>Welcome back, Dhanshree 👋</h2>
            <p style={{ color: "#94a3b8", fontFamily: "'Karla',sans-serif", fontSize: 15, marginBottom: 28 }}>
              All edits automatically sync live to MongoDB Atlas and reflect across desktop & mobile devices.
            </p>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(160px,1fr))", gap: 12, marginBottom: 32 }}>
              {stats.map(s => (
                <motion.div key={s.label} whileHover={{ y: -3, borderColor: A.c + "44", background: "rgba(255,255,255,0.06)" }} onClick={() => setTab(s.tab)}
                  style={{ padding: "16px 18px", background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.06)", borderRadius: 14, cursor: "pointer", transition: "all 0.2s" }}>
                  <div style={{ fontFamily: "'Exo 2',sans-serif", fontWeight: 800, fontSize: 28, background: `linear-gradient(135deg,${A.c},${A.p})`, WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>{s.n}</div>
                  <div style={{ color: "#e2e8f0", fontFamily: "'Karla',sans-serif", fontSize: 13, fontWeight: 600, marginTop: 2 }}>{s.label}</div>
                  <div style={{ color: "#4a5568", fontFamily: "'Karla',sans-serif", fontSize: 11, marginTop: 1 }}>{s.sub}</div>
                </motion.div>
              ))}
            </div>
            <div style={{ background: "rgba(0,212,255,0.05)", border: "1px solid rgba(0,212,255,0.15)", borderRadius: 14, padding: "16px 20px", marginBottom: 20 }}>
              <p style={{ color: "#94a3b8", fontFamily: "'Karla',sans-serif", fontSize: 14, lineHeight: 1.7, margin: 0 }}>💡 <strong style={{ color: "#e2e8f0" }}>Admin access:</strong> Go to <code style={{ background: "rgba(255,255,255,0.08)", padding: "1px 7px", borderRadius: 5, color: A.c, fontSize: 13 }}>http://localhost:5173/#admin</code></p>
            </div>
            <div style={{ background: "rgba(255,80,80,0.05)", border: "1px solid rgba(255,80,80,0.15)", borderRadius: 14, padding: "16px 20px" }}>
              <h3 style={{ color: "#ff6b6b", fontFamily: "'Exo 2',sans-serif", fontSize: 15, fontWeight: 700, marginBottom: 8, display: "flex", alignItems: "center", gap: 8 }}><AlertTriangle size={15} />Danger Zone</h3>
              <p style={{ color: "#94a3b8", fontFamily: "'Karla',sans-serif", fontSize: 14, marginBottom: 14 }}>Reset everything to original defaults. This will erase custom edits across all devices.</p>
              {!resetConfirm ? <Btn variant="danger" icon={<RefreshCw size={13} />} onClick={() => setResetConfirm(true)}>Reset All Data to Defaults</Btn>
                : <div style={{ display: "flex", alignItems: "center", gap: 10, flexWrap: "wrap" }}><span style={{ color: "#ff6b6b", fontFamily: "'Karla',sans-serif", fontSize: 13, fontWeight: 600 }}>Are you sure? Cannot be undone.</span><Btn variant="danger" sz="sm" onClick={resetAll}>Yes, Reset</Btn><Btn variant="ghost" sz="sm" onClick={() => setResetConfirm(false)}>Cancel</Btn></div>
              }
            </div>
          </div>
        )}
        {tab === "skills" && <><h2 style={{ fontFamily: "'Exo 2',sans-serif", fontWeight: 800, fontSize: 22, color: "#e2e8f0", marginBottom: 20 }}>Skills Manager</h2><SkillsEditor skills={skills} setSkills={setSkills} /></>}
        {tab === "projects" && <><h2 style={{ fontFamily: "'Exo 2',sans-serif", fontWeight: 800, fontSize: 22, color: "#e2e8f0", marginBottom: 20 }}>Projects Manager</h2><ProjectsEditor projects={projects} setProjects={setProjects} /></>}
        {tab === "exp" && <><h2 style={{ fontFamily: "'Exo 2',sans-serif", fontWeight: 800, fontSize: 22, color: "#e2e8f0", marginBottom: 20 }}>Experience Manager</h2><ExpEditor exp={exp} setExp={setExp} /></>}
        {tab === "certs" && <><h2 style={{ fontFamily: "'Exo 2',sans-serif", fontWeight: 800, fontSize: 22, color: "#e2e8f0", marginBottom: 20 }}>Certifications Manager</h2><CertsEditor certs={certs} setCerts={setCerts} /></>}
        {tab === "achs" && <><h2 style={{ fontFamily: "'Exo 2',sans-serif", fontWeight: 800, fontSize: 22, color: "#e2e8f0", marginBottom: 20 }}>Achievements Manager</h2><AchsEditor achs={achs} setAchs={setAchs} /></>}
        {tab === "resume" && <><h2 style={{ fontFamily: "'Exo 2',sans-serif", fontWeight: 800, fontSize: 22, color: "#e2e8f0", marginBottom: 20 }}>Resume Links Manager</h2><ResumeEditor resume={resume} setResume={setResume} /></>}
      </div>
    </div>
  );
}

// ══════════════════════════════════════════════════════════════════════════════
//  PORTFOLIO SHARED COMPONENTS & RESPONSIVE NAVBAR
// ══════════════════════════════════════════════════════════════════════════════
const NAV_ITEMS = ["About", "Skills", "Projects", "Experience", "Certifications", "Achievements", "Resume", "Contact"];
const NAV_ICONS = {
  About: <Brain size={18} />,
  Skills: <Layers size={18} />,
  Projects: <FolderOpen size={18} />,
  Experience: <Briefcase size={18} />,
  Certifications: <BookOpen size={18} />,
  Achievements: <Award size={18} />,
  Resume: <Download size={18} />,
  Contact: <Mail size={18} />,
};

function Bg({ dark }) {
  const bg = dark ? "#060b18" : "#f0f6ff";
  return (
    <div style={{ position: "fixed", inset: 0, overflow: "hidden", zIndex: 0, pointerEvents: "none" }}>
      <div style={{ position: "absolute", inset: 0, backgroundImage: dark ? "radial-gradient(rgba(0,212,255,0.09) 1px,transparent 1px)" : "radial-gradient(rgba(0,120,220,0.06) 1px,transparent 1px)", backgroundSize: "30px 30px" }} />
      {[{ x: "8%", y: "15%", w: 520, c: A.c, ax: [0, 100, 0], ay: [0, -70, 0], dur: 22 }, { x: "78%", y: "32%", w: 560, c: A.p, ax: [0, -90, 0], ay: [0, 80, 0], dur: 26, dl: 7 }, { x: "38%", y: "75%", w: 400, c: A.g, ax: [0, 70, 0], ay: [0, 50, 0], dur: 19, dl: 12 }].map((o, i) => (
        <motion.div key={i} animate={{ x: o.ax, y: o.ay }} transition={{ duration: o.dur, repeat: Infinity, repeatType: "mirror", ease: "easeInOut", delay: o.dl || 0 }}
          style={{ position: "absolute", left: o.x, top: o.y, width: o.w, height: o.w, borderRadius: "50%", background: `radial-gradient(circle,${o.c}${dark ? "0D" : "08"} 0%,transparent 70%)`, filter: "blur(64px)", transform: "translate(-50%,-50%)" }} />
      ))}
      <div style={{ position: "absolute", inset: 0, background: `radial-gradient(ellipse 80% 80% at 50% 50%,transparent 40%,${bg}E0 100%)` }} />
    </div>
  );
}

function Navbar({ dark, setDark, active, go }) {
  const T = gt(dark);
  const [open, setOpen] = useState(false);
  const [sc, setSc] = useState(false);

  useEffect(() => {
    const f = () => setSc(window.scrollY > 40);
    window.addEventListener("scroll", f);
    return () => window.removeEventListener("scroll", f);
  }, []);

  // Lock body scroll when mobile navbar drawer is open
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  const handleNavClick = (item) => {
    go(item.toLowerCase());
    setOpen(false);
  };

  return (
    <>
      <nav style={{ position: "fixed", top: 0, left: 0, right: 0, zIndex: 200, background: sc || open ? T.nav : "transparent", backdropFilter: sc || open ? "blur(20px)" : "none", borderBottom: sc || open ? `1px solid ${T.border}` : "none", transition: "all 0.35s" }}>
        <div style={{ maxWidth: 1160, margin: "0 auto", padding: "0 24px", display: "flex", alignItems: "center", justifyContent: "space-between", height: 68 }}>
          <motion.span initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.5 }} style={{ fontFamily: "'Exo 2',sans-serif", fontWeight: 800, fontSize: 22, cursor: "pointer" }} onClick={() => go("home")}>
            <span style={{ background: `linear-gradient(135deg,${A.c},${A.p})`, WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>DB</span>
            <span style={{ color: T.dim, fontFamily: "'Karla',sans-serif", fontSize: 13, marginLeft: 8, WebkitTextFillColor: T.dim }}>Portfolio</span>
          </motion.span>

          {/* Desktop Navigation Links */}
          <div style={{ display: "flex", gap: 4, alignItems: "center" }} className="desk-nav">
            {NAV_ITEMS.map((item, i) => (
              <motion.button key={item} initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.04 + 0.2 }} onClick={() => go(item.toLowerCase())} whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}
                style={{ background: "none", border: "none", cursor: "pointer", position: "relative", color: active === item ? A.c : T.muted, fontFamily: "'Karla',sans-serif", fontSize: 14, fontWeight: active === item ? 700 : 400, padding: "7px 12px", borderRadius: 8 }}>
                {item}{active === item && <motion.div layoutId="nav-pill" style={{ position: "absolute", inset: 0, borderRadius: 8, background: `${A.c}14`, border: `1px solid ${A.c}33`, zIndex: -1 }} />}
              </motion.button>
            ))}
            <motion.button onClick={() => setDark(!dark)} whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }} style={{ background: T.card, border: `1px solid ${T.border}`, borderRadius: 8, padding: "8px 10px", cursor: "pointer", color: T.muted, display: "flex", marginLeft: 8, backdropFilter: "blur(12px)" }}>
              {dark ? <Sun size={16} color={A.g} /> : <Moon size={16} color={A.p} />}
            </motion.button>
          </div>

          {/* Mobile Navigation Toggle Controls */}
          <div style={{ display: "flex", gap: 10, alignItems: "center" }} className="mob-nav">
            <button onClick={() => setDark(!dark)} style={{ background: T.card, border: `1px solid ${T.border}`, borderRadius: 10, padding: "8px", cursor: "pointer", color: T.muted, display: "flex" }}>
              {dark ? <Sun size={18} color={A.g} /> : <Moon size={18} color={A.p} />}
            </button>
            <motion.button onClick={() => setOpen(!open)} whileTap={{ scale: 0.9 }} style={{ background: T.card, border: `1px solid ${T.border}`, borderRadius: 10, padding: "8px 12px", cursor: "pointer", color: T.text, display: "flex", alignItems: "center", gap: 6 }}>
              {open ? <X size={22} color={A.c} /> : <Menu size={22} color={A.c} />}
            </motion.button>
          </div>
        </div>

        {/* Full-Screen Mobile Drawer Menu */}
        <AnimatePresence>
          {open && (
            <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              style={{ position: "fixed", top: 68, left: 0, right: 0, bottom: 0, background: dark ? "rgba(6,11,24,0.98)" : "rgba(240,246,255,0.98)", backdropFilter: "blur(24px)", zIndex: 199, overflowY: "auto", padding: "20px 24px 40px", display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
              <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                {NAV_ITEMS.map((item, i) => {
                  const isActive = active === item;
                  return (
                    <motion.button key={item} initial={{ opacity: 0, x: -16 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.04 }} onClick={() => handleNavClick(item)}
                      style={{ display: "flex", alignItems: "center", gap: 14, width: "100%", textAlign: "left", background: isActive ? `${A.c}14` : T.card, border: `1px solid ${isActive ? A.c + "44" : T.border}`, borderRadius: 14, cursor: "pointer", color: isActive ? A.c : T.text, fontFamily: "'Karla',sans-serif", fontSize: 16, fontWeight: isActive ? 700 : 500, padding: "14px 18px", transition: "all 0.2s" }}>
                      <span style={{ color: isActive ? A.c : T.muted }}>{NAV_ICONS[item]}</span>
                      <span>{item}</span>
                      {isActive && <motion.span layoutId="active-dot" style={{ marginLeft: "auto", width: 8, height: 8, borderRadius: "50%", background: A.c }} />}
                    </motion.button>
                  );
                })}
              </div>

              <div style={{ marginTop: 32, paddingTop: 20, borderTop: `1px solid ${T.border}`, textAlign: "center" }}>
                <p style={{ color: T.dim, fontFamily: "'Karla',sans-serif", fontSize: 12, marginBottom: 8 }}>Dhanshree Bhorkar · AI/ML Portfolio</p>
                <button onClick={() => { setOpen(false); window.location.hash = "#admin"; }} style={{ background: "none", border: "none", cursor: "pointer", color: A.c, fontFamily: "'Karla',sans-serif", fontSize: 13, fontWeight: 700, textDecoration: "underline" }}>🔐 Admin Login</button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </>
  );
}

function Sec({ id, children }) {
  const ref = useRef(); const iv = useInView(ref, { once: true, margin: "-60px" });
  return (
    <motion.section id={id} ref={ref} initial="hidden" animate={iv ? "visible" : "hidden"} style={{ padding: "100px 24px", maxWidth: 1100, margin: "0 auto", position: "relative" }}>
      {children}
    </motion.section>
  );
}

function ST({ label, title, sub, dark }) {
  const T = gt(dark);
  return (
    <motion.div variants={fUp} style={{ marginBottom: 52, textAlign: "center" }}>
      <div style={{ display: "inline-flex", alignItems: "center", gap: 8, marginBottom: 14, padding: "4px 16px", borderRadius: 100, background: `${A.c}0F`, border: `1px solid ${A.c}30` }}>
        <motion.div animate={{ opacity: [1, 0.2, 1], scale: [1, 1.3, 1] }} transition={{ duration: 2.2, repeat: Infinity }} style={{ width: 6, height: 6, borderRadius: "50%", background: A.c }} />
        <span style={{ color: A.c, fontFamily: "'Karla',sans-serif", fontSize: 12, fontWeight: 700, letterSpacing: 2.5, textTransform: "uppercase" }}>{label}</span>
      </div>
      <h2 style={{ fontFamily: "'Exo 2',sans-serif", fontWeight: 800, fontSize: "clamp(26px,4vw,42px)", color: T.text, margin: "0 0 12px", lineHeight: 1.1 }}>{title}</h2>
      {sub && <p style={{ color: T.muted, fontFamily: "'Karla',sans-serif", fontSize: 15, maxWidth: 540, margin: "0 auto", lineHeight: 1.7 }}>{sub}</p>}
    </motion.div>
  );
}

function Card({ children, style = {}, ac, dark }) {
  const T = gt(dark); const [h, setH] = useState(false);
  return (
    <motion.div onHoverStart={() => setH(true)} onHoverEnd={() => setH(false)} whileHover={{ y: -6, scale: 1.01 }} transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
      style={{ background: h ? T.cardH : T.card, border: `1px solid ${h && ac ? ac + "44" : T.border}`, borderRadius: 18, backdropFilter: "blur(24px)", boxShadow: h ? `0 24px 48px rgba(0,0,0,${dark ? 0.35 : 0.12}),0 0 24px ${ac ? ac + "18" : "transparent"}` : `0 4px 24px rgba(0,0,0,${dark ? 0.18 : 0.05})`, transition: "all 0.35s ease", ...style }}>
      {children}
    </motion.div>
  );
}

// ══════════════════════════════════════════════════════════════════════════════
//  HERO SECTION (With Smooth Animations & Particles)
// ══════════════════════════════════════════════════════════════════════════════
const HERO_ROLES = ["AI/ML Enthusiast", "Data Analyst", "ML Engineer", "Data Scientist"];
function Hero({ dark, go }) {
  const T = gt(dark);
  const [ri, setRi] = useState(0);
  useEffect(() => { const id = setInterval(() => setRi(r => (r + 1) % HERO_ROLES.length), 2600); return () => clearInterval(id); }, []);
  return (
    <section style={{ minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", position: "relative", padding: "100px 24px 40px", textAlign: "center" }}>
      <div style={{ zIndex: 1, maxWidth: 840 }}>
        <motion.div initial={{ opacity: 0, scale: 0.85 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.5 }} style={{ display: "inline-flex", alignItems: "center", gap: 8, padding: "6px 18px", borderRadius: 100, background: `${A.g}0F`, border: `1px solid ${A.g}30`, marginBottom: 32 }}>
          <motion.div animate={{ opacity: [1, 0.2, 1], scale: [1, 1.4, 1] }} transition={{ duration: 2, repeat: Infinity }} style={{ width: 7, height: 7, borderRadius: "50%", background: A.g }} />
          <span style={{ color: A.g, fontFamily: "'Karla',sans-serif", fontSize: 12, fontWeight: 700, letterSpacing: 2, textTransform: "uppercase" }}>Available for Opportunities</span>
        </motion.div>
        <motion.h1 initial={{ opacity: 0, y: 32 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.2, ease: [0.22, 1, 0.36, 1] }} style={{ fontFamily: "'Exo 2',sans-serif", fontWeight: 800, fontSize: "clamp(38px,8vw,76px)", color: T.text, margin: "0 0 4px", lineHeight: 1.05 }}>
          Dhanshree{" "}<span style={{ background: `linear-gradient(135deg,${A.c},${A.p})`, WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>Bhorkar</span>
        </motion.h1>
        <div style={{ height: 52, display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 20 }}>
          <AnimatePresence mode="wait">
            <motion.p key={ri} initial={{ opacity: 0, y: 16, filter: "blur(8px)" }} animate={{ opacity: 1, y: 0, filter: "blur(0px)" }} exit={{ opacity: 0, y: -16, filter: "blur(8px)" }} transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }} style={{ fontFamily: "'Exo 2',sans-serif", fontWeight: 600, fontSize: "clamp(18px,3vw,28px)", color: A.c, margin: 0 }}>
              {HERO_ROLES[ri]}
            </motion.p>
          </AnimatePresence>
        </div>
        <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.45 }} style={{ color: T.muted, fontFamily: "'Karla',sans-serif", fontSize: "clamp(14px,2vw,17px)", lineHeight: 1.8, maxWidth: 580, margin: "0 auto 48px" }}>
          Transforming Data into Intelligent Insights and Real-World Solutions — bridging raw information and meaningful impact through AI & ML.
        </motion.p>
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.65 }} style={{ display: "flex", gap: 14, justifyContent: "center", flexWrap: "wrap", marginBottom: 52 }}>
          <motion.button onClick={() => go("projects")} whileHover={{ scale: 1.05, boxShadow: `0 0 35px ${A.c}44` }} whileTap={{ scale: 0.96 }} style={{ padding: "13px 32px", borderRadius: 12, border: "none", cursor: "pointer", fontFamily: "'Karla',sans-serif", fontWeight: 700, fontSize: 15, background: `linear-gradient(135deg,${A.c},${A.p})`, color: "#fff" }}>
            View Projects
          </motion.button>
          <motion.button onClick={() => go("contact")} whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.96 }} style={{ padding: "13px 32px", borderRadius: 12, border: `1px solid ${T.border}`, cursor: "pointer", fontFamily: "'Karla',sans-serif", fontWeight: 700, fontSize: 15, background: T.card, color: T.text, backdropFilter: "blur(12px)" }}>
            Contact Me
          </motion.button>
        </motion.div>
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.9 }} style={{ display: "flex", gap: 14, justifyContent: "center" }}>
          {[{ icon: <GithubIcon size={19} />, href: "https://github.com/Dhanshree010" }, { icon: <LinkedinIcon size={19} />, href: "https://www.linkedin.com/in/dhanshree-bhorkar" }, { icon: <Mail size={19} />, href: "mailto:bhorkardhanshree@gmail.com" }].map(({ icon, href }, i) => (
            <motion.a key={i} href={href} target="_blank" rel="noopener noreferrer" whileHover={{ scale: 1.15, y: -3 }} style={{ color: T.muted, display: "flex", alignItems: "center", justifyContent: "center", width: 44, height: 44, borderRadius: "50%", border: `1px solid ${T.border}`, background: T.card, backdropFilter: "blur(12px)", textDecoration: "none", transition: "color 0.2s" }} onMouseEnter={e => e.currentTarget.style.color = A.c} onMouseLeave={e => e.currentTarget.style.color = gt(dark).muted}>{icon}</motion.a>
          ))}
        </motion.div>
      </div>
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.8 }} style={{ position: "absolute", bottom: 28, left: "50%", transform: "translateX(-50%)", cursor: "pointer" }} onClick={() => go("about")}>
        <motion.div animate={{ y: [0, 8, 0] }} transition={{ duration: 2, repeat: Infinity }}><ChevronDown size={26} color={gt(dark).dim} /></motion.div>
      </motion.div>
    </section>
  );
}

// ══════════════════════════════════════════════════════════════════════════════
//  ABOUT SECTION
// ══════════════════════════════════════════════════════════════════════════════
function About({ dark }) {
  const T = gt(dark);
  const stats = [{ n: "3+", l: "Projects" }, { n: "3", l: "Certifications" }, { n: "2+", l: "Hackathons" }, { n: "15+", l: "Skills" }];
  return (
    <Sec id="about">
      <ST dark={dark} label="About Me" title="Who I Am" />
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(280px,1fr))", gap: 48, alignItems: "center" }}>
        <motion.div variants={fUp} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 28 }}>
          <div style={{ position: "relative" }}>
            <motion.div animate={{ rotate: 360 }} transition={{ duration: 20, repeat: Infinity, ease: "linear" }} style={{ position: "absolute", inset: -12, borderRadius: "50%", border: `2px dashed ${A.c}30` }} />
            <div style={{ width: 180, height: 180, borderRadius: "50%", background: `linear-gradient(135deg,${A.c}20,${A.p}20)`, border: `2px solid ${A.c}44`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 72, position: "relative", zIndex: 1, boxShadow: `0 0 60px ${A.c}18` }}>
              <img src="/dhanshree.jpeg" alt="dhanshree" style={{ width: 180, height: 180, borderRadius: "50%", objectFit: "cover" }} />
            </div>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, width: "100%" }}>
            {stats.map(s => (<Card key={s.l} dark={dark} style={{ padding: "14px 10px", textAlign: "center" }}><div style={{ fontFamily: "'Exo 2',sans-serif", fontWeight: 800, fontSize: 26, background: `linear-gradient(135deg,${A.c},${A.p})`, WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>{s.n}</div><div style={{ color: T.muted, fontFamily: "'Karla',sans-serif", fontSize: 12 }}>{s.l}</div></Card>))}
          </div>
        </motion.div>
        <motion.div variants={fUp}>
          <h3 style={{ fontFamily: "'Exo 2',sans-serif", fontWeight: 700, fontSize: "clamp(20px,3vw,26px)", color: T.text, marginBottom: 16, lineHeight: 1.3 }}>Building Intelligent Systems, <span style={{ color: A.c }}>One Dataset at a Time</span></h3>
          <p style={{ color: T.muted, fontFamily: "'Karla',sans-serif", fontSize: 15, lineHeight: 1.85, marginBottom: 28 }}>AI/ML and Data Analytics enthusiast passionate about leveraging data and intelligent systems to solve real-world problems. Experienced in machine learning, data visualization, and analytical problem-solving through projects and hackathons.</p>
          <div style={{ marginBottom: 28 }}>
            <p style={{ color: T.dim, fontFamily: "'Karla',sans-serif", fontSize: 11, fontWeight: 700, letterSpacing: 1.8, textTransform: "uppercase", marginBottom: 10 }}>Career Goals</p>
            <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>{["AI/ML Engineer", "Machine Learning Engineer", "Data Analyst"].map(g => (<motion.span key={g} whileHover={{ scale: 1.05 }} style={{ padding: "6px 14px", borderRadius: 100, background: `${A.c}0F`, border: `1px solid ${A.c}30`, color: A.c, fontFamily: "'Karla',sans-serif", fontSize: 13, fontWeight: 600 }}>{g}</motion.span>))}</div>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            {[{ l: "Email", v: "bhorkardhanshree@gmail.com", ic: <Mail size={14} /> }, { l: "Phone", v: "+91 9371717980", ic: <Phone size={14} /> }, { l: "Location", v: "India", ic: "🇮🇳" }].map(({ l, v, ic }) => (
              <div key={l} style={{ display: "flex", alignItems: "center", gap: 10, fontFamily: "'Karla',sans-serif", fontSize: 14 }}><span style={{ color: A.c, display: "flex", minWidth: 14 }}>{ic}</span><span style={{ color: T.dim }}>{l}:</span><span style={{ color: T.muted }}>{v}</span></div>
            ))}
          </div>
        </motion.div>
      </div>
    </Sec>
  );
}

// ══════════════════════════════════════════════════════════════════════════════
//  SKILLS SECTION (With Dynamic Layout Animations)
// ══════════════════════════════════════════════════════════════════════════════
function SkillPill({ skill, dark }) {
  const T = gt(dark);
  const col = CAT_COLOR[skill.category] || "#94a3b8";
  const [h, setH] = useState(false);
  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.85 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.85 }}
      transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
      onHoverStart={() => setH(true)}
      onHoverEnd={() => setH(false)}
      style={{ display: "inline-flex", alignItems: "center", gap: 9, padding: "10px 18px", borderRadius: 14, background: h ? `${col}1A` : T.card, border: `1px solid ${h ? col + "55" : T.border}`, backdropFilter: "blur(16px)", cursor: "default", boxShadow: h ? `0 6px 24px ${col}25,0 0 0 1px ${col}18` : "none", transition: "all 0.25s ease" }}>
      <span style={{ fontSize: 18, lineHeight: 1 }}>{skill.icon}</span>
      <span style={{ color: h ? T.text : T.muted, fontFamily: "'Karla',sans-serif", fontSize: 14, fontWeight: 600, transition: "color 0.25s", whiteSpace: "nowrap" }}>{skill.name}</span>
    </motion.div>
  );
}

function Skills({ dark, skills }) {
  const T = gt(dark);
  const categories = ["All", ...[...new Set(skills.map(s => s.category))]];
  const [activeCat, setActiveCat] = useState("All");
  const filtered = activeCat === "All" ? skills : skills.filter(s => s.category === activeCat);

  return (
    <Sec id="skills">
      <ST dark={dark} label="Skills" title="Technical Arsenal" sub="Technologies and tools I use to build intelligent, data-driven solutions." />

      <motion.div variants={fUp} style={{ display: "flex", gap: 8, justifyContent: "center", flexWrap: "wrap", marginBottom: 48 }}>
        {categories.map(cat => {
          const col = CAT_COLOR[cat] || A.c;
          const isAll = cat === "All";
          const isActive = activeCat === cat;
          return (
            <motion.button key={cat} onClick={() => setActiveCat(cat)} whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.97 }}
              style={{ display: "inline-flex", alignItems: "center", gap: 6, padding: "8px 18px", borderRadius: 100, border: `1px solid ${isActive ? (isAll ? A.c : col) + "55" : "rgba(255,255,255,0.08)"}`, background: isActive ? (isAll ? A.c : col) + "14" : T.card, color: isActive ? (isAll ? A.c : col) : T.muted, fontFamily: "'Karla',sans-serif", fontSize: 13, fontWeight: isActive ? 700 : 400, cursor: "pointer", backdropFilter: "blur(12px)", transition: "all 0.2s" }}>
              {!isAll && <span style={{ width: 7, height: 7, borderRadius: "50%", background: isActive ? col : "rgba(255,255,255,0.2)", flexShrink: 0, display: "block" }} />}
              {cat}
              <span style={{ fontSize: 11, opacity: 0.7 }}>({cat === "All" ? skills.length : skills.filter(s => s.category === cat).length})</span>
            </motion.button>
          );
        })}
      </motion.div>

      <motion.div layout style={{ display: "flex", flexWrap: "wrap", gap: 12, justifyContent: "center", minHeight: 80 }}>
        <AnimatePresence mode="popLayout">
          {filtered.map(skill => (
            <SkillPill key={skill.id} skill={skill} dark={dark} />
          ))}
        </AnimatePresence>
      </motion.div>

      <motion.div variants={fUp} style={{ marginTop: 48, display: "flex", gap: 16, justifyContent: "center", flexWrap: "wrap" }}>
        {Object.entries(CAT_COLOR).filter(([cat]) => skills.some(s => s.category === cat)).map(([cat, col]) => (
          <div key={cat} style={{ display: "flex", alignItems: "center", gap: 6 }}>
            <span style={{ width: 8, height: 8, borderRadius: "50%", background: col, display: "block", flexShrink: 0 }} />
            <span style={{ color: T.dim, fontFamily: "'Karla',sans-serif", fontSize: 12 }}>{cat}</span>
          </div>
        ))}
      </motion.div>
    </Sec>
  );
}

// ══════════════════════════════════════════════════════════════════════════════
//  PROJECTS SECTION
// ══════════════════════════════════════════════════════════════════════════════
function Projects({ dark, projects }) {
  const T = gt(dark);
  return (
    <Sec id="projects">
      <ST dark={dark} label="Projects" title="Featured Work" sub="End-to-end data science and ML projects demonstrating real-world impact." />
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(310px,1fr))", gap: 22 }}>
        {projects.map((p, i) => (
          <motion.div key={p.id} variants={stg(i)} whileHover={{ y: -8 }} transition={{ duration: 0.35 }}>
            <div style={{ background: T.card, border: `1px solid ${T.border}`, borderRadius: 20, padding: 28, backdropFilter: "blur(24px)", display: "flex", flexDirection: "column", gap: 16, transition: "all 0.35s ease", height: "100%" }}
              onMouseEnter={e => { const el = e.currentTarget; el.style.background = p.bg; el.style.borderColor = p.ac + "44"; el.style.boxShadow = `0 24px 60px rgba(0,0,0,0.25),0 0 30px ${p.ac}14`; }}
              onMouseLeave={e => { const el = e.currentTarget; el.style.background = T.card; el.style.borderColor = T.border; el.style.boxShadow = "none"; }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}><span style={{ fontSize: 38 }}>{p.e}</span><span style={{ fontFamily: "'Exo 2',sans-serif", fontWeight: 800, fontSize: 56, color: p.ac + "18", lineHeight: 1, userSelect: "none" }}>0{i + 1}</span></div>
              <h3 style={{ fontFamily: "'Exo 2',sans-serif", fontWeight: 700, fontSize: 17, color: T.text, margin: 0, lineHeight: 1.35 }}>{p.title}</h3>
              <p style={{ color: T.muted, fontFamily: "'Karla',sans-serif", fontSize: 14, lineHeight: 1.75, margin: 0, flexGrow: 1 }}>{p.desc}</p>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>{p.tech.map(t => <span key={t} style={{ padding: "3px 10px", borderRadius: 100, background: p.ac + "14", border: `1px solid ${p.ac}30`, color: p.ac, fontFamily: "'Karla',sans-serif", fontSize: 11, fontWeight: 700 }}>{t}</span>)}</div>
              <div style={{ paddingTop: 12, borderTop: `1px solid ${T.border}`, display: "flex", gap: 16 }}>
                {p.github && <a href={p.github} target="_blank" rel="noopener noreferrer" style={{ display: "flex", alignItems: "center", gap: 6, color: T.muted, textDecoration: "none", fontFamily: "'Karla',sans-serif", fontSize: 13, fontWeight: 600, transition: "color 0.2s" }} onMouseEnter={e => e.currentTarget.style.color = T.text} onMouseLeave={e => e.currentTarget.style.color = gt(dark).muted}><GithubIcon size={14} /> GitHub</a>}
                {p.demo && <a href={p.demo} target="_blank" rel="noopener noreferrer" style={{ display: "flex", alignItems: "center", gap: 6, color: T.muted, textDecoration: "none", fontFamily: "'Karla',sans-serif", fontSize: 13, fontWeight: 600, transition: "color 0.2s" }} onMouseEnter={e => e.currentTarget.style.color = T.text} onMouseLeave={e => e.currentTarget.style.color = gt(dark).muted}><Link2 size={14} /> Live Demo</a>}
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </Sec>
  );
}

// ══════════════════════════════════════════════════════════════════════════════
//  EXPERIENCE SECTION
// ══════════════════════════════════════════════════════════════════════════════
function Experience({ dark, exp }) {
  const T = gt(dark);
  return (
    <Sec id="experience">
      <ST dark={dark} label="Experience" title="Professional Journey" />
      <div style={{ maxWidth: 700, margin: "0 auto", position: "relative" }}>
        <div style={{ position: "absolute", left: 16, top: 24, bottom: 24, width: 2, background: `linear-gradient(to bottom,${A.c}60,${A.p}60)` }} />
        {exp.map((e, i) => (
          <motion.div key={e.id} variants={stg(i)} style={{ display: "flex", gap: 28, marginBottom: 32, paddingLeft: 52, position: "relative" }}>
            <motion.div whileHover={{ scale: 1.4 }} style={{ position: "absolute", left: 8, top: 22, width: 18, height: 18, borderRadius: "50%", background: e.ac, boxShadow: `0 0 14px ${e.ac}80`, zIndex: 1, border: `3px solid ${dark ? DARK.bg : LIGHT.bg}` }} />
            <Card dark={dark} ac={e.ac} style={{ padding: 24, flex: 1 }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: 8, marginBottom: 6 }}>
                <h3 style={{ fontFamily: "'Exo 2',sans-serif", fontWeight: 700, fontSize: 16, color: T.text, margin: 0 }}>{e.title}</h3>
                {e.duration && <span style={{ padding: "2px 10px", borderRadius: 100, background: `${A.c}12`, border: `1px solid ${A.c}28`, color: A.c, fontFamily: "'Karla',sans-serif", fontSize: 12, fontWeight: 700, whiteSpace: "nowrap" }}>{e.duration}</span>}
              </div>
              {e.role && <p style={{ color: e.ac, fontFamily: "'Karla',sans-serif", fontSize: 13, fontWeight: 700, marginBottom: 2 }}>{e.role}</p>}
              <p style={{ color: T.dim, fontFamily: "'Karla',sans-serif", fontSize: 13, fontWeight: 600, display: "flex", alignItems: "center", gap: 5, marginBottom: 10 }}><Building2 size={12} />{e.org}</p>
              <p style={{ color: T.muted, fontFamily: "'Karla',sans-serif", fontSize: 14, lineHeight: 1.7, margin: "0 0 14px" }}>{e.desc}</p>
              {(e.certLink || e.projectLink) && (
                <div style={{ display: "flex", gap: 10, flexWrap: "wrap", paddingTop: 10, borderTop: `1px solid ${T.border}` }}>
                  {e.certLink && <a href={e.certLink} target="_blank" rel="noopener noreferrer" style={{ display: "inline-flex", alignItems: "center", gap: 6, padding: "5px 12px", borderRadius: 8, background: A.g + "12", border: `1px solid ${A.g}30`, color: A.g, fontFamily: "'Karla',sans-serif", fontSize: 12, fontWeight: 600, textDecoration: "none" }}><BadgeCheck size={13} /> View Certificate</a>}
                  {e.projectLink && <a href={e.projectLink} target="_blank" rel="noopener noreferrer" style={{ display: "inline-flex", alignItems: "center", gap: 6, padding: "5px 12px", borderRadius: 8, background: A.c + "12", border: `1px solid ${A.c}30`, color: A.c, fontFamily: "'Karla',sans-serif", fontSize: 12, fontWeight: 600, textDecoration: "none" }}><GithubIcon size={12} /> Project</a>}
                </div>
              )}
            </Card>
          </motion.div>
        ))}
      </div>
    </Sec>
  );
}

// ══════════════════════════════════════════════════════════════════════════════
//  CERTIFICATIONS SECTION
// ══════════════════════════════════════════════════════════════════════════════
function CertCard({ c, dark }) {
  const T = gt(dark);
  const [imgErr, setImgErr] = useState(false);
  return (
    <motion.div variants={stg()} whileHover={{ y: -6 }}>
      <div style={{ background: T.card, border: `1px solid ${T.border}`, borderRadius: 18, overflow: "hidden", backdropFilter: "blur(24px)", transition: "all 0.3s ease", height: "100%", display: "flex", flexDirection: "column" }}
        onMouseEnter={e => { e.currentTarget.style.borderColor = c.ac + "44"; e.currentTarget.style.boxShadow = `0 16px 40px rgba(0,0,0,${dark ? 0.3 : 0.1}),0 0 20px ${c.ac}14`; }}
        onMouseLeave={e => { e.currentTarget.style.borderColor = T.border; e.currentTarget.style.boxShadow = "none"; }}>
        {c.thumbUrl && !imgErr ? (
          <div style={{ height: 110, overflow: "hidden", background: "rgba(0,0,0,0.15)", position: "relative" }}>
            <img src={c.thumbUrl} onError={() => setImgErr(true)} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
            <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to top,rgba(0,0,0,0.3),transparent)" }} />
          </div>
        ) : (
          <div style={{ height: 80, background: `linear-gradient(135deg,${c.ac}14,${c.ac}05)`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 32, borderBottom: `1px solid ${T.border}` }}>🏅</div>
        )}
        <div style={{ padding: 20, flex: 1, display: "flex", flexDirection: "column", gap: 8 }}>
          <div style={{ height: 2, background: `linear-gradient(90deg,${c.ac},transparent)`, borderRadius: 100, marginBottom: 4 }} />
          <h3 style={{ fontFamily: "'Exo 2',sans-serif", fontWeight: 700, fontSize: 15, color: T.text, lineHeight: 1.3, margin: 0 }}>{c.n}</h3>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <span style={{ color: c.ac, fontFamily: "'Karla',sans-serif", fontSize: 13, fontWeight: 600 }}>{c.org}</span>
            <span style={{ padding: "2px 8px", borderRadius: 100, background: c.ac + "14", color: c.ac, fontFamily: "'Karla',sans-serif", fontSize: 11, fontWeight: 700 }}>{c.yr}</span>
          </div>
          {c.verifyLink && (
            <div style={{ marginTop: "auto", paddingTop: 10, borderTop: `1px solid ${T.border}` }}>
              <a href={c.verifyLink} target="_blank" rel="noopener noreferrer" style={{ display: "inline-flex", alignItems: "center", gap: 5, padding: "5px 12px", borderRadius: 8, background: A.g + "12", border: `1px solid ${A.g}30`, color: A.g, fontFamily: "'Karla',sans-serif", fontSize: 12, fontWeight: 600, textDecoration: "none" }}><BadgeCheck size={12} /> Verify Certificate</a>
            </div>
          )}
        </div>
      </div>
    </motion.div>
  );
}

function Certifications({ dark, certs }) {
  return (
    <Sec id="certifications">
      <ST dark={dark} label="Certifications" title="Learning Milestones" sub="Verified credentials from top platforms and institutions." />
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(240px,1fr))", gap: 20, maxWidth: 920, margin: "0 auto" }}>
        {certs.map(c => <CertCard key={c.id} c={c} dark={dark} />)}
      </div>
    </Sec>
  );
}

// ══════════════════════════════════════════════════════════════════════════════
//  ACHIEVEMENTS SECTION
// ══════════════════════════════════════════════════════════════════════════════
function AchCard({ a, dark }) {
  const T = gt(dark);
  const [imgErr, setImgErr] = useState(false);
  return (
    <motion.div variants={stg()} whileHover={{ y: -6 }}>
      <div style={{ background: T.card, border: `1px solid ${T.border}`, borderRadius: 20, overflow: "hidden", backdropFilter: "blur(24px)", transition: "all 0.35s ease", height: "100%", display: "flex", flexDirection: "column", position: "relative" }}
        onMouseEnter={e => { e.currentTarget.style.borderColor = a.ac + "44"; e.currentTarget.style.boxShadow = `0 20px 50px rgba(0,0,0,${dark ? 0.3 : 0.1}),0 0 28px ${a.ac}14`; }}
        onMouseLeave={e => { e.currentTarget.style.borderColor = T.border; e.currentTarget.style.boxShadow = "none"; }}>
        {a.thumbUrl && !imgErr ? (
          <div style={{ height: 120, overflow: "hidden", position: "relative" }}>
            <img src={a.thumbUrl} onError={() => setImgErr(true)} alt={a.title} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
            <div style={{ position: "absolute", inset: 0, background: `linear-gradient(to top,${dark ? "#060b18" : "#f0f6ff"}CC,transparent 60%)` }} />
            <div style={{ position: "absolute", bottom: 12, left: 16, fontSize: 28, lineHeight: 1 }}>{a.ico}</div>
            {a.date && <div style={{ position: "absolute", top: 10, right: 12, padding: "2px 10px", borderRadius: 100, background: "rgba(0,0,0,0.5)", backdropFilter: "blur(8px)", color: "#fff", fontFamily: "'Karla',sans-serif", fontSize: 11, fontWeight: 600, display: "flex", alignItems: "center", gap: 4 }}><Calendar size={10} />{a.date}</div>}
          </div>
        ) : (
          <div style={{ height: 90, background: `linear-gradient(135deg,${a.ac}14,${a.ac}04)`, borderBottom: `1px solid ${T.border}`, display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0 20px", position: "relative", overflow: "hidden" }}>
            <div style={{ position: "absolute", inset: 0, background: `radial-gradient(circle at 10% 50%,${a.ac}15,transparent 70%)` }} />
            <motion.span animate={{ y: [0, -4, 0] }} transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }} style={{ fontSize: 40, position: "relative" }}>{a.ico}</motion.span>
            {a.date && <span style={{ padding: "3px 10px", borderRadius: 100, background: a.ac + "18", border: `1px solid ${a.ac}33`, color: a.ac, fontFamily: "'Karla',sans-serif", fontSize: 11, fontWeight: 700, display: "flex", alignItems: "center", gap: 4, position: "relative" }}><Calendar size={10} />{a.date}</span>}
          </div>
        )}
        <div style={{ padding: "18px 20px 20px", flex: 1, display: "flex", flexDirection: "column", gap: 6 }}>
          <div style={{ height: 2, background: `linear-gradient(90deg,${a.ac},transparent)`, borderRadius: 100, marginBottom: 6 }} />
          <h3 style={{ fontFamily: "'Exo 2',sans-serif", fontWeight: 700, fontSize: 16, color: T.text, margin: 0, lineHeight: 1.3 }}>{a.title}</h3>
          <p style={{ color: a.ac, fontFamily: "'Karla',sans-serif", fontSize: 13, fontWeight: 600, margin: 0, display: "flex", alignItems: "center", gap: 5 }}><Award size={12} />{a.sub}</p>
          <p style={{ color: T.muted, fontFamily: "'Karla',sans-serif", fontSize: 13, lineHeight: 1.65, margin: 0, flexGrow: 1 }}>{a.desc}</p>
          {(a.certLink || a.extUrl) && (
            <div style={{ display: "flex", gap: 8, flexWrap: "wrap", paddingTop: 12, marginTop: 4, borderTop: `1px solid ${T.border}` }}>
              {a.certLink && (
                <a href={a.certLink} target="_blank" rel="noopener noreferrer"
                  style={{ display: "inline-flex", alignItems: "center", gap: 6, padding: "5px 12px", borderRadius: 8, background: A.g + "12", border: `1px solid ${A.g}30`, color: A.g, fontFamily: "'Karla',sans-serif", fontSize: 12, fontWeight: 600, textDecoration: "none", flexShrink: 0 }}>
                  <BadgeCheck size={13} /> Certificate
                </a>
              )}
              {a.extUrl && (
                <a href={a.extUrl} target="_blank" rel="noopener noreferrer"
                  style={{ display: "inline-flex", alignItems: "center", gap: 6, padding: "5px 12px", borderRadius: 8, background: A.c + "12", border: `1px solid ${A.c}30`, color: A.c, fontFamily: "'Karla',sans-serif", fontSize: 12, fontWeight: 600, textDecoration: "none", flexShrink: 0 }}>
                  <ExternalLink size={12} /> Learn More
                </a>
              )}
            </div>
          )}
        </div>
      </div>
    </motion.div>
  );
}

function Achievements({ dark, achs }) {
  return (
    <Sec id="achievements">
      <ST dark={dark} label="Achievements" title="Recognition & Impact" sub="Hackathon wins, participation milestones, and verified certificates." />
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(280px,1fr))", gap: 22, maxWidth: 980, margin: "0 auto" }}>
        {achs.map(a => <AchCard key={a.id} a={a} dark={dark} />)}
      </div>
    </Sec>
  );
}

// ══════════════════════════════════════════════════════════════════════════════
//  RESUME SECTION
// ══════════════════════════════════════════════════════════════════════════════
function ResumeSection({ dark, resume }) {
  const T = gt(dark);
  const icons = [<Brain size={22} />, <BarChart2 size={22} />, <Database size={22} />, <Layers size={22} />, <Download size={22} />];
  return (
    <Sec id="resume">
      <ST dark={dark} label="Resume" title="Download My Resume" sub="Tailored versions for different roles — choose what fits best." />
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(240px,1fr))", gap: 20, maxWidth: 860, margin: "0 auto" }}>
        {resume.map((r, i) => (
          <motion.div key={r.id} variants={stg(i)} whileHover={{ y: -6 }}>
            <Card dark={dark} ac={r.ac} style={{ padding: 28, textAlign: "center" }}>
              <div style={{ width: 60, height: 60, borderRadius: 16, background: r.ac + "18", border: `1px solid ${r.ac}30`, display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 18px", color: r.ac }}>{icons[i % icons.length]}</div>
              <h3 style={{ fontFamily: "'Exo 2',sans-serif", fontWeight: 700, fontSize: 16, color: T.text, marginBottom: 8 }}>{r.l}</h3>
              <p style={{ color: T.muted, fontFamily: "'Karla',sans-serif", fontSize: 13, lineHeight: 1.6, marginBottom: 22 }}>{r.d}</p>
              <motion.a href={r.href && r.href !== "#" ? r.href : "#"} target={r.href && r.href !== "#" ? "_blank" : "_self"} rel="noopener noreferrer"
                onClick={e => { if (!r.href || r.href === "#") e.preventDefault(); }}
                whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.97 }}
                style={{ display: "inline-flex", alignItems: "center", gap: 7, padding: "9px 22px", borderRadius: 8, background: r.ac + "16", border: `1px solid ${r.ac}40`, color: r.ac, fontFamily: "'Karla',sans-serif", fontWeight: 700, fontSize: 13, textDecoration: "none", opacity: r.href && r.href !== "#" ? 1 : 0.55 }}>
                <Download size={15} />{r.href && r.href !== "#" ? "Download" : "Link Not Set"}
              </motion.a>
            </Card>
          </motion.div>
        ))}
      </div>
    </Sec>
  );
}

// ══════════════════════════════════════════════════════════════════════════════
//  CONTACT SECTION
// ══════════════════════════════════════════════════════════════════════════════
function Contact({ dark }) {
  const T = gt(dark);
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [errs, setErrs] = useState({}); const [st, setSt] = useState("idle"); const [ack, setAck] = useState("");
  const validate = () => { const e = {}; if (!form.name.trim()) e.name = "Name required"; if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = "Valid email required"; if (!form.subject.trim()) e.subject = "Subject required"; if (form.message.length < 10) e.message = "At least 10 characters"; return e; };
  const submit = async () => {
    const e = validate(); if (Object.keys(e).length) { setErrs(e); return; } setErrs({}); setSt("sending");
    try {
      const res = await fetch(`${BACKEND_URL}/api/contact`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form)
      });
      const data = await res.json();
      if (res.ok && data.success) {
        setAck(data.message || `Thank you for reaching out, ${form.name}! I have received your message and will get back to you shortly.`);
      } else {
        setAck(`Thank you for reaching out, ${form.name}! Your message has been recorded.`);
      }
    } catch {
      setAck(`Thank you for reaching out, ${form.name}! I'll get back to you as soon as possible.`);
    }
    setSt("success"); setForm({ name: "", email: "", subject: "", message: "" }); setTimeout(() => { setSt("idle"); setAck(""); }, 7000);
  };
  const fStyle = (key) => ({ width: "100%", padding: "11px 15px", borderRadius: 9, boxSizing: "border-box", background: errs[key] ? "rgba(255,80,80,0.06)" : T.card, border: `1px solid ${errs[key] ? "rgba(255,80,80,0.45)" : T.border}`, color: T.text, fontFamily: "'Karla',sans-serif", fontSize: 14, outline: "none", resize: "vertical" });
  const ctcs = [{ l: "Email", v: "bhorkardhanshree@gmail.com", href: "mailto:bhorkardhanshree@gmail.com", ic: <Mail size={17} /> }, { l: "Phone", v: "+91 9371717980", href: "tel:+919371717980", ic: <Phone size={17} /> }, { l: "LinkedIn", v: "dhanshree-bhorkar", href: "https://www.linkedin.com/in/dhanshree-bhorkar", ic: <LinkedinIcon size={17} /> }, { l: "GitHub", v: "Dhanshree010", href: "https://github.com/Dhanshree010", ic: <GithubIcon size={17} /> }];
  return (
    <Sec id="contact">
      <ST dark={dark} label="Contact" title="Let's Connect" sub="Open to AI/ML roles, data analytics positions, and collaborative projects." />
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(280px,1fr))", gap: 36, maxWidth: 940, margin: "0 auto" }}>
        <motion.div variants={fUp}>
          <h3 style={{ fontFamily: "'Exo 2',sans-serif", fontWeight: 700, fontSize: 20, color: T.text, marginBottom: 14 }}>Reach Out</h3>
          <p style={{ color: T.muted, fontFamily: "'Karla',sans-serif", fontSize: 15, lineHeight: 1.8, marginBottom: 30 }}>Looking for exciting AI/ML opportunities, data projects, or hackathon collaborations? Let's build something impactful together.</p>
          <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            {ctcs.map(({ l, v, href, ic }) => (
              <a key={l} href={href} target="_blank" rel="noopener noreferrer" style={{ display: "flex", alignItems: "center", gap: 13, textDecoration: "none" }}>
                <motion.div whileHover={{ scale: 1.1 }} style={{ width: 42, height: 42, borderRadius: 10, background: `${A.c}10`, border: `1px solid ${A.c}25`, display: "flex", alignItems: "center", justifyContent: "center", color: A.c, flexShrink: 0 }}>{ic}</motion.div>
                <div><p style={{ color: T.dim, fontFamily: "'Karla',sans-serif", fontSize: 11, fontWeight: 700, letterSpacing: 1, textTransform: "uppercase", margin: "0 0 1px" }}>{l}</p><p style={{ color: T.text, fontFamily: "'Karla',sans-serif", fontSize: 13, fontWeight: 600, margin: 0 }}>{v}</p></div>
              </a>
            ))}
          </div>
        </motion.div>
        <motion.div variants={fUp}>
          <Card dark={dark} style={{ padding: 26 }}>
            <AnimatePresence mode="wait">
              {st === "success" ? (
                <motion.div key="ok" initial={{ opacity: 0, scale: 0.85 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} style={{ textAlign: "center", padding: "36px 20px" }}>
                  <motion.div animate={{ scale: [0.7, 1.2, 1], rotate: [0, 20, -10, 0] }} transition={{ duration: 0.6 }} style={{ fontSize: 54, marginBottom: 18 }}>🎉</motion.div>
                  <h3 style={{ color: A.g, fontFamily: "'Exo 2',sans-serif", fontWeight: 700, fontSize: 22, marginBottom: 10 }}>Message Sent!</h3>
                  <p style={{ color: T.muted, fontFamily: "'Karla',sans-serif", fontSize: 14, lineHeight: 1.7 }}>{ack || "Thank you! I'll get back to you soon."}</p>
                </motion.div>
              ) : (
                <motion.div key="form" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, marginBottom: 10 }}>
                    {["name", "email"].map(key => (
                      <div key={key}>
                        <input placeholder={key === "name" ? "Your Name" : "Email Address"} value={form[key]} onChange={e => setForm({ ...form, [key]: e.target.value })} style={fStyle(key)} onFocus={e => e.target.style.borderColor = A.c + "55"} onBlur={e => e.target.style.borderColor = errs[key] ? "rgba(255,80,80,0.45)" : T.border} />
                        {errs[key] && <p style={{ color: "#ff6b6b", fontFamily: "'Karla',sans-serif", fontSize: 12, marginTop: 4 }}>{errs[key]}</p>}
                      </div>
                    ))}
                  </div>
                  <div style={{ marginBottom: 10 }}><input placeholder="Subject" value={form.subject} onChange={e => setForm({ ...form, subject: e.target.value })} style={fStyle("subject")} onFocus={e => e.target.style.borderColor = A.c + "55"} onBlur={e => e.target.style.borderColor = errs.subject ? "rgba(255,80,80,0.45)" : T.border} />{errs.subject && <p style={{ color: "#ff6b6b", fontFamily: "'Karla',sans-serif", fontSize: 12, marginTop: 4 }}>{errs.subject}</p>}</div>
                  <div style={{ marginBottom: 18 }}><textarea placeholder="Your message..." value={form.message} onChange={e => setForm({ ...form, message: e.target.value })} rows={5} style={fStyle("message")} onFocus={e => e.target.style.borderColor = A.c + "55"} onBlur={e => e.target.style.borderColor = errs.message ? "rgba(255,80,80,0.45)" : T.border} />{errs.message && <p style={{ color: "#ff6b6b", fontFamily: "'Karla',sans-serif", fontSize: 12, marginTop: 4 }}>{errs.message}</p>}</div>
                  <motion.button onClick={submit} disabled={st === "sending"} whileHover={{ scale: st === "sending" ? 1 : 1.02, boxShadow: st === "sending" ? "none" : `0 0 28px ${A.c}33` }} whileTap={{ scale: 0.98 }}
                    style={{ width: "100%", padding: "12px", borderRadius: 9, border: "none", cursor: st === "sending" ? "wait" : "pointer", background: `linear-gradient(135deg,${A.c},${A.p})`, color: "#fff", fontFamily: "'Karla',sans-serif", fontWeight: 700, fontSize: 15, display: "flex", alignItems: "center", justifyContent: "center", gap: 8 }}>
                    {st === "sending" ? (<><motion.div animate={{ rotate: 360 }} transition={{ duration: 0.8, repeat: Infinity, ease: "linear" }} style={{ width: 16, height: 16, border: "2px solid rgba(255,255,255,0.3)", borderTopColor: "#fff", borderRadius: "50%" }} />Sending…</>) : (<><Send size={15} />Send Message</>)}
                  </motion.button>
                </motion.div>
              )}
            </AnimatePresence>
          </Card>
        </motion.div>
      </div>
    </Sec>
  );
}

function Footer({ dark }) {
  const T = gt(dark);
  return (
    <footer style={{ borderTop: `1px solid ${T.border}`, padding: "36px 24px 56px", textAlign: "center" }}>
      <p style={{ color: T.dim, fontFamily: "'Karla',sans-serif", fontSize: 13, margin: 0 }}>Designed & built by <span style={{ color: A.c, fontWeight: 600 }}>Dhanshree Bhorkar</span> · AI/ML Enthusiast & Data Analyst · {new Date().getFullYear()}</p>
    </footer>
  );
}

// ══════════════════════════════════════════════════════════════════════════════
//  PORTFOLIO VIEW (Calculates Navbar Scroll Offset)
// ══════════════════════════════════════════════════════════════════════════════
function PortfolioView({ dark, setDark, skills, projects, exp, certs, achs, resume }) {
  const [active, setActive] = useState("");

  const go = (id) => {
    if (id === "home") {
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    const el = document.getElementById(id);
    if (el) {
      const y = el.getBoundingClientRect().top + window.pageYOffset - 75;
      window.scrollTo({ top: y, behavior: "smooth" });
    }
  };

  useEffect(() => {
    const obs = new IntersectionObserver(entries => entries.forEach(e => {
      if (e.isIntersecting) setActive(e.target.id.charAt(0).toUpperCase() + e.target.id.slice(1));
    }), { rootMargin: "-35% 0px -55% 0px" });
    ["about", "skills", "projects", "experience", "certifications", "achievements", "resume", "contact"].forEach(id => { const el = document.getElementById(id); if (el) obs.observe(el); });
    return () => obs.disconnect();
  }, []);

  const T = gt(dark);
  return (
    <div style={{ minHeight: "100vh", background: T.bg, color: T.text, transition: "background 0.4s,color 0.4s", overflowX: "hidden" }}>
      <style>{`
        *{box-sizing:border-box;margin:0;padding:0;}
        html{scroll-behavior:smooth;}
        ::-webkit-scrollbar{width:5px;}
        ::-webkit-scrollbar-track{background:transparent;}
        ::-webkit-scrollbar-thumb{background:#00d4ff50;border-radius:100px;}
        input::placeholder,textarea::placeholder{color:${dark ? "#4a5568" : "#94a3b8"};font-family:'Karla',sans-serif;}
        a{transition:color 0.2s;}
        @media(max-width:768px){.desk-nav{display:none!important;}}
        @media(min-width:769px){.mob-nav{display:none!important;}}
      `}</style>
      <Bg dark={dark} />
      <Navbar dark={dark} setDark={setDark} active={active} go={go} />
      <main style={{ position: "relative", zIndex: 1 }}>
        <Hero dark={dark} go={go} />
        <About dark={dark} />
        <Skills dark={dark} skills={skills} />
        <Projects dark={dark} projects={projects} />
        <Experience dark={dark} exp={exp} />
        <Certifications dark={dark} certs={certs} />
        <Achievements dark={dark} achs={achs} />
        <ResumeSection dark={dark} resume={resume} />
        <Contact dark={dark} />
        <Footer dark={dark} />
      </main>
    </div>
  );
}

// ══════════════════════════════════════════════════════════════════════════════
//  MAIN APP (Router + Backend MongoDB Sync)
// ══════════════════════════════════════════════════════════════════════════════
export default function App() {
  const [route, setRoute] = useState("portfolio");
  const [dark, setDark] = useState(true);

  const [skills, setSkillsState] = useLStorage("ptf_skills_v2", DEF_SKILLS);
  const [projects, setProjectsState] = useLStorage("ptf_projects", DEF_PROJECTS);
  const [exp, setExpState] = useLStorage("ptf_exp_v2", DEF_EXP);
  const [certs, setCertsState] = useLStorage("ptf_certs_v2", DEF_CERTS);
  const [achs, setAchsState] = useLStorage("ptf_achs_v2", DEF_ACHS);
  const [resume, setResumeState] = useLStorage("ptf_resume", DEF_RESUME);

  // Wrappers to update LocalStorage + MongoDB Cloud Backend simultaneously!
  const setSkills = (val) => {
    setSkillsState(prev => {
      const next = typeof val === "function" ? val(prev) : val;
      syncContentToBackend({ skills: next, projects, exp, certs, achs, resume });
      return next;
    });
  };
  const setProjects = (val) => {
    setProjectsState(prev => {
      const next = typeof val === "function" ? val(prev) : val;
      syncContentToBackend({ skills, projects: next, exp, certs, achs, resume });
      return next;
    });
  };
  const setExp = (val) => {
    setExpState(prev => {
      const next = typeof val === "function" ? val(prev) : val;
      syncContentToBackend({ skills, projects, exp: next, certs, achs, resume });
      return next;
    });
  };
  const setCerts = (val) => {
    setCertsState(prev => {
      const next = typeof val === "function" ? val(prev) : val;
      syncContentToBackend({ skills, projects, exp, certs: next, achs, resume });
      return next;
    });
  };
  const setAchs = (val) => {
    setAchsState(prev => {
      const next = typeof val === "function" ? val(prev) : val;
      syncContentToBackend({ skills, projects, exp, certs, achs: next, resume });
      return next;
    });
  };
  const setResume = (val) => {
    setResumeState(prev => {
      const next = typeof val === "function" ? val(prev) : val;
      syncContentToBackend({ skills, projects, exp, certs, achs, resume: next });
      return next;
    });
  };

  // On App Mount: Fetch live data from MongoDB Atlas backend!
  useEffect(() => {
    async function fetchLiveBackendContent() {
      try {
        const res = await fetch(`${BACKEND_URL}/api/content`);
        const data = await res.json();
        if (data.success && data.content) {
          if (data.content.skills && data.content.skills.length) setSkillsState(data.content.skills);
          if (data.content.projects && data.content.projects.length) setProjectsState(data.content.projects);
          if (data.content.exp && data.content.exp.length) setExpState(data.content.exp);
          if (data.content.certs && data.content.certs.length) setCertsState(data.content.certs);
          if (data.content.achs && data.content.achs.length) setAchsState(data.content.achs);
          if (data.content.resume && data.content.resume.length) setResumeState(data.content.resume);
        }
      } catch (err) {
        console.warn("Could not fetch backend cloud content on startup:", err);
      }
    }
    fetchLiveBackendContent();
  }, []);

  useEffect(() => {
    const link = document.createElement("link");
    link.rel = "stylesheet";
    link.href = "https://fonts.googleapis.com/css2?family=Exo+2:wght@400;600;700;800&family=Karla:wght@400;500;600;700&display=swap";
    document.head.appendChild(link);
    const check = () => {
      if (window.location.hash === "#admin") { const auth = sessionStorage.getItem("ptf_auth"); setRoute(auth === "ok" ? "admin" : "login"); }
      else setRoute("portfolio");
    };
    check();
    window.addEventListener("hashchange", check);
    return () => window.removeEventListener("hashchange", check);
  }, []);

  if (route === "login") return <AdminLogin onLogin={() => { sessionStorage.setItem("ptf_auth", "ok"); setRoute("admin"); }} onBack={() => { window.location.hash = ""; setRoute("portfolio"); }} />;

  if (route === "admin") return <AdminPanel
    skills={skills} setSkills={setSkills}
    projects={projects} setProjects={setProjects}
    exp={exp} setExp={setExp}
    certs={certs} setCerts={setCerts}
    achs={achs} setAchs={setAchs}
    resume={resume} setResume={setResume}
    onLogout={() => { sessionStorage.removeItem("ptf_auth"); window.location.hash = ""; setRoute("portfolio"); }} />;

  return <PortfolioView dark={dark} setDark={setDark} skills={skills} projects={projects} exp={exp} certs={certs} achs={achs} resume={resume} />;
}