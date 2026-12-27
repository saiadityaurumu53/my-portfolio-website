// ---------------------------------------------------------------------------
// Site content. All pages read from the files in this folder, so editing
// them updates the whole site. Fields left empty ("") are hidden on the site
// until you fill them in.
// ---------------------------------------------------------------------------

const vercelUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL;

export const siteConfig = {
  name: "Sai Aditya Urumu",
  shortName: "Sai Aditya",
  initials: "SA",
  title: "AI Forward Deployed Engineer",
  company: "Deloitte",
  pitch:
    "I design and ship production-grade distributed systems and AI-powered applications, from multi-agent systems to cloud-native platforms.",
  location: "Dallas-Fort Worth Metroplex",
  // Public contact email. Leave empty to hide the email link and contact form.
  email: "saiadityaurumu53@gmail.com",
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
    "I'm an AI Forward Deployed Engineer at Deloitte, based in the Dallas-Fort Worth area, with 5+ years of experience designing and delivering production-grade distributed systems and AI-powered applications.",
    "My background is in backend engineering with Python, Java and TypeScript, clean architecture, REST API design and cloud-native deployments on AWS. I've built multi-agent AI systems with LangChain, LangGraph, MCP and A2A protocols, including agentic infrastructure automation for Cisco data centers.",
    "I care about strong engineering fundamentals across the whole lifecycle, from system design and CI/CD to observability and running systems in production. I hold a Master's in Computer Science from Arizona State University.",
  ],
  photo: "", // path to a photo in /public, e.g. "/me.jpg"
};

export const skills: { category: string; items: string[] }[] = [
  {
    category: "Agentic AI & LLMs",
    items: [
      "LangChain",
      "LangGraph",
      "LlamaIndex",
      "OpenAI Agents SDK",
      "MCP",
      "A2A",
      "RAG",
      "Multi-agent orchestration",
      "Prompt engineering",
    ],
  },
  {
    category: "LLM providers & safety",
    items: [
      "OpenAI",
      "Anthropic Claude",
      "Amazon Bedrock",
      "Google Gemini",
      "Meta Llama",
      "Guardrails",
      "OWASP LLM Top 10",
    ],
  },
  {
    category: "Languages & backend",
    items: [
      "Python",
      "Java",
      "TypeScript",
      "JavaScript",
      "SQL",
      "Spring Boot",
      "Django",
      "Flask",
      "REST APIs",
      "WebSockets",
    ],
  },
  {
    category: "Cloud & databases",
    items: [
      "AWS",
      "EKS",
      "Lambda",
      "Step Functions",
      "DynamoDB",
      "PostgreSQL",
      "MySQL",
      "MongoDB",
      "Redis",
      "Pinecone",
      "ChromaDB",
      "pgvector",
    ],
  },
  {
    category: "CI/CD & DevOps",
    items: [
      "Docker",
      "Kubernetes",
      "Terraform",
      "Jenkins",
      "GitHub Actions",
      "ArgoCD",
      "GitOps",
    ],
  },
  {
    category: "Frontend & observability",
    items: [
      "React",
      "Next.js",
      "Tailwind CSS",
      "shadcn/ui",
      "OpenTelemetry",
      "LangSmith",
      "Grafana",
      "Prometheus",
    ],
  },
];

export type Experience = {
  role: string;
  company: string;
  location?: string;
  start?: string;
  end?: string;
  highlights?: string[];
  tech?: string[];
};

// Work history, most recent first.
export const experience: Experience[] = [
  {
    role: "AI Forward Deployed Engineer",
    company: "Deloitte",
    location: "Dallas-Fort Worth Metroplex",
    start: "Sep 2026",
    end: "Present",
  },
  {
    role: "AI Software Engineer 2",
    company: "Vzure Solutions LLC (client: Cisco)",
    location: "Dallas, TX",
    start: "Jan 2024",
    end: "Jul 2026",
    highlights: [
      "Designed a multi-agent AI system for Cisco data center automation, with a Network Helper Agent that provisions VMs, networking and storage through Cisco Intersight and UCS APIs, using LangGraph, the OpenAI Agents SDK, MCP and the A2A protocol.",
      "Architected and led full-stack development of Advensis, an enterprise AI platform on Django REST Framework, React and AWS, supporting GPT-4, Claude and Llama through Amazon Bedrock across 3 customer environments with sub-second latency.",
      "Built distributed task orchestration with AWS Step Functions and Lambda, including model routing, prompt caching and end-to-end observability with CloudWatch and OpenTelemetry.",
      "Built a production RAG system with Django, Celery, RabbitMQ and ChromaDB, with fault-tolerant async ingestion across 500+ enterprise documents.",
      "Implemented reusable AI safety guardrails and OWASP LLM Top 10 controls: input and output filtering, schema validation, PII detection and hallucination mitigation.",
      "Owned the AWS deployment lifecycle with Docker, EKS and Terraform, plus Jenkins, GitHub Actions and ArgoCD pipelines with blue/green deployments.",
    ],
    tech: ["LangGraph", "MCP", "Amazon Bedrock", "Django", "React", "AWS", "Terraform"],
  },
  {
    role: "Software Developer, AI",
    company: "Arizona State University",
    location: "Tempe, AZ",
    start: "Jun 2023",
    end: "Jan 2024",
    highlights: [
      "Built a proof-of-concept RAG assistant for course content with Python, Django and Amazon Bedrock, covering PDF parsing, chunking, embedding and citation-backed answers.",
      "Indexed content in Pinecone with per-course namespaces and metadata filtering, and built JWT-secured REST APIs with Redis caching to cut LLM calls and latency.",
    ],
    tech: ["Python", "Django", "Amazon Bedrock", "Pinecone", "Redis"],
  },
  {
    role: "Software Engineer",
    company: "Tata Consultancy Services",
    location: "Hyderabad, India",
    start: "Apr 2019",
    end: "Jul 2021",
    highlights: [
      "Developed Java and Spring Boot services for an enterprise payroll authentication platform, integrating ML risk scoring to trigger adaptive step-up MFA.",
      "Containerized microservices with Docker on OpenShift and ran Jenkins CI/CD with blue/green, zero-downtime releases.",
    ],
    tech: ["Java", "Spring Boot", "Docker", "OpenShift", "Jenkins"],
  },
];

export function formatRange(job: { start?: string; end?: string }) {
  if (job.start && job.end) return `${job.start} – ${job.end}`;
  return job.start ?? job.end ?? "";
}

export type Education = {
  degree: string;
  school: string;
  start: string;
  end: string;
  details?: string;
};

// Education. The section is hidden while this list is empty.
export const education: Education[] = [
  {
    degree: "Master of Science in Computer Science",
    school: "Arizona State University, Tempe, AZ",
    start: "Aug 2021",
    end: "May 2023",
  },
  {
    degree: "BTech in Electronics and Communication Engineering",
    school: "GITAM University, India",
    start: "Aug 2015",
    end: "May 2019",
  },
];
