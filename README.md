# Shanaka Karunarathna — Portfolio (Next.js)

A cinematic, gold-and-black portfolio site for Shanaka Karunarathna, Video Editor &
Videographer. Built with Next.js 14 (App Router), TypeScript, Tailwind CSS, and
Framer Motion.

## Getting started

```bash
npm install
npm run dev
```

Open http://localhost:3000 to view it.

## Project structure

```
app/
  layout.tsx       Root layout, fonts, metadata/SEO
  page.tsx          Composes all sections
  globals.css        Theme tokens + custom effects (grain, glow, glass, etc.)
components/
  Navbar.tsx          Sticky nav, solidifies on scroll, mobile menu
  Hero.tsx            Full-screen hero, animated role titles
  About.tsx
  Services.tsx
  Portfolio.tsx        Filterable project grid
  ProjectModal.tsx     Project detail modal
  Showreel.tsx
  Experience.tsx       Vertical timeline
  Skills.tsx            Animated progress bars + education
  WhyWorkWithMe.tsx
  Testimonials.tsx      Auto-rotating carousel (placeholder content)
  Contact.tsx           Contact form + info cards
  Footer.tsx
  Reveal.tsx            Shared scroll-reveal wrapper
  CursorGlow.tsx         Desktop cursor glow effect
data/
  projects.ts           Portfolio project data + filter categories
```

## Things to plug in before launch

- **Portrait/headshot** — the hero and about sections currently use placeholder
  icon frames. Add a real photo (e.g. `public/portrait.jpg`) and swap in a
  Next.js `<Image />` component.
- **Video files / thumbnails** — portfolio cards and the showreel currently
  render gradient placeholders with a play button. Point them at real video
  thumbnails and hosted video (YouTube/Vimeo embed or a video file).
- **CV file** — link the "Download CV" button to an actual PDF in `public/`.
- **Testimonials** — replace the placeholder reviews in `Testimonials.tsx`
  with real client feedback.
- **Contact form** — `Contact.tsx` currently only shows a confirmation message
  on submit. Wire it to a form service (Formspree, Resend) or a Next.js API
  route (`app/api/contact/route.ts`) to actually receive submissions.
- **Social links** — YouTube, Instagram, and Facebook are placeholder `#`
  links; update with the real profile URLs.

## Build

```bash
npm run build
npm run start
```
