"use client";

import Link from "next/link";
import { useState } from "react";
import { EditIconButton, EditToolbar } from "@/components/edit/EditControls";
import { PostEditor } from "@/components/edit/editors";
import { InView } from "@/components/site/InView";
import { PageHeader } from "@/components/site/PageHeader";
import { Reveal } from "@/components/site/Reveal";
import type { Post } from "@/lib/types";

function readingTime(body: string) {
  const words = body.trim().split(/\s+/).filter(Boolean).length;
  return `${Math.max(1, Math.round(words / 180))} min read`;
}

export function BlogList({ posts, showHeader = true }: { posts: Post[]; showHeader?: boolean }) {
  const [editing, setEditing] = useState<Post | null | undefined>(undefined);

  return (
    <Reveal>
      <section className="page">
        <EditToolbar title="Blog">
          <EditIconButton label="Add post" kind="add" onClick={() => setEditing(null)} />
        </EditToolbar>

        {showHeader ? (
          <PageHeader
            index="05"
            kicker="Blog"
            title="Engineering"
            accent="notes"
            lead="Short writing on systems, routing, caching, and observability."
          />
        ) : null}

        <div className="entries">
          {posts.length === 0 ? <p className="muted empty">No published posts yet.</p> : null}
          {posts.map((post, index) => (
            <InView key={post.id} className="blog-item-wrap" delay={index * 60}>
              <div className="inline-edit-card-actions">
                <EditIconButton label="Edit post" kind="edit" onClick={() => setEditing(post)} />
              </div>
              <Link href={`/blog/${post.slug}`} className="entry">
                <span className="entry-date mono">
                  {post.published_at
                    ? new Date(post.published_at).toLocaleDateString("en", { dateStyle: "medium" })
                    : "Draft"}
                </span>
                <span className="entry-main">
                  <strong>{post.title}</strong>
                  <span className="muted">{post.excerpt}</span>
                  {post.tags.length > 0 ? (
                    <span className="chip-row">
                      {post.tags.map((tag) => (
                        <span key={tag} className="chip">
                          #{tag}
                        </span>
                      ))}
                    </span>
                  ) : null}
                </span>
                <span className="entry-side mono">
                  {readingTime(post.body_md)}
                  <span className="entry-go" aria-hidden="true">→</span>
                </span>
              </Link>
            </InView>
          ))}
        </div>
      </section>

      <PostEditor
        open={editing !== undefined}
        onClose={() => setEditing(undefined)}
        initial={editing === undefined ? null : editing}
      />
    </Reveal>
  );
}
