export interface ValueCard {
  id: string;
  title: string;
  arabicConcept?: string;
  statement: string;
  elaboration: string;
}

export const valuesData: ValueCard[] = [
  {
    id: "knowledge",
    title: "Knowledge",
    arabicConcept: "العِلْم (Al-'Ilm)",
    statement: "Seeking truth with humility and rigor before speaking or building.",
    elaboration: "Real learning requires patience, respect for foundational sources, and recognizing the vastness of what remains unknown.",
  },
  {
    id: "integrity",
    title: "Integrity",
    arabicConcept: "الأَمَانَة (Al-Amanah)",
    statement: "Upholding honesty, authenticity, and ethical responsibility in every commitment.",
    elaboration: "Never claiming what is not earned, maintaining trustworthiness in digital tools, and honoring promises to colleagues.",
  },
  {
    id: "discipline",
    title: "Discipline",
    arabicConcept: "المُدَاوَمَة (Al-Mudawamah)",
    statement: "Quiet daily consistency outlasts sporadic bursts of motivation.",
    elaboration: "Small, consistent actions performed with intention accumulate over months and years into genuine mastery.",
  },
  {
    id: "creativity",
    title: "Creativity",
    arabicConcept: "الإِحْسَان (Al-Ihsan)",
    statement: "Striving for beauty, clarity, and thoughtful craftsmanship in all work.",
    elaboration: "Approaching design and code with care, striving for elegance, and treating every artifact as an expression of excellence.",
  },
  {
    id: "service",
    title: "Service",
    arabicConcept: "النَّفْع (An-Naf')",
    statement: "Directing knowledge and digital capabilities toward benefiting the community.",
    elaboration: "The Prophet (peace be upon him) said: 'The best of people are those who are most beneficial to people.'",
  },
  {
    id: "continuous-growth",
    title: "Continuous Growth",
    arabicConcept: "التَّزْكِيَة (At-Tazkiyah)",
    statement: "Remaining a lifelong student open to refinement, correction, and renewal.",
    elaboration: "Embracing critique, learning from mistakes, and continually improving character, intellect, and technical skills.",
  },
];
