# The Mindful Mind — Customer App UI

Mobile-first React + Vite + Tailwind CSS + Lucide icons application for **The Mindful Mind** (`https://mindfulmindla.com`), guided by Joanna Gates in Los Angeles.

Built strictly from the `stitch_the_mindful_mind_app` design system and authentic copy/images from `https://mindfulmindla.com`.

## Quick Start

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
```

## Customization Guide

- **App Name, Tagline, Logo, Contact Info & Default Theme**: Edit `src/config.js` (`APP_INFO` and `THEME_OPTIONS`).
- **Colors & Themes**: All colors are CSS variables in `src/theme.css` (`mindful` default matching the website & Stitch design system, plus `coral`, `lime`, `mint`, and `lavender` presets) mapped in `tailwind.config.js`.
- **Content, Services, Testimonials & Mock Data**: Edit `src/data/mockData.js`.
- **Images**: Downloaded locally from `https://mindfulmindla.com` into `src/assets/images/` and imported in `src/data/mockData.js` and `src/config.js`:
  - `logo.png` — The Mindful Mind logo
  - `joanna-portrait.jpg` — Joanna Gates portrait
  - `joanna-about.jpg` — Studio portrait
  - `counseling.png` — Coaching & Counseling
  - `the-work.png` — The Work
  - `meditation.jpg` — Practice & Focus / My Journey avatar
  - `book.png` — Education / Set a goal for your practice
  - `instrument.jpg` — Personal Commitment / Rhythm & Grounding
  - `paint.jpg` — YogART / Expressive Arts
  - `look-within.jpg` — Learning to Surrender
  - `studio-classes.jpg` — Studio classes
  - `service-banner.jpg` — Services banner
  - `quote-mark.png` — Testimonial quote mark icon
