import Link from "next/link";
import { ArrowRight, Download, MapPin } from "lucide-react";

import { experience, formatRange, siteConfig, skills } from "@/content/site";
import { projects } from "@/content/projects";
import { sortedPosts } from "@/content/posts";
import { formatDate } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ProjectCard } from "@/components/project-card";
import { SectionHeading } from "@/components/section";
import { SocialLinks } from "@/components/social-links";

export default function HomePage() {
  const featured = projects.filter((p) => p.featured).slice(0, 3);
  const latestPosts = sortedPosts.slice(0, 2);

  return (
    <div className="space-y-24">
      {/* Hero */}
      <section className="space-y-6 pt-4 sm:pt-10">
        {siteConfig.availability && (
          <Badge variant="outline" className="gap-2 py-1">
            <span className="size-2 rounded-full bg-emerald-500" />
            {siteConfig.availability}
          </Badge>
        )}
        <h1 className="text-4xl font-bold tracking-tight sm:text-6xl">
          Hi, I&apos;m {siteConfig.shortName}.
          <span className="block text-muted-foreground">
            {siteConfig.title} at {siteConfig.company}.
          </span>
        </h1>
        <p className="max-w-2xl text-lg text-muted-foreground sm:text-xl">
          {siteConfig.pitch}
        </p>
        <p className="flex items-center gap-2 text-sm text-muted-foreground">
          <MapPin className="size-4" /> {siteConfig.location}
        </p>
        <div className="flex flex-wrap items-center gap-3">
          <Button size="lg" asChild>
            <Link href="/projects">
              View my work <ArrowRight />
            </Link>
          </Button>
          <Button size="lg" variant="outline" asChild>
            <Link href="/contact">Get in touch</Link>
          </Button>
          {siteConfig.resumeUrl && (
            <Button size="lg" variant="ghost" asChild>
              <a href={siteConfig.resumeUrl} download>
                <Download /> Résumé
              </a>
            </Button>
          )}
        </div>
        <SocialLinks />
      </section>

      {/* Featured projects */}
      <section>
        <SectionHeading title="Featured projects">
          <Button variant="link" asChild className="px-0">
            <Link href="/projects">
              All projects <ArrowRight />
            </Link>
          </Button>
        </SectionHeading>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>
      </section>

      {/* Work experience */}
      <section>
        <SectionHeading title="Work experience">
          <Button variant="link" asChild className="px-0">
            <Link href="/experience">
              Full experience <ArrowRight />
            </Link>
          </Button>
        </SectionHeading>
        <div className="divide-y rounded-xl border">
          {experience.map((job) => (
            <div
              key={`${job.company}-${job.start}`}
              className="flex flex-col gap-1 p-5 sm:flex-row sm:items-baseline sm:justify-between"
            >
              <div>
                <h3 className="font-semibold">{job.role}</h3>
                <p className="text-sm text-muted-foreground">{job.company}</p>
              </div>
              <p className="text-sm text-muted-foreground">{formatRange(job)}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Skills */}
      <section>
        <SectionHeading title="Skills" />
        <div className="grid gap-6 sm:grid-cols-2">
          {skills.map((group) => (
            <div key={group.category} className="space-y-3">
              <h3 className="text-sm font-medium text-muted-foreground">
                {group.category}
              </h3>
              <div className="flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <Badge key={item} variant="secondary">
                    {item}
                  </Badge>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Latest writing */}
      {latestPosts.length > 0 && (
        <section>
          <SectionHeading title="Latest writing">
            <Button variant="link" asChild className="px-0">
              <Link href="/blog">
                All posts <ArrowRight />
              </Link>
            </Button>
          </SectionHeading>
          <div className="grid gap-6 sm:grid-cols-2">
            {latestPosts.map((post) => (
              <Link key={post.slug} href={`/blog/${post.slug}`}>
                <Card className="h-full transition-colors hover:border-foreground/20">
                  <CardHeader>
                    <p className="text-xs text-muted-foreground">
                      {formatDate(post.date)}
                    </p>
                    <CardTitle>{post.title}</CardTitle>
                    <CardDescription>{post.summary}</CardDescription>
                  </CardHeader>
                </Card>
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* CTA */}
      <section className="rounded-xl border bg-muted/40 p-8 text-center sm:p-12">
        <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
          Let&apos;s build something together
        </h2>
        <p className="mx-auto mt-3 max-w-xl text-muted-foreground">
          I&apos;m always happy to talk about new projects, ideas or roles.
        </p>
        <Button size="lg" className="mt-6" asChild>
          <Link href="/contact">Contact me</Link>
        </Button>
      </section>
    </div>
  );
}
