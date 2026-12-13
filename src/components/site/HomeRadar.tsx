"use client";

import { TechIcon } from "@/components/site/TechIcon";
import { HOME_ORBIT_TECH } from "@/lib/tech";
import { initials } from "@/lib/experience";

/** Fixed blip positions (polar → %) so server and client render the same markup. */
const BLIPS = [
  { angle: -70, radius: 43 },
  { angle: -10, radius: 38 },
  { angle: 50, radius: 44 },
  { angle: 110, radius: 38 },
  { angle: 170, radius: 44 },
  { angle: 230, radius: 38 },
];

function place(angle: number, radius: number) {
  const rad = (angle * Math.PI) / 180;
  return { left: `${50 + Math.cos(rad) * radius}%`, top: `${50 + Math.sin(rad) * radius}%` };
}

export function HomeRadar({ photoUrl, name }: { photoUrl: string; name: string }) {
  return (
    <div className="radar" aria-label="Profile radar with technologies I use">
      <div className="radar-disc" aria-hidden="true">
        <span className="radar-ring r1" />
        <span className="radar-ring r2" />
        <span className="radar-ring r3" />
        <span className="radar-cross" />
        <span className="radar-sweep" />
      </div>

      <div className="radar-core">
        {photoUrl ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={photoUrl} alt={name} />
        ) : (
          <span className="radar-initials">{initials(name || "S S", "SS")}</span>
        )}
      </div>

      {HOME_ORBIT_TECH.map((label, index) => {
        const blip = BLIPS[index % BLIPS.length];
        return (
          <span
            key={label}
            className="radar-blip"
            style={{ ...place(blip.angle, blip.radius), animationDelay: `${index * 0.55}s` }}
            tabIndex={0}
          >
            <TechIcon label={label} size={20} />
            <span className="radar-tip mono">{label}</span>
          </span>
        );
      })}

      <span className="radar-label radar-label-tl mono">LAT 18.52° N</span>
      <span className="radar-label radar-label-br mono">LNG 73.85° E</span>
    </div>
  );
}
