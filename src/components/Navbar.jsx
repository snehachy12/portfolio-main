import React from 'react';
import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { C, F, EASE } from "../constants/tokens";

export default function Navbar() {
  const [active, setActive] = useState("hero");
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const ids = ["hero", "work", "about", "contact"];
    const fn = () => {
      setScrolled(window.scrollY > 30);
      for (let i = ids.length - 1; i >= 0; i--) {
        const el = document.getElementById(ids[i]);
        if (el && el.getBoundingClientRect().top <= 90) { setActive(ids[i]); break; }
      }
    };
    window.addEventListener("scroll", fn, { passive: true });
    return () => window.removeEventListener("scroll", fn);
  }, []);

  const go = (id) => { setActive(id); document.getElementById(id)?.scrollIntoView({ behavior: "smooth" }); };

  return (
    <motion.header
      initial={{ y: -60, opacity: 0 }} animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease: EASE }}
      style={{
        position: "fixed", top: 0, left: 0, right: 0, zIndex: 500,
        backdropFilter: "blur(20px) saturate(160%)",
        background: scrolled ? "rgba(10,10,10,0.88)" : "transparent",
        borderBottom: scrolled ? `1px solid ${C.border}` : "1px solid transparent",
        transition: "background 0.4s, border-color 0.4s",
      }}
    >
      <nav style={{ maxWidth: 1160, margin: "0 auto", padding: "0 2.5rem", height: 62, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        {/* Logo */}
        <motion.button onClick={() => go("hero")}
          whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.95 }}
          style={{ fontFamily: F.display, fontSize: "1.2rem", fontStyle: "italic", color: C.ink, background: "none", border: "none", cursor: "pointer" }}
        >
          Sneha<span style={{ color: C.lime }}>.</span>
        </motion.button>

        {/* Links */}
        <div style={{ display: "flex", gap: "0.25rem", alignItems: "center" }}>
          {[["Work", "work"], ["About", "about"], ["Contact", "contact"]].map(([lbl, id]) => (
            <motion.button key={id} onClick={() => go(id)}
              whileHover={{ color: C.ink }} whileTap={{ scale: 0.93 }}
              style={{
                fontFamily: F.sans, fontSize: "0.8rem", fontWeight: 400,
                padding: "0.4rem 0.9rem", borderRadius: 6,
                background: active === id ? C.faint : "none",
                border: "none", cursor: "pointer",
                color: active === id ? C.ink : C.muted,
                transition: "all 0.2s",
              }}
            >{lbl}</motion.button>
          ))}

          <div style={{ width: 1, height: 18, background: C.border, margin: "0 0.6rem" }} />

          <motion.a href="/resume/Sneha_Choudhary_Resume.pdf" download
            whileHover={{ scale: 1.04, background: C.lime, color: C.bg }}
            whileTap={{ scale: 0.94 }}
            transition={{ duration: 0.15 }}
            style={{
              fontFamily: F.sans, fontSize: "0.78rem", fontWeight: 600,
              padding: "0.45rem 1.1rem", borderRadius: 6,
              border: `1px solid ${C.border}`,
              color: C.ink, background: "transparent",
              textDecoration: "none", display: "inline-flex", alignItems: "center", gap: 6,
              transition: "all 0.15s",
            }}
          >
            Resume <span style={{ fontSize: "0.65rem" }}>↗</span>
          </motion.a>
        </div>
      </nav>
    </motion.header>
  );
}
