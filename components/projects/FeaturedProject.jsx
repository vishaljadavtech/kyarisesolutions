"use client";

import { useRef } from "react";
import Image from "next/image";
import TransitionLink from "@/components/ui/TransitionLink";
import { useSplitReveal } from "@/components/ui/SplitLines";
import { useGsap, gsap } from "@/hooks/useGsap";
import PhoneScreens from "@/components/projects/PhoneScreens";

// One featured case: index, animated title, summary and a media composition.
export default function FeaturedProject({ project, index, flip = false }) {
  const root = useRef(null);

  useSplitReveal(root, { selector: "[data-title]", type: "lines" });

  useGsap(root, ({ reduced, desktop, scope }) => {
    if (reduced) return;
    const frames = scope.querySelectorAll("[data-frame]");
    gsap.fromTo(
      frames,
      { clipPath: "inset(14% 10% 14% 10%)" },
      {
        clipPath: "inset(0% 0% 0% 0%)",
        ease: "expo.out",
        duration: 1.6,
        stagger: 0.1,
        scrollTrigger: { trigger: scope, start: "top 75%", once: true },
      }
    );
    const drift = scope.querySelectorAll("[data-drift]");
    if (desktop) {
      gsap.fromTo(
        drift,
        { yPercent: -6, scale: 1.1 },
        {
          yPercent: 6,
          scale: 1.1,
          ease: "none",
          scrollTrigger: { trigger: scope, start: "top bottom", end: "bottom top", scrub: 0.8 },
        }
      );
    }
  }, []);

  const { visual, photo } = project;
  const detailHref = `/projects/${project.slug}`;

  return (
    <article className={`feature${flip ? " feature--flip" : ""}`} ref={root} aria-labelledby={`project-${project.slug}`}>
      <span className="feature__index" aria-hidden="true">
        {String(index).padStart(2, "0")}
      </span>

      <div className="feature__text">
        <p className="feature__meta">
          <span>{project.category}</span>
        </p>
        <h3 className="feature__title" id={`project-${project.slug}`} data-title>
          <TransitionLink href={detailHref}>{project.name}</TransitionLink>
        </h3>
        <p className="lead">{project.summary}</p>
        {project.stack.length ? (
          <ul className="case-stack" aria-label="Technology used">
            {project.stack.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        ) : null}
        {project.disclaimer ? <p className="disclaimer">{project.disclaimer}</p> : null}
        <div className="hero__actions">
          <TransitionLink href={detailHref} className="btn">
            Read the case study
          </TransitionLink>
          {project.liveUrl ? (
            <a href={project.liveUrl} className="btn btn--ghost" target="_blank" rel="noopener noreferrer">
              Visit {project.liveUrlLabel}
            </a>
          ) : null}
        </div>
      </div>

      <div className="feature__media">
        {visual.kind === "browser" ? (
          <div className="browser" data-frame>
            <div className="browser__bar" aria-hidden="true">
              <i />
              <i />
              <i />
              <span className="browser__url">{project.liveUrlLabel}</span>
            </div>
            <div className="browser__screen">
              <Image
                data-drift
                src={visual.image}
                alt={visual.alt}
                width={visual.width}
                height={visual.height}
                sizes="(min-width: 960px) 55vw, 100vw"
                style={{ width: "100%", height: "auto" }}
              />
            </div>
          </div>
        ) : null}

        {visual.kind === "phone" ? (
          <div className="phone-stage">
            {photo ? (
              <figure className="feature__photo" data-frame>
                <Image
                  data-drift
                  src={photo.src}
                  alt={photo.alt}
                  width={photo.width}
                  height={photo.height}
                  sizes="(min-width: 960px) 30vw, 60vw"
                  style={{ width: "100%", height: "auto" }}
                />
              </figure>
            ) : null}
            <div data-frame className="phone-stage__phone">
              <PhoneScreens screens={visual.screens} label={project.name} />
            </div>
          </div>
        ) : null}

        {visual.kind === "photos" ? (
          <div className="photo-grid" data-frame>
            {visual.images.map((item, i) => (
              <figure key={item.src} className={`photo-grid__item photo-grid__item--${i}`}>
                <Image
                  data-drift
                  src={item.src}
                  alt={item.alt}
                  width={item.width}
                  height={item.height}
                  sizes="(min-width: 960px) 30vw, 60vw"
                  style={{ width: "100%", height: "100%", objectFit: "cover" }}
                />
              </figure>
            ))}
            <div className="photo-grid__logo">
              <Image src={project.logo.src} alt={project.logo.alt} width={460} height={460} sizes="200px" style={{ width: "100%", height: "auto" }} />
            </div>
          </div>
        ) : null}
      </div>
    </article>
  );
}
