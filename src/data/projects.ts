import type { NeedFilter } from "./site";

export type Project = {
  slug: string;
  title: string;
  subtitle: string;
  summary: string;
  challenge: string;
  approach: string;
  result: string;
  tags: string[];
  stack: string[];
  needs: NeedFilter[];
  github: string;
  live?: string;
  featured: boolean;
  accent: string;
};

export const projects: Project[] = [
  {
    slug: "techvault",
    title: "TechVault",
    subtitle: "Tech store with AI support that remembers",
    summary:
      "Full-stack tech e-commerce with auth, cart, realtime order updates, and an AI support chatbot with persistent memory.",
    challenge:
      "Shoppers needed a modern storefront and support that didn’t reset every session — orders, tickets, and conversation context had to stay in sync.",
    approach:
      "Built a Next.js storefront with FastAPI backend, SSE for live order status, Google/email auth, and an OpenAI-powered support bot backed by SQLite memory.",
    result:
      "A production-shaped commerce platform where support feels continuous: memory, history, and tickets follow each customer across the buying journey.",
    tags: ["E-commerce", "AI Support", "Full-stack"],
    stack: ["Next.js", "React", "TypeScript", "Tailwind", "Python", "FastAPI", "OpenAI", "SQLite"],
    needs: ["fullstack", "chatbot"],
    github: "https://github.com/jossy21-coder/TechVault-Tech-Products-Store-with-AI-Support",
    featured: true,
    accent: "#2DD4BF",
  },
  {
    slug: "chat-with-docs",
    title: "Chat with Docs",
    subtitle: "Document AI with grounded answers",
    summary:
      "Secure RAG app: upload PDFs, Office files, and images, then ask questions and get answers with source citations.",
    challenge:
      "Teams bury answers in PDFs and decks — searching manually doesn’t scale, and generic chatbots invent facts.",
    approach:
      "Implemented multi-format extraction, OCR, embeddings, semantic chunk search, NextAuth isolation, and citation-backed RAG responses.",
    result:
      "Users upload their docs and get grounded Q&A with [1]/[2] citations — per-user document isolation included.",
    tags: ["RAG", "Document AI", "Auth"],
    stack: ["Next.js", "React", "TypeScript", "Tailwind", "NextAuth", "OpenAI", "Tesseract"],
    needs: ["rag", "fullstack", "chatbot"],
    github: "https://github.com/jossy21-coder/Chat-with-Docs-Document-AI-RAG-",
    featured: true,
    accent: "#5EEAD4",
  },
  {
    slug: "ai-lead-agent",
    title: "AI Lead Research Agent",
    subtitle: "Research → score → outreach, automated",
    summary:
      "Multi-agent pipeline that researches B2B leads, qualifies them, and drafts personalized cold emails via LangGraph.",
    challenge:
      "Outbound research is slow and repetitive — scraping signals, scoring fit, and writing personalized emails eats hours.",
    approach:
      "Orchestrated Research, Scoring, and Outreach agents with Serper search, scraping, GPT-4o rubrics, CLI + Streamlit UI, CSV/Notion export.",
    result:
      "Batch CSV in, enriched hot/warm/cold report out — with draft emails tied to real pain points and tech signals.",
    tags: ["AI Agents", "Automation", "B2B"],
    stack: ["Python", "LangGraph", "LangChain", "GPT-4o", "Serper", "Streamlit", "Pandas"],
    needs: ["agent"],
    github: "https://github.com/jossy21-coder/AI-Lead-Research-Outreach-Automation-Agent",
    featured: true,
    accent: "#14B8A6",
  },
  {
    slug: "agency-ai",
    title: "Agency AI",
    subtitle: "Elegant AI agency presence",
    summary:
      "Modern agency marketing site with Framer Motion, dark mode, and a polished responsive experience.",
    challenge:
      "AI agencies need a site that feels premium and kinetic — not a generic template with flat sections.",
    approach:
      "Designed a component-driven React + Tailwind layout with deliberate Framer Motion reveals and a seamless dark mode toggle.",
    result:
      "A fast, fully responsive showcase that communicates AI-agency positioning with motion and clarity.",
    tags: ["Landing", "Motion", "Dark mode"],
    stack: ["React", "Tailwind CSS", "Framer Motion", "Vite"],
    needs: ["landing"],
    github: "https://github.com/jossy21-coder/Agency_AI-using-React.js-TailwindCSS-Framer-Motion",
    live: "https://agency-ai-using-react-js-tailwind-c.vercel.app/",
    featured: true,
    accent: "#99F6E4",
  },
  {
    slug: "jo-pizza",
    title: "Jo Pizza",
    subtitle: "Appetizing restaurant landing",
    summary:
      "Responsive pizza restaurant site with menu highlights, Swiper sliders, and ScrollReveal motion.",
    challenge:
      "Local food brands need a mouth-watering first impression that works on every phone and still loads fast.",
    approach:
      "Crafted a semantic HTML/CSS/JS landing with Swiper carousels, scroll reveals, and a mobile-first menu experience.",
    result:
      "A vivid, device-ready restaurant presence optimized for browsing, offers, and conversion CTAs.",
    tags: ["Landing", "Restaurant", "Responsive"],
    stack: ["HTML", "CSS", "JavaScript", "SwiperJS"],
    needs: ["landing"],
    github: "https://github.com/jossy21-coder/fully-responsive-pizza-website_using_html_css_js",
    live: "https://jo-pizza.vercel.app",
    featured: true,
    accent: "#F97316",
  },
];

export function getProject(slug: string) {
  return projects.find((p) => p.slug === slug);
}

export function filterProjects(need: NeedFilter) {
  if (need === "all") return projects;
  if (need === "wordpress") return [];
  return projects.filter((p) => p.needs.includes(need));
}
