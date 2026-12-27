import type { Metadata } from "next";
import Link from "next/link";

import { readingTime, sortedPosts } from "@/content/posts";
import { formatDate } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { PageHeader } from "@/components/section";

export const metadata: Metadata = {
  title: "Blog",
  description: "Notes and articles.",
};

export default function BlogPage() {
  return (
    <div>
      <PageHeader title="Blog" description="Notes on what I'm building and learning." />
      {sortedPosts.length === 0 ? (
        <p className="text-muted-foreground">No posts yet. Check back soon.</p>
      ) : (
        <ul className="divide-y">
          {sortedPosts.map((post) => (
            <li key={post.slug} className="py-6 first:pt-0">
              <Link href={`/blog/${post.slug}`} className="group block space-y-2">
                <p className="text-sm text-muted-foreground">
                  {formatDate(post.date)} · {readingTime(post)} min read
                </p>
                <h2 className="text-xl font-semibold group-hover:underline">
                  {post.title}
                </h2>
                <p className="text-muted-foreground">{post.summary}</p>
                <div className="flex flex-wrap gap-2">
                  {post.tags.map((tag) => (
                    <Badge key={tag} variant="outline">
                      {tag}
                    </Badge>
                  ))}
                </div>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
