import { useState, useEffect } from "react";

export function useVisible(ref, margin = "-60px") {
  const [v, setV] = useState(false);
  useEffect(() => {
    if (!ref.current) return;
    const o = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { setV(true); o.disconnect(); } },
      { rootMargin: margin }
    );
    o.observe(ref.current);
    return () => o.disconnect();
  }, []);
  return v;
}
