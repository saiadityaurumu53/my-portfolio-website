import type { Metadata } from "next";
import { Mail, MapPin } from "lucide-react";

import { siteConfig, socials } from "@/content/site";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ContactForm } from "@/components/contact-form";
import { GitHubIcon, LinkedInIcon } from "@/components/icons";
import { PageHeader } from "@/components/section";

export const metadata: Metadata = {
  title: "Contact",
  description: `Get in touch with ${siteConfig.name}.`,
};

export default function ContactPage() {
  const links = [
    ...(socials.email ? [{ label: siteConfig.email, href: socials.email, icon: Mail }] : []),
    { label: "LinkedIn", href: socials.linkedin, icon: LinkedInIcon },
    { label: "GitHub", href: socials.github, icon: GitHubIcon },
  ];

  return (
    <div>
      <PageHeader
        title="Contact"
        description={
          siteConfig.email
            ? "Have a project, role or question in mind? Send me a message and I'll get back to you."
            : "Have a project, role or question in mind? The best way to reach me is on LinkedIn."
        }
      />
      <div
        className={
          siteConfig.email ? "grid gap-10 md:grid-cols-[1fr_280px]" : "max-w-sm"
        }
      >
        {siteConfig.email && <ContactForm />}
        <Card className="h-fit">
          <CardHeader>
            <CardTitle>Elsewhere</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {links.map(({ label, href, icon: Icon }) => (
              <a
                key={label}
                href={href}
                target={href.startsWith("http") ? "_blank" : undefined}
                rel="noreferrer"
                className="flex items-center gap-3 text-sm text-muted-foreground hover:text-foreground"
              >
                <Icon className="size-4" /> {label}
              </a>
            ))}
            <p className="flex items-center gap-3 text-sm text-muted-foreground">
              <MapPin className="size-4" /> {siteConfig.location}
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
