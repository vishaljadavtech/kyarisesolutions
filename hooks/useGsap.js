"use client";

import { useEffect, useLayoutEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";

gsap.registerPlugin(ScrollTrigger, SplitText);

const useIsoLayoutEffect = typeof window !== "undefined" ? useLayoutEffect : useEffect;

// Reads the visitor's motion and screen preferences.
export function getMotionPrefs() {
  if (typeof window === "undefined") {
    return { reduced: true, desktop: false };
  }
  return {
    reduced: window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    desktop: window.matchMedia("(min-width: 1024px)").matches,
  };
}

// Runs GSAP setup inside a gsap.context scoped to `scopeRef`. Every tween and
// ScrollTrigger created in `setup` is reverted on unmount or when deps change.
// `setup` receives { reduced, desktop, ctx, scope } and may return a cleanup
// function for anything GSAP does not track (for example SplitText instances).
export function useGsap(scopeRef, setup, deps = []) {
  useIsoLayoutEffect(() => {
    if (!scopeRef.current) return undefined;
    const prefs = getMotionPrefs();
    let cleanup;
    const ctx = gsap.context(() => {}, scopeRef);
    ctx.add(() => {
      cleanup = setup({ ...prefs, ctx, scope: scopeRef.current });
    });
    return () => {
      if (typeof cleanup === "function") cleanup();
      ctx.revert();
    };
    // deps are supplied by each caller
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
}

export { gsap, ScrollTrigger, SplitText };
