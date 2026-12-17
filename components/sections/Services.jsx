"use client";

import { useRef } from "react";
import SectionHeading from "@/components/ui/SectionHeading";
import ServiceVisual from "@/components/ui/ServiceVisual";
import Image from "next/image";
import TransitionLink from "@/components/ui/TransitionLink";
import { services, moreServices } from "@/data/services";
import { useGsap, gsap } from "@/hooks/useGsap";

// On desktop the services scroll sideways while the section is pinned.
// On smaller screens they stack vertically.
export default function Services({ headingLevel = "h2" } = {}) {
  const scope = useRef(null);
  const track = useRef(null);

  useGsap(scope, ({ desktop, scope: root }) => {
    const trackEl = track.current;
    if (!desktop || !trackEl) return;

    const distance = () => Math.max(0, trackEl.scrollWidth - window.innerWidth);

    gsap.to(trackEl, {
      x: () => -distance(),
      ease: "none",
      scrollTrigger: {
        trigger: root.querySelector(".services__pin"),
        pin: true,
        scrub: 0.8,
        start: "top top",
        end: () => `+=${distance()}`,
        invalidateOnRefresh: true,
      },
    });

  });

  return (
    <section className="section section--alt services" id="services" aria-labelledby="services-title" ref={scope}>
      <div className="container">
        <SectionHeading level={headingLevel}
          id="services-title"
          eyebrow="What we do"
          title="Four disciplines, one partner."
          lead="Each service is designed around the product it supports, so the website, the app, the interface and the content all work together."
        />
      </div>

      <div className="services__pin">
        <div className="services__track" ref={track}>
          {services.map((service) => (
            <article className="service" key={service.id} aria-labelledby={`service-${service.id}`}>
              <div className="service__head">
                <span className="service__num" data-service-num aria-hidden="true">
                  {service.number}
                </span>
                <h3 className="service__title" id={`service-${service.id}`}>
                  {service.title}
                </h3>
                <p>{service.description}</p>
                <ul className="service__points">
                  {service.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
                <ul className="service__tools" aria-label={`Tools used for ${service.title}`}>
                  {service.tools.map((tool) => (
                    <li key={tool}>{tool}</li>
                  ))}
                </ul>
              </div>
              <div className="service__media">
                {service.photo ? (
                  <Image
                    quality={92}
                    src={service.photo.src}
                    alt={service.photo.alt}
                    width={service.photo.width}
                    height={service.photo.height}
                    sizes="(min-width: 1024px) 45vw, 90vw"
                    className="service__photo"
                  />
                ) : (
                  <ServiceVisual kind={service.visual} />
                )}
              </div>
            </article>
          ))}
        </div>
      </div>

      <div className="container">
        <div className="services__more">
          <p className="eyebrow">Also available</p>
          <dl>
            {moreServices.map((item) => (
              <div key={item.title}>
                <dt>{item.title}</dt>
                <dd>{item.description}</dd>
              </div>
            ))}
          </dl>
          <div>
            <TransitionLink href="/contact" className="link-arrow">
              Tell us what you need
              <svg viewBox="0 0 16 16" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M3 13 L13 3 M5 3 H13 V11" />
              </svg>
            </TransitionLink>
          </div>
        </div>
      </div>
    </section>
  );
}
