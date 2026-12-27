import type { Metadata } from "next";
import { Download } from "lucide-react";

import { education, experience, formatRange, siteConfig } from "@/content/site";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { PageHeader, SectionHeading } from "@/components/section";

export const metadata: Metadata = {
  title: "Experience",
  description: "Work history and education.",
};

export default function ExperiencePage() {
  return (
    <div className="space-y-16">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
        <PageHeader title="Experience" description="Where I've worked and what I've done." />
        {siteConfig.resumeUrl && (
          <Button asChild className="shrink-0">
            <a href={siteConfig.resumeUrl} download>
              <Download /> Download résumé
            </a>
          </Button>
        )}
      </div>

      <section>
        <SectionHeading title="Work" />
        <ol className="relative space-y-10 border-l pl-6">
          {experience.map((job) => (
            <li key={`${job.company}-${job.start}`} className="relative">
              <span className="absolute top-1.5 -left-[31px] size-3 rounded-full border-2 border-background bg-foreground" />
              <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
                <h3 className="text-lg font-semibold">
                  {job.role} <span className="text-muted-foreground">· {job.company}</span>
                </h3>
                <p className="text-sm text-muted-foreground">
                  {formatRange(job)}
                  {job.location ? ` · ${job.location}` : ""}
                </p>
              </div>
              {job.highlights && job.highlights.length > 0 && (
                <ul className="mt-3 list-disc space-y-1.5 pl-5 text-muted-foreground">
                  {job.highlights.map((h, i) => (
                    <li key={i}>{h}</li>
                  ))}
                </ul>
              )}
              {job.tech && (
                <div className="mt-3 flex flex-wrap gap-2">
                  {job.tech.map((t) => (
                    <Badge key={t} variant="secondary">
                      {t}
                    </Badge>
                  ))}
                </div>
              )}
            </li>
          ))}
        </ol>
      </section>

      {education.length > 0 && (
      <section>
        <SectionHeading title="Education" />
        <div className="grid gap-6">
          {education.map((ed) => (
            <Card key={ed.school}>
              <CardHeader>
                <div className="flex flex-col gap-1 sm:flex-row sm:justify-between">
                  <CardTitle>{ed.degree}</CardTitle>
                  <p className="text-sm text-muted-foreground">
                    {ed.start} – {ed.end}
                  </p>
                </div>
                <p className="text-muted-foreground">{ed.school}</p>
              </CardHeader>
              {ed.details && (
                <CardContent className="text-sm text-muted-foreground">
                  {ed.details}
                </CardContent>
              )}
            </Card>
          ))}
        </div>
      </section>
      )}
    </div>
  );
}
