// ---------------------------------------------------------------------------
// Site content. Everything marked "PLACEHOLDER" is sample text: replace it
// with your own details. All pages read from the files in this folder, so
// editing them updates the whole site.
// ---------------------------------------------------------------------------

export const siteConfig = {
  name: "Sai", // PLACEHOLDER: your full name
  initials: "S",
  title: "Software Engineer", // PLACEHOLDER: your role
  pitch:
    "I build fast, accessible web apps and enjoy turning complex problems into simple products.", // PLACEHOLDER
  location: "Your City, Country", // PLACEHOLDER
  email: "hello@example.com", // PLACEHOLDER: the address the contact form sends to
  url: "https://example.com", // PLACEHOLDER: your live site URL, used for SEO
  resumeUrl: "/resume.pdf", // replace public/resume.pdf with your résumé
  availability: "Open to new opportunities", // PLACEHOLDER
};

export const socials = {
  github: "https://github.com/saiadityaurumu53",
  linkedin: "https://www.linkedin.com/in/your-handle", // PLACEHOLDER
  email: `mailto:${siteConfig.email}`,
};

export const navLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/projects", label: "Projects" },
  { href: "/experience", label: "Experience" },
  { href: "/blog", label: "Blog" },
  { href: "/contact", label: "Contact" },
];

// PLACEHOLDER: a few short paragraphs about you.
export const about = {
  intro: [
    "I'm a software engineer who loves building products that people enjoy using. I work across the stack, with a focus on clean front-end experiences backed by reliable APIs.",
    "Lately I've been working with Next.js, TypeScript and cloud tooling, and I care a lot about performance, accessibility and good developer experience.",
    "Outside of code, I like reading, travelling and learning new things.",
  ],
  photo: "", // PLACEHOLDER: path to your photo in /public, e.g. "/me.jpg"
};

export const skills: { category: string; items: string[] }[] = [
  {
    category: "Languages",
    items: ["TypeScript", "JavaScript", "Python", "SQL"],
  },
  {
    category: "Frontend",
    items: ["React", "Next.js", "Tailwind CSS", "shadcn/ui"],
  },
  {
    category: "Backend",
    items: ["Node.js", "REST APIs", "PostgreSQL", "Prisma"],
  },
  {
    category: "Tools & Cloud",
    items: ["Git", "GitHub Actions", "Docker", "Vercel", "AWS"],
  },
];

export type Experience = {
  role: string;
  company: string;
  location?: string;
  start: string;
  end: string;
  highlights: string[];
  tech?: string[];
};

// PLACEHOLDER: your work history, most recent first.
export const experience: Experience[] = [
  {
    role: "Software Engineer",
    company: "Company Name",
    location: "City",
    start: "2024",
    end: "Present",
    highlights: [
      "Built and shipped customer-facing features used by thousands of users.",
      "Improved page load time by 40% by optimising rendering and data fetching.",
      "Mentored new team members and led code reviews.",
    ],
    tech: ["Next.js", "TypeScript", "PostgreSQL"],
  },
  {
    role: "Software Engineering Intern",
    company: "Another Company",
    location: "City",
    start: "2023",
    end: "2023",
    highlights: [
      "Developed internal tools that saved the team several hours each week.",
      "Wrote tests and documentation for a core service.",
    ],
    tech: ["React", "Node.js"],
  },
];

export type Education = {
  degree: string;
  school: string;
  start: string;
  end: string;
  details?: string;
};

// PLACEHOLDER: your education.
export const education: Education[] = [
  {
    degree: "B.S. in Computer Science",
    school: "University Name",
    start: "2019",
    end: "2023",
    details: "Relevant coursework: Data Structures, Algorithms, Web Development.",
  },
];
