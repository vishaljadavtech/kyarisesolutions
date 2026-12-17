"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { gsap, getMotionPrefs, ScrollTrigger } from "@/hooks/useGsap";
import { scrollToId } from "@/lib/scroll";
import { TRANSITION_EVENT } from "@/components/ui/TransitionLink";

// A full-screen curtain that covers the page when a visitor follows an internal
// link, then uncovers the new page. Skipped entirely for reduced motion.
export default function PageTransition() {
  const pathname = usePathname();
  const curtain = useRef(null);
  const busy = useRef(false);
  const firstRender = useRef(true);
  const reveal = useRef(null);

  useEffect(() => {
    const onOut = (event) => {
      if (busy.current) return;
      const { navigate } = event.detail;
      const { reduced } = getMotionPrefs();
      if (reduced || !curtain.current) {
        navigate();
        return;
      }
      busy.current = true;
      reveal.current = true;
      gsap.timeline({
        onComplete: () => {
          navigate();
        },
      }).fromTo(
        curtain.current,
        { scaleY: 0, transformOrigin: "bottom" },
        { scaleY: 1, duration: 0.55, ease: "expo.inOut" }
      );
    };

    window.addEventListener(TRANSITION_EVENT, onOut);
    return () => window.removeEventListener(TRANSITION_EVENT, onOut);
  }, []);

  // New page has rendered: uncover it and move to any hash target.
  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false;
      return;
    }
    busy.current = false;
    const { reduced } = getMotionPrefs();

    if (curtain.current && reveal.current && !reduced) {
      gsap.to(curtain.current, {
        scaleY: 0,
        transformOrigin: "top",
        duration: 0.8,
        ease: "expo.inOut",
        delay: 0.05,
      });
    }
    reveal.current = null;

    const hash = window.location.hash.replace("#", "");
    if (hash) {
      // Wait for the new page to lay out (and pinned sections to measure) before scrolling.
      window.setTimeout(() => {
        ScrollTrigger.refresh();
        scrollToId(hash, { immediate: true });
      }, 450);
    } else {
      window.scrollTo({ top: 0, behavior: "auto" });
    }
  }, [pathname]);

  return <div className="page-curtain" ref={curtain} aria-hidden="true" />;
}
