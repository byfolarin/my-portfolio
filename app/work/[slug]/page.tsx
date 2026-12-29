import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { projects } from "../../projects/projects";
import CaseStudy from "../case-study";
import CaseV2 from "../../v2/case-v2";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) return {};
  return {
    title: `${project.name} — Folarin Folarin`,
    description: project.tagline ?? project.summary,
  };
}

export default async function WorkPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const index = projects.findIndex((p) => p.slug === slug);
  if (index === -1) notFound();

  const project = projects[index];
  const next = projects[(index + 1) % projects.length];
  // both versions render; <html data-case> (set before paint) shows one
  return (
    <>
      <CaseStudy project={project} next={next} />
      <CaseV2 project={project} />
    </>
  );
}
