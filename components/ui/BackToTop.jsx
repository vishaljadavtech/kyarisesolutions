"use client";

import { getLenis } from "@/lib/scroll";

// Smoothly returns to the top of the page using Lenis when it is running.
export default function BackToTop({ children }) {
  const handleClick = () => {
    const lenis = getLenis();
    if (lenis) {
      lenis.scrollTo(0, { duration: 1.4 });
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  return (
    <button type="button" className="to-top" onClick={handleClick}>
      {children}
    </button>
  );
}
