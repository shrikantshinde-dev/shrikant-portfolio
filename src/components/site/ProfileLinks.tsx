import type { SiteSettings } from "@/lib/types";

/** Profile repositories tab, so visitors land on the code, not the overview. */
export function githubReposUrl(githubUrl: string) {
  if (!githubUrl) return "";
  if (githubUrl.includes("?")) return githubUrl;
  return `${githubUrl.replace(/\/$/, "")}?tab=repositories`;
}

export function handleFromUrl(url: string) {
  const clean = url.replace(/^https?:\/\/(www\.)?/, "").replace(/\?.*$/, "").replace(/\/$/, "");
  return clean.split("/").filter(Boolean).pop() ?? clean;
}

export function GithubIcon({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.7c-2.78.6-3.37-1.34-3.37-1.34-.45-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.61.07-.61 1 .07 1.53 1.03 1.53 1.03.9 1.53 2.36 1.09 2.94.83.09-.65.35-1.09.63-1.34-2.22-.25-4.56-1.11-4.56-4.94 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.64 0 0 .84-.27 2.75 1.02A9.56 9.56 0 0 1 12 6.8c.85 0 1.71.11 2.51.33 1.9-1.29 2.74-1.02 2.74-1.02.55 1.37.2 2.39.1 2.64.64.7 1.03 1.59 1.03 2.68 0 3.84-2.34 4.68-4.57 4.93.36.31.68.92.68 1.85v2.74c0 .27.18.58.69.48A10 10 0 0 0 12 2Z" />
    </svg>
  );
}

export function LeetCodeIcon({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M13.48 0a1.37 1.37 0 0 0-.96.44L7.12 6.22l-2.9 3.1a5.4 5.4 0 0 0-1.3 2.1 5.94 5.94 0 0 0-.2 1.24 5.74 5.74 0 0 0 .1 1.53 5.6 5.6 0 0 0 1.52 2.81l4.33 4.36A5.4 5.4 0 0 0 12.6 23a5.46 5.46 0 0 0 3.92-1.6l2.39-2.39a1.37 1.37 0 1 0-1.94-1.94l-2.4 2.4a2.74 2.74 0 0 1-3.88 0L6.36 15.1a2.72 2.72 0 0 1 0-3.84l2.83-3.03 5.24-5.92A1.37 1.37 0 0 0 13.48 0Zm-2.85 14.14a1.37 1.37 0 1 0 0 2.75h9.07a1.37 1.37 0 1 0 0-2.75Z" />
    </svg>
  );
}

/** Pill links to code profiles, used on Home. */
export function ProfileLinks({ settings }: { settings: SiteSettings }) {
  const github = githubReposUrl(settings.github_url);
  const leetcode = settings.leetcode_url;
  if (!github && !leetcode) return null;

  return (
    <div className="profile-links">
      {github ? (
        <a className="profile-link" href={github} target="_blank" rel="noreferrer">
          <span className="profile-link-icon">
            <GithubIcon />
          </span>
          <span className="profile-link-text">
            <small className="mono">GitHub</small>
            <strong>{handleFromUrl(settings.github_url)}</strong>
          </span>
          <span className="profile-link-go" aria-hidden="true">↗</span>
        </a>
      ) : null}
      {leetcode ? (
        <a className="profile-link profile-link-leetcode" href={leetcode} target="_blank" rel="noreferrer">
          <span className="profile-link-icon">
            <LeetCodeIcon />
          </span>
          <span className="profile-link-text">
            <small className="mono">LeetCode</small>
            <strong>{handleFromUrl(leetcode)}</strong>
          </span>
          <span className="profile-link-go" aria-hidden="true">↗</span>
        </a>
      ) : null}
    </div>
  );
}
