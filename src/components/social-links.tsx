import { Mail } from "lucide-react";

import { socials } from "@/content/site";
import { Button } from "@/components/ui/button";
import { GitHubIcon, LinkedInIcon } from "@/components/icons";

export function SocialLinks() {
  return (
    <div className="flex items-center gap-1">
      <Button variant="ghost" size="icon" asChild>
        <a href={socials.github} target="_blank" rel="noreferrer" aria-label="GitHub">
          <GitHubIcon className="size-5" />
        </a>
      </Button>
      <Button variant="ghost" size="icon" asChild>
        <a href={socials.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn">
          <LinkedInIcon className="size-5" />
        </a>
      </Button>
      {socials.email && (
        <Button variant="ghost" size="icon" asChild>
          <a href={socials.email} aria-label="Email">
            <Mail className="size-5" />
          </a>
        </Button>
      )}
    </div>
  );
}
