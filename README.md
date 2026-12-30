# Shanikiran Nimbalkar — Portfolio

Minimalist dark modern developer portfolio built with **Next.js 15 (App Router)**, **TypeScript**, **Tailwind CSS v4**, **Framer Motion**, and **Lucide Icons**.

## Run Locally

```bash
npm install
npm run dev
```

Open `http://localhost:3000` in your browser.

## Easy Customization

All personal info, metrics, pipeline snapshots, experience entries, projects, skills, education, and certifications live in a single file:

- `src/data/portfolio.ts`

### Enable Resume Download Button

1. Place your PDF at `public/resume.pdf`.
2. In `src/data/portfolio.ts`, set:

```ts
resumeUrl: "/resume.pdf",
```

A Resume download button will automatically appear in the navbar and hero section.

## Deploy

Push this folder to a GitHub repository and import it on [Vercel](https://vercel.com/) — Next.js builds and deploys automatically with zero extra configuration.
