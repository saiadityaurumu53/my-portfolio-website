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

All text lives in `src/content/`. Fields left empty (`""`) are hidden on the site until you fill them in:

- `src/content/site.ts`: name, title, pitch, email, social links, bio, skills, experience and education
- `src/content/projects.ts`: projects and their case studies
- `src/content/posts.ts`: blog posts

To add a résumé, put the PDF in `public/` and set `siteConfig.resumeUrl`. To add a photo, put it in `public/` and set `about.photo`. Setting `siteConfig.email` shows the email link and contact form.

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

Import the repository in [Vercel](https://vercel.com/new) and deploy. The site URL used for SEO comes from Vercel automatically; set `NEXT_PUBLIC_SITE_URL` if you use a custom domain.
