# Judo Joel Singh — Portfolio

A minimal brutalist developer portfolio built with Next.js, TypeScript and CSS.

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Before publishing

1. Replace `add-your-email@example.com` in `src/app/page.tsx` and `src/components/Terminal.tsx`.
2. Replace the generic LinkedIn URL in `src/app/page.tsx` with your actual profile.
3. Check every project description and status in `src/data/projects.ts`.
4. Replace the GitHub profile links with individual repository links when those repositories are public.
5. Add your resume as `public/resume.pdf` and add a download link if you want it on the site.
6. Replace the Open Graph metadata and add your real domain in `src/app/layout.tsx`.
7. Add real project screenshots under `public/projects/` when available.

## Project structure

- `src/app/page.tsx` — homepage sections and project cards
- `src/app/globals.css` — complete visual system and responsive styling
- `src/components/Terminal.tsx` — interactive portfolio terminal
- `src/data/projects.ts` — project content and statuses

## Validation

```bash
npm run build
```

The site is intentionally frontend-only. No database, authentication or API keys are required.
