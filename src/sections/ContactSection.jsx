import React, { useState, useRef } from "react";
import { motion } from "framer-motion";
import { C, F, EASE, SPRING } from "../constants/tokens";

// ─── SCRAPBOOK COMPONENTS ─────────────────────────────────────────────────────
const ScrapbookTape = () => (
  <div style={{ 
    position: "absolute", top: -10, left: "45%", width: 50, height: 16, 
    background: "rgba(255,255,255,0.1)", transform: "rotate(-3deg)", zIndex: 10 
  }} />
);

// ─── CONTACT SECTION ──────────────────────────────────────────────────────────
export default function ContactSection({ onEgg }) {
  const [copied, setCopied] = useState(false);
  const eggRef = useRef(null);

  const handleCopy = () => {
    navigator.clipboard.writeText("sneha.p.chy04@gmail.com").catch(() => {});
    setCopied(true);
    setTimeout(() => setCopied(false), 2200);
  };

  return (
    <section id="contact" style={{ 
      background: C.bg, 
      paddingTop: "clamp(60px, 8vw, 90px)",
      paddingBottom: "clamp(70px, 7vw, 110px)",
      position: "relative" 
    }}>
      
      <style>{`
        .contact-container { max-width: 1220px; width: calc(100% - 48px); margin: 0 auto; display: grid; grid-template-columns: 48% 42%; gap: 10%; align-items: start; }
        .contact-row { display: flex; align-items: center; justify-content: space-between; padding: 24px 0; border-bottom: 1px solid rgba(245,234,218,0.15); text-decoration: none; transition: transform 0.2s ease; }
        .contact-row:hover { transform: translateX(6px); }
        .available-panel { position: relative; background: #1c1208; padding: 2.5rem; border: 1px solid rgba(245,234,218,0.1); box-shadow: 4px 8px 16px rgba(0,0,0,0.3); transform: rotate(-1deg); }
        @media (max-width: 900px) {
          .contact-container { grid-template-columns: 1fr; gap: 4rem; }
        }
      `}</style>

      <div className="contact-container">
        
        {/* Left Column: Headline & Links */}
        <div>
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <span style={{ fontFamily: F.mono, fontSize: "0.68rem", color: C.muted, letterSpacing: "0.16em", marginBottom: "1rem", display: "block" }}>04 / CONTACT</span>
            <div style={{ position: "relative" }}>
               <span style={{ position: "absolute", top: -30, left: 0, fontFamily: "'Caveat', cursive", fontSize: "1.1rem", color: C.lime, transform: "rotate(-5deg)" }}>signal received?</span>
               <h2 style={{ fontFamily: F.display, fontSize: "clamp(2.5rem, 6vw, 5rem)", fontWeight: 400, color: C.ink, margin: "0 0 2rem", lineHeight: 1.0 }}>
                Let's build something<br />
                <em style={{ color: C.lime }}>worth using.</em>
              </h2>
            </div>
            <p style={{ fontFamily: F.sans, fontSize: "1rem", color: "rgba(245,234,218,0.8)", maxWidth: "500px", lineHeight: 1.7, marginBottom: "3rem" }}>
              Open to MERN Stack Developer and UI/UX roles. I develop secure, scalable web applications using the MERN Stack while crafting intuitive and engaging user experiences.

            </p>
          </motion.div>

          {/* Editorial Contact List */}
          <div style={{ display: "flex", flexDirection: "column" }}>
            {[
              { label: "GitHub", sub: "@snehachy12", href: "https://github.com/snehachy12", note: "code lives here" },
              { label: "LinkedIn", sub: "sneha-choudhary", href: "https://www.linkedin.com/in/sneha-choudhary-0aaa46260/", note: "professional transmission" },
              { label: "Email", sub: "sneha.p.chy04@gmail.com", href: "copy", note: null },
            ].map((l, i) => {
              const isCopy = l.href === "copy";
              return (
                <motion.a key={l.label}
                  href={isCopy ? "#" : l.href} target={isCopy ? "_self" : "_blank"} rel="noreferrer"
                  onClick={isCopy ? (e) => { e.preventDefault(); handleCopy(); } : undefined}
                  className="contact-row"
                >
                  <div>
                    <div style={{ display: "flex", alignItems: "baseline", gap: 12 }}>
                       <span style={{ fontFamily: F.sans, fontSize: "1.1rem", fontWeight: 600, color: C.ink }}>{l.label}</span>
                       {l.note && <span style={{ fontFamily: "'Caveat', cursive", fontSize: "0.8rem", color: C.muted, opacity: 0.6 }}>{l.note}</span>}
                    </div>
                    <div style={{ fontFamily: F.mono, fontSize: "0.75rem", color: C.lime, marginTop: 4 }}>
                      {isCopy && copied ? "Copied to clipboard!" : l.sub}
                    </div>
                  </div>
                  <span style={{ color: C.lime, fontSize: "0.9rem" }}>↗</span>
                </motion.a>
              );
            })}
          </div>
        </div>

        {/* Right Column: Available Panel */}
        <div style={{ marginTop: "3rem" }}>
          {/* Subtle dotted line connector */}
          <div style={{ height: 40, width: "1px", borderLeft: "1px dashed rgba(200,241,53,0.3)", marginLeft: 20, marginBottom: 10 }} />

          <motion.div 
            className="available-panel"
            whileHover={{ rotate: 0 }}
            transition={{ type: "spring", stiffness: 200 }}
          >
            <ScrapbookTape />
            
            <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: "1.2rem" }}>
              <span style={{ width: 8, height: 8, borderRadius: "50%", background: C.lime }} />
              <span style={{ fontFamily: F.mono, fontSize: "0.7rem", color: C.lime, letterSpacing: "0.1em" }}>AVAILABLE NOW</span>
            </div>
            <p style={{ fontFamily: F.sans, fontSize: "0.85rem", color: C.muted, lineHeight: 1.7, marginBottom: "1.5rem" }}>
              Looking for full-time MERN Stack Developer or UI/UX opportunities. Open to remote and Mumbai-based roles.
            </p>
            <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
              {["Responds within 24 hours", "Available to start immediately", "Open to remote & Mumbai-based roles"].map((item, i) => (
                <div key={i} style={{ display: "flex", alignItems: "center", gap: 8 }}>
                  <span style={{ color: C.lime, fontSize: "0.7rem" }}>✓</span> 
                  <span style={{ fontFamily: F.sans, fontSize: "0.78rem", color: "rgba(245,234,218,0.9)" }}>{item}</span>
                </div>
              ))}
            </div>
            
            {/* Cyberpunk Doodle */}
            <img src="/assets/terminal.png" alt="" style={{ position: "absolute", bottom: -10, right: -10, width: 80, opacity: 0.6, filter: "grayscale(1)" }} />
            <span style={{ position: "absolute", bottom: 20, right: 90, fontFamily: "'Caveat', cursive", color: C.muted }}>signal detected</span>
          </motion.div>
        </div>
      </div>

      {/* Footer */}
      <footer style={{ maxWidth: 1220, width: "calc(100% - 48px)", margin: "0 auto", marginTop: "8rem", paddingTop: "2rem", borderTop: `1px solid ${C.border}`, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <div style={{ fontFamily: F.display, fontStyle: "italic", color: C.muted }}>Sneha © 2026</div>
        <div style={{ fontFamily: "'Caveat', cursive", fontSize: "1.1rem", color: C.muted }}>end of transmission. for now.</div>
        <button onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} style={{ background: 'none', border: 'none', color: C.muted, cursor: 'pointer', fontFamily: F.mono, fontSize: "0.7rem" }}>
          Back to top ↑
        </button>
      </footer>
    </section>
  );
}