"use client";

import { useEffect, useRef } from "react";
import { gsap, getMotionPrefs } from "@/hooks/useGsap";
import { getLenis } from "@/lib/scroll";
import { nav, site } from "@/data/site";
import TransitionLink from "@/components/ui/TransitionLink";

// Full-screen navigation for small screens. It opens with a clip reveal and
// staggers its links in. Escape closes it and focus returns to the toggle.
export default function MobileMenu({ open, onClose }) {
  const menu = useRef(null);
  const items = useRef([]);
  const hasOpened = useRef(false);

  useEffect(() => {
    const el = menu.current;
    if (!el) return undefined;
    const { reduced } = getMotionPrefs();

    if (open) {
      hasOpened.current = true;
      getLenis()?.stop();
      gsap.set(el, { visibility: "visible" });
      if (reduced) {
        gsap.set(el, { clipPath: "inset(0% 0 0% 0)" });
        return undefined;
      }
      const tl = gsap.timeline();
      tl.to(el, { clipPath: "inset(0% 0 0% 0)", duration: 0.8, ease: "expo.inOut" }).fromTo(
        items.current.filter(Boolean),
        { yPercent: 110, opacity: 0 },
        { yPercent: 0, opacity: 1, duration: 0.7, stagger: 0.06, ease: "power3.out" },
        "-=0.4"
      );
      return () => tl.kill();
    }

    if (!hasOpened.current) return undefined;
    getLenis()?.start();
    const done = () => gsap.set(el, { visibility: "hidden" });
    if (reduced) {
      gsap.set(el, { clipPath: "inset(0% 0 100% 0)" });
      done();
      return undefined;
    }
    gsap.to(el, { clipPath: "inset(0% 0 100% 0)", duration: 0.6, ease: "expo.inOut", onComplete: done });
    return undefined;
  }, [open]);

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (event) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  return (
    <div
      id="mobile-menu"
      className="mobile-menu"
      ref={menu}
      role="dialog"
      aria-modal="true"
      aria-label="Site navigation"
      aria-hidden={!open}
      inert={!open ? true : undefined}
    >
      <ol>
        {nav.map((item, index) => (
          <li key={item.href} className="mobile-menu__item">
            <span ref={(node) => (items.current[index] = node)} style={{ display: "block", overflow: "hidden" }}>
              <TransitionLink href={item.href} onClick={onClose}>
                <small>{String(index + 1).padStart(2, "0")}</small>
                {item.label}
              </TransitionLink>
            </span>
          </li>
        ))}
      </ol>
      <div className="mobile-menu__foot">
        <a href={site.phoneHref}>{site.phone}</a>
        <a href={`mailto:${site.email}`}>{site.email}</a>
        <span>{site.location}</span>
      </div>
    </div>
  );
}
