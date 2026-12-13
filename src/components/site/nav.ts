export const publicNav = [
  { href: "/", label: "Home", short: "Home", icon: "home" },
  { href: "/about", label: "About Me", short: "About", icon: "about" },
  { href: "/projects", label: "Projects", short: "Work", icon: "projects" },
  { href: "/experience", label: "Experience", short: "Route", icon: "experience" },
  { href: "/skills", label: "Skills", short: "Stack", icon: "skills" },
  { href: "/blog", label: "Blog", short: "Notes", icon: "blog" },
  { href: "/resume", label: "Resume", short: "CV", icon: "resume" },
  { href: "/contact", label: "Contact", short: "Contact", icon: "contact" },
] as const;

/** Bottom dock on phones. Everything else lives behind "More". */
export const mobileDock = ["/", "/projects", "/experience", "/contact"] as const;

export type NavIcon = (typeof publicNav)[number]["icon"];

export function isActive(pathname: string, href: string) {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}
