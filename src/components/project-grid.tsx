"use client";

import { useState } from "react";

import type { Project } from "@/content/projects";
import { Button } from "@/components/ui/button";
import { ProjectCard } from "@/components/project-card";

export function ProjectGrid({
  projects,
  tech,
}: {
  projects: Project[];
  tech: string[];
}) {
  const [filter, setFilter] = useState<string | null>(null);
  const shown = filter ? projects.filter((p) => p.tech.includes(filter)) : projects;

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by technology">
        <Button
          size="sm"
          variant={filter === null ? "default" : "outline"}
          onClick={() => setFilter(null)}
        >
          All
        </Button>
        {tech.map((t) => (
          <Button
            key={t}
            size="sm"
            variant={filter === t ? "default" : "outline"}
            onClick={() => setFilter(t)}
          >
            {t}
          </Button>
        ))}
      </div>
      <div className="grid gap-6 sm:grid-cols-2">
        {shown.map((project) => (
          <ProjectCard key={project.slug} project={project} />
        ))}
      </div>
    </div>
  );
}
