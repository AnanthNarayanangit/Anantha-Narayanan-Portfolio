export const certifications = [
  {
    slug: "servicenow-csa",
    index: "01",
    title: "ServiceNow Certified System Administrator (CSA)",
    issuer: "ServiceNow",
    certificate: "/certificates/servicenow-csa/certificate.pdf",
    verificationUrl: "",
    about:
      "The ServiceNow Certified System Administrator (CSA) certification covers core ServiceNow platform administration, configuration, and management concepts. It focuses on platform navigation, data management, user access, application configuration, and workflow fundamentals.",
    learning: [
      "ServiceNow platform navigation, administration, and configuration.",
      "User management, roles, access controls, tables, forms, and lists.",
      "Workflow fundamentals, reporting, and platform data management.",
    ],
  },
  {
    slug: "servicenow-cad",
    index: "02",
    title: "ServiceNow Certified Application Developer (CAD)",
    issuer: "ServiceNow",
    certificate: "/certificates/servicenow-cad/certificate.pdf",
    verificationUrl: "",
    about:
      "The ServiceNow Certified Application Developer (CAD) certification covers building custom applications on the ServiceNow platform using its low-code and scripting capabilities. It focuses on application scoping, data modelling, business logic, client-side scripting, and application deployment.",
    learning: [
      "Designing and building scoped applications on the ServiceNow platform.",
      "Implementing business rules, client scripts, UI policies, and scripted APIs.",
      "Application data modelling, access control, and deployment fundamentals.",
    ],
  },
  {
    slug: "programming-in-java",
    index: "03",
    title: "Programming in Java",
    issuer: "NPTEL",
    certificate: "/certificates/programming-in-java/certificate.pdf",
    verificationUrl: "",
    about:
      "The NPTEL Programming in Java course covers core Java programming concepts, object-oriented programming, and application development fundamentals. It provides a foundation in writing structured Java programs using classes, inheritance, interfaces, and exception handling.",
    learning: [
      "Java programming fundamentals and object-oriented programming.",
      "Classes, objects, inheritance, interfaces, and exception handling.",
      "Writing structured Java programs using reusable code and core language features.",
    ],
  },
  {
    slug: "python-for-data-science",
    index: "04",
    title: "Python for Data Science",
    issuer: "NPTEL",
    certificate: "/certificates/python-for-data-science/certificate.pdf",
    verificationUrl: "",
    about:
      "The NPTEL Python for Data Science course introduces Python programming techniques used in data processing and analysis. It covers programming fundamentals and the use of Python-based tools for working with datasets.",
    learning: [
      "Python programming fundamentals for data analysis.",
      "Working with datasets using Python-based data processing techniques.",
      "Applying programming concepts to basic data analysis tasks.",
    ],
  },
  {
    slug: "nvidia",
    index: "05",
    title: "NVIDIA",
    issuer: "NVIDIA",
    certificate: "/certificates/nvidia/certificate.pdf",
    verificationUrl: "",
    about:
      "The NVIDIA training course introduces fundamental concepts in artificial intelligence and deep learning using NVIDIA's tools and frameworks. It covers core AI techniques, neural network architectures, and the use of GPU-accelerated computing for model training.",
    learning: [
      "Fundamentals of artificial intelligence and deep learning concepts.",
      "Neural network architectures and GPU-accelerated model training with NVIDIA tools.",
      "Applying AI frameworks to practical problem-solving tasks.",
    ],
  },
  {
    slug: "dbms",
    index: "06",
    title: "DBMS",
    issuer: "Infosys Springboard",
    certificate: "/certificates/dbms/certificate.pdf",
    verificationUrl: "",
    about:
      "The Database Management System course covers database fundamentals, relational models, and structured data management. It introduces SQL, database design, and concepts used to store, organize, and retrieve information.",
    learning: [
      "Relational database concepts and database design.",
      "SQL queries, tables, keys, and relationships.",
      "Data organization, retrieval, and database management fundamentals.",
    ],
  },
  {
    slug: "internet-of-things",
    index: "07",
    title: "Internet of Things",
    issuer: "",
    certificate: "/certificates/internet-of-things/certificate.pdf",
    verificationUrl: "",
    about:
      "The Internet of Things course covers the fundamentals of connected systems, sensor integration, and IoT architecture. It introduces concepts of device communication, data collection, and the design of embedded and networked IoT solutions.",
    learning: [
      "IoT architecture, connected device fundamentals, and sensor integration.",
      "Device communication protocols and data collection from embedded systems.",
      "Designing and understanding networked IoT solutions and their components.",
    ],
  },
];

export const getCertificationBySlug = (slug) =>
  certifications.find((item) => item.slug === slug);
