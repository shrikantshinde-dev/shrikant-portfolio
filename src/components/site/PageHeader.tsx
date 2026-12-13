import type { ReactNode } from "react";

/** Shared page masthead: index · kicker, big title with optional serif accent, lead. */
export function PageHeader({
  index,
  kicker,
  title,
  accent,
  lead,
  children,
}: {
  index?: string;
  kicker: string;
  title: string;
  accent?: string;
  lead?: ReactNode;
  children?: ReactNode;
}) {
  return (
    <header className="page-head">
      <p className="page-kicker mono">
        {index ? <span className="page-index">{index}</span> : null}
        {kicker}
      </p>
      <h1 className="page-title">
        {title}
        {accent ? (
          <>
            {" "}
            <em>{accent}</em>
          </>
        ) : null}
      </h1>
      {lead ? <p className="page-lead">{lead}</p> : null}
      {children}
    </header>
  );
}
