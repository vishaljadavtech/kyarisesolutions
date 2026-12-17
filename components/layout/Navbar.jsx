"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { nav, site } from "@/data/site";
import ThemeToggle from "@/components/layout/ThemeToggle";
import MobileMenu from "@/components/layout/MobileMenu";
import TransitionLink from "@/components/ui/TransitionLink";
import Magnetic from "@/components/ui/Magnetic";
import { useActiveSection } from "@/hooks/useActiveSection";

export default function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const active = useActiveSection(["about", "services", "projects", "process", "faq", "contact"], pathname === "/");
  const currentKey = pathname === "/" ? active : pathname.slice(1);

  useEffect(() => {
    let lastY = window.scrollY;
    let ticking = false;

    const update = () => {
      const y = window.scrollY;
      setScrolled(y > 24);
      // Hide while scrolling down past the hero, reveal on scroll up.
      const goingDown = y > lastY;
      setHidden(!menuOpen && goingDown && y > 600);
      lastY = y;
      ticking = false;
    };

    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [menuOpen]);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  const onHero = pathname === "/" && !scrolled && !menuOpen;
  const headerClass = [
    "site-header",
    scrolled && "is-scrolled",
    onHero && "on-hero",
    hidden && !menuOpen && "is-hidden",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <header className={headerClass}>
      <div className="container site-header__inner">
        <TransitionLink href="/" className="brand" aria-label="Kyarise Solutions, home">
          <span className="brand-logo" aria-hidden="true" />
        </TransitionLink>

        <nav aria-label="Primary" className="primary-nav">
          <ul>
            {nav.map((item) => {
              const id = item.href.slice(1);
              return (
                <li key={item.href}>
                  <TransitionLink
                    href={item.href}
                    aria-current={currentKey === id ? "true" : undefined}
                  >
                    {item.label}
                  </TransitionLink>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="header-actions">
          <ThemeToggle />
          <Magnetic>
            <TransitionLink href="/contact" className="btn btn--accent">
              Let&rsquo;s talk
            </TransitionLink>
          </Magnetic>
          <button
            type="button"
            className="menu-toggle"
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            onClick={() => setMenuOpen((open) => !open)}
          >
            <span />
            <span />
          </button>
        </div>
      </div>

      <MobileMenu open={menuOpen} onClose={() => setMenuOpen(false)} email={site.email} phone={site.phone} />
    </header>
  );
}
