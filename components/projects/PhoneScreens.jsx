"use client";

import { useEffect, useState } from "react";
import Image from "next/image";

// Smartphone frame that cycles through real app screenshots. The cycle pauses
// for reduced-motion visitors, who see the first screen only.
export default function PhoneScreens({ screens, label }) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;
    const id = window.setInterval(() => setIndex((i) => (i + 1) % screens.length), 3200);
    return () => window.clearInterval(id);
  }, [screens.length]);

  return (
    <div>
      <div className="phone" role="img" aria-label={`${label} app screens`}>
        <div className="phone__notch" aria-hidden="true" />
        <div className="phone__screen">
          {screens.map((screen, i) => (
            <Image
              quality={92}
              key={screen.src}
              src={screen.src}
              alt={screen.alt}
              fill
              sizes="300px"
              className={i === index ? "is-current" : ""}
              style={{ objectFit: "cover", objectPosition: "top", transition: "opacity 0.9s var(--ease-out)" }}
              aria-hidden={i === index ? undefined : true}
            />
          ))}
        </div>
      </div>
      <div className="phone__dots" aria-hidden="true">
        {screens.map((screen, i) => (
          <span key={screen.src} className={i === index ? "is-current" : ""} />
        ))}
      </div>
    </div>
  );
}
