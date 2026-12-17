"use client";

import Image from "next/image";

// Full-width photograph used as a visual break between sections. It is shown
// at its natural framing with no scroll scaling, so it stays sharp.
export default function PhotoBand({ src, alt, width, height, position = "50% 50%" }) {
  return (
    <figure className="photo-band">
      <div className="photo-band__frame">
        <div className="photo-band__img">
          <Image
            quality={92}
            src={src}
            alt={alt}
            width={width}
            height={height}
            sizes="100vw"
            quality={95}
            style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: position }}
          />
        </div>
      </div>
    </figure>
  );
}
