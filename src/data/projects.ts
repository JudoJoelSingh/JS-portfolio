export type Project = {
  number: string; name: string; category: string; description: string;
  status: "LIVE" | "BUILDING" | "PLANNED"; stack: string[];
  href?: string; repo?: string; accent: "lime" | "orange" | "blue" | "pink";
  kind: "fuel" | "cv" | "voice" | "pos";
};

export const projects: Project[] = [
  {
    number: "01", name: "Fuel Sense AI", category: "WEB APP / ANALYTICS",
    description: "A fuel expense tracker that turns fill-ups and odometer readings into useful driving analytics. Less guessing. More numbers.",
    status: "LIVE", stack: ["React", "Dashboard", "Analytics"],
    href: "https://fuel-sense-ai.vercel.app/",
    repo: "https://github.com/JudoJoelSingh/fuel-sense-ai",
    accent: "lime", kind: "fuel"
  },
  {
    number: "02", name: "JOEX AI", category: "AI / PRODUCTIVITY",
    description: "An AI-assisted CV builder focused on turning rough career details into a clean, exportable resume.",
    status: "BUILDING", stack: ["Next.js", "TypeScript", "AI", "PDF"],
    repo: "https://github.com/JudoJoelSingh/Joex",
    accent: "orange", kind: "cv"
  },
  {
    number: "03", name: "William-1", category: "LOCAL AI / VOICE",
    description: "A hybrid voice assistant experiment combining local models, cloud intelligence, speech input and spoken responses.",
    status: "BUILDING", stack: ["Python", "Ollama", "Speech"],
    repo: "https://github.com/JudoJoelSingh/William-1",
    accent: "blue", kind: "voice"
  },
  {
    number: "04", name: "KadaiKanakku", category: "ANDROID / POS",
    description: "A small-shop billing concept for fast bills, customer balances and a simpler daily sales workflow.",
    status: "PLANNED", stack: ["Android", "Local data", "PDF"],
    repo: "https://github.com/JudoJoelSingh/KadaiKanakku",
    accent: "pink", kind: "pos"
  }
];
