// Projects. Each one gets a card on /projects and a case study page at
// /projects/<slug>. Drawn from the README files in github.com/saiadityaurumu53.

export type Project = {
  slug: string;
  title: string;
  summary: string;
  tech: string[];
  featured?: boolean;
  liveUrl?: string;
  repoUrl?: string;
  year: string;
  context?: string; // e.g. the hackathon it was built for
  caseStudy: {
    overview: string;
    built: string[];
    highlights?: string[];
  };
};

const gh = (repo: string) => `https://github.com/saiadityaurumu53/${repo}`;

export const projects: Project[] = [
  {
    slug: "ai-healthcare-appointment-assistant",
    title: "AI Healthcare Appointment Assistant",
    summary:
      "A conversational assistant that lets patients book, cancel and check doctor appointments in plain language, with SMS and email confirmations.",
    tech: ["Amazon Bedrock", "Next.js", "shadcn/ui", "Flask", "DynamoDB", "Amazon SNS"],
    featured: true,
    repoUrl: gh("AI-powered-Healthcare-Appointment"),
    year: "2025",
    context: "AWS AI Agent Global Hackathon 2025",
    caseStudy: {
      overview:
        "Sunrise Medical AI Appointment Assistant combines conversational AI with real-time scheduling, so patients can chat naturally to see available doctors and manage appointments.",
      built: [
        "A Next.js web portal with Home, Doctors and Chat pages, built with shadcn/ui and Tailwind CSS.",
        "A Flask REST API that uses Amazon Bedrock to turn chat messages into structured intents such as booking or cancelling.",
        "A model fallback chain: Claude 3.5 Sonnet for intent extraction, Claude 3 Haiku as a lightweight fallback and Titan Text for conversation.",
        "DynamoDB tables for doctors and appointments, and Amazon SNS for email and SMS notifications.",
      ],
      highlights: [
        "Book, cancel or check appointments through natural conversation",
        "Serverless, scalable AWS architecture with IAM-based security",
      ],
    },
  },
  {
    slug: "resume-ai-assistant",
    title: "Resume AI Assistant",
    summary:
      "Chat with your résumé and compare it against a job description to find gaps and strong matches, using retrieval-augmented generation.",
    tech: ["LangChain", "NVIDIA NIM", "FAISS", "Mixtral 8x22B", "Streamlit", "Python"],
    featured: true,
    repoUrl: gh("Resume_AI_Assistant_Project"),
    year: "2024",
    context: "NVIDIA and LangChain Generative AI Agents Developer Contest",
    caseStudy: {
      overview:
        "Students often have the right skills but struggle to tailor their résumé to each job. This assistant analyses both the résumé and the job description and explains how well they match.",
      built: [
        "A \"chat with your résumé\" chatbot that stores the résumé in a FAISS vector database and answers questions with RAG.",
        "A comparison tool that summarises the key requirements of a job description and highlights gaps and strong matches.",
        "Integration with NVIDIA NIM through LangChain's NVIDIA connectors, using the Mixtral 8x22B Instruct model.",
        "A Streamlit interface with the comparison tool in the sidebar and the chatbot in the main panel.",
      ],
    },
  },
  {
    slug: "application-metrics-dashboard",
    title: "Application Metrics Dashboard",
    summary:
      "A prototype APM-style monitoring platform that stores 100K+ time-series metrics and uses LLMs to explain performance spikes and regressions.",
    tech: ["Next.js", "Django REST Framework", "InfluxDB", "Amazon Bedrock", "OpenAI", "Telegraf"],
    featured: true,
    repoUrl: gh("Application-Metrics-Project"),
    year: "2025",
    context: "InfluxDB Hackathon winner",
    caseStudy: {
      overview:
        "A monitoring tool that collects, stores and visualises server metrics, then turns spikes, baselines and regressions into plain-language insights.",
      built: [
        "Telegraf ingestion of load and CPU telemetry into InfluxDB 3, handling 100K+ time-series metrics.",
        "LLM-driven summaries through the OpenAI API and Amazon Bedrock that explain what changed and why it matters.",
        "A Django REST Framework back end with JWT sign-up and sign-in and role-based access.",
        "A Next.js front end styled with shadcn/ui and Tailwind CSS, with charts built in Recharts.",
      ],
      highlights: ["Won the InfluxDB Hackathon (July 2025)"],
    },
  },
  {
    slug: "weather-ai",
    title: "Weather AI",
    summary:
      "A weather dashboard that shows live conditions for any city in the world, designed to pair weather data with LLM insights.",
    tech: ["Next.js", "TypeScript", "Tremor", "GraphQL", "StepZen", "Tailwind CSS"],
    repoUrl: gh("weather_ai"),
    year: "2024",
    caseStudy: {
      overview:
        "The aim was a weather app that shows live weather parameters for any location and brings in large language model capabilities like OpenAI to explain them.",
      built: [
        "Country and city pickers that lead to a detailed weather page with an information panel and charts.",
        "A GraphQL endpoint built with StepZen and queried with Apollo Client.",
        "Dashboard components built with Tremor and Tailwind CSS, deployed on Vercel.",
      ],
    },
  },
  {
    slug: "pdf-ai-chatter",
    title: "PDF AI Chatter",
    summary:
      "A full-stack app for uploading PDFs and chatting with them, with user accounts and a serverless Postgres database.",
    tech: ["Next.js", "Clerk", "Neon Postgres", "Drizzle ORM", "AWS S3", "TanStack Query"],
    repoUrl: gh("pdf_aichatter_fullstack"),
    year: "2024",
    caseStudy: {
      overview:
        "A web app where signed-in users upload PDF documents and ask questions about them.",
      built: [
        "Authentication with Clerk.",
        "Drag-and-drop PDF uploads stored in AWS S3.",
        "A Neon serverless Postgres database accessed through Drizzle ORM.",
      ],
    },
  },
  {
    slug: "finetuning-llms",
    title: "Fine-tuning LLMs",
    summary: "Notebooks for fine-tuning open large language models such as Llama 3 on Google Colab.",
    tech: ["Python", "Llama 3", "Google Colab", "Fine-tuning"],
    repoUrl: gh("Finetuning-LLM-models"),
    year: "2025",
    caseStudy: {
      overview:
        "A hands-on exploration of adapting open-source LLMs to new tasks with limited compute.",
      built: ["A Colab notebook that fine-tunes a Llama 3 model."],
    },
  },
  {
    slug: "svhn-digit-classification",
    title: "SVHN Digit Classification",
    summary:
      "Neural network and deep learning models that classify house-number digits from the Street View House Numbers dataset.",
    tech: ["Python", "Deep Learning", "Neural Networks", "scikit-learn"],
    repoUrl: gh("CSE575-Project-ClassificationUsingNeuralNetworksandDeepLearning-SVHN-"),
    year: "2023",
    context: "Arizona State University, CSE 575",
    caseStudy: {
      overview:
        "An image classification project on the SVHN dataset of 32x32 digit images taken from Google Street View.",
      built: [
        "Data loading and min-max normalisation of the images, with one-hot encoded labels.",
        "Neural network and deep learning classifiers, with a written report of the results.",
      ],
    },
  },
];

export function getProject(slug: string) {
  return projects.find((p) => p.slug === slug);
}

export const allTech = Array.from(new Set(projects.flatMap((p) => p.tech))).sort();
