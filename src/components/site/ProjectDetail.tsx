"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { MarkdownView } from "@/components/MarkdownView";
import { EditIconButton, EditToolbar } from "@/components/edit/EditControls";
import { ProjectEditor } from "@/components/edit/editors";
import { Arrow } from "@/components/site/Arrow";
import { ProjectArt } from "@/components/site/ProjectArt";
import { Reveal } from "@/components/site/Reveal";
import { TechLogo } from "@/components/site/TechLogo";
import { mediaUrl } from "@/lib/media";
import type { Project } from "@/lib/types";

export function ProjectDetail({ project }: { project: Project }) {
  const router = useRouter();
  const [editing, setEditing] = useState(false);
  const cover = mediaUrl(project.cover_path);

  const spec = [
    ["Category", project.category],
    ["Year", project.year],
    ["Role", project.role],
  ].filter(([, value]) => Boolean(value));

  return (
    <Reveal>
      <article className="page detail">
        <EditToolbar title="Project">
          <EditIconButton label="Edit project" kind="edit" onClick={() => setEditing(true)} />
        </EditToolbar>

        <Link className="back-link mono" href="/projects">
          ← All projects
        </Link>

        <header className="page-head">
          <p className="page-kicker mono">
            <span className="page-index">CASE</span>
            {[project.category, project.year].filter(Boolean).join(" · ") || "Project"}
          </p>
          <h1 className="page-title">{project.title}</h1>
          <p className="page-lead">{project.summary}</p>
        </header>

        <div className="detail-cover">
          <ProjectArt title={project.title} cover={cover} />
        </div>

        <div className="detail-grid">
          <div className="detail-body">
            {project.body_md.trim() ? <MarkdownView source={project.body_md} /> : <p className="muted">Write-up coming soon.</p>}
            {project.gallery.length > 0 ? (
              <div className="gallery">
                {project.gallery.map((path) => (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img key={path} src={mediaUrl(path)} alt="" loading="lazy" />
                ))}
              </div>
            ) : null}
          </div>

          <aside className="spec">
            <p className="spec-title mono">Spec sheet</p>
            <dl>
              {spec.map(([label, value]) => (
                <div key={label}>
                  <dt className="mono">{label}</dt>
                  <dd>{value}</dd>
                </div>
              ))}
            </dl>
            {project.stack.length > 0 ? (
              <>
                <p className="spec-title mono">Stack</p>
                <div className="tech-row">
                  {project.stack.map((item) => (
                    <TechLogo key={item} label={item} withName />
                  ))}
                </div>
              </>
            ) : null}
            <div className="spec-actions">
              {project.live_url ? (
                <a className="btn" href={project.live_url} target="_blank" rel="noreferrer">
                  Live demo <Arrow />
                </a>
              ) : null}
              {project.github_url ? (
                <a className="btn-ghost" href={project.github_url} target="_blank" rel="noreferrer">
                  Source on GitHub
                </a>
              ) : null}
            </div>
          </aside>
        </div>
      </article>

      <ProjectEditor
        open={editing}
        onClose={() => {
          setEditing(false);
          router.refresh();
        }}
        initial={project}
      />
    </Reveal>
  );
}
