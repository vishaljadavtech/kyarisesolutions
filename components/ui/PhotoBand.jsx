"use client";

import { useRef } from "react";
import Image from "next/image";
import { useGsap, gsap } from "@/hooks/useGsap";

// Full-width photograph with a slow parallax drift. Used as a visual break between sections.
export default function PhotoBand({ src, alt, width, height, position = "50% 50%" }) {
  const scope = useRef(null);

  useGsap(scope, ({ reduced, desktop, scope: root }) => {
    if (reduced || !desktop) return;
    gsap.fromTo(
      root.querySelector("[data-band-img]"),
      { yPercent: -8 },
      {
        yPercent: 8,
        ease: "none",
        scrollTrigger: { trigger: root, start: "top bottom", end: "bottom top", scrub: 0.8 },
      }
    );
  }, []);

  return (
    <figure className="photo-band" ref={scope}>
      <div className="photo-band__frame">
        <div className="photo-band__img" data-band-img>
          <Image
            src={src}
            alt={alt}
            width={width}
            height={height}
            sizes="100vw"
            style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: position }}
          />
        </div>
      </div>
    </figure>
  );
}
