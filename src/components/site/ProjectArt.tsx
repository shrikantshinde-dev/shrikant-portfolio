/**
 * Cover image when one exists; otherwise a generated "route map" so cards never look empty.
 * The pattern is deterministic from the title, so it is stable between renders.
 */
function hash(text: string) {
  let h = 0;
  for (let i = 0; i < text.length; i += 1) h = (h * 31 + text.charCodeAt(i)) >>> 0;
  return h;
}

export function ProjectArt({ title, cover, seed = 0 }: { title: string; cover?: string; seed?: number }) {
  if (cover) {
    return (
      <div className="art">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={cover} alt="" loading="lazy" />
      </div>
    );
  }

  const h = (hash(title) + seed * 7919) >>> 0;
  const points = Array.from({ length: 5 }, (_, i) => ({
    x: 12 + i * 19 + ((h >>> (i * 3)) % 9),
    y: 20 + ((h >>> (i * 5)) % 60),
  }));
  const path = points.map((p, i) => `${i ? "L" : "M"}${p.x} ${p.y}`).join(" ");

  return (
    <div className="art art-generated" data-tone={h % 3}>
      {/* Stretched to fit any card; zero-length round-capped strokes keep the stops circular. */}
      <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
        <path d={path} className="art-route" />
        {points.map((p, i) => (
          <path
            key={i}
            d={`M${p.x} ${p.y}h0`}
            className={i === points.length - 1 ? "art-end" : "art-node"}
          />
        ))}
      </svg>
      <span className="art-letter">{title.slice(0, 1)}</span>
    </div>
  );
}
