export type LearningStatus = "Learning" | "Practicing" | "Building" | "Exploring";

export interface LearningItem {
  id: string;
  topic: string;
  category: "Academic & Sacred" | "Technology & Design";
  status: LearningStatus;
  focusArea: string;
}

export const currentlyLearningData: LearningItem[] = [
  {
    id: "quranic-sciences",
    topic: "Qur'anic Sciences (Ulum al-Qur'an)",
    category: "Academic & Sacred",
    status: "Learning",
    focusArea: "Tafsir principles, Asbab an-Nuzul, and textual preservation history",
  },
  {
    id: "arabic-language",
    topic: "Classical Arabic",
    category: "Academic & Sacred",
    status: "Practicing",
    focusArea: "Grammar (Nahw), Morphology (Sarf), and vocabulary expansion",
  },
  {
    id: "usul-al-fiqh",
    topic: "Usul al-Fiqh (Legal Theory)",
    category: "Academic & Sacred",
    status: "Learning",
    focusArea: "Methodology of jurisprudence and textual evidence classification",
  },
  {
    id: "islamic-economics",
    topic: "Islamic Economics",
    category: "Academic & Sacred",
    status: "Exploring",
    focusArea: "Contracts of exchange, Islamic banking ethics, and social welfare",
  },
  {
    id: "web-development",
    topic: "Modern Web Development",
    category: "Technology & Design",
    status: "Building",
    focusArea: "Next.js App Router, TypeScript patterns, and responsive UI components",
  },
  {
    id: "artificial-intelligence",
    topic: "Artificial Intelligence & APIs",
    category: "Technology & Design",
    status: "Exploring",
    focusArea: "Prompt structuring, generative API integrations, and practical tooling",
  },
  {
    id: "ui-ux-design",
    topic: "UI/UX & Product Design",
    category: "Technology & Design",
    status: "Practicing",
    focusArea: "Design systems, typography hierarchy, accessibility, and wireframing",
  },
  {
    id: "academic-writing",
    topic: "Research & Academic Writing",
    category: "Academic & Sacred",
    status: "Learning",
    focusArea: "Academic synthesis, source citation discipline, and critical reasoning",
  },
];
