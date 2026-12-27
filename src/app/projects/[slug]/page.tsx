import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ExternalLink } from "lucide-react";

import { getProject, projects } from "@/content/projects";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { GitHubIcon } from "@/components/icons";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/projects/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};
  return { title: project.title, description: project.summary };
}

export default async function ProjectPage({
  params,
}: PageProps<"/projects/[slug]">) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const { caseStudy } = project;

  return (
    <article className="mx-auto max-w-3xl space-y-10">
      <Button variant="ghost" size="sm" asChild className="-ml-3">
        <Link href="/projects">
          <ArrowLeft /> All projects
        </Link>
      </Button>

      <header className="space-y-4">
        <p className="text-sm text-muted-foreground">{project.year}</p>
        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
          {project.title}
        </h1>
        <p className="text-lg text-muted-foreground">{project.summary}</p>
        <div className="flex flex-wrap gap-2">
          {project.tech.map((t) => (
            <Badge key={t} variant="secondary">
              {t}
            </Badge>
          ))}
        </div>
        <div className="flex flex-wrap gap-3 pt-2">
          {project.liveUrl && (
            <Button asChild>
              <a href={project.liveUrl} target="_blank" rel="noreferrer">
                <ExternalLink /> Live demo
              </a>
            </Button>
          )}
          {project.repoUrl && (
            <Button variant="outline" asChild>
              <a href={project.repoUrl} target="_blank" rel="noreferrer">
                <GitHubIcon /> Source code
              </a>
            </Button>
          )}
        </div>
      </header>

      <Separator />

      <section className="space-y-3">
        <h2 className="text-xl font-semibold">The problem</h2>
        <p className="leading-relaxed text-muted-foreground">{caseStudy.problem}</p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold">My role</h2>
        <p className="leading-relaxed text-muted-foreground">{caseStudy.role}</p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold">Approach</h2>
        <ul className="list-disc space-y-2 pl-5 text-muted-foreground">
          {caseStudy.approach.map((item, i) => (
            <li key={i}>{item}</li>
          ))}
        </ul>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold">Results</h2>
        <ul className="list-disc space-y-2 pl-5 text-muted-foreground">
          {caseStudy.results.map((item, i) => (
            <li key={i}>{item}</li>
          ))}
        </ul>
      </section>

      {caseStudy.lessons && (
        <section className="space-y-3">
          <h2 className="text-xl font-semibold">What I learned</h2>
          <p className="leading-relaxed text-muted-foreground">{caseStudy.lessons}</p>
        </section>
      )}
    </article>
  );
}
