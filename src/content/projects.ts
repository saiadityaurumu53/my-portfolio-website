// PLACEHOLDER projects. Replace with your own work.
// Each project gets a card on /projects and a case study page at
// /projects/<slug>.

export type Project = {
  slug: string;
  title: string;
  summary: string;
  tech: string[];
  featured?: boolean;
  liveUrl?: string;
  repoUrl?: string;
  year: string;
  caseStudy: {
    problem: string;
    role: string;
    approach: string[];
    results: string[];
    lessons?: string;
  };
};

export const projects: Project[] = [
  {
    slug: "task-flow",
    title: "TaskFlow",
    summary:
      "A collaborative task manager with real-time updates, drag-and-drop boards and team workspaces.",
    tech: ["Next.js", "TypeScript", "PostgreSQL", "Tailwind CSS"],
    featured: true,
    liveUrl: "https://example.com",
    repoUrl: "https://github.com/saiadityaurumu53",
    year: "2025",
    caseStudy: {
      problem:
        "Small teams were juggling tasks across chat, spreadsheets and email, and nobody had a clear view of who was doing what.",
      role: "Solo project: design, front end, back end and deployment.",
      approach: [
        "Designed a simple board-based UI with drag-and-drop columns.",
        "Used server actions and optimistic updates so changes feel instant.",
        "Added workspaces and invites so whole teams can share boards.",
      ],
      results: [
        "Used daily by a small group of beta testers.",
        "Lighthouse performance score above 95.",
      ],
      lessons:
        "Shipping a small, polished core first made it much easier to add features later.",
    },
  },
  {
    slug: "weather-now",
    title: "WeatherNow",
    summary:
      "A clean weather dashboard with hourly forecasts, location search and saved cities.",
    tech: ["React", "TypeScript", "REST API", "Chart.js"],
    featured: true,
    liveUrl: "https://example.com",
    repoUrl: "https://github.com/saiadityaurumu53",
    year: "2024",
    caseStudy: {
      problem:
        "Most weather sites are cluttered with ads and hard to read at a glance.",
      role: "Solo project.",
      approach: [
        "Built a focused dashboard that shows only what matters.",
        "Cached API responses to keep the app fast and within rate limits.",
        "Added charts for temperature and rain over the next 24 hours.",
      ],
      results: ["Loads in under one second on a typical connection."],
    },
  },
  {
    slug: "dev-notes",
    title: "DevNotes",
    summary:
      "A markdown note-taking app for developers with code highlighting, tags and full-text search.",
    tech: ["Next.js", "Prisma", "SQLite", "shadcn/ui"],
    featured: true,
    repoUrl: "https://github.com/saiadityaurumu53",
    year: "2024",
    caseStudy: {
      problem:
        "I wanted one place to keep code snippets and learning notes that was fast to search.",
      role: "Solo project.",
      approach: [
        "Stored notes as markdown with tags for easy filtering.",
        "Added full-text search and keyboard shortcuts for quick capture.",
      ],
      results: ["Now my main tool for keeping technical notes."],
    },
  },
  {
    slug: "budget-buddy",
    title: "Budget Buddy",
    summary:
      "A personal finance tracker that sorts spending into categories and shows monthly trends.",
    tech: ["Python", "FastAPI", "React"],
    year: "2023",
    repoUrl: "https://github.com/saiadityaurumu53",
    caseStudy: {
      problem: "Tracking spending by hand in spreadsheets took too long.",
      role: "Team of two: I built the API and the charts.",
      approach: [
        "Built a FastAPI back end with category rules.",
        "Made a React front end with monthly charts.",
      ],
      results: ["Cut the time spent on monthly budgeting to a few minutes."],
    },
  },
];

export function getProject(slug: string) {
  return projects.find((p) => p.slug === slug);
}

export const allTech = Array.from(new Set(projects.flatMap((p) => p.tech))).sort();
