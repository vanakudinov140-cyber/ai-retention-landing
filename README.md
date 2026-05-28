# RetainAI Landing

Premium B2B AI SaaS landing page for an enterprise customer-retention platform.
The site presents a cinematic hero, AI CRM dashboard preview, retention analytics,
trust indicators, product storytelling, and a Vercel-ready production setup.

## Screenshots

Add final production screenshots here after deployment.

- Desktop hero: `docs/screenshots/desktop-hero.png`
- Mobile hero: `docs/screenshots/mobile-hero.png`
- Product dashboard: `docs/screenshots/dashboard-preview.png`
- Full page: `docs/screenshots/full-page.png`

## Tech Stack

- [Next.js](https://nextjs.org/) 16 with App Router
- [React](https://react.dev/) 19
- [TypeScript](https://www.typescriptlang.org/)
- [Tailwind CSS](https://tailwindcss.com/) 4
- ESLint with `eslint-config-next`
- Turbopack for development and production build
- `next/font` optimized typography with Manrope and Geist Mono

## Local Setup

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Open the project locally:

```text
http://localhost:3000
```

## Quality Checks

Run ESLint:

```bash
npm run lint
```

Create a production build:

```bash
npm run build
```

Start the production server after building:

```bash
npm run start
```

## Deployment To Vercel

This project is optimized for Vercel deployment.

1. Push the repository to GitHub.
2. Open [Vercel](https://vercel.com/).
3. Click **Add New Project**.
4. Import the GitHub repository.
5. Keep the default framework preset: **Next.js**.
6. Build command: `npm run build`.
7. Install command: `npm install`.
8. Output directory: leave empty, Vercel detects Next.js automatically.
9. Click **Deploy**.

After deployment, update `metadataBase` in `src/app/layout.tsx` to your final
production domain for canonical URLs and Open Graph metadata.

## Project Structure

```text
src/
├─ app/
│  ├─ globals.css
│  ├─ layout.tsx
│  ├─ opengraph-image.tsx
│  └─ page.tsx
├─ components/
│  └─ landing/
│     ├─ feature-grid.tsx
│     ├─ hero-section.tsx
│     ├─ pricing-section.tsx
│     ├─ site-footer.tsx
│     └─ site-header.tsx
└─ data/
   └─ landing.ts
```

## Production Notes

- `node_modules`, `.next`, `out`, `build`, `dist`, logs, local env files, and
  Vercel local state are excluded from git.
- SEO metadata, Open Graph metadata, Twitter cards, favicon metadata, and
  generated Open Graph image route are configured.
- The layout is responsive and tuned for mobile, tablet, and desktop breakpoints.
