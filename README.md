# Telukutla Saiteja — Portfolio

Single-page personal portfolio built with **React**, **Vite**, **Tailwind CSS**, and **GSAP** according to `Portfolio Website SRS - Telukutla Saiteja.md`.

## Setup

```bash
npm install
npm run dev
```

## Build & Lint

```bash
npm run lint
npm run build
npm run preview
```

## Editing Content

All portfolio copy, links, projects, experience, achievements, and education live in one file:

- `src/data/content.js`

Replace placeholder assets when ready:

- **Portrait:** replace `src/assets/portrait.svg` (or point `profile.portrait` in `src/data/content.js` to your black-and-white photo).
- **Resume:** replace `public/resume.pdf` with your latest PDF resume.
- **Certificates:** stored in `public/certificates/` (`nsoc-2026.jpg`, `designforge-2025.jpg`).
- **Contact Form:** set `VITE_FORM_ENDPOINT` in your environment (e.g., Formspree endpoint) to enable direct form submission; otherwise the form falls back to `mailto:`.

## Deployment (Vercel / Netlify)

1. Push this repository to GitHub.
2. Import the repository in Vercel or Netlify with:
   - **Build command:** `npm run build`
   - **Output directory:** `dist`
3. Add `VITE_FORM_ENDPOINT` as an environment variable if using Formspree.
