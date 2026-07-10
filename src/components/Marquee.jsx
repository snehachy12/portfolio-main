import React from 'react';
import { motion } from "framer-motion";
import { C, F } from "../constants/tokens";

export default function Marquee({ items }) {
  const doubled = [...items, ...items];
  return (
    <div style={{ overflow: "hidden", borderTop: `1px solid ${C.border}`, borderBottom: `1px solid ${C.border}`, padding: "14px 0", background: C.surface }}>
      <motion.div
        animate={{ x: ["0%", "-50%"] }}
        transition={{ duration: 28, repeat: Infinity, ease: "linear" }}
        style={{ display: "flex", gap: "2.5rem", width: "max-content" }}
      >
        {doubled.map((item, i) => (
          <span key={i} style={{ fontFamily: F.mono, fontSize: "0.72rem", color: C.muted, letterSpacing: "0.06em", whiteSpace: "nowrap" }}>
            {item} <span style={{ color: C.lime, marginLeft: "0.8rem" }}>·</span>
          </span>
        ))}
      </motion.div>
    </div>
  );
}
