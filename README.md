# Portfolio

Personal portfolio site built with **Next.js 15**, **Tailwind CSS 4** and free components from **[Aceternity UI](https://ui.aceternity.com/components)**.

## Edit your content

All text, projects, experience and links live in **[`src/data/portfolio.ts`](src/data/portfolio.ts)**.
Anything marked `TODO` is a placeholder. Search the project for `TODO` to find them all.

- **Photo:** put an image in `public/` (for example `public/me.jpg`) and set `photo: "/me.jpg"` in `profile`. Without a photo, the initials badge is shown.
- **Résumé:** put the PDF in `public/` and set `resumeUrl: "/resume.pdf"` to show a Résumé button.
- Empty `linkedin`, `twitter` or `code` values are hidden automatically.

## Run locally

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # production build (also runs lint + type checks)
```

## Aceternity components used

| Section    | Component |
|------------|-----------|
| Navigation | Floating Navbar (monogram, highlights the section on screen, light/dark toggle; hides while scrolling down) |
| Hero       | Spotlight (new), Flip Words, Hover Border Gradient, with a photo card |
| About      | Text Generate Effect (starts when scrolled into view) |
| Projects   | Glowing Effect on detailed project cards (category, year, role, stats) |
| Highlights | Quote strip and "by the numbers" stat cards (custom) |
| Experience | Timeline |
| Contact    | Background Beams |

They were installed through the shadcn CLI using the registry in `components.json`:

```bash
npx shadcn@latest add @aceternity/<name>
```

Changes made to the generated files: the floating navbar's demo "Login" button was replaced with an `action` slot, and the navbar is now visible at the top of the page; the timeline takes `title`/`description` props and re-measures its height on resize; Hover Border Gradient accepts `href`; and unused imports and lint errors were fixed.

## Deploy on Vercel

1. Push this folder to a new GitHub repository (for example `Sidhu-985/portfolio`).
2. Go to <https://vercel.com/new>, choose your **sidhu-985's projects** team, and **Import** the repository.
3. Vercel detects Next.js automatically. Keep the defaults (Build command `next build`, Output: Next.js). No environment variables are needed.
4. Click **Deploy**. Every push to `main` redeploys; pull requests get preview URLs.

Or use the CLI from this folder:

```bash
npm i -g vercel
vercel           # first run links the project; creates a preview deployment
vercel --prod    # production deployment
```

To use a custom domain: Project → **Settings → Domains**.
