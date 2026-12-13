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
  const { posts } = await loadBundle();
  const post = findBySlug(posts, slug);
  if (!post) return { title: "Blog" };
  return {
    title: post.seo_title || post.title,
    description: post.seo_description || post.excerpt,
  };
}

export default async function PostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const bundle = await loadBundle();
  const post = findBySlug(bundle.posts, slug);
  if (!post) {
    if (bundle.source === "unavailable") {
      return <p className="banner">This post could not be loaded.</p>;
    }
    notFound();
  }

  const cover = mediaUrl(post.cover_path);
  const words = post.body_md.trim().split(/\s+/).filter(Boolean).length;

  return (
    <Reveal>
      <article className="page article">
        <Link className="back-link mono" href="/blog">
          ← All notes
        </Link>
        <header className="page-head">
          <p className="page-kicker mono">
            <span className="page-index">NOTE</span>
            {post.published_at
              ? new Date(post.published_at).toLocaleDateString("en", { dateStyle: "medium" })
              : "Draft"}
            {" · "}
            {Math.max(1, Math.round(words / 180))} min read
          </p>
          <h1 className="page-title">{post.title}</h1>
          <p className="page-lead">{post.excerpt}</p>
          {post.tags.length > 0 ? (
            <div className="chip-row">
              {post.tags.map((tag) => (
                <span key={tag} className="chip">
                  #{tag}
                </span>
              ))}
            </div>
          ) : null}
        </header>
        {cover ? (
          <figure className="diagram">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={cover} alt="" />
          </figure>
        ) : null}
        <div className="article-body">
          <MarkdownView source={post.body_md} />
        </div>
      </article>
    </Reveal>
  );
}
