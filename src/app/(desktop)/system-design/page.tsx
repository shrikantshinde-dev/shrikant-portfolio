import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/site/PageHeader";
import { Reveal } from "@/components/site/Reveal";
import { loadBundle } from "@/lib/content";

export const revalidate = 60;
export const metadata: Metadata = { title: "System Design" };

export default async function DesignsPage() {
  const { designs } = await loadBundle();
  return (
    <Reveal>
      <section className="page">
        <PageHeader index="08" kicker="System design" title="Architecture" accent="notes" lead="Deep-dives into how the pieces fit together." />
        <div className="entries">
          {designs.length === 0 ? <p className="muted empty">No published designs yet.</p> : null}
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
      </section>
    </Reveal>
  );
}
