export type Project = {
  id: string;
  title: string;
  tagline: string;
  description: string;
  tech: string[];
  status: "ACTIVE" | "WIP" | "IDEATION";
  featured?: boolean;
  github?: string;
  deploy?: string;
  narrative: {
    rationale: string;
    lessons: string;
    challenges: string;
  };
};

export const projects: Project[] = [
  {
    id: "coin",
    title: "Coin",
    tagline: "Personal finance manager & budget organizer",
    description: "An AI-powered finance manager that analyzes your spending to help you save and plan your daily budget until the next payday.",
    tech: ["React", "TypeScript", "Node.js", "PostgreSQL", "OpenAI"],
    status: "ACTIVE",
    featured: true,
    github: "https://github.com/lnabesima/coin",
    deploy: "https://coin.example.com",
    narrative: {
      rationale: "Most finance apps are too complex or too manual. Coin aims to bridge the gap by using AI to provide actionable daily limits.",
      lessons: "Integrating financial APIs requires high attention to data security and normalization.",
      challenges: "Categorizing mixed transactions accurately with high confidence using LLMs."
    }
  },
  {
    id: "mealplan",
    title: "Mealplan",
    tagline: "Weekly menu planner and shopping list generator",
    description: "Plan your weekly meals using your own recipes or system suggestions, and generate an optimized shopping list.",
    tech: ["Next.js", "Tailwind CSS", "Prisma"],
    status: "WIP",
    narrative: {
      rationale: "To reduce food waste and save time on daily 'what to eat' decisions.",
      lessons: "User experience for planning needs to be extremely fast to be adopted as a habit.",
      challenges: "Creating an efficient algorithm for shopping list consolidation across different recipe units."
    }
  },
  {
    id: "winelist",
    title: "Winelist",
    tagline: "A digital catalog for your wine tasting experiences",
    description: "Track tasted wines, rate them, and describe sensory perceptions along with the context of each tasting.",
    tech: ["React Native", "Expo", "Supabase"],
    status: "WIP",
    narrative: {
      rationale: "Wine memories are often tied to context. This app preserves both the technical notes and the emotional memory.",
      lessons: "Mobile image processing for label recognition is a great use case for edge computing.",
      challenges: "Building a consistent sensory vocabulary that works for both beginners and enthusiasts."
    }
  },
  {
    id: "digital-twin",
    title: "Digital Twin",
    tagline: "Experimental digital twin demonstration",
    description: "A showcase project exploring digital twin concepts for the industrial sector in the DACH region.",
    tech: ["Three.js", "WebSockets", "Go"],
    status: "IDEATION",
    narrative: {
      rationale: "To demonstrate technical capability in high-performance real-time data visualization.",
      lessons: "Managing real-time state sync across multiple 3D viewports is a complex but rewarding task.",
      challenges: "Optimizing 3D assets for web performance without losing technical detail."
    }
  }
];
