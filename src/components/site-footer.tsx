import { siteConfig } from "@/content/site";
import { SocialLinks } from "@/components/social-links";

async function CopyrightYear() {
  "use cache";
  return new Date().getFullYear();
}

export function SiteFooter() {
  return (
    <footer className="border-t">
      <div className="container mx-auto flex max-w-5xl flex-col items-center justify-between gap-4 px-4 py-8 sm:flex-row">
        <p className="text-sm text-muted-foreground">
          © <CopyrightYear /> {siteConfig.name}. Built with Next.js and
          shadcn/ui.
        </p>
        <SocialLinks />
      </div>
    </footer>
  );
}
