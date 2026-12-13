import type { ExperienceItem } from "./types";

export function isEducation(item: ExperienceItem) {
  const hay = `${item.role_title} ${item.org}`.toLowerCase();
  return /\bb\.?e\.?\b|b\.?tech|bachelor|master|graduate|university|college|school|vidyalaya|\bhsc\b|\bssc\b|education|degree/.test(hay);
}

export function isCurrent(item: ExperienceItem) {
  return /present|now|current/i.test(item.end_label || "");
}

export function bullets(summary: string) {
  return summary
    .split("\n")
    .map((line) => line.replace(/^[-*•]\s*/, "").trim())
    .filter(Boolean);
}

export function dateRange(item: ExperienceItem) {
  const start = item.start_label.trim();
  const end = item.end_label.trim();
  if (!start) return end;
  if (!end || end === start) return start;
  return `${start} – ${end}`;
}

/** Tech chips for a role, inferred from its text (the table has no stack column). */
export function techFor(item: ExperienceItem) {
  const hay = `${item.role_title} ${item.org} ${item.summary}`.toLowerCase();
  if (hay.includes("control tower") || hay.includes("observability") || hay.includes("ftms")) {
    return ["Python", "Frappe", "JavaScript", "Grafana", "Docker"];
  }
  if (hay.includes("aiml") || hay.includes("machine learning")) {
    return ["Python"];
  }
  if (hay.includes("web development")) {
    return ["JavaScript", "Vue.js", "Python"];
  }
  return [];
}

export function initials(text: string, fallback = "•") {
  const parts = text
    .trim()
    .split(/\s+/)
    .filter((part) => /[a-z0-9]/i.test(part));
  if (parts.length === 0) return fallback;
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[1][0]}`.toUpperCase();
}
