import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MarkdownView } from "@/components/MarkdownView";
import { Reveal } from "@/components/site/Reveal";
import { findBySlug, loadBundle } from "@/lib/content";
import { mediaUrl } from "@/lib/media";

export const revalidate = 60;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const { designs } = await loadBundle();
  const design = findBySlug(designs, slug);
  if (!design) return { title: "System Design" };
  return { title: design.title, description: design.summary };
}

export default async function DesignPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const bundle = await loadBundle();
  const design = findBySlug(bundle.designs, slug);
  if (!design) {
    if (bundle.source === "unavailable") {
      return <p className="banner">This design could not be loaded.</p>;
    }
    notFound();
  }

  const diagram = mediaUrl(design.diagram_path);

  return (
    <Reveal>
      <article className="page article">
        <Link className="back-link mono" href="/system-design">
          ← All designs
        </Link>
        <header className="page-head">
          <p className="page-kicker mono">
            <span className="page-index">SD</span>System design
          </p>
          <h1 className="page-title">{design.title}</h1>
          <p className="page-lead">{design.summary}</p>
        </header>
        {diagram ? (
          <figure className="diagram">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={diagram} alt={`${design.title} diagram`} />
          </figure>
        ) : null}
        <div className="article-body">
          <MarkdownView source={design.body_md} />
          {design.tradeoffs_md ? (
            <aside className="callout">
              <p className="page-kicker mono">
                <span className="page-index">⚖</span>Trade-offs
              </p>
              <MarkdownView source={design.tradeoffs_md} />
            </aside>
          ) : null}
        </div>
      </article>
    </Reveal>
  );
}
