// PLACEHOLDER blog posts. Replace or remove. Each post's body is a list of
// paragraphs; headings start with "## ".

export type Post = {
  slug: string;
  title: string;
  summary: string;
  date: string; // YYYY-MM-DD
  tags: string[];
  body: string[];
};

export const posts: Post[] = [
  {
    slug: "building-my-portfolio",
    title: "Building my portfolio with Next.js and shadcn/ui",
    summary:
      "Why I picked Next.js and shadcn/ui for this site, and what I learned along the way.",
    date: "2026-12-27",
    tags: ["Next.js", "shadcn/ui"],
    body: [
      "This site is built with Next.js using the App Router, styled with Tailwind CSS and shadcn/ui components.",
      "## Why this stack",
      "Next.js gives me fast static pages and great SEO out of the box. shadcn/ui gives me well-designed, accessible components that I own and can change freely.",
      "## What's next",
      "I plan to keep adding projects and writing about what I learn.",
    ],
  },
];

export function getPost(slug: string) {
  return posts.find((p) => p.slug === slug);
}

export function readingTime(post: Post) {
  const words = post.body.join(" ").split(/\s+/).length;
  return Math.max(1, Math.round(words / 200));
}

export const sortedPosts = [...posts].sort((a, b) => b.date.localeCompare(a.date));
