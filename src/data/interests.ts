export interface InterestCategory {
  id: string;
  title: string;
  subtitle: string;
  iconName: "book-open" | "code" | "palette" | "sparkles";
  description: string;
  topics: string[];
}

export const interestsData: InterestCategory[] = [
  {
    id: "islamic-studies",
    title: "Islamic Studies",
    subtitle: "Sacred Texts, Classical Thought & Jurisprudence",
    iconName: "book-open",
    description:
      "Grounded in classical scholarship and contemporary inquiry, focusing on primary sources, hermeneutics, and ethical frameworks.",
    topics: [
      "Qur'anic Sciences (Ulum al-Qur'an)",
      "Hadith Studies",
      "Islamic Thought & Philosophy",
      "Islamic History & Civilizations",
      "Islamic Economics & Finance Principles",
      "Usul al-Fiqh (Legal Theory)",
      "Classical & Modern Arabic",
    ],
  },
  {
    id: "technology",
    title: "Technology",
    subtitle: "Modern Web, Systems & Intelligent Computing",
    iconName: "code",
    description:
      "Passionate about utilizing software, modern web frameworks, and artificial intelligence to build practical solutions for education and daily life.",
    topics: [
      "Web Development (Next.js, React)",
      "Artificial Intelligence & API Integration",
      "Digital Product Prototyping",
      "Workflow & Task Automation",
      "Open Source Software & Architecture",
    ],
  },
  {
    id: "creative-work",
    title: "Creative Work",
    subtitle: "Visual Identity, Interfaces & Typography",
    iconName: "palette",
    description:
      "Crafting clean, aesthetically pleasing, and culturally harmonious visuals with a deep appreciation for minimalism and typography.",
    topics: [
      "UI/UX Interface Design",
      "Graphic & Layout Design",
      "Visual Identity & Branding Systems",
      "Digital Media & Educational Content",
      "Islamic Geometric Art & Vector Design",
    ],
  },
  {
    id: "knowledge-growth",
    title: "Knowledge & Growth",
    subtitle: "Research, Systems Thinking & Discipline",
    iconName: "sparkles",
    description:
      "Cultivating deliberate habits, intellectual rigor, structured knowledge management, and effective learning routines.",
    topics: [
      "Academic Research Methodologies",
      "Reflective Writing & Synthesis",
      "Personal Knowledge Management (PKM)",
      "Productivity & Daily Discipline Systems",
      "Holistic Personal Development",
    ],
  },
];
