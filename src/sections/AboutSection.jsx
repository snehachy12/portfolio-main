import React from 'react';
import { useRef } from "react";
import { motion } from "framer-motion";
import { C, F, EASE } from "../constants/tokens";
import { useVisible } from "../hooks/useVisible";

// ─── DATA ─────────────────────────────────────────────────────────────────────
const EXPERIENCE = [
  { period: "Jan 2026 — Apr 2026", role: "Frontend Developer", company: "TechStudios · Mumbai", color: "#2d5a3d", points: ["Rebuilt design system in React + Tailwind", "Reduced UI bugs by 33%", "Cut code duplication by 60%"] },
  { period: "Dec 2024 — 2025", role: "Web Dev Intern", company: "Compozent", color: "#1d3a6e", points: ["Advanced frontend patterns", "Delivered 3 client-facing components"] },
  { period: "Jun 2024", role: "Web Dev Intern", company: "In-House Internship", color: "#c4521a", points: ["Built e-commerce app end to end", "UX, frontend & state management"] },
];

const ROLES_LIST = [
 "building scalable web applications",
  "passionate about clean code",
  "solving real-world problems",
  "always learning, always building",
];

// ─── DOODLES & ATOMS ─────────────────────────────────────────────────────────
function TulipDoodle({ size = 72 }) {
  return (
    <svg width={size} height={Math.round(size * 1.3)} viewBox="0 0 60 78" fill="none" aria-hidden="true">
      <path d="M30 76 Q27 58 30 40" stroke={C.lime} strokeWidth="1.8" strokeLinecap="round" />
      <path d="M29 60 Q17 52 19 42 Q27 50 29 60Z" fill={C.lime} opacity="0.55" />
      <path d="M31 56 Q43 48 41 38 Q33 46 31 56Z" fill={C.lime} opacity="0.55" />
      <path d="M22 40 Q17 28 24 17 Q28 28 30 40 Q26 42 22 40Z" fill={C.rust} opacity="0.82" />
      <path d="M26 38 Q29 22 30 15 Q31 22 34 38 Q30 40 26 38Z" fill={C.rust} />
      <path d="M38 40 Q43 28 36 17 Q32 28 30 40 Q34 42 38 40Z" fill={C.rust} opacity="0.82" />
      <circle cx="27" cy="25" r="1.6" fill={C.ink} opacity="0.55" />
      <circle cx="30" cy="22" r="1.6" fill={C.ink} opacity="0.55" />
      <circle cx="33" cy="25" r="1.6" fill={C.ink} opacity="0.55" />
    </svg>
  );
}

function HandDrawnArrow() {
  return (
    <svg width="60" height="60" viewBox="0 0 60 60" fill="none" aria-hidden="true" style={{ position: "absolute", left: "-45px", top: "50%", transform: "translateY(-50%) rotate(15deg)", opacity: 0.4 }}>
      <path d="M50 10 Q 20 20 10 50" stroke={C.ink} strokeWidth="1.5" strokeDasharray="3 3" fill="none" />
      <path d="M5 42 L10 50 L18 48" stroke={C.ink} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
    </svg>
  );
}

function ScrapbookTape() {
  return (
    <motion.div 
      whileHover={{ y: -1, rotate: -4 }}
      style={{ 
        position: "absolute", top: -12, left: "50%", 
        transform: "translateX(-50%) rotate(-3deg)", 
        width: 65, height: 20, 
        background: "rgba(245,234,218,0.25)", 
        backdropFilter: "blur(2px)", 
        border: "1px solid rgba(255,255,255,0.08)",
        boxShadow: "0 1px 3px rgba(0,0,0,0.2)", 
        zIndex: 10, cursor: "default"
      }} 
    />
  );
}

// ─── ABOUT SECTION ─────────────────────────────────────────────────────────────
export default function AboutSection() {
  const ref = useRef(null);
  const vis = useVisible(ref);
  const binderRings = Array.from({ length: 22 });

  const BinderStrip = ({ side }) => (
    <div style={{
      position: "absolute", [side]: 0, top: 0, bottom: 0, width: 34,
      background: C.rust, zIndex: 4,
      display: "flex", flexDirection: "column",
      justifyContent: "space-around", alignItems: "center",
      padding: "28px 0",
    }}>
      {binderRings.map((_, i) => (
        <div key={i} style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
          <div style={{ width: 13, height: 7, borderRadius: "50%", background: "#0e0906", marginBottom: -3 }} />
          <div style={{ width: 20, height: 15, background: "linear-gradient(180deg, #e2e8f0, #f8fafc, #94a3b8)", borderRadius: 4, boxShadow: "0 1px 4px rgba(0,0,0,0.5)" }} />
          <div style={{ width: 13, height: 7, borderRadius: "50%", background: "#1c0e06", marginTop: -3 }} />
        </div>
      ))}
    </div>
  );

  return (
    <section id="about" ref={ref} style={{ 
      background: C.bg, 
      paddingTop: "clamp(70px, 8vw, 120px)",
      paddingBottom: "clamp(40px, 6vw, 80px)",
      position: "relative" 
    }}>
      
      <style>{`
        .scrapbook-container { max-width: 1220px; width: calc(100% - 48px); margin: 0 auto; position: relative; }
        .about-composition { display: grid; grid-template-columns: 1fr auto; gap: clamp(3rem, 5vw, 5rem); align-items: start; }
        .experience-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 2rem; margin-top: 2rem; }
        @media (max-width: 900px) {
          .about-composition { grid-template-columns: 1fr; gap: 4rem; }
          .avatar-container { align-self: center; margin-top: 1rem; }
          .experience-grid { grid-template-columns: 1fr; gap: 2.5rem; }
        }
      `}</style>

      {/* Section Header */}
      <div style={{ maxWidth: 1220, width: "calc(100% - 48px)", margin: "0 auto", textAlign: "center", marginBottom: "3rem" }}>
        <span style={{ fontFamily: F.mono, fontSize: "0.68rem", color: C.muted, letterSpacing: "0.16em", display: "block", marginBottom: "0.6rem" }}>03 / ABOUT ME</span>
        <h2 style={{ fontFamily: F.display, fontSize: "clamp(2.5rem, 6vw, 5rem)", fontWeight: 400, color: C.ink, margin: 0 }}>Who I Am</h2>
      </div>

      {/* ─── SCRAPBOOK SHEET ─── */}
      <div className="scrapbook-container" style={{ overflow: "hidden" }}>
        <BinderStrip side="left" />
        <BinderStrip side="right" />

        {/* Torn paper top edge */}
        <div style={{ position: "absolute", top: 0, left: 0, right: 0, zIndex: 5, lineHeight: 0 }}>
          <svg viewBox="0 0 1440 60" preserveAspectRatio="none" style={{ width: "100%", height: 60, display: "block" }}>
            <path d="M0,0 L0,42 L16,22 L34,46 L52,20 L70,44 L88,24 L106,46 L124,18 L142,40 L162,26 L180,48 L198,20 L216,44 L236,24 L254,46 L272,18 L290,40 L310,26 L328,48 L346,18 L364,42 L382,24 L400,46 L418,18 L436,40 L456,26 L474,48 L492,20 L510,42 L530,26 L548,46 L566,20 L584,42 L602,24 L620,46 L638,18 L656,40 L676,26 L694,48 L712,20 L730,44 L750,24 L768,46 L786,20 L804,42 L824,26 L842,48 L860,20 L878,44 L898,24 L916,46 L934,18 L952,40 L972,26 L990,48 L1008,20 L1026,44 L1046,24 L1064,46 L1082,18 L1100,40 L1120,26 L1138,48 L1156,20 L1174,42 L1192,26 L1210,46 L1228,18 L1246,40 L1264,26 L1282,46 L1300,20 L1318,42 L1338,26 L1356,48 L1374,20 L1392,42 L1410,24 L1428,44 L1440,28 L1440,0 Z" fill="#f5eada" />
          </svg>
        </div>

        {/* Card Body */}
        <div style={{ background: "#1c1208", margin: "0 34px", padding: "clamp(4rem, 6vw, 5.5rem) clamp(2.5rem, 5vw, 4rem) 4rem", position: "relative" }}>
          <div style={{ position: "absolute", inset: 0, backgroundImage: `linear-gradient(rgba(200,241,53,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(200,241,53,0.04) 1px, transparent 1px)`, backgroundSize: "30px 30px", pointerEvents: "none", zIndex: 0 }} />

          <div style={{ position: "relative", zIndex: 1 }}>
            
            {/* 1. COMPOSITION: INTRO + AVATAR */}
            <div className="about-composition">
              
              {/* Left Side: Intro */}
              <div style={{ position: "relative" }}>
                <motion.span initial={{ opacity: 0, y: 10 }} animate={vis ? { opacity: 1, y: 0 } : {}} transition={{ delay: 0.1, duration: 0.6 }} style={{ fontFamily: F.mono, fontSize: "0.82rem", color: C.lime, letterSpacing: "0.12em", display: "block", marginBottom: "1.5rem" }}>
                  Final-year · CE Student · Mumbai
                </motion.span>

                <motion.h3 initial={{ opacity: 0, y: 20 }} animate={vis ? { opacity: 1, y: 0 } : {}} transition={{ delay: 0.2, duration: 0.8, ease: EASE }} style={{ fontFamily: F.display, fontSize: "clamp(1.75rem, 3.2vw, 2.7rem)", fontStyle: "italic", color: C.rust, lineHeight: 1.25, margin: "0 0 1.5rem", fontWeight: 400, maxWidth: "600px" }}>
                 Over the past 3 years, I've grown from experimenting with code to designing, developing, and shipping products I'm proud of.
                </motion.h3>

                <div style={{ display: "flex", gap: 4, marginBottom: "1.8rem", alignItems: "center" }}>
                  <motion.div initial={{ width: 0 }} animate={vis ? { width: 90 } : {}} transition={{ delay: 0.4, duration: 0.6 }} style={{ height: 8, background: C.rust, borderRadius: 2 }} />
                  <motion.div initial={{ width: 0 }} animate={vis ? { width: 40 } : {}} transition={{ delay: 0.55, duration: 0.5 }} style={{ height: 8, background: C.lime, borderRadius: 2 }} />
                </div>

                <motion.p initial={{ opacity: 0, y: 10 }} animate={vis ? { opacity: 1, y: 0 } : {}} transition={{ delay: 0.5, duration: 0.5 }} style={{ fontFamily: "'Caveat', cursive", fontSize: "1.3rem", color: C.rust, margin: "0 0 0.5rem", lineHeight: 1.4 }}>
                  I'm a MERN Stack developer<br />but I'm also...
                </motion.p>
                <div style={{ display: "flex", flexDirection: "column", gap: "0.2rem" }}>
                  {ROLES_LIST.map((role, i) => (
                    <motion.p key={role} initial={{ opacity: 0, x: -14 }} animate={vis ? { opacity: 1, x: 0 } : {}} transition={{ delay: 0.55 + i * 0.1, duration: 0.45 }} style={{ fontFamily: "'Caveat', cursive", fontSize: "1.15rem", color: C.rust, margin: 0, paddingLeft: "1.5rem" }}>
                      {role}
                    </motion.p>
                  ))}
                </div>
              </div>

              {/* Right Side: Avatar */}
              <motion.div className="avatar-container" initial={{ opacity: 0, scale: 0.94 }} animate={vis ? { opacity: 1, scale: 1 } : {}} transition={{ delay: 0.3, duration: 0.8 }} whileHover={{ rotate: 4 }} style={{ position: "relative", transform: "rotate(2deg)", width: "fit-content" }}>
                <ScrapbookTape />
                <HandDrawnArrow />
                <img src="/assets/me.png" alt="Sneha" style={{ width: "240px", filter: "grayscale(100%) contrast(1.1)", boxShadow: "2px 8px 24px rgba(0,0,0,0.5)", borderRadius: "2px" }} />
                <span style={{ position: "absolute", bottom: -28, right: 0, fontFamily: "'Caveat', cursive", fontSize: "1.2rem", color: C.muted, transform: "rotate(-5deg)" }}>that's me ↑</span>
              </motion.div>
            </div>

            {/* 2. EXPERIENCE */}
            <div style={{ marginTop: "3rem" }}>
              <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: "2rem" }}>
                <span style={{ fontFamily: F.mono, fontSize: "0.9rem", color: C.lime, letterSpacing: "0.18em", opacity: 0.9 }}>EXPERIENCE</span>
                <div style={{ flex: 1, borderTop: "1px dashed rgba(200,241,53,0.3)" }} />
              </div>
              
              <div className="experience-grid">
                {EXPERIENCE.map((e, i) => (
                  <motion.div key={e.company} initial={{ opacity: 0, y: 14 }} animate={vis ? { opacity: 1, y: 0 } : {}} transition={{ delay: 0.6 + i * 0.12, duration: 0.5 }} style={{ borderLeft: `2px solid ${C.lime}`, paddingLeft: "1rem", display: "flex", flexDirection: "column" }}>
                    <span style={{ fontFamily: F.mono, fontSize: "0.65rem", color: C.lime, marginBottom: 6, opacity: 0.9 }}>{e.period}</span>
                    <div style={{ fontFamily: F.sans, fontSize: "1.2rem", fontWeight: 600, color: "rgba(245,234,218,1)", marginBottom: 4 }}>{e.role}</div>
                    <div style={{ fontFamily: F.sans, fontSize: "0.85rem", color: "rgba(245,234,218,0.9)", marginBottom: 12 }}>{e.company}</div>
                    <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                      {e.points.map((pt, j) => (
                        <p key={j} style={{ fontFamily: F.sans, fontSize: "0.85rem", color: "rgba(245,234,218,0.75)", margin: 0, lineHeight: 1.5 }}>— {pt}</p>
                      ))}
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* 3. STACK */}
            <div style={{ marginTop: "4rem" }}>
              <span style={{ fontFamily: F.mono, fontSize: "0.8rem", color: C.lime, marginBottom: "1.2rem", display: "block" }}>STACK</span>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem" }}>
                {["React.js", "Next.js", "TypeScript", "Tailwind CSS", "Framer Motion", "Figma", "Node.js", "Express.js", "Python", "Shadcn UI", "MongoDB"].map((skill) => (
                  <motion.span key={skill} whileHover={{ y: -2 }} style={{ fontFamily: F.mono, fontSize: "0.75rem", padding: "6px 14px", borderRadius: 3, border: "1px solid rgba(245,234,218,0.15)", color: "rgba(245,234,218,0.8)", cursor: "default" }}>
                    {skill}
                  </motion.span>
                ))}
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}