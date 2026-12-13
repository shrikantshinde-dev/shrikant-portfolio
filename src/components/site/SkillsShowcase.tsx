"use client";

import Link from "next/link";
import { useState } from "react";
import { EditIconButton, EditToolbar } from "@/components/edit/EditControls";
import { SkillEditor } from "@/components/edit/editors";
import { InView } from "@/components/site/InView";
import { PageHeader } from "@/components/site/PageHeader";
import { TechIcon } from "@/components/site/TechIcon";
import { resolveTech, SKILL_GROUPS } from "@/lib/tech";
import type { Project, Skill } from "@/lib/types";

export function SkillsShowcase({
  skills,
  projects,
  showHeader = true,
}: {
  skills: Skill[];
  projects: Project[];
  showHeader?: boolean;
}) {
  const byName = new Map(skills.map((skill) => [skill.name.toLowerCase(), skill]));
  const [editing, setEditing] = useState<Skill | null | undefined>(undefined);

  return (
    <div className="page">
      <EditToolbar title="Skills">
        <EditIconButton label="Add skill" kind="add" onClick={() => setEditing(null)} />
      </EditToolbar>

      {showHeader ? (
        <PageHeader
          index="04"
          kicker="Skills"
          title="Technologies I"
          accent="work with"
          lead="Grouped by craft. No percentage bars. Linked to projects when relevant."
        />
      ) : null}

      {skills.length > 0 ? (
        <section className="capabilities">
          <p className="page-kicker mono">
            <span className="page-index">CORE</span>Capabilities
          </p>
          <div className="cap-grid">
            {skills.map((skill, index) => (
              <InView key={skill.id} className="cap-card skills-tile" delay={index * 70}>
                <div className="inline-edit-card-actions">
                  <EditIconButton label="Edit skill" kind="edit" onClick={() => setEditing(skill)} />
                </div>
                <span className="cap-index mono">{String(index + 1).padStart(2, "0")}</span>
                <h3>{skill.name}</h3>
                {skill.usage ? <p className="muted">{skill.usage}</p> : null}
                <ProjectLinks slugs={skill.project_slugs} projects={projects} />
              </InView>
            ))}
          </div>
        </section>
      ) : null}

      <div className="bento">
        {SKILL_GROUPS.map((group, index) => (
          <InView key={group.title} className="bento-cell" delay={(index % 4) * 60}>
            <div className="bento-head">
              <h2>{group.title}</h2>
              <span className="mono">{String(group.items.length).padStart(2, "0")}</span>
            </div>
            <div className="bento-items">
              {group.items.map((item) => {
                const skill = byName.get(item.toLowerCase());
                const tech = resolveTech(item);
                return (
                  <div key={item} className="tool skills-tile">
                    {skill ? (
                      <div className="inline-edit-card-actions">
                        <EditIconButton label="Edit skill" kind="edit" onClick={() => setEditing(skill)} />
                      </div>
                    ) : null}
                    <span className="tool-logo">
                      <TechIcon label={item} size={22} />
                    </span>
                    <span className="tool-name">{tech.name}</span>
                    {skill?.usage ? <span className="tool-usage muted">{skill.usage}</span> : null}
                    {skill ? <ProjectLinks slugs={skill.project_slugs} projects={projects} /> : null}
                  </div>
                );
              })}
            </div>
          </InView>
        ))}
      </div>

      <SkillEditor
        open={editing !== undefined}
        onClose={() => setEditing(undefined)}
        initial={editing === undefined ? null : editing}
      />
    </div>
  );
}

function ProjectLinks({ slugs, projects }: { slugs: string[]; projects: Project[] }) {
  const linked = slugs
    .map((slug) => projects.find((entry) => entry.slug === slug))
    .filter((project): project is Project => Boolean(project));
  if (linked.length === 0) return null;
  return (
    <div className="chip-row">
      {linked.map((project) => (
        <Link key={project.slug} href={`/projects/${project.slug}`} className="chip">
          {project.title} ↗
        </Link>
      ))}
    </div>
  );
}
