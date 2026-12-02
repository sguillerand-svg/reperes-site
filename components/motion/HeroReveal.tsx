"use client";

import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";

/**
 * Animation d'entrée du hero : révélation ligne par ligne du titre
 * (les lignes doivent être des `.line-mask > span`), puis sous-titre et CTA.
 * Inactive si prefers-reduced-motion.
 */
export default function HeroReveal({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
      const eyebrow = el.querySelectorAll("[data-hero-eyebrow]");
      const lines = el.querySelectorAll(".line-mask > span");
      const sub = el.querySelectorAll("[data-hero-sub]");
      const cta = el.querySelectorAll("[data-hero-cta]");

      if (eyebrow.length)
        tl.from(eyebrow, { opacity: 0, y: 12, duration: 0.5 });
      if (lines.length)
        tl.from(
          lines,
          { yPercent: 115, duration: 0.9, stagger: 0.12 },
          eyebrow.length ? "-=0.15" : 0,
        );
      if (sub.length)
        tl.from(sub, { opacity: 0, y: 16, duration: 0.6 }, "-=0.45");
      if (cta.length)
        tl.from(cta, { opacity: 0, y: 16, duration: 0.6 }, "-=0.45");
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
