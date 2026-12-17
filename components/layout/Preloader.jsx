"use client";

import { useEffect, useRef, useState } from "react";
import { gsap, getMotionPrefs } from "@/hooks/useGsap";
import { getLenis } from "@/lib/scroll";

export const INTRO_EVENT = "kyarise:loaded";
const INTRO_KEY = "kyarise-intro-seen";

// Full-screen opening. It plays once per browser session. The inline script in
// the layout sets data-intro="skip" before paint when it has already played,
// so returning visitors never see it again.
export default function Preloader() {
  const [mounted, setMounted] = useState(true);
  const root = useRef(null);
  const counter = useRef(null);
  const bar = useRef(null);
  const mark = useRef(null);

  useEffect(() => {
    const html = document.documentElement;
    if (html.dataset.intro === "skip") {
      html.dataset.loaded = "true";
      setMounted(false);
      window.dispatchEvent(new Event(INTRO_EVENT));
      return undefined;
    }

    html.classList.add("intro-lock");
    getLenis()?.stop();

    const { reduced } = getMotionPrefs();
    const count = { value: 0 };
    const seen = () => {
      try {
        sessionStorage.setItem(INTRO_KEY, "1");
      } catch {
        /* storage can be blocked; the intro simply plays again next time */
      }
    };

    const finish = () => {
      html.dataset.loaded = "true";
      html.classList.remove("intro-lock");
      getLenis()?.start();
      window.dispatchEvent(new Event(INTRO_EVENT));
      seen();
      setMounted(false);
    };

    if (reduced) {
      finish();
      return undefined;
    }

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ onComplete: finish });

      tl.fromTo(
        mark.current,
        { opacity: 0, clipPath: "inset(100% 0 0 0)" },
        { opacity: 1, clipPath: "inset(0% 0 0 0)", duration: 0.9, ease: "power3.out" },
        0.1
      )
        .to(bar.current, { scaleX: 1, duration: 1.3, ease: "power2.inOut" }, 0.1)
        .to(
          count,
          {
            value: 100,
            duration: 1.3,
            ease: "power2.inOut",
            onUpdate: () => {
              if (counter.current) {
                counter.current.textContent = `${Math.round(count.value)
                  .toString()
                  .padStart(3, "0")}`;
              }
            },
          },
          0.1
        )
        .to(root.current, { yPercent: -100, duration: 1, ease: "expo.inOut" }, "+=0.15");
    }, root);

    return () => ctx.revert();
  }, []);

  if (!mounted) return null;

  return (
    <div className="preloader" ref={root} role="status" aria-live="polite" aria-label="Loading Kyarise Solutions">
      <div className="preloader__inner">
        <span className="brand-logo brand-logo--mark preloader__mark" ref={mark} aria-hidden="true" />
        <div className="preloader__track">
          <span className="preloader__bar" ref={bar} />
        </div>
        <div className="preloader__meta">
          <span>Kyarise Solutions</span>
          <span>
            <span ref={counter}>000</span>%
          </span>
        </div>
      </div>
    </div>
  );
}
