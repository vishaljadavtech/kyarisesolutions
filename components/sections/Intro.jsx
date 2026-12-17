"use client";

import { useRef } from "react";
import Image from "next/image";
import SectionHeading from "@/components/ui/SectionHeading";
import { useGsap, gsap } from "@/hooks/useGsap";

const pillars = [
  {
    title: "Personalised collaboration",
    text: "You work directly with the people designing and building your product. No middle layers and no delays.",
  },
  {
    title: "Quality-focused development",
    text: "Attention to detail across design, code and performance, from the first screen to the last deployment.",
  },
  {
    title: "Clear communication",
    text: "Faster execution and real accountability. You always know what is done, what is next and why.",
  },
  {
    title: "Long-term technical support",
    text: "Maintenance, updates and new features as your business grows, with direct access when you need help.",
  },
];

export default function Intro() {
  const scope = useRef(null);

  useGsap(scope, ({ reduced, desktop, scope: root }) => {
    if (reduced) return;

    // The photograph opens from a narrow window, like a shutter.
    gsap.fromTo(
      root.querySelector("[data-frame]"),
      { clipPath: "inset(0% 30% 0% 30%)" },
      {
        clipPath: "inset(0% 0% 0% 0%)",
        ease: "expo.inOut",
        duration: 1.8,
        scrollTrigger: { trigger: root.querySelector("[data-frame]"), start: "top 80%", once: true },
      }
    );

    gsap.from(root.querySelectorAll("[data-pillar]"), {
      opacity: 0,
      y: 28,
      duration: 0.9,
      stagger: 0.12,
      ease: "power3.out",
      scrollTrigger: { trigger: root.querySelector(".intro__pillars"), start: "top 82%", once: true },
    });

    if (desktop) {
      gsap.fromTo(
        root.querySelector("[data-photo]"),
        { yPercent: -7 },
        {
          yPercent: 7,
          ease: "none",
          scrollTrigger: { trigger: root, start: "top bottom", end: "bottom top", scrub: 0.8 },
        }
      );
    }
  });

  return (
    <section className="section section--rule" id="about" aria-labelledby="about-title" ref={scope}>
      <div className="container intro">
        <div className="intro__copy">
          <SectionHeading
            id="about-title"
            eyebrow="About Kyarise"
            title="Small enough to care. Capable enough to build big."
          />
          <div className="intro__body">
            <p className="lead">
              Kyarise Solutions is an independent technology partner. We help businesses turn ideas into scalable
              digital products: websites, mobile apps, interfaces, dashboards and video content.
            </p>
            <p>
              Every project starts with your business goals. We design the product, choose the technology that fits it,
              and stay involved after launch to keep it reliable and growing.
            </p>
          </div>
        </div>

        <figure className="intro__figure" data-frame>
          <div className="intro__frame">
            <div className="intro__photo" data-photo>
              <Image
                src="/images/external/code-monitor.jpg"
                alt="Source code on a computer monitor"
                fill
                sizes="(min-width: 900px) 40vw, 100vw"
                style={{ objectFit: "cover" }}
              />
            </div>
          </div>
        </figure>

        <ol className="intro__pillars">
          {pillars.map((pillar, index) => (
            <li className="intro__pillar" key={pillar.title} data-pillar>
              <span>{String(index + 1).padStart(2, "0")}</span>
              <div>
                <h3>{pillar.title}</h3>
                <p>{pillar.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
