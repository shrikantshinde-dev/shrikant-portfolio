"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import { AdminBar } from "@/components/edit/AdminBar";
import { AdminModeProvider } from "@/components/edit/AdminModeContext";
import type { DesktopBundle } from "@/lib/types";
import { NavIcon } from "./NavIcon";
import { githubReposUrl } from "./ProfileLinks";
import { isActive, mobileDock, publicNav } from "./nav";
import { SearchModal, type SearchItem } from "./SearchModal";
import { ThemeToggle } from "./ThemeToggle";

function initialsFor(name: string) {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "S";
  return parts
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? "")
    .join("");
}

function useClock() {
  const [time, setTime] = useState("");
  useEffect(() => {
    const format = () =>
      new Date().toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit", timeZone: "Asia/Kolkata" });
    setTime(format());
    const id = window.setInterval(() => setTime(format()), 15_000);
    return () => window.clearInterval(id);
  }, []);
  return time;
}

export function PortfolioShell({
  bundle,
  children,
}: {
  bundle: DesktopBundle;
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const [more, setMore] = useState(false);
  const [search, setSearch] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const clock = useClock();
  const { settings } = bundle;
  const name = settings.name || "Portfolio";

  useEffect(() => {
    setMore(false);
    window.scrollTo({ top: 0 });
  }, [pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.dataset.navOpen = more ? "true" : "false";
    return () => {
      delete document.body.dataset.navOpen;
    };
  }, [more]);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setSearch(true);
      }
      if (event.key === "Escape") setMore(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const items = useMemo<SearchItem[]>(() => {
    return [
      ...publicNav.map((item) => ({ title: item.label, href: item.href, kind: "Page" })),
      ...bundle.projects.map((project) => ({
        title: project.title,
        href: `/projects/${project.slug}`,
        kind: "Project",
      })),
      ...bundle.posts.map((post) => ({
        title: post.title,
        href: `/blog/${post.slug}`,
        kind: "Blog",
      })),
      ...bundle.designs.map((design) => ({
        title: design.title,
        href: `/system-design/${design.slug}`,
        kind: "Design",
      })),
      { title: "System Design", href: "/system-design", kind: "Page" },
    ];
  }, [bundle]);

  const dock = publicNav.filter((item) => (mobileDock as readonly string[]).includes(item.href));
  const moreActive = !dock.some((item) => isActive(pathname, item.href));

  return (
    <AdminModeProvider>
      <div className="site-root">
        <div className="backdrop" aria-hidden="true">
          <div className="backdrop-grid" />
          <div className="backdrop-glow backdrop-glow-a" />
          <div className="backdrop-glow backdrop-glow-b" />
        </div>
        <AdminBar />

        <header className="site-top" data-scrolled={scrolled}>
          <Link href="/" className="site-brand" aria-label={`${name} — home`}>
            <span className="site-mark">{initialsFor(name)}</span>
            <span className="site-brand-text">
              <strong>{name}</strong>
              <span>{settings.role_line || "Software Developer"}</span>
            </span>
          </Link>

          <nav className="site-nav" aria-label="Primary">
            {publicNav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                data-active={isActive(pathname, item.href)}
                aria-current={isActive(pathname, item.href) ? "page" : undefined}
              >
                {item.short}
              </Link>
            ))}
          </nav>

          <div className="site-top-actions">
            <span className="status-pill" title="Available for new opportunities">
              <i />
              <span className="status-pill-full">Open to work</span>
              {clock ? <span className="status-pill-clock">IST {clock}</span> : null}
            </span>
            <button type="button" className="icon-btn search-btn" aria-label="Search (Ctrl K)" onClick={() => setSearch(true)}>
              <NavIcon name="search" />
              <kbd>⌘K</kbd>
            </button>
            <ThemeToggle />
          </div>
        </header>

        <main className="site-main">
          {bundle.source === "preview" ? (
            <p className="banner">
              Preview mode. Add Supabase keys from <code>.env.example</code> to load and edit live content.
            </p>
          ) : null}
          {bundle.source === "unavailable" ? (
            <p className="banner">Live content did not load. Check Supabase and resume the project if it paused.</p>
          ) : null}
          {children}
        </main>

        <footer className="site-foot">
          <div className="site-foot-inner">
            <div>
              <p className="site-foot-name">{name}</p>
              <p className="muted">{settings.role_line || "Software Developer"}{settings.location ? ` · ${settings.location}` : ""}</p>
            </div>
            <div className="site-foot-links">
              {settings.email ? <a href={`mailto:${settings.email}`}>Email</a> : null}
              {settings.github_url ? (
                <a href={githubReposUrl(settings.github_url)} target="_blank" rel="noreferrer">
                  GitHub
                </a>
              ) : null}
              {settings.leetcode_url ? (
                <a href={settings.leetcode_url} target="_blank" rel="noreferrer">
                  LeetCode
                </a>
              ) : null}
              {settings.linkedin_url ? (
                <a href={settings.linkedin_url} target="_blank" rel="noreferrer">
                  LinkedIn
                </a>
              ) : null}
              <Link href="/system-design">System design</Link>
              <Link href="/resume">Resume</Link>
            </div>
          </div>
          <p className="site-foot-meta mono">
            © {new Date().getFullYear()} · all systems nominal · built with Next.js + Supabase
          </p>
        </footer>

        {/* Phone dock */}
        <nav className="dock" aria-label="Quick navigation">
          {dock.map((item) => (
            <Link key={item.href} href={item.href} data-active={isActive(pathname, item.href)}>
              <NavIcon name={item.icon} />
              <span>{item.short}</span>
            </Link>
          ))}
          <button type="button" data-active={more || moreActive} onClick={() => setMore((value) => !value)} aria-expanded={more}>
            <NavIcon name={more ? "close" : "menu"} />
            <span>More</span>
          </button>
        </nav>

        {more ? (
          <>
            <button type="button" className="site-overlay" aria-label="Close menu" onClick={() => setMore(false)} />
            <div className="sheet" role="dialog" aria-label="All pages">
              <p className="sheet-title mono">All pages</p>
              <div className="sheet-grid">
                {publicNav.map((item) => (
                  <Link key={item.href} href={item.href} data-active={isActive(pathname, item.href)}>
                    <NavIcon name={item.icon} />
                    {item.label}
                  </Link>
                ))}
                <Link href="/system-design" data-active={isActive(pathname, "/system-design")}>
                  <NavIcon name="skills" />
                  System design
                </Link>
              </div>
            </div>
          </>
        ) : null}

        {search ? <SearchModal items={items} onClose={() => setSearch(false)} /> : null}
      </div>
    </AdminModeProvider>
  );
}
