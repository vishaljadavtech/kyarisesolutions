"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { gsap } from "@/hooks/useGsap";

// Earlier client work. On fine pointers, hovering a row shows its screenshot
// in a floating preview that follows the cursor. Touch screens show the image
// inline under each row instead.
export default function ArchiveList({ projects }) {
  const [active, setActive] = useState(null);
  const preview = useRef(null);
  const quickX = useRef(null);
  const quickY = useRef(null);

  useEffect(() => {
    const el = preview.current;
    if (!el) return undefined;
    quickX.current = gsap.quickTo(el, "x", { duration: 0.6, ease: "power3" });
    quickY.current = gsap.quickTo(el, "y", { duration: 0.6, ease: "power3" });

    const move = (event) => {
      quickX.current(event.clientX + 24);
      quickY.current(event.clientY);
    };
    window.addEventListener("pointermove", move, { passive: true });
    return () => window.removeEventListener("pointermove", move);
  }, []);

  const current = active !== null ? projects[active] : null;

  return (
    <>
      <ul className="archive">
        {projects.map((project, index) => (
          <li
            key={project.name}
            className="archive__item"
            onPointerEnter={(event) => {
              if (event.pointerType === "mouse") setActive(index);
            }}
            onPointerLeave={() => setActive(null)}
          >
            <span className="archive__meta">{project.category}</span>
            <h3>{project.name}</h3>
            <p>{project.summary}</p>
            <div className="archive__mobile-img">
              <Image
                quality={92}
                src={project.image}
                alt={`${project.name} website screenshot`}
                width={1280}
                height={800}
                sizes="100vw"
                loading="lazy"
                style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "top" }}
              />
            </div>
          </li>
        ))}
      </ul>

      <div
        className={`archive__preview${current ? " is-visible" : ""}`}
        ref={preview}
        aria-hidden="true"
      >
        {projects.map((project, index) => (
          <Image
            quality={92}
            key={project.image}
            src={project.image}
            alt=""
            width={1280}
            height={800}
            sizes="320px"
            loading="lazy"
            style={{
              position: "absolute",
              inset: 0,
              width: "100%",
              height: "100%",
              objectFit: "cover",
              objectPosition: "top",
              opacity: active === index ? 1 : 0,
              transition: "opacity 0.35s",
            }}
          />
        ))}
      </div>
    </>
  );
}
