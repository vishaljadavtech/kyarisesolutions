"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { testimonials } from "@/data/content";
import SectionHeading from "@/components/ui/SectionHeading";

// Client quotes from the existing website, shown one at a time. Only the
// verified testimonials are included.
export default function Testimonials() {
  const [index, setIndex] = useState(0);
  const total = testimonials.length;
  const go = (next) => setIndex((next + total) % total);

  return (
    <section className="section section--alt" id="testimonials" aria-labelledby="testimonials-title">
      <div className="container">
        <SectionHeading id="testimonials-title" eyebrow="Client feedback" title="In their words." />

        <div className="quotes" aria-live="polite">
          {testimonials.map((item, i) => (
            <figure
              key={item.name}
              className={`quote${i === index ? " is-active" : ""}`}
              aria-hidden={i === index ? undefined : true}
            >
              <span className="quote__mark" aria-hidden="true">
                &ldquo;
              </span>
              <blockquote>
                <p className="quote__text">{item.quote}</p>
              </blockquote>
              <figcaption className="quote__by">
                <strong>{item.name}</strong>
                <span>{item.service}</span>
              </figcaption>
            </figure>
          ))}
        </div>

        <div className="quotes__nav">
          <button type="button" onClick={() => go(index - 1)} aria-label="Previous testimonial">
            <ChevronLeft aria-hidden="true" />
          </button>
          <button type="button" onClick={() => go(index + 1)} aria-label="Next testimonial">
            <ChevronRight aria-hidden="true" />
          </button>
          <span className="quotes__count" aria-hidden="true">
            {String(index + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
          </span>
          <div className="quotes__dots">
            {testimonials.map((item, i) => (
              <button
                key={item.name}
                type="button"
                onClick={() => setIndex(i)}
                aria-label={`Show testimonial from ${item.name}`}
                aria-current={i === index ? "true" : undefined}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
