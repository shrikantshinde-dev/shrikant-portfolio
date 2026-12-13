"use client";

import { useState } from "react";
import { EditIconButton, EditToolbar } from "@/components/edit/EditControls";
import { ExperienceEditor } from "@/components/edit/editors";
import { DomainGrid } from "@/components/site/DomainGrid";
import { InView } from "@/components/site/InView";
import { PageHeader } from "@/components/site/PageHeader";
import { TechLogo } from "@/components/site/TechLogo";
import { bullets, dateRange, initials, isCurrent, isEducation, techFor } from "@/lib/experience";
import type { Domain, ExperienceItem } from "@/lib/types";

export function ExperienceTimeline({
  items,
  domains = [],
  showHeader = true,
}: {
  items: ExperienceItem[];
  domains?: Domain[];
  showHeader?: boolean;
}) {
  const work = items.filter((item) => !isEducation(item));
  const education = items.filter((item) => isEducation(item));
  const [editing, setEditing] = useState<ExperienceItem | null | undefined>(undefined);

  return (
    <div className="page">
      <EditToolbar title="Experience">
        <EditIconButton label="Add experience" kind="add" onClick={() => setEditing(null)} />
      </EditToolbar>

      {showHeader ? (
        <PageHeader
          index="03"
          kicker="Experience"
          title="Work"
          accent="experience"
          lead="Roles and the systems I shipped along the way."
        />
      ) : null}

      {work.length > 0 ? (
        <ol className="timeline">
          {work.map((item, index) => (
            <WorkCard key={item.id} item={item} index={index} total={work.length} onEdit={() => setEditing(item)} />
          ))}
        </ol>
      ) : null}

      {domains.length > 0 ? (
        <section className="exp-fields">
          <p className="page-kicker mono">
            <span className="page-index">FIELDS</span>Fields of experience
          </p>
          <DomainGrid domains={domains} />
        </section>
      ) : null}

      {education.length > 0 ? (
        <section className="edu">
          <p className="page-kicker mono">
            <span className="page-index">ORIGIN</span>Education
          </p>
          <div className="edu-grid">
            {education.map((item) => (
              <EducationCard key={item.id} item={item} onEdit={() => setEditing(item)} />
            ))}
          </div>
        </section>
      ) : null}

      {items.length === 0 ? <p className="muted empty">No published experience yet.</p> : null}

      <ExperienceEditor
        open={editing !== undefined}
        onClose={() => setEditing(undefined)}
        initial={editing === undefined ? null : editing}
      />
    </div>
  );
}

function WorkCard({
  item,
  index,
  total,
  onEdit,
}: {
  item: ExperienceItem;
  index: number;
  total: number;
  onEdit: () => void;
}) {
  const current = isCurrent(item);
  const tech = techFor(item);
  const points = bullets(item.summary);

  return (
    <InView as="li" className="tl-item" delay={index * 80}>
      <div className="tl-rail" aria-hidden="true">
        <span className="tl-dot" data-live={current} />
        {index < total - 1 ? <span className="tl-line" /> : null}
      </div>
      <article className="tl-card exp-work-card" data-current={current}>
        <div className="inline-edit-card-actions">
          <EditIconButton label="Edit experience" kind="edit" onClick={onEdit} />
        </div>
        <header className="tl-head">
          <span className="tl-badge mono" aria-hidden="true">
            {initials(item.org || item.role_title)}
          </span>
          <div className="tl-title">
            <h2>{item.role_title}</h2>
            {item.org ? <p className="tl-org">{item.org}</p> : null}
          </div>
          <div className="tl-meta">
            <span className="tl-date mono">{dateRange(item)}</span>
            {current ? (
              <span className="live-chip mono">
                <i className="pulse" /> Current
              </span>
            ) : null}
          </div>
        </header>

        {points.length > 0 ? (
          <ul className="tl-points">
            {points.map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ul>
        ) : null}

        {tech.length > 0 ? (
          <div className="tech-row">
            {tech.map((label) => (
              <TechLogo key={label} label={label} withName />
            ))}
          </div>
        ) : null}
      </article>
    </InView>
  );
}

function EducationCard({ item, onEdit }: { item: ExperienceItem; onEdit: () => void }) {
  const notes = bullets(item.summary);

  return (
    <InView as="article" className="edu-card exp-edu-card">
      <div className="inline-edit-card-actions">
        <EditIconButton label="Edit education" kind="edit" onClick={onEdit} />
      </div>
      <span className="edu-icon" aria-hidden="true">
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
          <path d="m2 9 10-5 10 5-10 5Z" />
          <path d="M6 11v5c3 2 9 2 12 0v-5" />
        </svg>
      </span>
      <div>
        <h3>{item.role_title}</h3>
        {item.org ? <p className="tl-org">{item.org}</p> : null}
        {notes.map((note) => (
          <p key={note} className="muted">
            {note}
          </p>
        ))}
      </div>
      <span className="tl-date mono">{dateRange(item)}</span>
    </InView>
  );
}
