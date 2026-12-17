"use client";

import { useRef } from "react";
import SectionHeading from "@/components/ui/SectionHeading";
import { technologies } from "@/data/content";
import { useGsap, gsap } from "@/hooks/useGsap";

// Technologies are listed only where they appear in the company's own projects
// or service offering. Each name rises into place as its group scrolls in.
export default function Technologies({ headingLevel = "h2" } = {}) {
  const scope = useRef(null);

  useGsap(scope, ({ reduced, scope: root }) => {
    if (reduced) return;
    root.querySelectorAll("[data-tech-group]").forEach((group) => {
      gsap.from(group.querySelectorAll("[data-tech]"), {
        yPercent: 110,
        opacity: 0,
        duration: 0.9,
        ease: "expo.out",
        stagger: 0.05,
        scrollTrigger: { trigger: group, start: "top 88%", once: true },
      });
    });
  });

  return (
    <section className="section" id="technology" aria-labelledby="tech-title" ref={scope}>
      <div className="container">
        <SectionHeading level={headingLevel}
          id="tech-title"
          eyebrow="Technology and expertise"
          title="The tools we use, and where we use them."
          lead="Every name here appears in a project we have delivered or in the services we offer."
        />
        <div className="tech-groups">
          {technologies.map((group) => (
            <div className="tech-group" key={group.group} data-tech-group>
              <h3>{group.group}</h3>
              <ul>
                {group.items.map((item) => (
                  <li key={item}>
                    <span data-tech>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
