import { useEffect } from "react";

// ─── FONTS ────────────────────────────────────────────────────────────────────
export function useFonts() {
  useEffect(() => {
    const l = document.createElement("link");
    l.rel = "stylesheet";
    l.href = "https://fonts.googleapis.com/css2?family=Sora:wght@300;400;500;600;700&family=Instrument+Serif:ital@0;1&family=JetBrains+Mono:wght@400;500&family=Caveat:wght@400;600&display=swap";
    document.head.appendChild(l);
    return () => document.head.removeChild(l);
  }, []);
}

// ─── COLOR TOKENS ─────────────────────────────────────────────────────────────
export const C = {
  bg:      "#12110f",   // warm dark charcoal
  surface: "#1a1917",
  card:    "#3d2a1a",   // notebook page brown
  border:  "rgba(255,255,255,0.06)",
  borderHover: "rgba(255,255,255,0.15)",
  ink:     "#f5eada",   // cream/off-white
  muted:   "rgba(245,234,218,0.45)",
  faint:   "rgba(245,234,218,0.08)",
  // accents
  lime:    "#c8f135",   // primary
  rust:    "#e35b53",   // red/coral accent
  blue:    "#4da6ff",
  lilac:   "#b794f4",
  notebookBg: "#3d2a1a",
  notebookLine: "rgba(245,234,218,0.15)",
};

// ─── FONT TOKENS ──────────────────────────────────────────────────────────────
export const F = {
  display: "'Instrument Serif', serif",
  sans:    "'Sora', sans-serif",
  mono:    "'JetBrains Mono', monospace",
};

// ─── ANIMATION TOKENS ─────────────────────────────────────────────────────────
export const EASE   = [0.22, 1, 0.36, 1];
export const SPRING = { type: "spring", stiffness: 260, damping: 24 };
