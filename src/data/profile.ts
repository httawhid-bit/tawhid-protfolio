export interface QualificationItem {
  degree: string;
  institution: string;
  location?: string;
  year: string;
  result: string;
  notes?: string;
  highlight?: boolean;
}

export interface ExperienceItem {
  role: string;
  institution: string;
  location: string;
  period: string;
  isCurrent: boolean;
  responsibilities: string[];
}

export interface LanguageItem {
  language: string;
  level: string;
  description: string;
}

export interface ProfileData {
  name: {
    en: string;
    bn: string;
    ar: string;
  };
  titles: {
    short: string;
    subheadline: string;
    roleBadge: string;
    keyBadges: string[];
  };
  location: {
    city: string;
    district: string;
    country: string;
    display: string;
    permanent: string;
    current: string;
  };
  education: {
    institution: string;
    shortInstitution: string;
    department: string;
    shortDepartment: string;
    degree: string;
    semester: string;
    section: string;
    batch: string;
    role: string;
    campusLocation: string;
    cgpa: string;
    studentIdPrefix: string;
  };
  qualifications: QualificationItem[];
  experiences: ExperienceItem[];
  languages: LanguageItem[];
  achievements: {
    title: string;
    award: string;
    year: string;
    organization: string;
  }[];
  reference: {
    name: string;
    designation: string;
    department: string;
    institution: string;
    email: string;
    universityEmail: string;
    phone: string;
  };
  bio: {
    headline: string;
    heroDescription: string;
    aboutIntro: string;
    aboutExtended: string[];
    philosophy: {
      quote: string;
      reflection: string;
    };
    leadership: {
      title: string;
      subtitle: string;
      description: string;
      responsibilities: string[];
    };
  };
  contact: {
    email: string;
    universityEmail: string;
    phone: string;
    isEmailPlaceholder: boolean;
    locationNote: string;
    socials: {
      github: { url: string; label: string; handle: string };
      linkedin: { url: string; label: string; handle: string };
      facebook: { url: string; label: string; handle: string };
      youtube: { url: string; label: string; handle: string };
      orcid: { url: string; label: string; id: string };
      portfolio: { url: string; label: string };
    };
  };
  assets: {
    profileImage: string;
    calligraphyLogo?: string;
    initials: string;
    cvPdf: string;
    cvDocx: string;
  };
}

export const profileData: ProfileData = {
  name: {
    en: "Mohammad Tawhid",
    bn: "মোহাম্মদ তৌহিদ",
    ar: "محمد توحيد",
  },
  titles: {
    short: "Tawhid",
    subheadline: "Hafiz al-Qur'an • Dawrah-e-Hadith Graduate • Educator & Technologist",
    roleBadge: "QSIS B Section — Class Representative (CR)",
    keyBadges: [
      "Hafiz al-Qur'an",
      "Dawrah-e-Hadith (Hathazari)",
      "BA (Hons) IIUC • CGPA 3.858",
      "Arabic Syntax & Morphology Instructor",
      "Web & Educational Technology Builder",
    ],
  },
  location: {
    city: "Chattogram",
    district: "Chattogram",
    country: "Bangladesh",
    display: "Chattogram & Cox's Bazar, Bangladesh",
    permanent: "Islampur, Eidgaon, Cox's Bazar, Chattogram",
    current: "Mamun Madina G-110, Hathazari, Chattogram",
  },
  education: {
    institution: "International Islamic University Chittagong (IIUC)",
    shortInstitution: "IIUC",
    department: "Qur'anic Sciences & Islamic Studies (QSIS)",
    shortDepartment: "QSIS",
    degree: "BA (Hons.) in Qur'anic Sciences & Islamic Studies",
    semester: "4th Semester",
    section: "B Section",
    batch: "HIKMAH-59",
    role: "Class Representative (CR)",
    campusLocation: "Kumira, Sitakunda, Chattogram",
    cgpa: "3.858 / 4.00",
    studentIdPrefix: "q251037",
  },
  qualifications: [
    {
      degree: "BA (Hons) — Qur'anic Science & Islamic Studies",
      institution: "International Islamic University Chittagong (IIUC)",
      location: "Kumira, Chattogram",
      year: "2024 – Present",
      result: "CGPA 3.858 / 4.00",
      notes: "Focus on classical textual hermeneutics, Tafsir principles, Usul al-Fiqh, and educational technology.",
      highlight: true,
    },
    {
      degree: "Dawrah-e-Hadith (Takmil fil Hadith)",
      institution: "Al-Jamiatul Ahliah Darul Uloom Moinul Islam, Hathazari",
      location: "Hathazari, Chattogram",
      year: "2022 – 2023",
      result: "2nd Division (Master's Equivalent)",
      notes: "Advanced studies in Sahih al-Bukhari, Sahih Muslim, Sunan al-Tirmidhi, and classical Hadith sciences.",
      highlight: true,
    },
    {
      degree: "Higher Secondary Certificate (HSC) — Science",
      institution: "Fatickchhari Govt. College, Chattogram",
      location: "Fatickchhari, Chattogram",
      year: "2023",
      result: "GPA 3.50 (A-)",
      notes: "Science background combining physics, chemistry, biology, and higher mathematics.",
    },
    {
      degree: "Secondary School Certificate (SSC) — Science",
      institution: "Md. Ilias Mian Chowdhury High School",
      location: "Cox's Bazar, Chattogram",
      year: "2021",
      result: "GPA 4.22 (A)",
      notes: "Science division foundational secondary education.",
    },
    {
      degree: "Tahfizul Qur'an — Full Memorisation (Hifz)",
      institution: "Al-Islamiah Alia Ashraful Uloom Masuwakhali",
      location: "Ramu, Cox's Bazar",
      year: "2009 – 2013",
      result: "1st Division",
      notes: "Complete 30 Juz memorisation with Tajwid precision and discipline.",
      highlight: true,
    },
    {
      degree: "Land Surveying & Aminship Calculation",
      institution: "Mainamati Technical Training Institute",
      location: "Bangladesh",
      year: "2021",
      result: "Completed (6-Month Professional Course)",
      notes: "Technical land measurement, geometric area calculation, and boundary surveying.",
    },
  ],
  experiences: [
    {
      role: "Administrative Assistant & Arabic Language Instructor",
      institution: "Al Kabir International Qawmi Madrasha",
      location: "EPZ, Chattogram",
      period: "May 2025 – Present",
      isCurrent: true,
      responsibilities: [
        "Instruct advanced Arabic syntax (نحو) and morphology (صرف) using classical Qawmi curriculum texts.",
        "Design assessments, customized exams, and multimedia instructional materials for Arabic students.",
        "Manage administrative and academic operations, student records, scheduling, and faculty coordination.",
      ],
    },
    {
      role: "Instructor — Bengali & Arabic Medium",
      institution: "Islampur Dharmerchara Noorani Adarsha Shiksha Niketan",
      location: "Cox's Bazar, Bangladesh",
      period: "Jul 2023 – Apr 2025 (1 yr 10 mo)",
      isCurrent: false,
      responsibilities: [
        "Taught Noorani curriculum and foundational primary subjects entirely in Bengali medium.",
        "Monitored student behavioral and intellectual progress while maintaining classroom discipline.",
        "Conducted regular assessments ensuring linguistic accuracy and pedagogical clarity.",
      ],
    },
  ],
  languages: [
    {
      language: "Arabic",
      level: "Advanced (Reading, Writing & Analysis)",
      description: "Strong command of Classical Arabic, Qur'anic grammar, Nahw (syntax), and Sarf (morphology).",
    },
    {
      language: "Bengali",
      level: "Native Speaker",
      description: "Complete native fluency across reading, writing, formal lectures, and literary composition.",
    },
    {
      language: "English",
      level: "Excellent (Written & Verbal)",
      description: "Strong academic research writing, classroom communication, and technology documentation.",
    },
    {
      language: "Urdu",
      level: "Fluent (Reading & Comprehension)",
      description: "Fluent reading of classical Dars-e-Nizami commentaries, comprehension, and spoken communication.",
    },
  ],
  achievements: [
    {
      title: "1st Place — Upazila Qirat Competition",
      award: "Champion (1st Place)",
      year: "2023",
      organization: "National Education Week 2023 (জাতীয় শিক্ষা সপ্তাহ ২০২৩)",
    },
  ],
  reference: {
    name: "Dr. Md. Numan Hasan",
    designation: "Associate Professor & Chairman",
    department: "Department of Qur'anic Sciences & Islamic Studies",
    institution: "International Islamic University Chittagong (IIUC)",
    email: "numanhasan2000@gmail.com",
    universityEmail: "numanhasan@iiuc.ac.bd",
    phone: "+880 1814 912623",
  },
  bio: {
    headline: "Assalamu Alaikum, I'm Mohammad Tawhid.",
    heroDescription:
      "Hafiz al-Qur'an, Dawrah-e-Hadith graduate of Hathazari Madrasah, and undergraduate student of Qur'anic Sciences at IIUC (CGPA 3.858). Exploring how sacred knowledge, education, creative design, and modern technology intersect to build meaningful digital solutions.",
    aboutIntro:
      "I am an Islamic studies learner and educator combining a classical madrasah education from Darul Uloom Hathazari with modern university research at International Islamic University Chittagong (IIUC). Alongside my academic training, I actively build web applications, design systems, and digital tools for educational and community empowerment.",
    aboutExtended: [
      "My educational journey bridges classical Islamic disciplines—Qur'an memorisation, Hadith, Arabic syntax (نحو), morphology (صرف), and Fiqh—with a scientific foundation (HSC Science) and hands-on web technologies (Next.js, React, TypeScript, and AI APIs).",
      "I believe deeply that knowledge should not remain confined to pages. By combining classical pedagogical rigor with thoughtful software design, we can make learning, institutional administration, and spiritual consistency more accessible to people.",
    ],
    philosophy: {
      quote: "Learn deeply. Build thoughtfully. Serve meaningfully.",
      reflection:
        "Knowledge should not remain confined to pages. I want to explore how classical knowledge, creative craft, and modern technology can come together to create something genuinely useful for people.",
    },
    leadership: {
      title: "Class Representative (CR)",
      subtitle: "QSIS — B Section • Batch HIKMAH-59",
      description:
        "Serving as the CR is an honor rooted in clear communication, service, and bridge-building between respected professors and my classmates at IIUC. It has reinforced the importance of responsiveness, academic discipline, and humble leadership.",
      responsibilities: [
        "Coordinating academic schedules, lecture notifications, and syllabus notices.",
        "Facilitating constructive communication between faculty members and the student cohort.",
        "Assisting classmates with exam preparation, study resources, and university procedures.",
        "Maintaining an organized, respectful, and supportive learning environment.",
      ],
    },
  },
  contact: {
    email: "httawhid@gmail.com",
    universityEmail: "q251037@ugrad.iiuc.ac.bd",
    phone: "+880 1822 330577",
    isEmailPlaceholder: false,
    locationNote: "Chattogram (Hathazari / IIUC) & Cox's Bazar, Bangladesh (GMT+6)",
    socials: {
      github: {
        url: "https://github.com/httawhid-bit",
        label: "GitHub",
        handle: "httawhid-bit",
      },
      linkedin: {
        url: "https://www.linkedin.com/in/tawhid-mt",
        label: "LinkedIn",
        handle: "tawhid-mt",
      },
      facebook: {
        url: "https://www.facebook.com/hmtawhidahmed",
        label: "Facebook",
        handle: "hmtawhidahmed",
      },
      youtube: {
        url: "https://www.youtube.com/@TawhidiaT",
        label: "YouTube",
        handle: "@TawhidiaT",
      },
      orcid: {
        url: "https://orcid.org/0009-0004-8295-6037",
        label: "ORCID",
        id: "0009-0004-8295-6037",
      },
      portfolio: {
        url: "https://httawhid-bit.github.io/tawhid-protfolio/",
        label: "Portfolio Site",
      },
    },
  },
  assets: {
    profileImage: "/images/tawhid-profile.jpg",
    calligraphyLogo: "/images/tawhid-calligraphy-logo-clean.png",
    initials: "MT",
    cvPdf: "/documents/Mohammad_Tawhid_Academic_CV.pdf",
    cvDocx: "/documents/Mohammad_Tawhid_Academic_CV.docx",
  },
};
