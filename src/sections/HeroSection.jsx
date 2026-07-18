import React, { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence, useMotionValue, useSpring, useTransform } from "framer-motion";
import { C, F, EASE, SPRING } from "../constants/tokens";

// ─── ROLES SWITCHER ───────────────────────────────────────────────────────────
const ROLES = ["Frontend Developer", "UI/UX Designer", "React Engineer","MERN Stack Developer", "Design Engineer"];

function RoleSwitcher() {
  const [idx, setIdx] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setIdx(i => (i + 1) % ROLES.length), 2200);
    return () => clearInterval(t);
  }, []);
  return (
    <div style={{ display: "inline-flex", alignItems: "center", gap: 10, height: 32, overflow: "hidden", position: "relative" }}>
      <span style={{ color: C.lime, fontFamily: F.mono, fontSize: "0.8rem", opacity: 0.8 }}>→</span>
      <div style={{ height: 32, overflow: "hidden", position: "relative", minWidth: 240 }}>
        <AnimatePresence mode="wait">
          <motion.span key={idx}
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -20, opacity: 0 }}
            transition={{ duration: 0.35, ease: EASE }}
            style={{ fontFamily: F.mono, fontSize: "0.85rem", color: C.lime, display: "block", lineHeight: "32px", letterSpacing: "0.02em" }}
          >
            {ROLES[idx]}
          </motion.span>
        </AnimatePresence>
      </div>
    </div>
  );
}

// ─── STAT CHIP ────────────────────────────────────────────────────────────────
function StatChip({ value, label }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 4, flex: "1 1 min-content" }}>
      <span style={{ 
        fontFamily: F.display, 
        fontSize: "clamp(1.8rem, 3.5vw, 2.4rem)", 
        fontStyle: "italic", 
        color: C.lime, 
        lineHeight: 1,
        whiteSpace: "nowrap"
      }}>
        {value}
      </span>
      <span style={{ 
        fontFamily: F.sans, 
        fontSize: "0.78rem", 
        color: "rgba(245,234,218,0.85)", // Increased contrast
        letterSpacing: "0.02em",
        fontWeight: 500,
        lineHeight: 1.4
      }}>
        {label}
      </span>
    </div>
  );
}

// ─── GROUNDED DOODLE COMPONENT ────────────────────────────────────────────────
function GroundedDoodle({ src, size, pos, delay, rot, smoothX, smoothY, children }) {
  const dx = useTransform(smoothX, (v) => v * 0.02);
  const dy = useTransform(smoothY, (v) => v * 0.02);

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8, rotate: rot - 8 }}
      animate={{ opacity: 1, scale: 1, rotate: rot }}
      transition={{ delay, type: "spring", stiffness: 200, damping: 20 }}
      whileHover={{ scale: 1.03, rotate: rot > 0 ? rot - 2 : rot + 2 }}
      style={{ 
        position: "absolute", 
        ...pos, 
        zIndex: 2, 
        x: dx, 
        y: dy, 
        cursor: "crosshair",
        pointerEvents: "auto"
      }}
    >
      <div style={{ position: "relative" }}>
        {children}
        <img
          src={src}
          alt="scrapbook element"
          style={{
            width: size, 
            height: "auto",
            opacity: 0.85,
            userSelect: "none", 
            display: "block",
            filter: "drop-shadow(2px 8px 12px rgba(0,0,0,0.4))"
          }}
        />
      </div>
    </motion.div>
  );
}

// ─── HERO SECTION ─────────────────────────────────────────────────────────────
export default function HeroSection() {
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const smoothX = useSpring(rawX, { stiffness: 55, damping: 22 });
  const smoothY = useSpring(rawY, { stiffness: 55, damping: 22 });

  const handleMouseMove = useCallback((e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    rawX.set(e.clientX - rect.left - rect.width / 2);
    rawY.set(e.clientY - rect.top - rect.height / 2);
  }, [rawX, rawY]);

  return (
    <section
      id="hero"
      onMouseMove={handleMouseMove}
      style={{ 
        minHeight: "100vh", 
        position: "relative", 
        overflow: "hidden",
        display: "flex",
        alignItems: "center" // Centers content vertically in viewport
      }}
    >
      {/* ─── SCOPED RESPONSIVE STYLES ─── */}
      <style>{`
        .hero-stats-row {
          padding-left: clamp(20px, 12vw, 160px);
          flex-wrap: nowrap;
        }
        .cyborg-girl-hero {
          position: absolute;
          bottom: 0;
          left: clamp(-70px, -3vw, -30px);
          height: clamp(170px, 16vw, 230px);
          width: auto;
          object-fit: contain;
          transform: rotate(-3deg);
          transform-origin: bottom center;
          pointer-events: none;
          user-select: none;
          z-index: 2;
          filter: drop-shadow(4px 10px 15px rgba(0,0,0,0.6));
        }
        @media (max-width: 900px) {
          .hero-stats-row { padding-left: 0; flex-wrap: wrap; gap: 2.5rem !important; }
        }
        @media (max-width: 768px) {
          .cyborg-girl-hero { 
            height: clamp(120px, 20vw, 150px);
            left: -40px; 
          }
        }
        @media (max-width: 480px) {
          .cyborg-girl-hero { display: none; }
        }
      `}</style>

      {/* ─── BACKGROUND GLOW ─── */}
      <div style={{
        position: "absolute", top: "40%", left: "35%",
        transform: "translate(-50%, -50%)",
        width: 800, height: 800,
        background: `radial-gradient(circle, ${C.lime}09 0%, transparent 65%)`,
        pointerEvents: "none", zIndex: 1,
      }} />

      {/* ─── CYBORG GIRL (ANCHORED BOTTOM LEFT) ─── */}
      <motion.img
        initial={{ opacity: 0, y: 30, rotate: 0 }}
        animate={{ opacity: 1, y: 0, rotate: -3 }}
        transition={{ delay: 0.6, duration: 1.2, ease: EASE }}
        src="/assets/cyborg-girl.png"
        alt=""
        className="cyborg-girl-hero"
      />

      {/* ─── MAIN CONTENT CONTAINER ─── */}
      <div style={{
        maxWidth: 1160, width: "100%", margin: "0 auto",
        padding: "0 2.5rem",
        position: "relative", zIndex: 10,
        display: "flex", flexDirection: "column", justifyContent: "center"
      }}>
        
        {/* Availability Status */}
        <motion.div
          initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1, duration: 0.6 }}
          style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: "2rem" }}
        >
          <span style={{ 
            fontFamily: F.mono, fontSize: "0.78rem", fontWeight: 600,
            color: "rgba(245,234,218,0.9)", letterSpacing: "0.08em" 
          }}>
            Available for full-time roles · Mumbai
          </span>
        </motion.div>

        {/* Headline Composition Container */}
        <div style={{ position: "relative", display: "inline-block", alignSelf: "flex-start" }}>
          
          {/* Grounded Div Doodle (Connected to headline) */}
          <GroundedDoodle 
            src="/assets/div-class.png" 
            size={280} 
            pos={{ top: "-30px", right: "-220px" }} 
            delay={0.4} 
            rot={6}
            smoothX={smoothX}
            smoothY={smoothY}
          >
            {/* Scrapbook Tape Detail */}
            <div style={{ 
              position: "absolute", top: -8, left: "40%", 
              width: 45, height: 18, background: "rgba(245,234,218,0.15)", 
              backdropFilter: "blur(4px)", border: "1px solid rgba(255,255,255,0.05)",
              transform: "rotate(-12deg)", zIndex: 10, boxShadow: "0 2px 4px rgba(0,0,0,0.2)" 
            }} />
          </GroundedDoodle>

          <motion.h1
            initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.8, ease: EASE }}
            style={{
              fontFamily: F.display,
              fontSize: "clamp(3.5rem, 8vw, 8.5rem)",
              fontWeight: 400, lineHeight: 1.02,
              letterSpacing: "-0.03em",
              color: C.ink, 
              margin: "0 0 1rem",
              position: "relative", zIndex: 5
            }}
          >
            I build full-stack web applications<br />
            with the{" "}
            <em style={{ fontStyle: "italic", color: C.lime, paddingRight: "10px" }}>MERN Stack.</em>
          </motion.h1>
        </div>

        {/* Role & Bio (Tightened vertical spacing) */}
        <motion.div
          initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.6 }}
          style={{ marginBottom: "2.5rem" }}
        >
          <RoleSwitcher />
          <p style={{ 
            fontFamily: F.sans, fontSize: "1.05rem", color: "rgba(245,234,218,0.85)", 
            maxWidth: "620px", lineHeight: 1.7, margin: "1rem 0 0", fontWeight: 400 
          }}>
            A Final-year Computer Engineering student and MERN Stack Developer building modern, scalable, and user-centric web applications with MongoDB, Express.js, React.js, and Node.js.
          </p>
        </motion.div>

        {/* Horizontal Stats Row */}
        <motion.div
          initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.6 }}
          className="hero-stats-row"
          style={{ 
            display: "flex", gap: "4rem", 
            marginBottom: "3.5rem", paddingBottom: "3.5rem", 
            borderBottom: `1px solid ${C.border}`,
            position: "relative", zIndex: 5 
          }}
        >
          <StatChip value="3" label="Deployed Projects" />
          <StatChip value="3" label="Internships" />
          <StatChip value="MERN + UI/UX" label="Design & Development" />
          <StatChip value="33%" label="Bug Reduction" />
        </motion.div>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.5 }}
          style={{ display: "flex", gap: 16, flexWrap: "wrap", position: "relative", zIndex: 10 }}
        >
          <motion.button
            whileHover={{ scale: 1.04, backgroundColor: "#d4fa3a" }} 
            whileTap={{ scale: 0.96 }} 
            transition={SPRING}
            onClick={() => document.getElementById("work")?.scrollIntoView({ behavior: "smooth" })}
            style={{ 
              fontFamily: F.sans, fontSize: "0.9rem", fontWeight: 600, 
              padding: "1rem 2.2rem", borderRadius: 8, 
              background: C.lime, color: C.bg, 
              border: "none", cursor: "pointer", 
              letterSpacing: "0.02em", boxShadow: `0 8px 20px ${C.lime}30`
            }}
          >
            View Projects
          </motion.button>
          
          <motion.button
            whileHover={{ scale: 1.04, backgroundColor: "rgba(245,234,218,0.08)" }} 
            whileTap={{ scale: 0.96 }} 
            transition={SPRING}
            onClick={() => document.getElementById("about")?.scrollIntoView({ behavior: "smooth" })}
            style={{ 
              fontFamily: F.sans, fontSize: "0.9rem", fontWeight: 500, 
              padding: "1rem 2.2rem", borderRadius: 8, 
              background: "transparent", color: C.ink, 
              border: `1.5px solid rgba(245,234,218,0.25)`, 
              cursor: "pointer", transition: "background-color 0.2s"
            }}
          >
            About Me →
          </motion.button>
        </motion.div>

        {/* Scroll indicator (Optional: hide on mobile if space is tight) */}
        <motion.div
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.2 }}
          style={{ position: "absolute", bottom: 40, right: "2.5rem", display: "flex", flexDirection: "column", alignItems: "center", gap: 8 }}
        >
          <span style={{ fontFamily: F.mono, fontSize: "0.6rem", color: "rgba(245,234,218,0.6)", letterSpacing: "0.2em", writingMode: "vertical-rl" }}>SCROLL</span>
          <motion.div animate={{ scaleY: [0, 1, 0] }} transition={{ repeat: Infinity, duration: 1.6, ease: "easeInOut" }}
            style={{ width: 1, height: 40, background: `linear-gradient(to bottom, ${C.lime}, transparent)`, transformOrigin: "top" }} />
        </motion.div>

      </div>
    </section>
  );
}