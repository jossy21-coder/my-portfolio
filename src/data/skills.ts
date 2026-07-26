export const skillGroups = [
  {
    title: "Frontend",
    items: [
      "React",
      "Next.js",
      "TypeScript",
      "JavaScript",
      "HTML / CSS",
      "Tailwind CSS",
      "Figma",
      "Responsive design",
      "Landing pages",
    ],
  },
  {
    title: "Backend",
    items: ["Python", "FastAPI", "MongoDB", "API integration", "Auth systems", "Git / GitHub"],
  },
  {
    title: "AI",
    items: [
      "AI app development",
      "AI chatbots",
      "RAG pipelines",
      "AI agents",
      "Prompt engineering",
      "OpenAI APIs",
    ],
  },
  {
    title: "Also shipping",
    items: [
      "WordPress",
      "Elementor",
      "Mobile app development",
      "Web crawling",
      "Data scraping",
      "Bug fixes",
    ],
  },
] as const;

export const services = [
  {
    title: "Pixel-perfect frontends",
    body: "React, Next.js, and Tailwind UIs that feel fast, intentional, and ready for real users.",
  },
  {
    title: "Production backends",
    body: "Python + FastAPI APIs, flexible data models, auth, and integrations that stay maintainable.",
  },
  {
    title: "AI that solves problems",
    body: "Chatbots with memory, document RAG with citations, and agents that automate multi-step work.",
  },
  {
    title: "WordPress when it fits",
    body: "Elementor-powered sites when clients need powerful, editable marketing without app overhead.",
  },
] as const;

export const workflow = [
  { step: "01", title: "Brief", body: "Clarify goals, users, and the intelligence your product actually needs." },
  { step: "02", title: "Build", body: "Ship a clean UI and solid backend — readable code, versioned on GitHub." },
  { step: "03", title: "Integrate AI", body: "Wire chat, RAG, or agents where they create leverage — not noise." },
  { step: "04", title: "Ship", body: "Polish, test responsiveness, deploy, and leave you with something durable." },
] as const;

export const journeySteps = [
  {
    title: "Interface",
    body: "Responsive React / Next.js experiences with motion that guides attention.",
  },
  {
    title: "API & data",
    body: "FastAPI services and flexible stores so features stay reliable under load.",
  },
  {
    title: "Intelligence",
    body: "Memory-aware chat, RAG over your docs, and agents that execute workflows.",
  },
  {
    title: "Product",
    body: "One coherent system — from first click to automated outcome.",
  },
] as const;

export const aiCapabilities = [
  {
    title: "Chatbots with memory",
    body: "Conversations that persist across sessions — facts, history, and tickets that follow the user.",
  },
  {
    title: "RAG pipelines",
    body: "Your documents answer questions with grounded, cited responses instead of guesswork.",
  },
  {
    title: "AI agents",
    body: "Multi-step automation: research, score, draft, and hand off work your team still does by hand.",
  },
] as const;
