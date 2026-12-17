"use client";

import { useEffect, useRef } from "react";
import { gsap } from "@/hooks/useGsap";

const INTERACTIVE = "a, button, [data-cursor='active'], summary, input, select, textarea, label";

// Dot and ring cursor for mouse users. It is not rendered on touch screens or
// when reduced motion is requested (see globals.css).
export default function CustomCursor() {
  const root = useRef(null);
  const dot = useRef(null);
  const ring = useRef(null);

  useEffect(() => {
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!fine || reduced) return undefined;

    document.documentElement.classList.add("has-cursor");
    const el = root.current;
    const ringX = gsap.quickTo(ring.current, "x", { duration: 0.5, ease: "power3" });
    const ringY = gsap.quickTo(ring.current, "y", { duration: 0.5, ease: "power3" });
    const dotX = gsap.quickTo(dot.current, "x", { duration: 0.12, ease: "power3" });
    const dotY = gsap.quickTo(dot.current, "y", { duration: 0.12, ease: "power3" });
    const cursorX = gsap.quickTo(el, "x", { duration: 0 });
    const cursorY = gsap.quickTo(el, "y", { duration: 0 });

    const move = (e) => {
      cursorX(e.clientX);
      cursorY(e.clientY);
      ringX(e.clientX);
      ringY(e.clientY);
      dotX(e.clientX);
      dotY(e.clientY);
    };
    const over = (e) => {
      if (e.target.closest(INTERACTIVE)) el.classList.add("is-active");
    };
    const out = (e) => {
      if (e.target.closest(INTERACTIVE)) el.classList.remove("is-active");
    };

    window.addEventListener("pointermove", move, { passive: true });
    document.addEventListener("pointerover", over);
    document.addEventListener("pointerout", out);
    return () => {
      window.removeEventListener("pointermove", move);
      document.removeEventListener("pointerover", over);
      document.removeEventListener("pointerout", out);
      document.documentElement.classList.remove("has-cursor");
    };
  }, []);

  return (
    <div className="cursor" ref={root} aria-hidden="true">
      <span className="cursor__ring" ref={ring} />
      <span className="cursor__dot" ref={dot} />
    </div>
  );
}
