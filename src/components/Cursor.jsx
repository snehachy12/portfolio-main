import React from 'react';
import { useEffect } from "react";
import { motion } from "framer-motion";
import { useMotionValue, useSpring } from "framer-motion";
import { C } from "../constants/tokens";

export default function Cursor() {
  const mx = useMotionValue(-100), my = useMotionValue(-100);
  const x  = useSpring(mx, { stiffness: 600, damping: 38 });
  const y  = useSpring(my, { stiffness: 600, damping: 38 });
  const bx = useSpring(mx, { stiffness: 80, damping: 18 });
  const by = useSpring(my, { stiffness: 80, damping: 18 });

  useEffect(() => {
    const m = (e) => { mx.set(e.clientX); my.set(e.clientY); };
    window.addEventListener("mousemove", m);
    return () => window.removeEventListener("mousemove", m);
  }, []);

  return (
    <>
      <motion.div style={{ x, y, position: "fixed", top: -4, left: -4, width: 8, height: 8, borderRadius: "50%", background: C.lime, pointerEvents: "none", zIndex: 9999, translateX: "-50%", translateY: "-50%", mixBlendMode: "difference" }} />
      <motion.div style={{ x: bx, y: by, position: "fixed", top: -20, left: -20, width: 40, height: 40, borderRadius: "50%", border: `1px solid ${C.lime}40`, pointerEvents: "none", zIndex: 9998, translateX: "-50%", translateY: "-50%" }} />
    </>
  );
}
