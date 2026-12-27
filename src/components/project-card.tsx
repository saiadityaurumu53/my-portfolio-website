import Link from "next/link";
import { ArrowRight, ExternalLink } from "lucide-react";

import type { Project } from "@/content/projects";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { GitHubIcon } from "@/components/icons";

export function ProjectCard({ project }: { project: Project }) {
  return (
    <Card className="h-full transition-colors hover:border-foreground/20">
      <CardHeader>
        <CardTitle className="text-lg">
          <Link href={`/projects/${project.slug}`} className="hover:underline">
            {project.title}
          </Link>
        </CardTitle>
        <CardDescription>{project.summary}</CardDescription>
      </CardHeader>
      <CardContent className="flex flex-wrap gap-2">
        {project.tech.map((t) => (
          <Badge key={t} variant="secondary">
            {t}
          </Badge>
        ))}
      </CardContent>
      <CardFooter className="mt-auto gap-2">
        <Button size="sm" variant="outline" asChild>
          <Link href={`/projects/${project.slug}`}>
            Case study <ArrowRight />
          </Link>
        </Button>
        {project.liveUrl && (
          <Button size="sm" variant="ghost" asChild>
            <a href={project.liveUrl} target="_blank" rel="noreferrer">
              <ExternalLink /> Live
            </a>
          </Button>
        )}
        {project.repoUrl && (
          <Button size="sm" variant="ghost" asChild>
            <a href={project.repoUrl} target="_blank" rel="noreferrer">
              <GitHubIcon /> Code
            </a>
          </Button>
        )}
      </CardFooter>
    </Card>
  );
}
