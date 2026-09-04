export type ProjectStatus = "Building" | "Exploring" | "Concept" | "Completed";

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  category: "Islamic Tech" | "Artificial Intelligence" | "EdTech Systems" | "Automation Tools" | "Personal Growth";
  status: ProjectStatus;
  summary: string;
  description: string;
  keyFeatures: string[];
  techTags: string[];
  demoUrl?: string;
  githubUrl?: string;
  isPlaceholderUrl: boolean;
  featured: boolean;
  highlightMetric?: string;
}

export const projectsData: ProjectItem[] = [
  {
    id: "mosqueboard",
    title: "MosqueBoard",
    subtitle: "Digital Mosque Prayer & Display Board System",
    category: "Islamic Tech",
    status: "Building",
    summary:
      "A modern digital display concept for mosques featuring live prayer times, dynamic Jamaat countdowns, Hijri calendar sync, and community announcement displays.",
    description:
      "MosqueBoard is an ongoing technology project envisioned to replace outdated physical display boards with an elegant, responsive, and easy-to-manage web interface. It explores multi-tenant architecture, offline-first PWA capabilities for continuous operation during connectivity drops, and automated prayer-time calculation engines tailored for local Bangladeshi and international calculation methods.",
    keyFeatures: [
      "Dynamic 5-time prayer table with automated Iqamah/Jamaat timings",
      "Live visual countdown to the upcoming Jamaat",
      "Bilingual Gregorian and Hijri calendar integration",
      "Sunrise (Ishraq) and sunset (Maghrib/Iftar) indicators",
      "Mosque administrative announcement carousel and Hadith reminders",
      "Optimized for high-visibility TV displays and responsive tablets",
    ],
    techTags: ["Next.js", "TypeScript", "Tailwind CSS", "PWA Concept", "Web APIs"],
    demoUrl: "#",
    isPlaceholderUrl: true,
    featured: true,
  },
  {
    id: "ai-mama",
    title: "AI MAMA",
    subtitle: "Exploratory AI-Powered Knowledge Companion",
    category: "Artificial Intelligence",
    status: "Exploring",
    summary:
      "An experimental web application concept exploring generative AI APIs to assist students with structured summaries, contextual translations, and learning workflows.",
    description:
      "AI MAMA is a conceptual laboratory project designed to explore how modern generative language models can assist students without sacrificing intellectual rigor or scholarly honesty. It tests client-side prompt chaining, structured query outputs, and contextual retrieval prototypes.",
    keyFeatures: [
      "Focused prompt templates designed for student study sessions",
      "Context-aware query assistance and note structuring",
      "Clean, minimalist dark-first chat and workspace interface",
      "Prototyping with state-of-the-art AI inference endpoints",
    ],
    techTags: ["Next.js", "React", "AI APIs", "Tailwind CSS", "TypeScript"],
    demoUrl: "#",
    isPlaceholderUrl: true,
    featured: true,
  },
  {
    id: "school-madrasa-management",
    title: "School & Madrasa Management Concept",
    subtitle: "Modular Educational Administration Architecture",
    category: "EdTech Systems",
    status: "Concept",
    summary:
      "A structured system design concept addressing academic administration, student records, attendance tracking, and marksheet generation for educational institutions.",
    description:
      "Conceived as an academic inquiry into simplifying administrative burdens in local schools and madrasas. This system blueprint maps out modular workflows for student records, automated merit lists, teacher routines, and guardian notices.",
    keyFeatures: [
      "Comprehensive student and faculty profile schemas",
      "Daily attendance logging and routine coordination",
      "Automated marksheet calculation and merit ranking engine",
      "Batch ID card data mapping and printable layouts",
      "Institutional noticeboard and fee payment ledger concept",
    ],
    techTags: ["System Architecture", "UI/UX Prototyping", "Data Modeling", "React"],
    demoUrl: "#",
    isPlaceholderUrl: true,
    featured: true,
  },
  {
    id: "student-id-automation",
    title: "Student ID Card Automation",
    subtitle: "Data-to-Layout Batch Card Generator",
    category: "Automation Tools",
    status: "Concept",
    summary:
      "A practical automation utility concept designed to merge tabular student rosters and portrait photos into print-ready ID card grids.",
    description:
      "Created to solve the repetitive, error-prone manual labor of generating hundreds of individual student badges for academic sessions and events. The concept pairs structured spreadsheet inputs with pre-formatted SVG/HTML canvas templates for batch PDF export.",
    keyFeatures: [
      "Dynamic data binding from CSV/JSON student records",
      "Automated photo alignment, cropping, and aspect-ratio preservation",
      "Standardized CR80 ID card layout with bleed and crop lines",
      "Barcode / QR-code generation placeholder support",
    ],
    techTags: ["Automation", "Canvas / SVG", "Print Layout", "Data Parsing"],
    demoUrl: "#",
    isPlaceholderUrl: true,
    featured: false,
  },
  {
    id: "ibadah-tracker",
    title: "Personal Islamic Productivity Tracker",
    subtitle: "Mindful Habit & Ibadah Consistency Companion",
    category: "Personal Growth",
    status: "Exploring",
    summary:
      "A distraction-free digital journal and checklist concept to encourage daily consistency in prayer, Qur'anic recitation, and personal reflection.",
    description:
      "Rooted in the Islamic principle of 'Ihsan' (excellence) and consistent small deeds (Mudawamah). This concept eschews gamified social gimmicks in favor of a serene, private, and introspective daily tracking tool.",
    keyFeatures: [
      "Daily 5-prayer check-in with Sunnah and Tahajjud tracking",
      "Qur'an reading log with Surah/Juz markers",
      "Private evening reflection and gratitude notes",
      "Weekly consistency charts emphasizing steady habits over streaks",
    ],
    techTags: ["Next.js", "Tailwind CSS", "Local Storage", "UI/UX Design"],
    demoUrl: "#",
    isPlaceholderUrl: true,
    featured: true,
  },
];
