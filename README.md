# Dharun Vignesh P S — Personal Portfolio

A futuristic dark-theme personal portfolio built for **Dharun Vignesh P S** — B.E. Computer Science and Engineering (AI & ML) student at Dr. Mahalingam College of Engineering and Technology (Expected graduation: 2029).

## Tech Stack

- **Framework:** Next.js (App Router) + React + TypeScript
- **Styling:** Tailwind CSS v4 (Glassmorphism, Aurora Gradients, Dark Space Theme `#080D19`)
- **Animations & 3D:** Framer Motion, GSAP, Three.js, React Three Fiber
- **Icons:** Lucide React

## Project Structure

- `src/data/portfolio.ts` — Centralized profile, education, GATE 2028 target, expected graduation 2029, skills, projects, space ambitions, and learning tracks data
- `src/components/SpaceBackgroundCanvas.tsx` — Interactive Three.js / React Three Fiber starfield & orbital core (with `prefers-reduced-motion` support)
- `src/components/Navbar.tsx` — Sticky accessible navigation bar + mobile drawer
- `src/components/HeroSection.tsx` — Typing roles, CTA buttons, resume download handler, social links, and mission HUD
- `src/components/AboutSection.tsx` — Personal narrative, 3 core dimensions, identity, and career goals
- `src/components/EducationSection.tsx` — Academic timeline and GATE 2028 preparation target subjects
- `src/components/SkillsSection.tsx` — Filterable skills distinguishing current skills from technologies being learned
- `src/components/ProjectsSection.tsx` — 7 learning & development projects, including the in-progress ASTRA-SHIELD AI satellite tracker with custom visuals and architecture modal
- `src/components/SpaceSection.tsx` — Space technology interests, long-term vision, and aspirational organization cards
- `src/components/LearningJourneySection.tsx` — Keyboard-accessible tabbed roadmaps for Python & ML, Java & DSA, AI & LLM, and Space Tech
- `src/components/ContactSection.tsx` — Clickable contact channels + client/server validated contact form
- `src/app/api/contact/route.ts` — Contact submission API supporting Resend, webhooks, or local fallback logging
- `src/app/sitemap.ts`, `src/app/robots.ts`, `src/app/opengraph-image.tsx` — SEO & Open Graph metadata

## Local Setup

1. Install dependencies:
   ```bash
   npm install
   ```

2. Run the development server:
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000).

3. Production build & lint verification:
   ```bash
   npm run lint
   npm run build
   npm start
   ```

## Adding Your Resume PDF

Place your PDF resume at:
```text
public/resume.pdf
```
The **Download Resume** button automatically checks `/resume.pdf` and downloads it as `Dharun_Vignesh_PS_Resume.pdf` once present. Until uploaded, clicking the button displays a clean notice modal with direct contact options.

## Configuring Live Contact Form Delivery

Copy `.env.example` to `.env.local` and configure either Resend or a webhook:

```bash
cp .env.example .env.local
```

- **Resend:** Set `RESEND_API_KEY`, `CONTACT_FROM_EMAIL`, and `CONTACT_TO_EMAIL=dharunvignesh46@gmail.com`.
- **Webhook (e.g., Formspree):** Set `CONTACT_WEBHOOK_URL`.
- **Local development fallback:** When neither is configured, submissions can be recorded locally in `.data/contact-submissions.json`. In production, configure Resend or a webhook; otherwise the API asks visitors to email you directly rather than claiming delivery.


## Portfolio accuracy notes

- Expected B.E. graduation year: **2029**.
- GATE target: **2028** (separate from the graduation year).
- Project repository buttons remain disabled until each project has its own repository URL; the profile URL is not presented as an individual project repository.
- Project cover art uses built-in CSS previews so the site does not depend on image files that were not included in the supplied source archive.
