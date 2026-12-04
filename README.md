# Toqa Hassan Fathy | AI & Data Science Portfolio

Personal portfolio built with **Next.js 15 (App Router) · TypeScript · Tailwind CSS v4 · Framer Motion · Lucide**.

## Run locally

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # production build (also type-checks)
```

Requires Node.js 18.18+ (20+ recommended).

## Deploy to Vercel

1. Push this folder to a new GitHub repo (e.g. `toqaZiada/portfolio`).
2. On [vercel.com](https://vercel.com) choose **Add New → Project**, import the repo and keep the defaults (framework: Next.js).
3. After the first deploy, copy your real URL into `site.url` in `src/data/portfolio.ts` and push again (it's used for SEO, the sitemap and social previews).

## Editing content (no component changes needed)

| What | Where |
| --- | --- |
| Name, intro, links, email, photo, highlights, about text | `src/data/portfolio.ts` |
| Education, skills, experience, certifications | `src/data/portfolio.ts` |
| Projects (descriptions, metrics, links, categories) | `src/data/projects.ts` |
| CV file | `public/Toqa_Hassan_CV.pdf` (replace the file, keep the name) |
| Colors, fonts, effects | `src/app/globals.css` (`@theme` block) |

### Placeholders

Entries marked `placeholder: true` (an internship slot, extra certificates/competitions) and the
"Add your photo" / coursework notes appear as dashed **Placeholder** cards so you can see what's missing.
Fill them in, or set `SHOW_PLACEHOLDERS = false` at the top of `src/data/portfolio.ts` to hide them all
before sharing with recruiters.

Things still to add:
- **Profile photo**: put a square image in `public/` (e.g. `public/toqa.jpg`) and set `profile.image = "/toqa.jpg"`.
- **GPA / more coursework**: `education[0].gpa` and `education[0].coursework`.
- **Search Engine project repo link**: add `repo:` to that project in `src/data/projects.ts`.
- **Certificate links**, competitions and future internships.

### Adding a project

Copy any object in `src/data/projects.ts`, change the fields and pick a `visual`
(`spark`, `xray`, `xai`, `fraud`, `sales`, `search`, `wordsearch`, `desktop`) for the generated card art.
Projects with `featured: false` are revealed by the "Show more projects" button.
Each project can be deep-linked: `https://your-site/#project-<slug>`.

## Structure

```
src/
  app/            layout (SEO metadata, fonts, JSON-LD), page, sitemap, robots, OG image, icon
  components/     Navbar, Hero, About, Education, Skills, Projects, Experience, Certifications, Contact, Footer
    projects/     ProjectCard, ProjectModal (details dialog), ProjectVisual (generated artwork)
    ui/           Section, Reveal (scroll animation), Tag, Backdrop, BrandIcons, PlaceholderNote
  data/           portfolio.ts, projects.ts  ← all content lives here
  lib/            cn.ts
public/           Toqa_Hassan_CV.pdf
```

## Notes

- The contact form needs no backend: it opens the visitor's email app with the message pre-filled.
- Animations respect the user's "reduce motion" setting.
- The Streamlit demo for the X-ray project may take a few seconds to wake up if it's been idle.
