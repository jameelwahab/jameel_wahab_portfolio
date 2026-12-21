# Portfolio — Project Guide for Claude

Personal developer portfolio. Goal: fast, clean, accessible site that showcases my projects (mobile + web) and gets me contacted.

## Stack
- Next.js (App Router) + TypeScript (strict)
- Tailwind CSS for all styling — no CSS modules, no styled-components
- Framer Motion only for subtle animations (fade/slide in, hover). No heavy effects.
- next/image for every image, next/font for fonts
- Deployed on Vercel

Do NOT add other UI libraries, state managers, or dependencies without asking me first.

## Folder structure
```
app/                 # routes (page.tsx, layout.tsx, projects/[slug]/page.tsx)
components/          # one component per file, PascalCase
  sections/          # Hero, About, Projects, Skills, Experience, Contact
  ui/                # Button, Card, Tag, SectionHeading, etc.
data/                # ALL content lives here
  site.ts            # name, title, bio, social links, resume URL
  projects.ts
  skills.ts
  experience.ts
lib/                 # helpers, types
public/              # images, resume.pdf, og image
```

## Rules
- **Content is never hardcoded in components.** Components read from `/data`. If I want to change text, I should only need to edit a data file.
- Shared types go in `lib/types.ts` (Project, Skill, Experience).
- Server Components by default. Add `"use client"` only when needed (interactivity, animation), and keep client components small.
- Mobile-first. Test layouts at 375px, 768px, 1280px.
- Accessibility: semantic HTML (`section`, `nav`, `main`, headings in order), alt text on all images, visible focus states, color contrast AA.
- Dark theme is the default. Use the design tokens below — no random hex values in components.

## Design tokens (edit to taste)
- Background: `zinc-950` · Surface: `zinc-900` · Border: `zinc-800`
- Text: `zinc-100` primary, `zinc-400` muted
- Accent: `emerald-400` (links, highlights, buttons) — use sparingly
- Font: Geist Sans for text, Geist Mono for tags/code
- Max content width: `max-w-5xl`, generous vertical spacing between sections

## Workflow
- Work on ONE feature per task. Don't refactor unrelated files.
- Before saying a task is done, run `npm run lint` and `npm run build` and fix any errors.
- After a task, give me a 2–3 line summary of what changed and which files.
- If something is ambiguous (design or content), ask instead of guessing.

## Commands
- `npm run dev` — local dev (http://localhost:3000)
- `npm run build` — production build
- `npm run lint` — lint
