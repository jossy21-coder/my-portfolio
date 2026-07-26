# My — Portfolio

a full-stack developer and AI integration specialist based in Addis Ababa, Ethiopia.

> Most developers will build you a product. I'll build you one that thinks.

Live site content covers journey, AI capabilities, filtered project work, services, skills, and a contact form.

## Demo

**Live site:**
(https://yosef-phi.vercel.app/)

**Screenshot:**

![Portfolio screenshot](<img width="1366" height="688" alt="Capture-1" src="https://github.com/user-attachments/assets/0206784c-1c13-4286-a9b0-f421883ca535" />
)
![Portfolio screenshot](<img width="1366" height="688" alt="Capture-2" src="https://github.com/user-attachments/assets/45aa71d3-cc37-47f9-99a7-4bc74d681cf3" />
)
![Portfolio screenshot](<img width="1366" height="688" alt="Capture-3" src="https://github.com/user-attachments/assets/05f29c57-2d91-4d26-a002-63049487e80a" />
)
![Portfolio screenshot](<img width="1366" height="686" alt="Capture-4" src="https://github.com/user-attachments/assets/ab65e5d9-28c1-4dfb-88e2-0458b5f57367" />
)
![Portfolio screenshot](<img width="1366" height="689" alt="Capture-5" src="https://github.com/user-attachments/assets/39164ade-d214-482a-b34f-f0e5a0579d4b" />
)
![Portfolio screenshot](<img width="1362" height="689" alt="Capture-6" src="https://github.com/user-attachments/assets/9fca47ff-aa9f-4037-8ddb-af9fb4e0258a" />
)
![Portfolio screenshot](<img width="1366" height="689" alt="Capture-7" src="https://github.com/user-attachments/assets/e1c407d7-5008-44ca-a7ce-81988961ec5a" />
)
![Portfolio screenshot](<img width="1366" height="687" alt="Capture-8" src="https://github.com/user-attachments/assets/ee9ea4a7-3010-48e5-b8a2-54ba84674d8a" />
)
![Portfolio screenshot](<img width="1366" height="688" alt="Capture-9" src="https://github.com/user-attachments/assets/6af98f77-ced5-4b09-bc78-941a804ee6ae" />
)
![Portfolio screenshot](<img width="1366" height="690" alt="Capture-10" src="https://github.com/user-attachments/assets/9a6dbf85-0b93-4361-bc6c-3a729f61d298" />
)
![Portfolio screenshot](<img width="1366" height="687" alt="Capture-11" src="https://github.com/user-attachments/assets/95780898-dbd3-479f-8f0e-9f868026cd82" />
)
![Portfolio screenshot](<img width="1365" height="689" alt="Capture-12" src="https://github.com/user-attachments/assets/214d5343-1312-4b67-876d-e748fccc28d6" />
)
![Portfolio screenshot](<img width="1366" height="689" alt="Capture-13" src="https://github.com/user-attachments/assets/7eab3a7e-fcb9-46df-b6d8-24ca81c36bd7" />
)
![Portfolio screenshot](<img width="1366" height="687" alt="Capture-14" src="https://github.com/user-attachments/assets/2f8aa758-62b9-484b-9a65-a5edaa7e781e" />
)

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
