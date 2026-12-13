"use client";

import { useState } from "react";
import { ContactForm } from "@/components/ContactForm";
import { EditIconButton, EditToolbar } from "@/components/edit/EditControls";
import { SettingsEditor } from "@/components/edit/editors";
import { PageHeader } from "@/components/site/PageHeader";
import { githubReposUrl, LeetCodeIcon } from "@/components/site/ProfileLinks";
import { Reveal } from "@/components/site/Reveal";
import type { SiteSettings } from "@/lib/types";

type Kind = "Email" | "LinkedIn" | "GitHub" | "LeetCode" | "Location";
type ContactLink = { href: string; label: string; kind: Exclude<Kind, "Location"> };

export function ContactPage({ settings, showHeader = true }: { settings: SiteSettings; showHeader?: boolean }) {
  const [editing, setEditing] = useState(false);
  const [copied, setCopied] = useState(false);
  const raw: (ContactLink | null)[] = [
    settings.email ? { href: `mailto:${settings.email}`, label: settings.email, kind: "Email" as const } : null,
    settings.linkedin_url ? { href: settings.linkedin_url, label: prettyUrl(settings.linkedin_url), kind: "LinkedIn" as const } : null,
    settings.github_url ? { href: githubReposUrl(settings.github_url), label: prettyUrl(settings.github_url), kind: "GitHub" as const } : null,
    settings.leetcode_url ? { href: settings.leetcode_url, label: prettyUrl(settings.leetcode_url), kind: "LeetCode" as const } : null,
  ];
  const links = raw.filter((link): link is ContactLink => link !== null);

  async function copyEmail() {
    if (!settings.email) return;
    try {
      await navigator.clipboard.writeText(settings.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      /* clipboard blocked: the mailto link still works */
    }
  }

  return (
    <Reveal>
      <section className="page contact">
        <EditToolbar title="Contact">
          <EditIconButton label="Edit contact" kind="edit" onClick={() => setEditing(true)} />
        </EditToolbar>

        {showHeader ? (
          <PageHeader
            index="07"
            kicker="Contact"
            title="Let's"
            accent="talk"
            lead="Open to conversations about systems, logistics, and backend work. Prefer email or the form — I usually reply within a day."
          />
        ) : null}

        <div className="contact-grid">
          <aside className="contact-aside">
            <div className="channel-status">
              <span className="live-chip mono">
                <i className="pulse" /> Channel open
              </span>
              <span className="mono muted">avg. reply &lt; 24h</span>
            </div>

            {links.length === 0 ? (
              <div className="channel channel-static channel-empty">
                <span className="channel-text">
                  <span className="mono channel-kind">Details</span>
                  <span className="muted">Add email, LinkedIn, and GitHub with Edit.</span>
                </span>
              </div>
            ) : null}

            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="channel"
                target={link.href.startsWith("http") ? "_blank" : undefined}
                rel="noreferrer"
              >
                <span className="channel-icon" aria-hidden="true">
                  <ContactIcon kind={link.kind} />
                </span>
                <span className="channel-text">
                  <span className="mono channel-kind">{link.kind}</span>
                  <strong>{link.label}</strong>
                </span>
                <span className="channel-go" aria-hidden="true">↗</span>
              </a>
            ))}

            {settings.email ? (
              <button type="button" className="btn-ghost copy-btn" onClick={copyEmail}>
                {copied ? "Copied ✓" : "Copy email address"}
              </button>
            ) : null}

            {settings.location ? (
              <div className="channel channel-static">
                <span className="channel-icon" aria-hidden="true">
                  <ContactIcon kind="Location" />
                </span>
                <span className="channel-text">
                  <span className="mono channel-kind">Location</span>
                  <strong>{settings.location}</strong>
                </span>
              </div>
            ) : null}
          </aside>

          <div className="form-card">
            <p className="form-req mono">
              <b>POST</b> /hello <span>· secure</span>
            </p>
            <h2>Send a message</h2>
            <p className="muted contact-form-lead">Tell me a bit about what you&apos;re building.</p>
            <ContactForm email={settings.email} />
          </div>
        </div>

        <SettingsEditor open={editing} onClose={() => setEditing(false)} settings={settings} mode="contact" />
      </section>
    </Reveal>
  );
}

function prettyUrl(url: string) {
  return url.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "");
}

function ContactIcon({ kind }: { kind: Kind }) {
  if (kind === "Email") {
    return (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <rect x="3" y="5" width="18" height="14" rx="2" />
        <path d="m4 7 8 6 8-6" />
      </svg>
    );
  }
  if (kind === "LinkedIn") {
    return (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
        <path d="M6.5 8.5A1.8 1.8 0 1 1 6.5 4.9a1.8 1.8 0 0 1 0 3.6ZM4.9 10.2h3.2V19H4.9v-8.8Zm5.4 0h3.1v1.2h.05c.43-.82 1.48-1.4 3.05-1.4 3.26 0 3.86 2.15 3.86 4.94V19h-3.2v-4.3c0-1.03-.02-2.35-1.43-2.35-1.43 0-1.65 1.12-1.65 2.28V19H10.3v-8.8Z" />
      </svg>
    );
  }
  if (kind === "LeetCode") {
    return <LeetCodeIcon />;
  }
  if (kind === "GitHub") {
    return (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.7c-2.78.6-3.37-1.34-3.37-1.34-.45-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.61.07-.61 1 .07 1.53 1.03 1.53 1.03.9 1.53 2.36 1.09 2.94.83.09-.65.35-1.09.63-1.34-2.22-.25-4.56-1.11-4.56-4.94 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.64 0 0 .84-.27 2.75 1.02A9.56 9.56 0 0 1 12 6.8c.85 0 1.71.11 2.51.33 1.9-1.29 2.74-1.02 2.74-1.02.55 1.37.2 2.39.1 2.64.64.7 1.03 1.59 1.03 2.68 0 3.84-2.34 4.68-4.57 4.93.36.31.68.92.68 1.85v2.74c0 .27.18.58.69.48A10 10 0 0 0 12 2Z" />
      </svg>
    );
  }
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
      <path d="M12 21s7-5.2 7-11a7 7 0 1 0-14 0c0 5.8 7 11 7 11z" />
      <circle cx="12" cy="10" r="2.2" />
    </svg>
  );
}
