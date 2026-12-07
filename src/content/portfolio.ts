export const profile = {
  name: "Tai Ngo",
  role: "Go Backend Engineer",
  location: "Hanoi, Vietnam",
  email: "taingovan97@gmail.com",
  phone: "0346377012",
  github: "https://github.com/Taingovan97",
  cv: "/TaiNgo_Go_Developer.pdf",
};

export const navigation = [
  { label: "About", href: "#about" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Skills", href: "#skills" },
  { label: "Contact", href: "#contact" },
];

export const projects = [
  {
    number: "01",
    name: "SYO",
    category: "Traffic operations platform",
    period: "2024 — Present",
    description:
      "Go microservices for near-real-time traffic-light monitoring, with event-driven workflows and live operational updates.",
    contributions: [
      "Built Google Pub/Sub workflows and REST APIs for service communication.",
      "Enhanced a WebSocket service delivering device and operational events.",
      "Improved testability through Go interfaces, concurrency patterns, and focused unit tests.",
    ],
    stack: ["Go", "Google Pub/Sub", "WebSocket", "PostgreSQL", "Redis"],
  },
  {
    number: "02",
    name: "Material Tracking System",
    category: "Data-intensive backend",
    period: "2023",
    description:
      "Backend performance work across GraphQL data access, SQL queries, caching, and response design.",
    contributions: [
      "Tuned SQL queries and introduced cursor-based pagination.",
      "Reduced repeated GraphQL fetching with request-scoped DataLoader caching.",
      "Used load tests and Grafana to assess performance and stability.",
    ],
    stack: ["Go", "GraphQL", "PostgreSQL", "Redis", "Grafana"],
  },
  {
    number: "03",
    name: "Enterprise File Management System",
    category: "Storage & access control",
    period: "2023",
    description:
      "C++ services supporting file storage, transfer, and permission-aware access workflows.",
    contributions: [
      "Implemented role-based authorization for file and folder operations.",
      "Integrated AWS S3 and strengthened file-processing error handling and retries.",
    ],
    stack: ["C++", "AWS S3", "Access control", "ELK Stack"],
  },
  {
    number: "04",
    name: "Financial System Project",
    category: "Financial workflows",
    period: "2022 — 2023",
    description:
      "C++ features for portfolios, accounting, transactions, and financial reporting.",
    contributions: [
      "Developed securities-management and transaction-validation logic.",
      "Optimized Oracle SQL and investigated data inconsistencies.",
    ],
    stack: ["C++", "Oracle SQL", "Shell Script"],
  },
];

export const experience = [
  {
    company: "Rikkeisoft",
    title: "Software Engineer",
    period: "Sep 2022 — Present",
    location: "Hanoi",
    description:
      "Building backend services across traffic operations, data-intensive systems, file management, and financial workflows.",
    highlights: ["Go microservices", "Event-driven systems", "Performance tuning"],
  },
  {
    company: "Viettel High Tech",
    title: "Software Engineer",
    period: "Mar 2019 — Aug 2022",
    location: "Hanoi",
    description:
      "Developed XR/VR simulation and training applications, rendering features, plugins, and platform integrations.",
    highlights: ["C++ / C#", "Unity", "OpenSceneGraph"],
  },
];

export const skillGroups = [
  {
    title: "Core engineering",
    items: ["Go", "C++", "C#", "Python", "Concurrency", "Unit testing"],
  },
  {
    title: "Systems & APIs",
    items: ["Microservices", "REST APIs", "GraphQL", "WebSocket", "SSE", "Google Pub/Sub"],
  },
  {
    title: "Data & infrastructure",
    items: ["PostgreSQL", "Redis", "BigQuery", "Docker", "Kubernetes", "AWS"],
  },
];
