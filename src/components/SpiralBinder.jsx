import React from 'react';
import { C } from "../constants/tokens";

export function SpiralBinder() {
  const coils = Array.from({ length: 28 });
  return (
    <div style={{
      display: "flex", justifyContent: "space-between", alignItems: "center",
      width: "100%", height: "24px", background: "transparent",
      padding: "0 30px", position: "relative", zIndex: 10, marginBottom: "-12px",
    }}>
      {coils.map((_, i) => (
        <div key={i} style={{ display: "flex", flexDirection: "column", alignItems: "center", width: "8px", height: "28px" }}>
          <div style={{ width: "8px", height: "8px", borderRadius: "50%", background: "#12110f", marginBottom: "-4px" }} />
          <div style={{ width: "5px", height: "20px", background: "linear-gradient(90deg, #d1d5db, #f3f4f6, #9ca3af)", borderRadius: "3px", boxShadow: "1px 2px 4px rgba(0,0,0,0.3)" }} />
          <div style={{ width: "8px", height: "8px", borderRadius: "50%", background: "#25160e", marginTop: "-4px" }} />
        </div>
      ))}
    </div>
  );
}

export function NotebookContainer({ children }) {
  return (
    <div style={{ width: "100%", margin: "0 auto", position: "relative" }}>
      <SpiralBinder />
      <div style={{
        background: C.notebookBg,
        borderRadius: "0 0 16px 16px",
        border: "1px solid rgba(255,255,255,0.05)",
        boxShadow: "0 15px 35px rgba(0,0,0,0.4), inset 0 1px 0 rgba(255,255,255,0.1)",
        padding: "3rem 2.5rem",
        color: "#f5eada",
        position: "relative",
      }}>
        {children}
      </div>
    </div>
  );
}
