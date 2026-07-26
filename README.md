# Yosef Mihiret — Portfolio

Personal portfolio for Yosef Mihiret, full-stack developer and AI integration specialist.

Built with **Next.js 16**, **React 19**, **Tailwind CSS v4**, **Framer Motion**, and **next-themes**.

## Setup

```bash
npm install
cp .env.example .env.local   # optional — for EmailJS contact form
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## EmailJS (optional)

The contact form sends via [EmailJS](https://www.emailjs.com/) when env vars are set. Without them, submitting opens a `mailto:` fallback to `yosefmihiret21@gmail.com`.

Copy `.env.example` to `.env.local` and fill in:

- `NEXT_PUBLIC_EMAILJS_SERVICE_ID`
- `NEXT_PUBLIC_EMAILJS_TEMPLATE_ID`
- `NEXT_PUBLIC_EMAILJS_PUBLIC_KEY`

Your EmailJS template should accept `from_name`, `from_email`, and `message`.

## Scripts

| Command       | Description          |
|---------------|----------------------|
| `npm run dev` | Start dev server     |
| `npm run build` | Production build   |
| `npm run start` | Serve production   |
| `npm run lint`  | Run ESLint         |

## Structure

- `src/data/` — site config, projects, skills
- `src/components/` — UI, layout, and section components
- `src/app/` — Next.js App Router pages
