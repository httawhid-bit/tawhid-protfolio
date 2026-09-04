export interface TimelineStep {
  step: string;
  stage: string;
  title: string;
  description: string;
  badge: string;
}

export const timelineData: TimelineStep[] = [
  {
    step: "01",
    stage: "Learning",
    title: "Qur'anic Sciences & Islamic Studies",
    description:
      "Deepening understanding of foundational Islamic disciplines, Qur'anic Arabic, hermeneutics, and classical methodologies at International Islamic University Chittagong.",
    badge: "Academic Foundation",
  },
  {
    step: "02",
    stage: "Exploring",
    title: "Technology, AI, Design & Development",
    description:
      "Investigating modern frontend engineering, component systems, user experience ergonomics, and emerging generative artificial intelligence tools.",
    badge: "Digital Discovery",
  },
  {
    step: "03",
    stage: "Building",
    title: "Digital Projects & Practical Tools",
    description:
      "Transforming ideas into tangible interfaces: MosqueBoard digital display systems, administrative automation, and personal productivity trackers.",
    badge: "Hands-on Craft",
  },
  {
    step: "04",
    stage: "Growing",
    title: "Research, Creativity & Meaningful Contribution",
    description:
      "Pursuing interdisciplinary inquiries at the crossroads of Islamic ethics, education, and technology with genuine intellectual humility and purpose.",
    badge: "Lifelong Growth",
  },
];
