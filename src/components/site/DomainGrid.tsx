"use client";

import { useState } from "react";
import { EditIconButton, EditToolbar } from "@/components/edit/EditControls";
import { DomainEditor } from "@/components/edit/editors";
import { InView } from "@/components/site/InView";
import type { Domain } from "@/lib/types";

type IconName = "route" | "onboard" | "calendar" | "compass";

function iconFor(title: string): IconName {
  const t = title.toLowerCase();
  if (/logistic|mile|supply|shipment|delivery|transport/.test(t)) return "route";
  if (/onboard|kyc|signup|sign-up|registration/.test(t)) return "onboard";
  if (/attendance|lms|learning|course|hr/.test(t)) return "calendar";
  return "compass";
}

/** Highlights that read like stages (first/middle/last mile) render as a connected route. */
function isStaged(highlights: string[]) {
  return highlights.length >= 2 && highlights.filter((h) => /mile|stage|step/i.test(h)).length >= 2;
}

export function DomainGrid({ domains, title = "Fields of experience" }: { domains: Domain[]; title?: string }) {
  const [editing, setEditing] = useState<Domain | null | undefined>(undefined);

  return (
    <>
      <EditToolbar title={title}>
        <EditIconButton label="Add field" kind="add" onClick={() => setEditing(null)} />
      </EditToolbar>

      <div className="domain-grid" data-count={Math.min(domains.length, 3)}>
        {domains.map((domain, index) => {
          const staged = isStaged(domain.highlights);
          return (
            <InView key={domain.id} className="domain-card" delay={index * 80}>
              <div className="inline-edit-card-actions">
                <EditIconButton label="Edit field" kind="edit" onClick={() => setEditing(domain)} />
              </div>
              <div className="domain-top">
                <span className="domain-icon" aria-hidden="true">
                  <DomainIcon name={iconFor(domain.title)} />
                </span>
                <span className="domain-index mono">F{String(index + 1).padStart(2, "0")}</span>
              </div>
              <h3>{domain.title}</h3>
              {domain.summary ? <p className="domain-summary">{domain.summary}</p> : null}
              {domain.highlights.length > 0 ? (
                staged ? (
                  <ol className="domain-stages">
                    {domain.highlights.map((item) => (
                      <li key={item}>
                        <span className="domain-stage-dot" aria-hidden="true" />
                        {item}
                      </li>
                    ))}
                  </ol>
                ) : (
                  <ul className="domain-points">
                    {domain.highlights.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                )
              ) : null}
            </InView>
          );
        })}
      </div>

      <DomainEditor
        open={editing !== undefined}
        onClose={() => setEditing(undefined)}
        initial={editing === undefined ? null : editing}
      />
    </>
  );
}

function DomainIcon({ name }: { name: IconName }) {
  const common = {
    width: 22,
    height: 22,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.7,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
  };
  if (name === "route") {
    return (
      <svg {...common}>
        <path d="M3 7h11v9H3z" />
        <path d="M14 10h4l3 3v3h-7" />
        <circle cx="7" cy="17.5" r="1.8" />
        <circle cx="17" cy="17.5" r="1.8" />
      </svg>
    );
  }
  if (name === "onboard") {
    return (
      <svg {...common}>
        <circle cx="9" cy="8" r="3.2" />
        <path d="M3 19c.9-3.2 3.3-5 6-5s5.1 1.8 6 5" />
        <path d="M18 8v6M15 11h6" />
      </svg>
    );
  }
  if (name === "calendar") {
    return (
      <svg {...common}>
        <rect x="3.5" y="5" width="17" height="15" rx="2" />
        <path d="M3.5 10h17M8 3v4M16 3v4" />
        <path d="m9 15 2 2 4-4" />
      </svg>
    );
  }
  return (
    <svg {...common}>
      <circle cx="12" cy="12" r="9" />
      <path d="m15.5 8.5-2 5-5 2 2-5z" />
    </svg>
  );
}
