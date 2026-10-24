export const projects = [
  {
    slug: "mico",
    index: "01",
    title: "Mico",
    subtitle: "Secure Recipe Management Platform",
    category: "Full Stack Application",
    description: "",
    technologies: ["Java", "Spring Boot", "MongoDB", "JWT"],
    images: [],
    github: "https://github.com/AnanthNarayanangit/Mico",
    liveDemo: "",
    caseStudy: {
      problem: "",
      solution: "",
      features: [],
      architecture: "",
      challenges: "",
      results: "",
    },
  },
  {
    slug: "smart-voice-reminder",
    index: "02",
    title: "Smart Voice Reminder & Bill Management System",
    subtitle: "Voice-driven Reminder & Bill Management System",
    category: "Applied Software",
    description: "",
    technologies: [],
    images: [],
    github: "https://github.com/AnanthNarayanangit/Nanu-voice-reminder",
    liveDemo: "",
    caseStudy: {
      problem: "",
      solution: "",
      features: [],
      architecture: "",
      challenges: "",
      results: "",
    },
  },
];

export const getProjectBySlug = (slug) => projects.find((item) => item.slug === slug);
