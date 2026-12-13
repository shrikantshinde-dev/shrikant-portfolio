"use client";

import Link from "next/link";
import type { ReactNode } from "react";
import { useEffect, useRef, useState } from "react";
import { EditIconButton, EditToolbar } from "@/components/edit/EditControls";
import { SettingsEditor } from "@/components/edit/editors";
import { AboutPage } from "@/components/site/AboutPage";
import { Arrow } from "@/components/site/Arrow";
import { BlogList } from "@/components/site/BlogList";
import { ContactPage } from "@/components/site/ContactPage";
import { ExperienceTimeline } from "@/components/site/ExperienceTimeline";
import { HomeRadar } from "@/components/site/HomeRadar";
import { githubReposUrl, ProfileLinks } from "@/components/site/ProfileLinks";
import { ProjectDossier } from "@/components/site/ProjectDossier";
import { SkillsShowcase } from "@/components/site/SkillsShowcase";
import { isCurrent, isEducation } from "@/lib/experience";
import { mediaUrl } from "@/lib/media";
import { SKILL_GROUPS } from "@/lib/tech";
import type { DesktopBundle } from "@/lib/types";

function splitName(fullName: string) {
  const parts = fullName.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return { first: "Alex", last: "Rivera" };
  if (parts.length === 1) return { first: parts[0], last: "" };
  return { first: parts[0], last: parts.slice(1).join(" ") };
}

function useCountUp(target: number, run: boolean) {
  const [value, setValue] = useState(0);
  useEffect(() => {
    if (!run) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setValue(target);
      return;
    }
    const start = performance.now();
    let frame = 0;
    const tick = (now: number) => {
      const p = Math.min((now - start) / 1200, 1);
      setValue(Math.round(target * (1 - Math.pow(1 - p, 3))));
      if (p < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [target, run]);
  return value;
}

function Metric({ value, label, hint }: { value: number; label: string; hint: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [run, setRun] = useState(false);
  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const io = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setRun(true);
        io.disconnect();
      }
    });
    io.observe(node);
    return () => io.disconnect();
  }, []);
  const shown = useCountUp(value, run);
  return (
    <div className="metric" ref={ref}>
      <span className="metric-label mono">{label}</span>
      <strong>{String(shown).padStart(2, "0")}</strong>
      <span className="metric-hint">{hint}</span>
    </div>
  );
}

type Section = { id: string; label: string };

/** Sticky in-page index for the long Home page; highlights the section in view. */
function HomeIndex({ sections }: { sections: Section[] }) {
  const [active, setActive] = useState(sections[0]?.id ?? "");
  const navRef = useRef<HTMLElement>(null);

  // Keep the active pill visible when the bar scrolls sideways on phones.
  useEffect(() => {
    const nav = navRef.current;
    const link = nav?.querySelector<HTMLElement>(`a[href="#${active}"]`);
    if (!nav || !link) return;
    const target = link.offsetLeft - (nav.clientWidth - link.clientWidth) / 2;
    nav.scrollTo({ left: Math.max(0, target), behavior: "smooth" });
  }, [active]);

  useEffect(() => {
    const nodes = sections
      .map((section) => document.getElementById(section.id))
      .filter((node): node is HTMLElement => Boolean(node));
    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((entry) => entry.isIntersecting);
        if (visible.length > 0) setActive(visible[0].target.id);
      },
      { rootMargin: "-35% 0px -60% 0px" },
    );
    nodes.forEach((node) => io.observe(node));
    return () => io.disconnect();
  }, [sections]);

  return (
    <nav ref={navRef} className="home-index" aria-label="On this page">
      {sections.map((section, index) => (
        <a key={section.id} href={`#${section.id}`} data-active={active === section.id}>
          <span className="mono">{String(index + 1).padStart(2, "0")}</span>
          {section.label}
        </a>
      ))}
    </nav>
  );
}

function HomeSection({
  id,
  index,
  kicker,
  title,
  accent,
  lead,
  aside,
  children,
}: {
  id: string;
  index: string;
  kicker: string;
  title: string;
  accent: string;
  lead?: string;
  aside?: ReactNode;
  children: ReactNode;
}) {
  return (
    <section id={id} className="home-block home-section">
      <div className="block-head">
        <div>
          <p className="page-kicker mono">
            <span className="page-index">{index}</span>
            {kicker}
          </p>
          <h2 className="block-title">
            {title} <em>{accent}</em>
          </h2>
          {lead ? <p className="block-lead">{lead}</p> : null}
        </div>
        {aside}
      </div>
      {children}
    </section>
  );
}

export function HomePage({ bundle }: { bundle: DesktopBundle }) {
  const { settings, projects, experience, posts, skills, designs, domains } = bundle;
  const photo = mediaUrl(settings.photo_path);
  const { first, last } = splitName(settings.name || "Alex Rivera");
  const role = settings.role_line || "Software Developer";
  const [editing, setEditing] = useState(false);

  const work = experience.filter((item) => !isEducation(item));
  const current = work.find(isCurrent) ?? work[0];
  const techCount = SKILL_GROUPS.reduce((sum, group) => sum + group.items.length, 0);
  const resume = mediaUrl(settings.resume_path);
  const hasWriting = posts.length > 0 || designs.length > 0;

  const sections: Section[] = [
    { id: "about", label: "About" },
    { id: "projects", label: "Projects" },
    { id: "experience", label: "Experience" },
    { id: "skills", label: "Skills" },
    ...(hasWriting ? [{ id: "writing", label: "Writing" }] : []),
    ...(resume ? [{ id: "resume", label: "Resume" }] : []),
    { id: "contact", label: "Contact" },
  ];
  const num = (id: string) => String(sections.findIndex((section) => section.id === id) + 1).padStart(2, "0");

  return (
    <div className="home">
      <EditToolbar title="Home">
        <EditIconButton label="Edit profile" kind="edit" onClick={() => setEditing(true)} />
      </EditToolbar>

      {/* ───────── Hero ───────── */}
      <section className="hero">
        <div className="hero-copy">
          <p className="hero-signal mono">
            <i className="pulse" />
            <span>Signal live</span>
            {settings.location ? <span className="hero-sep">{settings.location}</span> : null}
          </p>
          <h1 className="hero-name">
            <span className="hero-line">
              <span>{first}</span>
            </span>
            {last ? (
              <span className="hero-line">
                <em>{last}</em>
              </span>
            ) : null}
          </h1>
          <p className="hero-role">
            <span className="mono hero-role-tag">role</span>
            {role}
          </p>
          <p className="hero-intro">{settings.intro}</p>

          <div className="hero-actions">
            <a className="btn" href="#projects">
              View projects
              <Arrow />
            </a>
            <a className="btn-ghost" href="#contact">
              Get in touch
            </a>
            <a className="btn-ghost btn-ghost-quiet" href="#about">
              About me
            </a>
          </div>
          <ProfileLinks settings={settings} />
        </div>

        <HomeRadar photoUrl={photo} name={settings.name} />
      </section>

      {/* ───────── Telemetry ───────── */}
      <section className="telemetry" aria-label="At a glance">
        {current ? (
          <div className="telemetry-now">
            <span className="metric-label mono">
              <i className="pulse" /> Now operating
            </span>
            <strong>{current.role_title}</strong>
            <span className="muted">
              {current.org}
              {current.start_label ? ` · since ${current.start_label}` : ""}
            </span>
          </div>
        ) : null}
        <Metric value={projects.length} label="Projects" hint="built & documented" />
        <Metric value={work.length} label="Roles" hint="internships & jobs" />
        <Metric value={techCount} label="Technologies" hint="in the daily toolkit" />
        <Metric value={domains.length || skills.length} label={domains.length ? "Fields" : "Capabilities"} hint={domains.length ? "of domain experience" : "core strengths"} />
      </section>

      <HomeIndex sections={sections} />

      {/* ───────── Every tab, in full ───────── */}
      <HomeSection id="about" index={num("about")} kicker="About me" title="The engineer behind" accent="the systems">
        <AboutPage bundle={bundle} showHeader={false} />
      </HomeSection>

      <HomeSection
        id="projects"
        index={num("projects")}
        kicker="Projects"
        title="Things I've"
        accent="built"
        lead="Every project with its full write-up, stack and source."
        aside={
          settings.github_url ? (
            <a className="link-arrow" href={githubReposUrl(settings.github_url)} target="_blank" rel="noreferrer">
              All repos on GitHub ↗
            </a>
          ) : undefined
        }
      >
        <ProjectDossier projects={projects} />
      </HomeSection>

      <HomeSection
        id="experience"
        index={num("experience")}
        kicker="Experience"
        title="Work, fields &"
        accent="education"
        lead="Roles and what I did in them, the domains I know, and where I studied."
      >
        <ExperienceTimeline items={experience} domains={domains} showHeader={false} />
      </HomeSection>

      <HomeSection
        id="skills"
        index={num("skills")}
        kicker="Skills"
        title="Technologies I"
        accent="work with"
        lead="Core capabilities first, then the full toolkit grouped by craft."
      >
        <SkillsShowcase skills={skills} projects={projects} showHeader={false} />
      </HomeSection>

      {hasWriting ? (
        <HomeSection id="writing" index={num("writing")} kicker="Writing" title="Notes &" accent="designs">
          {posts.length > 0 ? <BlogList posts={posts} showHeader={false} /> : null}
          {designs.length > 0 ? (
            <div className="entries home-designs">
              {designs.map((design, index) => (
                <Link key={design.id} href={`/system-design/${design.slug}`} className="entry">
                  <span className="entry-date mono">SD-{String(index + 1).padStart(2, "0")}</span>
                  <span className="entry-main">
                    <strong>{design.title}</strong>
                    <span className="muted">{design.summary}</span>
                  </span>
                  <span className="entry-side mono">
                    read
                    <span className="entry-go" aria-hidden="true">→</span>
                  </span>
                </Link>
              ))}
            </div>
          ) : null}
        </HomeSection>
      ) : null}

      {resume ? (
        <HomeSection id="resume" index={num("resume")} kicker="Resume" title="The one-page" accent="manifest">
          <div className="hero-actions home-resume">
            <a className="btn" href={resume} target="_blank" rel="noreferrer">
              Open PDF <Arrow />
            </a>
            <a className="btn-ghost" href={resume} download>
              Download
            </a>
          </div>
        </HomeSection>
      ) : null}

      <HomeSection
        id="contact"
        index={num("contact")}
        kicker="Contact"
        title="Let's"
        accent="talk"
        lead="Open to conversations about backend, full-stack and platform work. Email or the form — I usually reply within a day."
      >
        <ContactPage settings={settings} showHeader={false} />
      </HomeSection>

      <SettingsEditor open={editing} onClose={() => setEditing(false)} settings={settings} mode="home" />
    </div>
  );
}
