"use client";

import { useSplitReveal } from "@/components/ui/SplitLines";
import { useRef } from "react";

// Shared heading for sections: eyebrow, split-line title and optional lead text.
export default function SectionHeading({ eyebrow, title, lead, id, className = "", level: Tag = "h2" }) {
  const ref = useRef(null);
  useSplitReveal(ref);

  return (
    <header className={`section-head ${className}`} ref={ref}>
      {eyebrow ? <p className="eyebrow">{eyebrow}</p> : null}
      <Tag id={id} data-split>
        {title}
      </Tag>
      {lead ? <p className="lead">{lead}</p> : null}
    </header>
  );
}
