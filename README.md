# Rasul Shaikh — Frontend Developer Portfolio

A clean, responsive, recruiter-ready personal portfolio built with React, TypeScript, Tailwind CSS, and Vite.

## Adding Your Personal Assets (Portrait, Screenshots, Resume, & Project Links)

Because no uploaded portrait photo, project screenshots, or project repository URLs were bundled in the starter workspace, the portfolio cleanly marks those slots as awaiting your real assets rather than substituting generated faces or fake links.

1. **Profile Portrait Photo**:
   - Place your real portrait photo in `src/assets/profile/` (for example, `src/assets/profile/rasul-portrait.jpg`).
   - Vite automatically detects and renders it in the Hero section with `object-cover object-top`.

2. **Project Screenshots (`MeraCore`, `WorkZen`, `CineVerse`)**:
   - Place your actual screenshots in `src/assets/projects/` named:
     - `src/assets/projects/meracore.png`
     - `src/assets/projects/workzen.png`
     - `src/assets/projects/cineverse.png`

3. **Project GitHub URLs, Live Demo URLs & Tech Stack**:
   - Open `src/data/portfolioData.ts` and update `githubUrl`, `liveDemoUrl`, and `technologies` for `meracore`, `workzen`, and `cineverse` with your genuine project links and verified stack.

4. **Resume PDF (Optional)**:
   - Place your PDF resume in `src/assets/resume/` (e.g., `src/assets/resume/Rasul-Shaikh-Resume.pdf`) to enable direct one-click PDF downloads. When omitted, the **Download Resume** button opens a clean, printable resume sheet.

## Local Development

```bash
npm install
npm run dev
```

Open `http://localhost:3000` in your browser.

## Testing & Verification

Run unit tests for form validation and scroll-spy helpers:

```bash
npx --yes tsx --test src/utils/contactValidation.test.ts
npx --yes tsx --test src/utils/scrollSpy.test.ts
```

Run TypeScript check and production build:

```bash
npm run lint
npm run build
```

## Deployment

Build the static bundle with `npm run build` and deploy the generated `dist/` folder to Vercel, Netlify, GitHub Pages, or Cloudflare Pages.
