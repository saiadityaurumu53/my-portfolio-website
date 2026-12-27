import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { about, siteConfig, skills } from "@/content/site";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { PageHeader, SectionHeading } from "@/components/section";

export const metadata: Metadata = {
  title: "About",
  description: `About ${siteConfig.name}`,
};

export default function AboutPage() {
  return (
    <div className="space-y-12">
      <div className="grid items-start gap-10 md:grid-cols-[1fr_220px]">
        <div>
          <PageHeader title="About me" description={siteConfig.pitch} />
          <div className="space-y-4 text-lg leading-relaxed">
            {about.intro.map((paragraph, i) => (
              <p key={i}>{paragraph}</p>
            ))}
          </div>
        </div>
        <div className="mx-auto flex aspect-square w-48 items-center justify-center overflow-hidden rounded-2xl border bg-muted text-5xl font-semibold text-muted-foreground md:w-full">
          {about.photo ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={about.photo}
              alt={siteConfig.name}
              className="size-full object-cover"
            />
          ) : (
            siteConfig.initials
          )}
        </div>
      </div>

      <Separator />

      <section>
        <SectionHeading title="Skills" />
        <div className="grid gap-6 sm:grid-cols-2">
          {skills.map((group) => (
            <div key={group.category} className="space-y-3">
              <h3 className="text-sm font-medium text-muted-foreground">
                {group.category}
              </h3>
              <div className="flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <Badge key={item} variant="secondary">
                    {item}
                  </Badge>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <div className="flex flex-wrap gap-3">
        <Button asChild>
          <Link href="/experience">
            See my experience <ArrowRight />
          </Link>
        </Button>
        <Button variant="outline" asChild>
          <Link href="/contact">Get in touch</Link>
        </Button>
      </div>
    </div>
  );
}
