"use client";

import { useEffect } from "react";
import Lenis from "lenis";

/**
 * Défilement fluide global (Lenis). Désactivé si prefers-reduced-motion.
 * Lenis pilote le scroll natif de la fenêtre : ScrollTrigger (qui écoute le
 * scroll) reste donc synchronisé sans couplage supplémentaire.
 */
export default function SmoothScroll() {
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reduce.matches) return;

    const lenis = new Lenis({
      duration: 1.1,
      smoothWheel: true,
      easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    });

    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, []);

  return null;
}
