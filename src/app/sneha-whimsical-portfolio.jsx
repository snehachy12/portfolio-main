import React,{ useState, useCallback } from "react";
import { C } from "../constants/tokens";
import { useFonts } from "../constants/tokens";

import Cursor    from "../components/Cursor";
import Noise     from "../components/Noise";
import Navbar    from "../components/Navbar";
import Confetti  from "../components/Confetti";

import HeroSection    from "../sections/HeroSection";
import WorkSection, { WorkspaceCanvas } from "../sections/WorkSection";
import AboutSection   from "../sections/AboutSection";
import ContactSection from "../sections/ContactSection";

export default function App() {
  useFonts();
  const [confettis, setConfettis] = useState([]);

  const fireEgg = useCallback((origin) => {
    const id = Date.now();
    setConfettis(c => [...c, { id, ...origin }]);
    setTimeout(() => setConfettis(c => c.filter(x => x.id !== id)), 1600);
  }, []);

  return (
    <div style={{ background: C.bg, color: C.ink, minHeight: "100vh", overflowX: "hidden" }}>
      <Noise />
      <Cursor />
      <Navbar />

      <HeroSection />
      <WorkspaceCanvas />
      <WorkSection />
      <AboutSection />
      <ContactSection onEgg={fireEgg} />

      {confettis.map(c => <Confetti key={c.id} origin={c} />)}
    </div>
  );
}
