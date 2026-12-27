import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";

import { getPost, posts, readingTime } from "@/content/posts";
import { formatDate } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/blog/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return {};
  return { title: post.title, description: post.summary };
}

export default async function PostPage({ params }: PageProps<"/blog/[slug]">) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();

  return (
    <article className="mx-auto max-w-3xl space-y-8">
      <Button variant="ghost" size="sm" asChild className="-ml-3">
        <Link href="/blog">
          <ArrowLeft /> All posts
        </Link>
      </Button>
      <header className="space-y-3">
        <p className="text-sm text-muted-foreground">
          {formatDate(post.date)} · {readingTime(post)} min read
        </p>
        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">{post.title}</h1>
        <div className="flex flex-wrap gap-2">
          {post.tags.map((tag) => (
            <Badge key={tag} variant="outline">
              {tag}
            </Badge>
          ))}
        </div>
      </header>
      <div className="space-y-5 text-lg leading-relaxed">
        {post.body.map((block, i) =>
          block.startsWith("## ") ? (
            <h2 key={i} className="pt-4 text-2xl font-semibold tracking-tight">
              {block.slice(3)}
            </h2>
          ) : (
            <p key={i} className="text-muted-foreground">
              {block}
            </p>
          )
        )}
      </div>
    </article>
  );
}
