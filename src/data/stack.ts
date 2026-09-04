export type ProficiencyLabel = "Working With" | "Learning" | "Exploring";

export interface ToolItem {
  name: string;
  category: "Frontend & Code" | "Tools & Platforms" | "Design & Creative";
  status: ProficiencyLabel;
  note: string;
  icon?: string;
}

export const toolsData: ToolItem[] = [
  // Frontend & Code
  {
    name: "Next.js",
    category: "Frontend & Code",
    status: "Working With",
    note: "Modern React framework for fast, SEO-friendly web apps",
  },
  {
    name: "React",
    category: "Frontend & Code",
    status: "Working With",
    note: "Component-driven user interface architecture",
  },
  {
    name: "JavaScript",
    category: "Frontend & Code",
    status: "Working With",
    note: "Core language for web logic and interactivity",
  },
  {
    name: "HTML5 & CSS3",
    category: "Frontend & Code",
    status: "Working With",
    note: "Semantic document structure and responsive styling",
  },
  {
    name: "Tailwind CSS",
    category: "Frontend & Code",
    status: "Working With",
    note: "Utility-first modern styling and responsive layouts",
  },
  {
    name: "Node.js",
    category: "Frontend & Code",
    status: "Learning",
    note: "Server-side JavaScript runtime and backend scripting",
  },
  {
    name: "AI APIs",
    category: "Frontend & Code",
    status: "Exploring",
    note: "Integrating generative language endpoints and LLM prompts",
  },

  // Tools & Platforms
  {
    name: "Git",
    category: "Tools & Platforms",
    status: "Working With",
    note: "Version control for tracked and safe development",
  },
  {
    name: "GitHub",
    category: "Tools & Platforms",
    status: "Working With",
    note: "Code hosting, repositories, and open source collaboration",
  },
  {
    name: "VS Code",
    category: "Tools & Platforms",
    status: "Working With",
    note: "Primary code editing environment and workflow setup",
  },

  // Design & Creative
  {
    name: "Figma",
    category: "Design & Creative",
    status: "Working With",
    note: "UI wireframing, component libraries, and interactive mockups",
  },
  {
    name: "Adobe Illustrator",
    category: "Design & Creative",
    status: "Learning",
    note: "Vector artwork, Islamic geometric patterns, and typography",
  },
  {
    name: "Adobe Photoshop",
    category: "Design & Creative",
    status: "Learning",
    note: "Image editing, asset preparation, and visual compositions",
  },
  {
    name: "Canva",
    category: "Design & Creative",
    status: "Working With",
    note: "Rapid social media graphics, flyers, and presentation decks",
  },
];
