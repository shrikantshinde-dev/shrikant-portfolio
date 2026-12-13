"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { EditIconButton, EditToolbar } from "@/components/edit/EditControls";
import { ProjectEditor } from "@/components/edit/editors";
import { Arrow } from "@/components/site/Arrow";
import { InView } from "@/components/site/InView";
import { ProjectArt } from "@/components/site/ProjectArt";
import { TechLogo } from "@/components/site/TechLogo";
import { mediaUrl } from "@/lib/media";
import type { Project } from "@/lib/types";

export function ProjectShowcase({ projects }: { projects: Project[] }) {
  const categories = useMemo(() => {
    const set = new Set(projects.map((project) => project.category).filter(Boolean));
    return ["All", ...Array.from(set)];
  }, [projects]);
  const [category, setCategory] = useState("All");
  const [editing, setEditing] = useState<Project | null | undefined>(undefined);
  const visible =
    category === "All" ? projects : projects.filter((project) => project.category === category);

  return (
    <div>
      <EditToolbar title="Projects">
        <EditIconButton label="Add project" kind="add" onClick={() => setEditing(null)} />
      </EditToolbar>

      {categories.length > 2 ? (
        <div className="segmented" role="tablist" aria-label="Filter projects">
          {categories.map((item) => (
            <button
              key={item}
              type="button"
              role="tab"
              aria-selected={item === category}
              data-active={item === category}
              onClick={() => setCategory(item)}
            >
              {item}
              <span className="segmented-count mono">
                {item === "All" ? projects.length : projects.filter((p) => p.category === item).length}
              </span>
            </button>
          ))}
        </div>
      ) : null}

      <div className="project-grid">
        {visible.length === 0 ? <p className="muted empty">No published projects in this filter.</p> : null}
        {visible.map((project, index) => (
          <InView key={project.id} delay={(index % 3) * 80} className="project-card-wrap">
            <div className="inline-edit-card-actions">
              <EditIconButton label="Edit project" kind="edit" onClick={() => setEditing(project)} />
            </div>
            <Link href={`/projects/${project.slug}`} className="work-card work-card-lg">
              <ProjectArt title={project.title} cover={mediaUrl(project.cover_path)} seed={index} />
              <div className="work-card-body">
                <p className="work-meta mono">
                  <span>{String(index + 1).padStart(2, "0")}</span>
                  {[project.category || "Work", project.year].filter(Boolean).join(" · ")}
                </p>
                <h2>{project.title}</h2>
                <p className="muted">{project.summary}</p>
                {project.stack.length > 0 ? (
                  <div className="tech-row">
                    {project.stack.map((item) => (
                      <TechLogo key={item} label={item} withName />
                    ))}
                  </div>
                ) : null}
                <span className="link-arrow">
                  View case study <Arrow />
                </span>
              </div>
            </Link>
          </InView>
        ))}
      </div>

      <ProjectEditor
        open={editing !== undefined}
        onClose={() => setEditing(undefined)}
        initial={editing === undefined ? null : editing}
      />
    </div>
  );
}
