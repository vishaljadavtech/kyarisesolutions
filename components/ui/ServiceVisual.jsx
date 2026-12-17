// Line-drawn wireframes that stand in for each service. They are drawn in code
// so they do not depend on stock photography or generated illustrations.
export default function ServiceVisual({ kind }) {
  const frame = { fill: "none", stroke: "currentColor", strokeWidth: 1.2, vectorEffect: "non-scaling-stroke" };
  const soft = { ...frame, opacity: 0.45 };
  const accent = { fill: "var(--accent)" };

  if (kind === "web") {
    return (
      <svg viewBox="0 0 640 400" role="img" aria-hidden="true" className="service-visual">
        <rect x="60" y="50" width="520" height="300" rx="4" {...frame} />
        <line x1="60" y1="90" x2="580" y2="90" {...frame} />
        <circle cx="82" cy="70" r="4" {...soft} />
        <circle cx="98" cy="70" r="4" {...soft} />
        <circle cx="114" cy="70" r="4" {...soft} />
        <rect x="100" y="120" width="200" height="22" {...frame} />
        <rect x="100" y="158" width="320" height="10" {...soft} />
        <rect x="100" y="178" width="280" height="10" {...soft} />
        <rect x="100" y="230" width="120" height="44" {...frame} />
        <rect x="236" y="230" width="120" height="44" {...frame} />
        <rect x="372" y="230" width="120" height="44" {...frame} />
        <path d="M430 120 L470 160 L430 200" {...frame} />
        <circle cx="520" cy="130" r="5" style={accent} />
      </svg>
    );
  }

  if (kind === "mobile") {
    return (
      <svg viewBox="0 0 640 400" role="img" aria-hidden="true" className="service-visual">
        <rect x="240" y="30" width="160" height="340" rx="26" {...frame} />
        <line x1="290" y1="48" x2="350" y2="48" {...soft} />
        <rect x="262" y="84" width="116" height="60" rx="4" {...frame} />
        <rect x="262" y="160" width="116" height="16" {...soft} />
        <rect x="262" y="186" width="90" height="16" {...soft} />
        <rect x="262" y="230" width="54" height="54" {...frame} />
        <rect x="324" y="230" width="54" height="54" {...frame} />
        <circle cx="320" cy="335" r="7" {...frame} />
        <path d="M120 120 C170 120 170 200 220 200" {...soft} />
        <path d="M520 150 C470 150 470 260 420 260" {...soft} />
        <circle cx="120" cy="120" r="5" style={accent} />
        <circle cx="520" cy="150" r="5" style={accent} />
      </svg>
    );
  }

  if (kind === "design") {
    return (
      <svg viewBox="0 0 640 400" role="img" aria-hidden="true" className="service-visual">
        {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
          <line key={`v${i}`} x1={80 + i * 70} y1="40" x2={80 + i * 70} y2="360" {...soft} strokeDasharray="2 5" />
        ))}
        {[0, 1, 2, 3, 4].map((i) => (
          <line key={`h${i}`} x1="40" y1={60 + i * 70} x2="600" y2={60 + i * 70} {...soft} strokeDasharray="2 5" />
        ))}
        <rect x="110" y="110" width="200" height="140" {...frame} />
        <rect x="340" y="110" width="190" height="60" {...frame} />
        <rect x="340" y="190" width="190" height="60" {...soft} />
        <circle cx="210" cy="180" r="30" {...frame} />
        <rect x="150" y="230" width="120" height="8" {...soft} />
        <rect x="150" y="250" width="80" height="8" {...soft} />
        <circle cx="430" cy="300" r="8" style={accent} />
        <path d="M340 300 L420 300" {...frame} />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 640 400" role="img" aria-hidden="true" className="service-visual">
      <rect x="60" y="60" width="520" height="200" rx="3" {...frame} />
      <path d="M270 120 L270 200 L340 160 Z" {...frame} />
      <line x1="60" y1="290" x2="580" y2="290" {...soft} />
      {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((i) => (
        <rect key={i} x={70 + i * 51} y={290} width="36" height={[18, 30, 12, 40, 22, 34, 14, 26, 38, 16][i]} {...soft} />
      ))}
      <rect x="70" y="330" width="130" height="10" {...frame} />
      <path d="M200 335 L560 335" {...soft} />
      <circle cx="420" cy="335" r="6" style={accent} />
    </svg>
  );
}
