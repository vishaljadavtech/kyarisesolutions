"use client";

import { useEffect, useRef } from "react";
import { gsap, getMotionPrefs } from "@/hooks/useGsap";
import { getLenis } from "@/lib/scroll";
import { nav, site } from "@/data/site";
import TransitionLink from "@/components/ui/TransitionLink";

// Full-screen navigation for small screens. The panel opens and closes with a
// CSS clip transition (see .mobile-menu in globals.css); the links stagger in
// with GSAP. Escape closes it and focus returns to the toggle.
export default function MobileMenu({ open, onClose }) {
  const menu = useRef(null);
  const items = useRef([]);
  const hasOpened = useRef(false);

  useEffect(() => {
    const el = menu.current;
    if (!el) return undefined;

    if (open) {
      hasOpened.current = true;
      getLenis()?.stop();
      el.classList.add("is-open");
      const { reduced } = getMotionPrefs();
      if (!reduced) {
        gsap.fromTo(
          items.current.filter(Boolean),
          { yPercent: 110, opacity: 0 },
          { yPercent: 0, opacity: 1, duration: 0.7, stagger: 0.06, ease: "power3.out", delay: 0.3 }
        );
      }
      return undefined;
    }

    if (!hasOpened.current) return undefined;
    getLenis()?.start();
    el.classList.remove("is-open");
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
