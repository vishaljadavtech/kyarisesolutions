"use client";

import { useEffect, useLayoutEffect, useRef } from "react";
import Image from "next/image";
import TransitionLink from "@/components/ui/TransitionLink";
import Marquee from "@/components/ui/Marquee";
import { INTRO_EVENT } from "@/components/layout/Preloader";
import { gsap, ScrollTrigger, getMotionPrefs } from "@/hooks/useGsap";

const useIsoLayoutEffect = typeof window !== "undefined" ? useLayoutEffect : useEffect;

const capabilities = ["Websites", "Mobile apps", "Dashboards", "UI/UX design", "Video", "Cloud", "Trading tools"];

// Full-bleed cinematic opening. A stock exchange photograph sits behind the
// headline, the image drifts on scroll, and the headline rises line by line.
export default function Hero() {
  const section = useRef(null);
  const photo = useRef(null);
  const lines = useRef([]);
  const reveal = useRef([]);

  useIsoLayoutEffect(() => {
    if (getMotionPrefs().reduced) return;
    lines.current.forEach((node) => node && gsap.set(node, { yPercent: 110 }));
    reveal.current.forEach((node) => node && gsap.set(node, { opacity: 0, y: 24 }));
  }, []);

  useEffect(() => {
    const { reduced, desktop } = getMotionPrefs();
    let handleIntro = null;

    const ctx = gsap.context(() => {
      if (reduced) return;

      const play = () => {
        gsap
          .timeline({ defaults: { ease: "expo.out" } })
          .to(lines.current, { yPercent: 0, duration: 1.5, stagger: 0.12 })
          .to(reveal.current, { opacity: 1, y: 0, duration: 1.1, stagger: 0.12 }, 0.7);
      };

      if (document.documentElement.dataset.loaded === "true") {
        play();
      } else {
        handleIntro = play;
        window.addEventListener(INTRO_EVENT, handleIntro, { once: true });
      }

      if (desktop && photo.current) {
        gsap.fromTo(
          photo.current,
          { yPercent: -8, scale: 1.12 },
          {
            yPercent: 14,
            ease: "none",
            scrollTrigger: { trigger: section.current, start: "top top", end: "bottom top", scrub: 0.6 },
          }
        );
      }
    }, section);

    return () => {
      if (handleIntro) window.removeEventListener(INTRO_EVENT, handleIntro);
      ctx.revert();
    };
  }, []);

  return (
    <section className="hero" ref={section} aria-labelledby="hero-title">
      <div className="hero__photo" aria-hidden="true">
        <div className="hero__photo-inner" ref={photo}>
          <Image
            src="/images/external/hero-coding-laptop.jpg"
            alt=""
            fill
            priority
            sizes="100vw"
            style={{ objectFit: "cover", objectPosition: "60% 50%" }}
          />
        </div>
        <div className="hero__scrim" />
      </div>

      <div className="container hero__inner">
        <p className="eyebrow hero__eyebrow" ref={(node) => (reveal.current[0] = node)}>
          Independent technology partner
        </p>
        <h1 className="hero__title" id="hero-title">
          <span className="line">
            <span className="line__inner" ref={(node) => (lines.current[0] = node)}>
              We build digital
            </span>
          </span>
          <span className="line">
            <span className="line__inner" ref={(node) => (lines.current[1] = node)}>
              experiences that
            </span>
          </span>
          <span className="line">
            <span className="line__inner" ref={(node) => (lines.current[2] = node)}>
              move businesses <em>forward.</em>
            </span>
          </span>
        </h1>
        <div className="hero__bottom" ref={(node) => (reveal.current[1] = node)}>
          <p className="hero__lede">
            We turn ambitious ideas into meaningful digital products through thoughtful design, intelligent technology,
            and purposeful innovation.
          </p>
          <div className="hero__actions">
            <TransitionLink href="/#projects" className="btn btn--light">
              Explore our work
            </TransitionLink>
            <TransitionLink href="/#contact" className="btn btn--outline-light">
              Start a project
            </TransitionLink>
          </div>
        </div>
      </div>

      <div className="hero__marquee" ref={(node) => (reveal.current[2] = node)}>
        <Marquee items={capabilities} />
      </div>
    </section>
  );
}
