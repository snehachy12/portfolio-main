import React from 'react';
import { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { C, F, EASE, SPRING } from "../constants/tokens";
import { useVisible } from "../hooks/useVisible";
import { useClickRipples, RippleOverlay } from "../hooks/useClickRipples";
import { NotebookContainer } from "../components/SpiralBinder";
import Marquee from "../components/Marquee";

// ─── PROJECT DIVIDER (lean — no text, no large margins) ──────────────────────
function ProjectDivider() {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 12, margin: "1.5rem 0 2rem" }}>
      <div style={{ flex: 1, borderTop: "1px dashed rgba(200,241,53,0.22)" }} />
      <span style={{ color: C.lime, fontSize: "0.45rem", opacity: 0.6 }}>•</span>
      <div style={{ flex: 1, borderTop: "1px dashed rgba(200,241,53,0.22)" }} />
    </div>
  );
}

// ─── PROJECT DATA ─────────────────────────────────────────────────────────────
export const PROJECTS = [
  {
    id: "01",
    title: "SmartSplit",
    category: "Full-Stack · AI Product",
    color: C.lime,
    image: "/assets/smartsplit.png",
    video: "/assets/ss.mp4",
    tagline: "Split bills, not friendships.",
    problem: "Group expense tracking is awkward — people forget, delay, or avoid paying back friends.",
    role: "Sole designer & developer — designed in Figma, built in React 19.",
    creatorRole: "Frontend Engineer & UI Designer",
    year: "2024",
    outcome: "Shipped in 3 weeks. Live on Vercel with UPI mock payment integration.",
    metrics: ["React 19 + Shadcn UI", "Framer Motion animations", "AI categorization"],
    tags: ["React 19", "Tailwind CSS", "Framer Motion", "Shadcn UI"],
    url: "https://smartsplit-zgm8-2hve8nghu-ansh-10-ps-projects.vercel.app",
    impact: "Shipped & live",
    doodle: "/assets/cursor.png",
    doodleStyle: { top: -10, right: -15, width: 44, transform: "rotate(15deg)" },
  },
  {
    id: "02",
    title: "Festo",
    category: "Full-Stack · EdTech",
    color: C.blue,
    image: "/assets/campus.png",
    video: "/assets/festo.mp4",
    tagline: "Managing campus chaos, one registration at a time.",
    problem: "Campus events had no centralised system — students missed registrations, organisers had no attendance data.",
    role: "Designed UI in Figma. Built frontend with Next.js. Integrated Auth.js + MongoDB. Shipped end-to-end in a hackathon.",
    creatorRole: "Frontend Developer",
    year: "2024",
    outcome: "Fully functional platform with QR check-in, real-time capacity tracking and automated emails — built and deployed within hackathon timeframe.",
    metrics: ["Built at hackathon", "QR check-in system", "Real-time capacity tracking"],
    tags: ["Next.js", "MongoDB", "Tailwind CSS", "Auth.js"],
    url: "https://campus-event-system-main-phi.vercel.app/",
    impact: "Hackathon build",
    doodle: "/assets/heart.png",
    doodleStyle: { bottom: -10, left: -15, width: 40, transform: "rotate(-10deg)" },
  },
  {
    id: "03",
    title: "Neuroscan AI",
    category: "AI · Healthcare",
    color: C.rust,
    image: "/assets/neuroscan.png",
    video: "/assets/neuroscan.mp4",
    tagline: "Turning MRI scans into actionable insights.",
    problem: "Early Alzheimer's detection is slow and requires specialist interpretation of MRI scans.",
    role: "Designed the dashboard UI. Built data visualization layer in Streamlit. Trained ResNet-18 classifier.",
    creatorRole: "Frontend Developer & ML Contributor",
    year: "2023",
    outcome: "Multi-class classifier with class-imbalance handling. Live on Vercel.",
    metrics: ["ResNet-18 deep learning", "Multi-stage classification", "Streamlit dashboard"],
    tags: ["Python", "ResNet-18", "Streamlit", "Deep Learning"],
    url: "https://alzheimer-disease-detection-using-d.vercel.app/",
    impact: "Live product",
    doodle: "/assets/butterfly.png",
    doodleStyle: { top: -15, left: -10, width: 46, transform: "rotate(20deg)" },
  },
];

// ─── PROJECT ROW ─────────────────────────────────────────────────────────────
// imgOffset: how many px the screenshot starts above the title (scrapbook asymmetry)
const ROW_CONFIG = [
  { paddingTop: "1rem",   paddingBottom: "1.25rem", imgOffset: -28 }, // SmartSplit
  { paddingTop: "1.25rem", paddingBottom: "1rem",   imgOffset: -36 }, // Festo
  { paddingTop: "0.75rem", paddingBottom: "1.5rem", imgOffset: -22 }, // Neuroscan
];

function ProjectRow({ p, index }) {
  const [hovered, setHovered] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const ref = useRef(null);
  const vis = useVisible(ref);
  const cfg = ROW_CONFIG[index] ?? ROW_CONFIG[0];

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 36 }}
      animate={vis ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.65, ease: EASE }}
      style={{ 
        display: "grid", 
        gridTemplateColumns: "minmax(0, 1fr) 1.2fr", 
        gap: "clamp(2rem, 4vw, 4rem)", 
        alignItems: "start",
        paddingTop: cfg.paddingTop,
        paddingBottom: cfg.paddingBottom,
      }}
      className="project-row-container"
    >
      <style>{`
        @media (max-width: 900px) {
          .project-row-container { grid-template-columns: 1fr !important; }
        }
      `}</style>
      
      {/* Left Column */}
      <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-start" }}>
        <h3 style={{ fontFamily: F.display, fontSize: "clamp(2.2rem, 4.5vw, 3.2rem)", fontWeight: 400, color: "#f5eada", margin: "0 0 0.5rem" }}>{p.title}</h3>
        <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: "0.2rem" }}>
          <span style={{ fontFamily: F.mono, fontSize: "0.68rem", color: C.rust, letterSpacing: "0.1em", textTransform: "uppercase" }}>creator</span>
        </div>
        <span style={{ fontFamily: F.sans, fontSize: "1.05rem", fontWeight: 500, color: "#f5eada", marginBottom: "1rem" }}>{p.creatorRole}</span>
        <p style={{ fontFamily: F.display, fontSize: "1.25rem", fontStyle: "italic", color: "rgba(245,234,218,0.8)", margin: "0 0 1.2rem", lineHeight: 1.5, fontWeight: 300 }}>{p.tagline}</p>
        <span style={{ fontFamily: F.mono, fontSize: "0.75rem", color: C.rust, fontWeight: 600, marginBottom: "1.5rem" }}>{p.year}</span>
        <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap", alignItems: "center", zIndex: 10 }}>
          <motion.button onClick={() => setExpanded(!expanded)} whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}
            style={{ fontFamily: F.sans, fontSize: "0.78rem", fontWeight: 600, padding: "0.5rem 1rem", borderRadius: 6, background: "rgba(245,234,218,0.06)", border: "1px solid rgba(245,234,218,0.15)", color: "#f5eada", cursor: "pointer", display: "inline-flex", alignItems: "center", gap: 6 }}>
            {expanded ? "Hide Details" : "Read Case Study"}
            <span style={{ transform: expanded ? "rotate(45deg)" : "none", display: "inline-block", transition: "transform 0.2s" }}>+</span>
          </motion.button>
          <motion.a href={p.url} target="_blank" rel="noreferrer" whileHover={{ x: 4 }} transition={SPRING}
            style={{ fontFamily: F.sans, fontSize: "0.8rem", fontWeight: 500, color: p.color, textDecoration: "none", display: "inline-flex", alignItems: "center", gap: 6, borderBottom: `1px solid ${p.color}40`, paddingBottom: 2 }}>
            View live project <span>→</span>
          </motion.a>
        </div>
        <AnimatePresence>
          {expanded && (
            <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.35, ease: EASE }} style={{ overflow: "hidden", width: "100%" }}>
              <div style={{ borderTop: "1px dashed rgba(245,234,218,0.12)", paddingTop: "1.2rem", marginTop: "1.2rem", display: "flex", flexDirection: "column", gap: "1rem" }}>
                <div>
                  <span style={{ fontFamily: F.mono, fontSize: "0.62rem", color: C.rust, letterSpacing: "0.1em", display: "block", marginBottom: 4 }}>PROBLEM</span>
                  <p style={{ fontFamily: F.sans, fontSize: "0.82rem", color: "rgba(245,234,218,0.7)", lineHeight: 1.7, margin: 0 }}>{p.problem}</p>
                </div>
                <div>
                  <span style={{ fontFamily: F.mono, fontSize: "0.62rem", color: C.blue, letterSpacing: "0.1em", display: "block", marginBottom: 4 }}>MY ROLE</span>
                  <p style={{ fontFamily: F.sans, fontSize: "0.82rem", color: "rgba(245,234,218,0.7)", lineHeight: 1.7, margin: 0 }}>{p.role}</p>
                </div>
                <div>
                  <span style={{ fontFamily: F.mono, fontSize: "0.62rem", color: C.lime, letterSpacing: "0.1em", display: "block", marginBottom: 4 }}>OUTCOME</span>
                  <p style={{ fontFamily: F.sans, fontSize: "0.82rem", color: "rgba(245,234,218,0.7)", lineHeight: 1.7, margin: 0 }}>{p.outcome}</p>
                </div>
                <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
                  {p.metrics.map(m => (
                    <span key={m} style={{ fontFamily: F.mono, fontSize: "0.62rem", padding: "0.25rem 0.6rem", borderRadius: 4, background: `${p.color}10`, border: `1px solid ${p.color}30`, color: p.color }}>✓ {m}</span>
                  ))}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Right Column — offset upward for scrapbook asymmetry */}
      <div
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        style={{ position: "relative", width: "100%", aspectRatio: "1.6 / 1", borderRadius: 12, overflow: "visible", cursor: "pointer", marginTop: cfg.imgOffset }}
        onClick={() => setIsPlaying(!isPlaying)}
      >
        <div style={{ position: "absolute", inset: 0, borderRadius: 12, overflow: "hidden", border: `1.5px solid ${hovered ? "rgba(245,234,218,0.3)" : "rgba(245,234,218,0.15)"}`, boxShadow: "0 10px 25px rgba(0,0,0,0.3)", transform: "rotate(-1.5deg)", background: "#1a1917", transition: "border-color 0.3s", zIndex: 2 }}>
          {isPlaying ? (
            <video src={p.video} autoPlay loop muted playsInline style={{ width: "100%", height: "100%", objectFit: "cover" }} />
          ) : (
            <img src={p.image} alt={p.title} style={{ width: "100%", height: "100%", objectFit: "cover", opacity: 0.9 }} />
          )}
          <div style={{ position: "absolute", bottom: 12, right: 12, background: "rgba(0,0,0,0.75)", padding: "4px 10px", borderRadius: 6, fontFamily: F.mono, fontSize: "0.6rem", color: "#fff", zIndex: 10, pointerEvents: "none", display: "flex", alignItems: "center", gap: 4 }}>
            {isPlaying ? (<><span style={{ display: "inline-block", width: 6, height: 6, borderRadius: "50%", background: C.lime }} />PLAYING PREVIEW</>) : (<><span>▶</span>CLICK TO PLAY VIDEO</>)}
          </div>
        </div>
        {p.doodle && (
          <img src={p.doodle} alt="doodle overlay" style={{ position: "absolute", zIndex: 3, pointerEvents: "none", filter: "brightness(0.9) sepia(0.2)", ...p.doodleStyle }} />
        )}
      </div>
    </motion.div>
  );
}

// ─── WORKSPACE CANVAS DATA ───────────────────────────────────────────────────
const DOODLES = [
  { src: "/assets/browser.png",  label: "browser",  pos: { top: "6%",    left: "3%"  }, size: 64, delay: 0.15 },
  { src: "/assets/code.png",     label: "code",     pos: { top: "6%",    right: "3%" }, size: 60, delay: 0.25 },
  { src: "/assets/pendrive.png", label: "pendrive", pos: { bottom: "6%", right: "3%" }, size: 58, delay: 0.35 },
  { src: "/assets/upload.png",   label: "upload",   pos: { bottom: "6%", left: "3%"  }, size: 62, delay: 0.20 },
];

const STICKY_NOTES = [
  { id: "n1", color: "#f5eada", text: "Design for moments, not for screens.", emoji: "✦",  font: F.display, italic: true,  initX: -60, initY: -30, rot: -4, accent: "#c8f135" },
  { id: "n2", color: "#1a2630", text: "Ship fast. Iterate faster.",            emoji: "⚡", font: F.mono,    italic: false, initX:  40, initY:  20, rot:  3, accent: "#4da6ff" },
  { id: "n3", color: "#2a1f12", text: "Clarity > Cleverness",                  emoji: "🎯", font: F.sans,    italic: false, initX: -10, initY:  60, rot: -2, accent: "#e35b53" },
  { id: "n4", color: "#1a1230", text: "CSS is just controlled chaos.",          emoji: "🌀", font: F.mono,    italic: false, initX:  80, initY: -20, rot:  2, accent: "#b794f4" },
];

function ConnectorLines() {
  const lines = [
    { x1: "9%",  y1: "8%",  x2: "29%", y2: "4%"  }, { x1: "29%", y1: "4%",  x2: "71%", y2: "5%"  },
    { x1: "71%", y1: "5%",  x2: "92%", y2: "8%"  }, { x1: "97%", y1: "12%", x2: "97%", y2: "50%" },
    { x1: "92%", y1: "92%", x2: "72%", y2: "96%" }, { x1: "72%", y1: "96%", x2: "28%", y2: "96%" },
    { x1: "28%", y1: "96%", x2: "8%",  y2: "92%" }, { x1: "3%",  y1: "16%", x2: "3%",  y2: "82%" },
    { x1: "9%",  y1: "8%",  x2: "28%", y2: "96%" }, { x1: "92%", y1: "8%",  x2: "72%", y2: "96%" },
  ];
  return (
    <svg style={{ position: "absolute", inset: 0, width: "100%", height: "100%", pointerEvents: "none" }} viewBox="0 0 100 100" preserveAspectRatio="none">
      {lines.map((l, i) => (
        <motion.line key={i} x1={l.x1} y1={l.y1} x2={l.x2} y2={l.y2}
          stroke="rgba(200,241,53,0.12)" strokeWidth="0.15" strokeDasharray="1 2"
          initial={{ pathLength: 0, opacity: 0 }} animate={{ pathLength: 1, opacity: 1 }}
          transition={{ duration: 1.8, delay: 0.6 + i * 0.08, ease: "easeOut" }}
        />
      ))}
      {[["9%","8%"],["29%","4%"],["71%","5%"],["92%","8%"],["97%","12%"],["92%","92%"],["72%","96%"],["28%","96%"],["8%","92%"],["3%","16%"]].map(([cx,cy],i) => (
        <motion.circle key={`d-${i}`} cx={cx} cy={cy} r="0.45" fill={C.lime}
          initial={{ scale: 0, opacity: 0 }} animate={{ scale: 1, opacity: 0.7 }}
          transition={{ delay: 1.2 + i * 0.05, duration: 0.3 }}
        />
      ))}
    </svg>
  );
}

function DoodleSprite({ src, pos, size, delay }) {
  return (
    <motion.div initial={{ opacity: 0, scale: 0.5 }} animate={{ opacity: 1, scale: 1 }}
      transition={{ delay, duration: 0.6, ease: EASE }} style={{ position: "absolute", ...pos, zIndex: 2 }}>
      <img src={src} alt="" style={{ width: size, height: "auto", filter: "brightness(0) invert(1) opacity(0.52)", userSelect: "none", pointerEvents: "none", display: "block" }} />
    </motion.div>
  );
}

function StickyNote({ note, constrainRef }) {
  const [isDragging, setIsDragging] = React.useState(false);
  const [zIdx, setZIdx] = React.useState(10);
  return (
    <motion.div drag dragConstraints={constrainRef} dragElastic={0.12} dragMomentum={false}
      onDragStart={() => { setIsDragging(true); setZIdx(999); }}
      onDragEnd={() => setIsDragging(false)}
      initial={{ x: note.initX, y: note.initY, rotate: note.rot, opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1, rotate: note.rot }}
      whileHover={{ scale: 1.06, rotate: 0, zIndex: 50 }}
      whileDrag={{ scale: 1.1, rotate: 0, zIndex: 999 }}
      transition={{ type: "spring", stiffness: 260, damping: 22 }}
      style={{ position: "relative", zIndex: zIdx, background: note.color, borderRadius: 6, padding: "1.1rem 1.3rem", width: 172,
        boxShadow: isDragging ? `0 28px 60px rgba(0,0,0,0.55), 0 0 0 2px ${note.accent}66` : `0 8px 32px rgba(0,0,0,0.38), 0 0 0 1px ${note.accent}33`,
        cursor: isDragging ? "grabbing" : "grab", userSelect: "none", borderTop: `3px solid ${note.accent}` }}
    >
      <div style={{ position: "absolute", top: -8, left: "50%", transform: "translateX(-50%)", width: 12, height: 12, borderRadius: "50%", background: note.accent, boxShadow: `0 2px 6px ${note.accent}88` }} />
      <div style={{ fontSize: "1.1rem", marginBottom: "0.4rem" }}>{note.emoji}</div>
      <p style={{ fontFamily: note.font, fontStyle: note.italic ? "italic" : "normal", fontSize: "0.78rem", color: note.color === "#f5eada" ? "#2a1a0a" : C.ink, lineHeight: 1.5, margin: 0 }}>{note.text}</p>
      <div style={{ marginTop: "0.6rem", fontFamily: F.mono, fontSize: "0.55rem", color: note.accent, opacity: 0.7, letterSpacing: "0.08em" }}>drag me ↗</div>
    </motion.div>
  );
}

export function WorkspaceCanvas() {
  const constrainRef = useRef(null);
  const canvasRef   = useRef(null);
  const visible     = useVisible(canvasRef);
  return (
    <section ref={canvasRef} style={{ position: "relative", width: "100%", height: "520px", background: "#0d0c0a", borderTop: `1px solid ${C.border}`, borderBottom: `1px solid ${C.border}`, overflow: "hidden" }}>
      <div style={{ position: "absolute", inset: 0, backgroundImage: `linear-gradient(rgba(200,241,53,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(200,241,53,0.03) 1px, transparent 1px)`, backgroundSize: "48px 48px", zIndex: 0 }} />
      {visible && <ConnectorLines />}
      {visible && DOODLES.map((d) => <DoodleSprite key={d.label} {...d} />)}
      <div ref={constrainRef} style={{ position: "absolute", top: "14%", left: "16%", right: "16%", bottom: "10%", zIndex: 5, display: "flex", alignItems: "center", justifyContent: "center", gap: "1.5rem", flexWrap: "wrap" }}>
        {STICKY_NOTES.map((note) => <StickyNote key={note.id} note={note} constrainRef={constrainRef} />)}
      </div>
      {visible && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.8 }}
          style={{ position: "absolute", bottom: 14, right: 20, zIndex: 10, display: "flex", alignItems: "center", gap: 6 }}>
          <div style={{ width: 6, height: 6, borderRadius: "50%", background: C.lime, opacity: 0.7 }} />
          <span style={{ fontFamily: F.mono, fontSize: "0.55rem", color: C.muted, letterSpacing: "0.14em" }}>INTERACTIVE · DRAG THE NOTES</span>
        </motion.div>
      )}
      {visible && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.4 }}
          style={{ position: "absolute", top: 18, left: 20, zIndex: 10 }}>
          <span style={{ fontFamily: F.mono, fontSize: "0.58rem", color: C.muted, letterSpacing: "0.18em", opacity: 0.5 }}>WORKSPACE · CANVAS</span>
        </motion.div>
      )}
    </section>
  );
}

// ─── WORK SECTION ─────────────────────────────────────────────────────────────
export default function WorkSection() {
  const { ripples, addRipple } = useClickRipples();

  return (
    <section id="work" onClick={addRipple} style={{ padding: "4rem 0 8rem 0", position: "relative" }}>
      <RippleOverlay ripples={ripples} />
      <Marquee items={["React.js", "Next.js", "Figma", "Framer Motion", "TypeScript", "Tailwind CSS", "Node.js", "MongoDB", "UI/UX Design", "API Integration", "Component Architecture", "Python"]} />

      <div style={{ maxWidth: 1220, width: "calc(100% - 48px)", margin: "0 auto", padding: "4.5rem 0 0" }}>
        
        <div style={{ textAlign: "center", marginBottom: "4rem" }}>
          <span style={{ fontFamily: F.mono, fontSize: "0.68rem", color: C.muted, letterSpacing: "0.16em", display: "block", marginBottom: "0.6rem" }}>02 / MY WORK</span>
          <h2 style={{ fontFamily: F.display, fontSize: "clamp(3.5rem, 8vw, 6.2rem)", fontWeight: 400, color: C.ink, margin: 0 }}>Work</h2>
        </div>

        <NotebookContainer>
          {PROJECTS.map((p, i) => (
            <React.Fragment key={p.id}>
              <ProjectRow p={p} index={i} />
              {i < PROJECTS.length - 1 && <ProjectDivider />}
            </React.Fragment>
          ))}
        </NotebookContainer>

        <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} style={{ marginTop: "4rem", textAlign: "center" }}>
          <motion.a
            href="https://github.com/snehachy12" target="_blank" rel="noreferrer"
            whileHover={{ scale: 1.03, borderColor: C.lime, color: C.lime }}
            style={{ fontFamily: F.sans, fontSize: "0.82rem", fontWeight: 500, padding: "0.7rem 2rem", borderRadius: 8, border: `1px solid ${C.border}`, color: C.muted, textDecoration: "none", display: "inline-flex", alignItems: "center", gap: 8, transition: "all 0.2s" }}
          >
            View all repos on GitHub ↗
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
}