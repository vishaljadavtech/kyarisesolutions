"use client";

import { gsap, SplitText, useGsap } from "@/hooks/useGsap";

// Animates every element matching `selector` inside `scopeRef` line by line
// (or character by character with type="chars") as it scrolls into view.
// With reduced motion the text is left as it is.
export function useSplitReveal(scopeRef, { selector = "[data-split]", type = "lines", start = "top 88%", delay = 0 } = {}) {
  useGsap(
    scopeRef,
    ({ reduced, scope }) => {
      if (reduced) return undefined;
      const splits = [];
      scope.querySelectorAll(selector).forEach((el) => {
        splits.push(
          SplitText.create(el, {
            type: type === "chars" ? "lines,words,chars" : "lines,words",
            mask: "lines",
            autoSplit: true,
            onSplit: (self) => {
              const parts = type === "chars" ? self.chars : self.words;
              return gsap.from(parts, {
                yPercent: 105,
                opacity: 0,
                duration: type === "chars" ? 0.9 : 1.1,
                ease: "expo.out",
                stagger: type === "chars" ? 0.018 : 0.06,
                delay,
                scrollTrigger: { trigger: el, start, once: true },
              });
            },
          })
        );
      });
      return () => splits.forEach((split) => split.revert());
    },
    []
  );
}
