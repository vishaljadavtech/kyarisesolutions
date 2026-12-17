"use client";

import { useRef } from "react";
import { reasons } from "@/data/content";
import { useGsap, gsap } from "@/hooks/useGsap";
import { useSplitReveal } from "@/components/ui/SplitLines";

// Dark, full-bleed block so this section reads differently from the rest of the page.
export default function WhyKyarise({ headingLevel = "h2" } = {}) {
  const Heading = headingLevel;
  const scope = useRef(null);
  useSplitReveal(scope, { selector: "[data-split]" });

  useGsap(scope, ({ reduced, scope: root }) => {
    if (reduced) return;
    gsap.from(root.querySelectorAll("[data-reason]"), {
      opacity: 0,
      y: 30,
      duration: 0.9,
      stagger: 0.1,
      ease: "power3.out",
      scrollTrigger: { trigger: root.querySelector(".why__grid"), start: "top 85%", once: true },
    });
  });

  return (
    <section className="section why" id="why" aria-labelledby="why-title" ref={scope}>
      <div className="container">
        <div className="why__head">
          <div>
            <p className="eyebrow">Why Kyarise</p>
            <Heading id="why-title" data-split>
              Why clients choose a direct partner.
            </Heading>
          </div>
          <p className="why__lead">
            You get the attention of a small team without the overhead of an agency: one point of contact, clear
            decisions and a product that is built around your goals.
          </p>
        </div>

        <ul className="why__grid">
          {reasons.map((reason, index) => (
            <li className="why__item" key={reason.title} data-reason>
              <span className="why__item-num">{String(index + 1).padStart(2, "0")}</span>
              <h3>{reason.title}</h3>
              <p>{reason.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
