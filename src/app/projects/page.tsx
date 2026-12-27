import type { Metadata } from "next";

import { allTech, projects } from "@/content/projects";
import { PageHeader } from "@/components/section";
import { ProjectGrid } from "@/components/project-grid";

export const metadata: Metadata = {
  title: "Projects",
  description: "Things I've built.",
};

export default function ProjectsPage() {
  return (
    <div>
      <PageHeader
        title="Projects"
        description="A selection of things I've built. Open a project to read the full case study."
      />
      <ProjectGrid projects={projects} tech={allTech} />
    </div>
  );
}
