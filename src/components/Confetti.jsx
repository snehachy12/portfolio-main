import React from 'react';
import { useMemo } from "react";
import { motion } from "framer-motion";
import { C } from "../constants/tokens";

export default function Confetti({ origin }) {
  const pieces = useMemo(() => Array.from({ length: 30 }, (_, i) => ({
    id: i, angle: (i / 30) * 360,
    color: [C.lime, C.rust, C.blue, C.lilac, "#fff"][i % 5],
    dist: 80 + Math.random() * 120, size: 5 + Math.random() * 7,
    round: Math.random() > 0.5,
  })), []);

  return (
    <div style={{ position: "fixed", left: origin.x, top: origin.y, pointerEvents: "none", zIndex: 9999 }}>
      {pieces.map(p => {
        const rad = (p.angle * Math.PI) / 180;
        return (
          <motion.div key={p.id}
            initial={{ x: 0, y: 0, opacity: 1, scale: 1, rotate: 0 }}
            animate={{ x: Math.cos(rad) * p.dist, y: Math.sin(rad) * p.dist, opacity: 0, scale: 0, rotate: 360 * (Math.random() > 0.5 ? 1 : -1) }}
            transition={{ duration: 0.9 + Math.random() * 0.3, ease: "easeOut" }}
            style={{ position: "absolute", width: p.size, height: p.size, borderRadius: p.round ? "50%" : 2, background: p.color }}
          />
        );
      })}
    </div>
  );
}
