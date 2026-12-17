"use client";

import { useRef } from "react";
import SectionHeading from "@/components/ui/SectionHeading";
import { processStages } from "@/data/content";
import { useGsap, gsap, ScrollTrigger } from "@/hooks/useGsap";

// Scroll-driven storytelling. On large screens the section pins and the active
// stage follows scroll progress. Elsewhere each stage lights up as it enters view.
export default function Process({ headingLevel = "h2" } = {}) {
  const scope = useRef(null);
  const steps = useRef([]);
  const drawing = useRef(null);
  const bar = useRef(null);

  useGsap(scope, ({ desktop, reduced, scope: root }) => {
    const stepEls = steps.current.filter(Boolean);
    const count = stepEls.length;
    const setActive = (index) => {
      stepEls.forEach((el, i) => el.classList.toggle("is-active", i <= index));
    };

    if (reduced) {
      setActive(count - 1);
      return;
    }

    if (drawing.current) {
      const length = drawing.current.getTotalLength();
      gsap.set(drawing.current, { strokeDasharray: length, strokeDashoffset: length });
    }

    if (desktop) {
      const timeline = gsap.timeline({
        scrollTrigger: {
          trigger: root.querySelector(".process__pin"),
          start: "top top+=10%",
          end: "+=160%",
          pin: true,
          scrub: 0.6,
          onUpdate: (self) => {
            const index = Math.min(count - 1, Math.floor(self.progress * count));
            setActive(index);
            if (bar.current) gsap.set(bar.current, { scaleX: self.progress });
          },
        },
      });
      if (drawing.current) {
        timeline.to(drawing.current, { strokeDashoffset: 0, ease: "none", duration: 1 }, 0);
      }
    } else {
      stepEls.forEach((el, i) => {
        ScrollTrigger.create({
          trigger: el,
          start: "top 70%",
          end: "bottom 40%",
          onEnter: () => setActive(i),
          onEnterBack: () => setActive(i),
        });
      });
      if (drawing.current) {
        gsap.to(drawing.current, {
          strokeDashoffset: 0,
          ease: "none",
          scrollTrigger: { trigger: root, start: "top 60%", end: "bottom 60%", scrub: 0.6 },
        });
      }
    }
    setActive(0);
  });

  return (
    <section className="section process" id="process" aria-labelledby="process-title" ref={scope}>
      <div className="container process__pin">
        <div className="process__stage">
          <div>
            <SectionHeading level={headingLevel}
              id="process-title"
              eyebrow="How we work"
              title="From first idea to a product that keeps improving."
            />
            <ol className="process__steps">
              {processStages.map((stage, index) => (
                <li
                  key={stage.number}
                  className="process__step"
                  ref={(node) => (steps.current[index] = node)}
                >
                  <span>{stage.number}</span>
                  <div>
                    <h3>{stage.title}</h3>
                    <p>{stage.text}</p>
                  </div>
                </li>
              ))}
            </ol>
            <div className="process__progress" aria-hidden="true">
              <span ref={bar} />
            </div>
          </div>

          <div className="process__visual" aria-hidden="true">
            <svg viewBox="0 0 400 400" fill="none">
              <circle cx="200" cy="200" r="170" stroke="currentColor" strokeWidth="1" opacity="0.5" />
              <circle cx="200" cy="200" r="120" stroke="currentColor" strokeWidth="1" strokeDasharray="2 6" opacity="0.6" />
              <path
                ref={drawing}
                d="M40 320 C120 300 140 220 200 200 S300 90 360 70"
                stroke="var(--accent)"
                strokeWidth="2"
                strokeLinecap="round"
              />
              <path d="M360 70 L330 74 M360 70 L356 100" stroke="var(--accent)" strokeWidth="2" strokeLinecap="round" />
            </svg>
          </div>
        </div>
      </div>
    </section>
  );
}
