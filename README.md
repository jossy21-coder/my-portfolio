# Yosef Mihiret — Portfolio

Personal portfolio for **Yosef Mihiret**, a full-stack developer and AI integration specialist based in Addis Ababa, Ethiopia.

> Most developers will build you a product. I'll build you one that thinks.

Live site content covers journey, AI capabilities, filtered project work, services, skills, and a contact form.

## Demo

**Live site:** <!-- TODO: replace with your Vercel URL -->
[https://your-project.vercel.app](https://your-project.vercel.app)

**Screenshot:** <!-- TODO: add `docs/screenshot.png` then remove this note -->

<!-- Uncomment after adding the image:
![Portfolio screenshot](docs/screenshot.png)
-->

## Tech stack

- [Next.js 16](https://nextjs.org/) (App Router)
- [React 19](https://react.dev/)
- [TypeScript](https://www.typescriptlang.org/)
- [Tailwind CSS v4](https://tailwindcss.com/)
- [Framer Motion](https://www.framer.com/motion/)
- [next-themes](https://github.com/pacocoursey/next-themes) (light / dark)
- [EmailJS](https://www.emailjs.com/) (optional contact form)
- [Lucide React](https://lucide.dev/) icons

## Features

- Animated hero and section transitions
- Light / dark theme toggle
- Scroll progress navigation
- Command palette for quick section jumps
- Project filtering by need (landing, WordPress, full-stack, chatbot, RAG, agent)
- Individual project detail pages (`/projects/[slug]`)
- Contact form with EmailJS, plus `mailto:` fallback when unset

## Getting started

**Requirements:** Node.js 20+ and npm.

```bash
npm install
cp .env.example .env.local   # optional — EmailJS contact form
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Environment variables

Copy `.env.example` to `.env.local` and fill in values if you want the contact form to send via EmailJS:

| Variable | Description |
|----------|-------------|
| `NEXT_PUBLIC_EMAILJS_SERVICE_ID` | EmailJS service ID |
| `NEXT_PUBLIC_EMAILJS_TEMPLATE_ID` | EmailJS template ID |
| `NEXT_PUBLIC_EMAILJS_PUBLIC_KEY` | EmailJS public key |

Without these, submitting the form opens a `mailto:` link to `yosefmihiret21@gmail.com`.

Template fields expected: `from_name`, `from_email`, and `message`.

Step-by-step EmailJS setup: [EMAILJS_SETUP.md](./EMAILJS_SETUP.md).

## Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start the development server |
| `npm run build` | Create a production build |
| `npm run start` | Serve the production build |
| `npm run lint` | Run ESLint |

## Project structure

```
src/
├── app/                  # App Router pages & layout
│   ├── page.tsx          # Home
│   └── projects/[slug]/ # Project detail pages
├── components/
│   ├── layout/           # Header, footer, nav, command palette, loader
│   ├── providers/        # Theme & page-ready providers
│   ├── sections/         # Page sections (Hero, Projects, Contact, …)
│   └── ui/               # Shared UI primitives
├── data/                 # Site config, projects, skills
└── lib/                  # Utilities
```

## Customizing content

Most copy and links live in data files — edit these instead of hunting through components:

- `src/data/site.ts` — name, tagline, contact info, social links, nav
- `src/data/projects.ts` — portfolio projects and filters
- `src/data/skills.ts` — skills list

## Deploy

This is a standard Next.js app. Deploy to [Vercel](https://vercel.com/) (or any Node host that supports Next.js), and add the EmailJS env vars in the host dashboard if you use the contact form.

## Links

- [GitHub](https://github.com/jossy21-coder)
- [Upwork](https://www.upwork.com/freelancers/~01d2e806aa5afa2400)
- [Fiverr](https://www.fiverr.com/jossyam21)

## License

Private portfolio project. All rights reserved unless otherwise noted.
