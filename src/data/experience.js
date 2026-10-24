// Content-driven experience data. Fill in "" / [] fields as proof and copy become available.
export const experience = [
  {
    slug: "studai-one",
    index: "01",
    role: "Product Engineer Intern",
    company: "StudAI One",
    period: "",
    location: "",
    summary: "",
    technologies: [],
    proof: {
      available: true,
      documents: [
        {
          src: "/experience/studai-one/studai-one-offer-letter.pdf",
          label: "Internship Offer Letter",
        },
      ],
      images: [],
    },
    story: {
      available: false,
      // Opening paragraphs shown before any headings, e.g. ["Paragraph one...", "Paragraph two..."]
      intro: [],
      // Free-form sections — only add the headings your story actually has.
      // Each section: { heading: "WHAT I WORKED ON", paragraphs: [], bullets: [], numbered: [] }
      sections: [],
      // Exact technical terms (e.g. "Spring Boot") to highlight in gold wherever they appear above.
      highlights: [],
    },
  },
  {
    slug: "saiket-systems",
    index: "02",
    role: "Full Stack Developer Intern",
    company: "Saiket Systems",
    period: "",
    location: "",
    summary: "",
    technologies: [],
    proof: {
      available: true,
      documents: [
        {
          src: "/experience/saiket-systems/saiket-internship-certificate.pdf",
          label: "Internship Completion Certificate",
        },
      ],
      images: [],
    },
    story: {
      available: true,
      intro: [
        "Completed an online internship at Saiket Systems, which I secured through LinkedIn.",
      ],
      sections: [
        {
          heading: "What I Worked On",
          paragraphs: [
            "Worked on developing a Full Stack Web Application using React (Vite) and Flask.",
            "Built and integrated RESTful CRUD APIs for managing application data.",
          ],
        },
        {
          heading: "Technical Work",
          paragraphs: [
            "Worked with SQLite for database operations and Tailwind CSS for responsive UI development.",
          ],
        },
        {
          heading: "Key Learnings",
          paragraphs: [
            "Gained practical experience in frontend-backend integration, API development, database handling, and Git-based development.",
          ],
        },
      ],
      highlights: [
        "React",
        "Vite",
        "Flask",
        "RESTful CRUD APIs",
        "SQLite",
        "Tailwind CSS",
        "Git",
      ],
    },
  },
  {
    slug: "iitm",
    index: "03",
    role: "Web GIS Developer Intern",
    company: "Indian Institute of Technology Madras (IITM)",
    period: "",
    location: "",
    summary: "",
    technologies: ["ArcGIS Pro", "ArcPy", "Leaflet.js", "OpenStreetMap", "GeoJSON"],
    proof: {
      available: true,
      documents: [
        {
          src: "/experience/iitm/iitm-internship-certificate.pdf",
          label: "Summer Fellowship Certificate",
        },
      ],
      images: [],
    },
    story: {
      available: true,
      intro: [
        "Completed an internship focused on developing a Web-based GIS application for subsea cable route selection.",
      ],
      sections: [
        {
          heading: "What I Worked On",
          paragraphs: [
            "Integrated ArcGIS Pro, ArcPy, Flask, and Leaflet.js to perform geospatial analysis and visualization.",
            "Worked on raster reclassification, weighted overlay analysis, and least-cost path modeling to identify suitable cable routes.",
          ],
        },
        {
          heading: "Technical Work",
          paragraphs: [
            "Processed geospatial datasets using Python, NumPy, and ArcPy and generated route outputs in GeoJSON format.",
          ],
        },
        {
          heading: "Key Learnings",
          paragraphs: [
            "Gained practical experience in GIS, spatial analysis, backend development, and interactive map visualization.",
          ],
        },
      ],
      highlights: [
        "ArcGIS Pro",
        "ArcPy",
        "Flask",
        "Leaflet.js",
        "raster reclassification",
        "weighted overlay analysis",
        "least-cost path modeling",
        "Python",
        "NumPy",
        "GeoJSON",
        "GIS",
        "spatial analysis",
      ],
    },
  },
];

export const getExperienceBySlug = (slug) =>
  experience.find((item) => item.slug === slug);
