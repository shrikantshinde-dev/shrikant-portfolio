"use client";

import Link from "next/link";
import { useState } from "react";
import { MarkdownView } from "@/components/MarkdownView";
import { EditIconButton, EditToolbar } from "@/components/edit/EditControls";
import { AboutEditor } from "@/components/edit/editors";
import { Arrow } from "@/components/site/Arrow";
import { InView } from "@/components/site/InView";
import { PageHeader } from "@/components/site/PageHeader";
import { Reveal } from "@/components/site/Reveal";
import { dateRange, initials, isCurrent, isEducation } from "@/lib/experience";
import { mediaUrl } from "@/lib/media";
import type { DesktopBundle } from "@/lib/types";

export function AboutPage({ bundle, showHeader = true }: { bundle: DesktopBundle; showHeader?: boolean }) {
  const { settings, experience } = bundle;
  const photo = mediaUrl(settings.photo_path);
  const [editing, setEditing] = useState(false);
  const current = experience.find((item) => !isEducation(item) && isCurrent(item));
  const education = experience.find(isEducation);

  const facts = [
    ["Role", settings.role_line || "Software Developer"],
    current ? ["Currently", `${current.org} · since ${current.start_label}`] : null,
    settings.location ? ["Based in", settings.location] : null,
    education ? ["Studied", `${education.role_title} · ${dateRange(education)}`] : null,
  ].filter((row): row is string[] => Boolean(row));

  return (
    <Reveal>
      <section className="page about">
        <EditToolbar title="About">
          <EditIconButton label="Edit about" kind="edit" onClick={() => setEditing(true)} />
        </EditToolbar>

        {showHeader ? <PageHeader index="01" kicker="About me" title="The engineer behind" accent="the systems" /> : null}

        <div className="about-grid">
          <aside className="id-card">
            <div className="id-photo">
              <span className="id-ring" aria-hidden="true" />
              {photo ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={photo} alt={settings.name} />
              ) : (
                <span className="id-initials" role="img" aria-label={settings.name}>
                  {initials(settings.name || "A R", "AR")}
                </span>
              )}
            </div>
            <div className="id-name">
              <strong>{settings.name}</strong>
              <span className="mono">ID · {initials(settings.name || "AR")}-{new Date().getFullYear()}</span>
            </div>
            <dl className="id-facts">
              {facts.map(([label, value]) => (
                <div key={label}>
                  <dt className="mono">{label}</dt>
                  <dd>{value}</dd>
                </div>
              ))}
            </dl>
            <Link className="btn" href="/contact">
              Say hello <Arrow />
            </Link>
          </aside>

          <div className="about-main">
            <InView className="story">
              <p className="page-kicker mono">
                <span className="page-index">LOG</span>My story
              </p>
              <div className="story-body">
                <MarkdownView source={settings.about_md || settings.intro} />
              </div>
            </InView>

            {settings.interests.length > 0 ? (
              <InView className="interests">
                <p className="page-kicker mono">
                  <span className="page-index">OFF-DUTY</span>Interests
                </p>
                <div className="interest-grid">
                  {settings.interests.map((interest, index) => (
                    <span key={interest} className="interest">
                      <span className="mono">{String(index + 1).padStart(2, "0")}</span>
                      {interest}
                    </span>
                  ))}
                </div>
              </InView>
            ) : null}
          </div>
        </div>

        <AboutEditor open={editing} onClose={() => setEditing(false)} settings={settings} />
      </section>
    </Reveal>
  );
}
