"use client";

import Link from "next/link";
import { useState } from "react";
import { MarkdownView } from "@/components/MarkdownView";
import { EditIconButton, EditToolbar } from "@/components/edit/EditControls";
import { ProjectEditor } from "@/components/edit/editors";
import { Arrow } from "@/components/site/Arrow";
import { InView } from "@/components/site/InView";
import { ProjectArt } from "@/components/site/ProjectArt";
import { GithubIcon } from "@/components/site/ProfileLinks";
import { TechLogo } from "@/components/site/TechLogo";
import { mediaUrl } from "@/lib/media";
import type { Project } from "@/lib/types";

/** Every project in full: cover, write-up, stack and links. Used on Home. */
export function ProjectDossier({ projects }: { projects: Project[] }) {
  const [editing, setEditing] = useState<Project | null | undefined>(undefined);

  return (
    <>
      <EditToolbar title="Projects">
        <EditIconButton label="Add project" kind="add" onClick={() => setEditing(null)} />
      </EditToolbar>

      <div className="dossier">
        {projects.length === 0 ? <p className="muted empty">No published projects yet.</p> : null}
        {projects.map((project, index) => (
          <InView key={project.id} as="article" className="dossier-item project-card-wrap" delay={60}>
            <div className="inline-edit-card-actions">
              <EditIconButton label="Edit project" kind="edit" onClick={() => setEditing(project)} />
            </div>

            <div className="dossier-media">
              <ProjectArt title={project.title} cover={mediaUrl(project.cover_path)} seed={index} />
              <dl className="dossier-meta">
                {[
                  ["Category", project.category],
                  ["Year", project.year],
                  ["Role", project.role],
                ]
                  .filter(([, value]) => Boolean(value))
                  .map(([label, value]) => (
                    <div key={label}>
                      <dt className="mono">{label}</dt>
                      <dd>{value}</dd>
                    </div>
                  ))}
              </dl>
            </div>

            <div className="dossier-body">
              <p className="work-meta mono">
                <span>{String(index + 1).padStart(2, "0")}</span>
                {[project.category, project.year].filter(Boolean).join(" · ") || "Project"}
              </p>
              <h3>{project.title}</h3>
              <p className="dossier-summary">{project.summary}</p>
              {project.body_md.trim() ? (
                <div className="dossier-md">
                  <MarkdownView source={project.body_md} />
                </div>
              ) : null}
              {project.stack.length > 0 ? (
                <div className="tech-row">
                  {project.stack.map((item) => (
                    <TechLogo key={item} label={item} withName />
                  ))}
                </div>
              ) : null}
              <div className="dossier-actions">
                {project.github_url ? (
                  <a className="btn-ghost" href={project.github_url} target="_blank" rel="noreferrer">
                    <GithubIcon size={16} /> Source code
                  </a>
                ) : null}
                {project.live_url ? (
                  <a className="btn-ghost" href={project.live_url} target="_blank" rel="noreferrer">
                    Live demo ↗
                  </a>
                ) : null}
                <Link className="link-arrow" href={`/projects/${project.slug}`}>
                  Open case study <Arrow />
                </Link>
              </div>
            </div>
          </InView>
        ))}
      </div>

      <ProjectEditor
        open={editing !== undefined}
        onClose={() => setEditing(undefined)}
        initial={editing === undefined ? null : editing}
      />
    </>
  );
}
