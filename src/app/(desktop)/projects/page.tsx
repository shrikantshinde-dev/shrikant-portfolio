import type { Metadata } from "next";
import { PageHeader } from "@/components/site/PageHeader";
import { ProjectShowcase } from "@/components/site/ProjectShowcase";
import { Reveal } from "@/components/site/Reveal";
import { loadBundle } from "@/lib/content";

export const revalidate = 60;
export const metadata: Metadata = { title: "Projects" };

export default async function ProjectsPage() {
  const { projects } = await loadBundle();
  return (
    <Reveal>
      <section className="page">
        <PageHeader
          index="02"
          kicker="Projects"
          title="Selected systems"
          accent="work"
          lead="Personal projects — full-stack products, system design and machine learning. Code on GitHub."
        />
        <ProjectShowcase projects={projects} />
      </section>
    </Reveal>
  );
}
