"use client";

import { useState } from "react";
import { EditIconButton, EditToolbar } from "@/components/edit/EditControls";
import { ResumeEditor } from "@/components/edit/editors";
import { Arrow } from "@/components/site/Arrow";
import { PageHeader } from "@/components/site/PageHeader";
import { Reveal } from "@/components/site/Reveal";
import { mediaUrl } from "@/lib/media";

export function ResumeView({ resumePath }: { resumePath: string }) {
  const file = mediaUrl(resumePath);
  const [editing, setEditing] = useState(false);

  return (
    <Reveal>
      <section className="page resume">
        <EditToolbar title="Resume">
          <EditIconButton label="Edit resume" kind="edit" onClick={() => setEditing(true)} />
        </EditToolbar>

        <PageHeader index="06" kicker="Resume" title="The one-page" accent="manifest" lead="A short PDF overview of my experience and skills.">
          {file ? (
            <div className="hero-actions">
              <a className="btn" href={file} target="_blank" rel="noreferrer">
                Open PDF <Arrow />
              </a>
              <a className="btn-ghost" href={file} download>
                Download
              </a>
            </div>
          ) : null}
        </PageHeader>

        {file ? (
          <div className="doc-frame">
            <div className="doc-bar mono">
              <span className="doc-dots" aria-hidden="true">
                <i />
                <i />
                <i />
              </span>
              <span>resume.pdf</span>
            </div>
            <iframe title="Resume PDF" src={file} className="resume-frame" />
          </div>
        ) : (
          <p className="muted empty">No resume uploaded yet. Sign in and use Edit to add a PDF.</p>
        )}
      </section>

      <ResumeEditor open={editing} onClose={() => setEditing(false)} path={resumePath} />
    </Reveal>
  );
}
