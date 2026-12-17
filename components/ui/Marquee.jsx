// Endless text strip. The words are rendered twice so the loop is seamless.
// Motion stops for reduced-motion visitors (see globals.css).
export default function Marquee({ items, reverse = false, className = "" }) {
  const row = (
    <ul className="marquee__row">
      {items.map((item) => (
        <li key={item}>
          {item}
          <span aria-hidden="true">&#10038;</span>
        </li>
      ))}
    </ul>
  );

  return (
    <div className={`marquee ${reverse ? "marquee--reverse" : ""} ${className}`} aria-hidden="true">
      <div className="marquee__track">
        {row}
        {row}
      </div>
    </div>
  );
}
