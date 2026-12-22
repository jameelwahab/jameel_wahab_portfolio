# Portfolio

Personal developer portfolio: a fast, minimal, dark single-page site with a section for each of the following:

- **About**
- **Projects**, each with its own detail page
- **Skills**
- **Experience**
- **Contact**, with a working email form

All text and images come from the files in [`data/`](data). To change the content, edit data only; there's no need to touch components.

## Stack

| | |
|---|---|
| Framework | [Next.js 16](https://nextjs.org) (App Router, Server Components, Cache Components) |
| Language | TypeScript (strict) |
| Styling | Tailwind CSS v4: design tokens in [`app/globals.css`](app/globals.css) |
| Animation | Framer Motion (scroll fade-ins only; respects reduced motion) |
| Fonts / images | `next/font` (Geist, Geist Mono), `next/image` |
| Contact form | Server Action, [zod](https://zod.dev) validation, [Resend](https://resend.com) for email |
| SEO | Metadata API, generated Open Graph images (`next/og`), sitemap, robots, JSON-LD |
| Hosting | [Vercel](https://vercel.com) |

## Getting started

Requires **Node.js 20.9+**.

```bash
npm install
npm run dev        # http://localhost:3000
```

| Command | What it does |
|---|---|
| `npm run dev` | Development server with hot reload |
| `npm run build` | Production build (also type-checks) |
| `npm run start` | Serve the production build |
| `npm run lint` | ESLint |

### Environment variables (optional)

The site runs without any environment variables. Without a Resend key, the Contact section shows an email button (a `mailto:` link) in place of the form.

To enable the form, copy the example file and fill it in:

```bash
cp .env.example .env.local
```

| Variable | Purpose |
|---|---|
| `RESEND_API_KEY` | Enables the contact form. Create a key at [resend.com/api-keys](https://resend.com/api-keys). |
| `CONTACT_TO_EMAIL` | Where messages go. Defaults to `email` in `data/site.ts`. |
| `CONTACT_FROM_EMAIL` | Sender address on a domain verified in Resend. Until it's set, Resend's shared sender is used, which only delivers to your Resend account's email. |
| `NEXT_PUBLIC_SITE_URL` | Your public URL, e.g. `https://example.com`. Used for canonical links, the sitemap and social previews. On Vercel the production domain is detected automatically, so set this only for a custom domain. Setting `url` in `data/site.ts` works the same way. |

`.env.local` is gitignored; never commit real keys.

## Editing content

Everything below lives in [`data/`](data). The shapes are defined in [`lib/types.ts`](lib/types.ts), so your editor autocompletes fields and the build fails if something required is missing.

### `data/site.ts`: you and the site

- **Identity:**
  - `name` and `title` (e.g. "React Native Developer")
  - `tagline` (the one-line pitch in the Hero)
  - `bio` (an array of paragraphs for About)
  - `location`
- **`email`, `resumeUrl` and `socials`:** the resume is a file in `public/` (e.g. `/resume/My_Resume.pdf`). Socials appear in the Hero, Contact and footer; `icon` is one of `github`, `linkedin`, `x` or `email`.
- **`photo`:** the `src` and `alt` text for the About photo. If the file is missing, your initials are shown instead.
- **`nav`:** the header links. A section's heading and its number ("01", "02", …) come from its position here.
- **Page and form text:**
  - `hero`: the button labels
  - `contact`: form labels, placeholders, and success/error messages
  - `notFound`: the 404 page
- **Search and sharing:**
  - `seo.description` and `seo.keywords`: what search engines and link previews show
  - `url`: your public URL (optional, see above)

### `data/projects.ts`: projects

Each entry in `projects` becomes a card on the home page and a page at `/projects/<slug>`. The order in the array is the display order. The previous/next links on detail pages follow the same order.

```ts
{
  slug: "my-app",                      // URL: /projects/my-app (must be unique)
  title: "My App",
  tagline: "One line for the card",
  summary: "1–2 sentences. Also the page's meta description.",
  role: "React Native Developer",
  year: 2025,                          // optional
  platforms: ["cross-platform"],       // "ios" | "android" | "cross-platform" | "web"
  stack: ["React Native", "TypeScript"],
  featured: true,                      // large alternating card vs. compact grid card
  cover: phoneShot("/images/…/home.png", "Describe what the screen shows"),
  gallery: [ /* more phoneShot(...) / storeShot(...) */ ],
  links: [{ label: "App Store", href: "https://…", kind: "app-store" }],
  highlights: ["Optional short bullets at the top of the detail page"],
  sections: [
    { heading: "Overview", body: ["Paragraph…"], bullets: ["Optional", "bullets"] },
  ],
}
```

- **Screenshots:**
  - Put the files in a folder under `public/images/`.
  - For a plain app screenshot, use `phoneShot(src, alt)`. It's displayed inside a phone frame. The optional third argument sets the pixel size if the screenshot isn't the default iPhone size; the `IPHONE_PRO`, `ANDROID_FHD` and other constants at the top of the file cover the common ones.
  - For images that already include a device mockup, like App Store marketing images, use `storeShot(src, alt)`. They're shown as-is.
- **Image formats:**
  - PNG or JPG work everywhere.
  - WebP also works on the site, but not in the generated social preview images.
- **Alt text:** describe what's on the screen. Screen readers read it aloud.
- **Platforms:** these decide the frame and the filter. Mobile platforms get a phone frame and the "Mobile" filter; `web` gets a browser frame and the "Web" filter. Filters with no projects are disabled automatically.
- **`links[].kind`:** picks the icon. The options are `live`, `repo`, `app-store`, `play-store`, `case-study` and `other`.
- **Labels:** `projectFilters`, `platformLabels` and `projectLabels` hold the section's labels, such as "Featured", "Tech stack" and "Screenshots".

### `data/skills.ts`: skills

- **`skillCategories`:** the display order, label and icon for each group.
- **`skills`:** a flat list of `{ name, category }`.
- **Hidden categories:** a category with no skills isn't shown.

### `data/experience.ts`: work history

Jobs are listed newest first and render as a vertical timeline.

```ts
{
  company: "Company",
  companyUrl: "https://…",     // optional, makes the name a link
  role: "React Native Developer",
  type: "full-time",           // optional: full-time | contract | freelance | internship
  location: "Remote",          // optional
  start: "2024-10",            // "YYYY-MM"
  end: null,                   // "YYYY-MM", or null for "Present" (highlighted as current)
  summary: "Optional one-paragraph summary.",
  highlights: ["What you did", "What changed because of it"],
  stack: ["React Native"],     // optional
}
```

The current job (`end: null`) is also used in the structured data (JSON-LD) that search engines read.

### Also generated from your data

Several files are built from your data automatically, so you never edit them:

- the **social preview images** ([`app/opengraph-image.tsx`](app/opengraph-image.tsx) and `app/projects/[slug]/opengraph-image.tsx`)
- the **favicon**, which shows your initials ([`app/icon.tsx`](app/icon.tsx))
- the **sitemap**
- the **JSON-LD** that search engines read

## Project structure

```
app/                  routes, layout, metadata, OG images, sitemap, robots
  projects/[slug]/    project detail pages
components/
  sections/           Hero, About, Projects, Skills, Experience, Contact
  project/            project cards, phone/browser frames, gallery, filter
  ui/                 Button, Card, Tag, SectionHeading, Container, Icon, FadeIn
data/                 all site content (edit these)
lib/                  types, helpers, SEO, contact form action
public/               images and resume
```

## Conventions

- **Content lives in `data/`.** Components only read it.
- **Server Components by default.** `"use client"` is used only where interaction needs it: the mobile menu, the project filter, the contact form, and scroll animations.
- **Design tokens, not raw colours.** Use `bg-background`, `bg-surface`, `border-border`, `text-foreground`, `text-muted`, `text-accent` and `text-danger` (defined in `app/globals.css`).
- **Accessibility:** semantic sections and ordered headings, alt text on every image, visible keyboard focus, and AA contrast.
- **Before committing,** run `npm run lint` and `npm run build`.

## Deploying

Push to GitHub and import the repo in [Vercel](https://vercel.com/new). No configuration is needed. To enable the contact form, add the [environment variables](#environment-variables-optional) in the Vercel project settings, then redeploy.
