// ---------------------------------------------------------------------------
// Site content. All pages read from the files in this folder, so editing
// them updates the whole site. Fields left empty ("") are hidden on the site
// until you fill them in.
// ---------------------------------------------------------------------------

const vercelUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL;

export const siteConfig = {
  name: "Sai Aditya Urumu",
  shortName: "Sai",
  initials: "SA",
  title: "AI Forward Deployed Engineer",
  company: "Deloitte",
  pitch:
    "I build full-stack, AI-powered applications that solve real-world problems.",
  location: "Dallas-Fort Worth Metroplex",
  // Public contact email. Leave empty to hide the email link and contact form.
  email: "",
  // Live site URL, used for SEO. Set NEXT_PUBLIC_SITE_URL to use a custom domain.
  url:
    process.env.NEXT_PUBLIC_SITE_URL ??
    (vercelUrl ? `https://${vercelUrl}` : "http://localhost:3000"),
  // Put your résumé in /public (e.g. /resume.pdf) and set the path here.
  resumeUrl: "",
  // Short status shown as a badge on the home page. Leave empty to hide.
  availability: "",
};

export const socials = {
  github: "https://github.com/saiadityaurumu53",
  linkedin: "https://www.linkedin.com/in/sai-aditya-urumu",
  email: siteConfig.email ? `mailto:${siteConfig.email}` : "",
};

export const navLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/projects", label: "Projects" },
  { href: "/experience", label: "Experience" },
  { href: "/blog", label: "Blog" },
  { href: "/contact", label: "Contact" },
];

export const about = {
  intro: [
    "I'm an AI Forward Deployed Engineer at Deloitte, based in the Dallas-Fort Worth area, where I build and deliver AI-powered solutions.",
    "I enjoy building full-stack AI applications end to end, from Python back ends and LLM pipelines to Next.js front ends. I keep learning across deep learning, generative AI and full-stack development with Python and TypeScript.",
    "I've built projects for hackathons and developer contests, including an AI appointment assistant on Amazon Bedrock and a résumé assistant using retrieval-augmented generation. I'm always happy to collaborate on AI applications that solve real-world problems.",
  ],
  photo: "", // path to a photo in /public, e.g. "/me.jpg"
};

export const skills: { category: string; items: string[] }[] = [
  {
    category: "AI & LLMs",
    items: [
      "Generative AI",
      "LLM fine-tuning",
      "RAG",
      "LangChain",
      "Amazon Bedrock",
      "NVIDIA NIM",
      "FAISS",
    ],
  },
  {
    category: "Languages",
    items: ["Python", "TypeScript", "JavaScript"],
  },
  {
    category: "Frontend",
    items: ["Next.js", "React", "Tailwind CSS", "shadcn/ui"],
  },
  {
    category: "Backend & Data",
    items: ["Flask", "Django REST Framework", "PostgreSQL", "DynamoDB", "InfluxDB"],
  },
  {
    category: "Cloud & Tools",
    items: ["AWS", "Vercel", "Docker", "Git"],
  },
];

export type Experience = {
  role: string;
  company: string;
  location?: string;
  start?: string;
  end: string;
  highlights?: string[];
  tech?: string[];
};

// Work history, most recent first.
export const experience: Experience[] = [
  {
    role: "AI Forward Deployed Engineer",
    company: "Deloitte",
    location: "Dallas-Fort Worth Metroplex",
    end: "Present",
  },
];

export function formatRange(job: { start?: string; end: string }) {
  return job.start ? `${job.start} – ${job.end}` : job.end;
}

export type Education = {
  degree: string;
  school: string;
  start: string;
  end: string;
  details?: string;
};

// Education. The section is hidden while this list is empty.
export const education: Education[] = [];
