# my-portfolio-website

Personal portfolio built with [Next.js](https://nextjs.org) (App Router, TypeScript), [Tailwind CSS](https://tailwindcss.com) and [shadcn/ui](https://ui.shadcn.com).

## Pages

| Route | What it shows |
| --- | --- |
| `/` | Hero, featured projects, work experience, skills, latest posts, contact call-to-action |
| `/about` | Bio, photo and skills |
| `/projects` | Project cards with a technology filter |
| `/projects/[slug]` | Case study for each project |
| `/experience` | Work history timeline, education and résumé download |
| `/blog`, `/blog/[slug]` | Articles |
| `/contact` | Contact form (opens the visitor's email app) and social links |

Also included: light and dark mode, a mobile menu, SEO metadata, `sitemap.xml`, `robots.txt` and a custom 404 page.

## Editing your content

All text lives in `src/content/`. Values marked `PLACEHOLDER` are sample text to replace:

- `src/content/site.ts`: name, title, pitch, email, social links, bio, skills, experience and education
- `src/content/projects.ts`: projects and their case studies
- `src/content/posts.ts`: blog posts

Replace `public/resume.pdf` with your résumé, and add a photo to `public/` and set `about.photo` in `site.ts`.

## Development

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # production build
npm run lint
```

## Adding shadcn/ui components

```bash
npx shadcn@latest add dialog
```

Components live in `src/components/ui/`.

## Deploying

Import the repository in [Vercel](https://vercel.com/new) and deploy. Then set `siteConfig.url` in `src/content/site.ts` to your live URL.
