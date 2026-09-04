export interface ArticleNote {
  id: string;
  title: string;
  category: "Qur'anic Studies" | "Islamic Thought" | "Technology" | "AI & Ethics" | "Education" | "Personal Development" | "Research Notes";
  excerpt: string;
  content: string[];
  date: string;
  readTime: string;
  isNote: boolean;
  status: "Study Note" | "Reflection" | "Draft";
}

export const articlesData: ArticleNote[] = [
  {
    id: "tadabbur-and-technology",
    title: "Tadabbur in the Age of Constant Distraction",
    category: "Qur'anic Studies",
    excerpt:
      "Reflecting on how intentional digital friction and quiet interfaces can support contemplative Qur'an study rather than fragmenting our attention.",
    content: [
      "In classical Islamic epistemology, knowledge (ilm) requires quietude of the heart and deep contemplation (tadabbur). Yet our modern digital landscape is engineered specifically for hyper-stimulation and metric-driven consumption.",
      "When designing tools for students of knowledge, the primary challenge is not adding more features—it is removing distraction. How can software protect attention rather than harvest it?",
      "True learning requires intervals of silence, sustained reading of primary texts, and humble reflection before Allah's words.",
    ],
    date: "Aug 2026",
    readTime: "4 min read",
    isNote: true,
    status: "Reflection",
  },
  {
    id: "ai-scholarly-responsibility",
    title: "Artificial Intelligence and the Limits of Mechanized Knowledge",
    category: "AI & Ethics",
    excerpt:
      "Why large language models can summarize texts but cannot replace the chain of transmission (Isnad), context, and ethical conscience of human scholarship.",
    content: [
      "As generative AI tools become ubiquitous, students frequently turn to chat interfaces for answers regarding religion, theology, and fiqh. While AI excels at rapid pattern retrieval and linguistic synthesis, it possesses no consciousness, moral accountability, or spiritual discernment.",
      "In Islamic tradition, learning is received through verified chains (Isnad) and direct pedagogical mentorship (Suhbah). Mechanized tokens can be useful for indexing and searching, but we must exercise deep caution never to mistake synthetic output for scholarly authority.",
    ],
    date: "Jul 2026",
    readTime: "5 min read",
    isNote: true,
    status: "Study Note",
  },
  {
    id: "modular-madrasa-systems",
    title: "Why Educational Administration in Madrasas Needs Thoughtful Software",
    category: "Education",
    excerpt:
      "Observations from observing the daily administrative challenges of traditional schools and how simple, clean software can restore time for teaching.",
    content: [
      "Many traditional madrasas and community schools run on immense goodwill and devotion, yet face recurring friction in basic administrative overhead: attendance logs, marksheet calculations, and student record-keeping.",
      "Complex commercial enterprise software often fails in these settings because it is bloated, expensive, and difficult to train for. What is needed are lightweight, offline-resilient, beautifully designed local tools built with empathy for the actual educators.",
    ],
    date: "May 2026",
    readTime: "3 min read",
    isNote: true,
    status: "Draft",
  },
  {
    id: "student-of-knowledge-routine",
    title: "Building Consistency: Reflections on Mudawamah",
    category: "Personal Development",
    excerpt:
      "The Prophet (peace be upon him) taught that the most beloved deeds to Allah are those done consistently, even if they are small.",
    content: [
      "Consistency (Mudawamah) is the cornerstone of genuine academic and spiritual growth. It is easy to experience bursts of enthusiasm that fade after a week. What truly shapes understanding is the unglamorous habit of opening the book every single day.",
      "Whether in memorizing Qur'an, studying Arabic grammar (Nahw and Sarf), or debugging code, patience and daily increments build what sporadic brilliance never can.",
    ],
    date: "Mar 2026",
    readTime: "3 min read",
    isNote: true,
    status: "Reflection",
  },
];
