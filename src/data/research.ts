export interface ResearchQuestion {
  id: string;
  number: string;
  question: string;
  field: "Islamic EdTech" | "AI & Epistemology" | "Knowledge Systems" | "Islamic Economics" | "Pedagogy";
  context: string;
  status: "Inquiring" | "Reading" | "Synthesizing";
}

export const researchQuestionsData: ResearchQuestion[] = [
  {
    id: "q1",
    number: "01",
    question: "How can modern technology elevate Islamic education without eroding traditional pedagogical depth?",
    field: "Islamic EdTech",
    context:
      "Investigating how digital platforms can assist in the memorization, comprehension, and cross-referencing of Islamic texts while preserving the sacred mentor-student relationship (Suhbah) that defines classical Islamic pedagogy.",
    status: "Reading",
  },
  {
    id: "q2",
    number: "02",
    question: "How can artificial intelligence assist knowledge discovery while preserving scholarly responsibility and theological integrity?",
    field: "AI & Epistemology",
    context:
      "Analyzing the ethical and epistemological boundaries of utilizing large language models for textual retrieval in Islamic sciences, distinguishing between mechanical data indexing and authoritative religious derivation.",
    status: "Inquiring",
  },
  {
    id: "q3",
    number: "03",
    question: "In what ways can lightweight digital tools make personal learning and student organization friction-free?",
    field: "Knowledge Systems",
    context:
      "Exploring how minimalist personal knowledge management (PKM), structured routines, and distraction-free software architectures can foster sustained academic retention among university students.",
    status: "Synthesizing",
  },
  {
    id: "q4",
    number: "04",
    question: "How can classical Islamic economic principles inform equitable modern digital financial systems?",
    field: "Islamic Economics",
    context:
      "Examining the intersection of Maqasid al-Shariah (the higher objectives of Islamic law), prohibition of Riba/Gharar, and contemporary digital trade models to understand ethical alternatives to debt-driven economic structures.",
    status: "Reading",
  },
  {
    id: "q5",
    number: "05",
    question: "How can educational technology be designed specifically to serve underprivileged community schools and madrasas?",
    field: "Pedagogy",
    context:
      "Studying the infrastructural realities of grassroots institutions in Bangladesh—such as intermittent internet connectivity and limited budgets—to architect offline-first, highly accessible software.",
    status: "Inquiring",
  },
];
