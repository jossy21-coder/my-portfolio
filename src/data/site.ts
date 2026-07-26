export const siteConfig = {
  name: "Yosef Mihiret",
  firstName: "Yosef",
  title: "Yosef Mihiret — Full-Stack & AI",
  tagline: "Most developers will build you a product. I'll build you one that thinks.",
  description:
    "Full-stack developer and AI integration specialist building clean, fast web apps with chatbots, RAG pipelines, and autonomous agents.",
  location: "Addis Ababa, Ethiopia",
  remote: "Available worldwide · Remote-first",
  email: "yosefmihiret21@gmail.com",
  phone: "+251 9 6547 7168",
  outlook: "outlook_F4B93BF4289064CB@outlook.com",
  footerLine:
    "Full-stack developer & AI integration specialist — I turn complex ideas into intelligent products.",
  links: {
    github: "https://github.com/jossy21-coder",
    upwork: "https://www.upwork.com/freelancers/~01d2e806aa5afa2400",
    fiverr: "https://www.fiverr.com/jossyam21",
    twine: "https://www.twine.net/JossyAM",
    youtube: "https://youtube.com/@josi-h5n",
  },
  nav: [
    { id: "journey", label: "Journey" },
    { id: "ai", label: "AI" },
    { id: "work", label: "Work" },
    { id: "services", label: "Services" },
    { id: "about", label: "About" },
    { id: "contact", label: "Contact" },
  ],
} as const;

export type NeedFilter =
  | "all"
  | "landing"
  | "wordpress"
  | "fullstack"
  | "chatbot"
  | "rag"
  | "agent";

export const needOptions: { id: NeedFilter; label: string }[] = [
  { id: "all", label: "All work" },
  { id: "landing", label: "Landing page" },
  { id: "wordpress", label: "WordPress" },
  { id: "fullstack", label: "Full-stack app" },
  { id: "chatbot", label: "AI chatbot" },
  { id: "rag", label: "RAG" },
  { id: "agent", label: "AI agent" },
];
