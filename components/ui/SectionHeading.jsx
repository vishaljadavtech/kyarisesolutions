"use client";

import { useSplitReveal } from "@/components/ui/SplitLines";
import { useRef } from "react";

// Shared heading for sections: eyebrow, split-line title and optional lead text.
export default function SectionHeading({ eyebrow, title, lead, id, className = "" }) {
  const ref = useRef(null);
  useSplitReveal(ref);

  return (
    <header className={`section-head ${className}`} ref={ref}>
      {eyebrow ? <p className="eyebrow">{eyebrow}</p> : null}
      <h2 id={id} data-split>
        {title}
      </h2>
      {lead ? <p className="lead">{lead}</p> : null}
    </header>
  );
}
