export const profile = {
  name: "Jimboy Macalinao",
  initials: "JM",
  wordmark: "Jimboy Macalinao",
  logo: "JM",
  edition: "Portfolio — 2026",

  photo: true,

  headline: "I turn problems into practical solutions.",

  heroHeadline: "Building solutions through mathematics and technology.",

  heroDesc:
    "I am a BS Applied Mathematics student focused on full-stack software development, building responsive web applications, REST APIs, and database-driven systems using React, Node.js, Express, and PostgreSQL.",

  heroLead:
    "My mathematical background is my professional strength: I model the system first — constraints, quantities, and edge cases — then build reliable software around that model.",

  tagline: "BS Applied Mathematics Student | Full-Stack Developer",

  title: "BS Applied Mathematics Student | Full-Stack Developer",

  // Résumé PDF (optional): drop the file in `public/` (e.g. `public/Jimboy-Macalinao-CV.pdf`)
  // and set this to its path (e.g. "/Jimboy-Macalinao-CV.pdf") to enable the Download CV button.
  // Left null until a résumé file is provided — no placeholder/broken link is rendered.
  resumeUrl: "/Jimboy-Macalinao-CV.pdf",

  location: "Camarines Norte, Philippines",
  fullLocation: "Mercedes, Camarines Norte, Philippines",
  availability: "Open to Entry-Level Opportunities",

  // Editorial lead statement for About section
  aboutLead:
    "My academic training in Applied Mathematics taught me to look at problems structurally — breaking down constraints, identifying patterns, and reasoning from first principles before writing a single line of code.",

  // About narrative paragraphs
  about: [
    "I am a 4th-year BS Applied Mathematics student based in Mercedes, Camarines Norte, Philippines, focused on full-stack software development. Studying mathematics trained me to approach complex systems analytically and translate abstract problems into clear, logical steps — the foundation I now bring to building web applications, REST APIs, and database-driven systems.",

    "My interest in software started from a simple question: how can mathematical models become practical tools that people can actually use? Through self-directed study and hands-on projects, I have built full-stack applications with React, Node.js, Express, and PostgreSQL — including migrating an inventory system from PHP/MySQL to a modern Express/PostgreSQL architecture.",

    "During my 200-hour On-the-Job Training at HeroApps Software Development Services, I worked alongside a development team on a production administrative web application — implementing date-filtering features, improving responsive frontend components, resolving Git merge conflicts, and addressing CI validation issues through collaborative pull-request workflows.",
  ],

  // Four core pillars highlighted in the About section
  pillars: [
    {
      index: "01",
      title: "Mathematical & Analytical Thinking",
      detail:
        "Applying quantitative reasoning, structured logic, and formal modeling to understand systems before designing solutions.",
    },
    {
      index: "02",
      title: "Operations Research & Mathematical Modeling",
      detail:
        "Applying inventory optimization (EOQ, ROP, EOI) and production sequencing (Johnson's Method) as working logic inside full-stack applications, supported by Python, NumPy, and Pandas.",
    },
    {
      index: "03",
      title: "Full-Stack Software Development",
      detail:
        "Building responsive web applications end to end — React interfaces, Express REST APIs, JWT authentication, and PostgreSQL databases accessed through Prisma ORM.",
    },
    {
      index: "04",
      title: "Continuous Learning & Experimentation",
      detail:
        "Learning through building real prototypes, iterating on feedback, and connecting classroom theory to working software.",
    },
  ],

  // Key facts / specification rows
  specs: [
    { label: "Degree", value: "BS Applied Mathematics (4th Year)" },
    { label: "Focus Areas", value: "Full-Stack Development, Operations Research, Applied Mathematics" },
    { label: "OJT Experience", value: "200 Hours — HeroApps Software Development Services" },
    { label: "Status", value: "Open to Entry-Level Roles & Internships" },
  ],

  // Portfolio statistics
  stats: [
    { value: 2, suffix: "", label: "Applied Case Studies" },
    { value: 200, suffix: " hrs", label: "OJT Completed" },
    { value: 8, suffix: "+", label: "Core Technologies" },
    // `animate: false` — rendered instantly so the counter never flashes
    // incorrect intermediate values (e.g. "1th yr" / "2th yr").
    { value: 4, suffix: "th yr", label: "BS Applied Mathematics", animate: false },
  ],

  badges: [
    "Camarines Norte, Philippines",
    "BS Applied Mathematics",
    "Open to Opportunities",
  ],

  socials: [
    {
      name: "github",
      href: "https://github.com/macalinaojhim-cmyk",
      label: "GitHub",
      handle: "github.com/macalinaojhim-cmyk",
    },
    {
      name: "linkedin",
      href: "https://www.linkedin.com/in/jimboy-macalinao-a55b2b416/",
      label: "LinkedIn",
      handle: "linkedin.com/in/jimboy-macalinao",
    },
    {
      name: "facebook",
      href: "https://web.facebook.com/jimboy.macalinao",
      label: "Facebook",
      handle: "facebook.com/jimboy.macalinao",
    },
  ],
};

// TECHNOLOGY MARQUEE (homepage scrolling strip)
export const marquee = [
  "JavaScript",
  "React",
  "Node.js",
  "Express.js",
  "PostgreSQL",
  "Prisma ORM",
  "REST APIs",
  "Python",
  "Vite",
  "JWT Authentication",
  "Operations Research",
  "EOQ & ROP",
];

// CATEGORIZED SKILLS (existing card design on /skills — no proficiency percentages)
export const skillCategories = [
  {
    index: "01",
    category: "Programming Languages",
    summary: "Core languages used across frontend, backend, scripting, and academic coursework.",
    items: [
      { name: "JavaScript", context: "Interactive frontend logic and Node.js backend development" },
      { name: "Python", context: "Scripting, optimization models, and data processing" },
      { name: "PHP", context: "Server-side scripting from earlier web projects" },
      { name: "Java", context: "Object-oriented programming fundamentals" },
      { name: "SQL", context: "Relational queries and schema design" },
    ],
  },
  {
    index: "02",
    category: "Frontend Development",
    summary: "Building structured, responsive, and accessible user interfaces.",
    items: [
      { name: "React", context: "Component-based UI architecture and state management" },
      { name: "Vite", context: "Fast development server and production build tooling" },
      { name: "HTML5", context: "Semantic document structure and accessibility" },
      { name: "CSS3", context: "Grid systems, responsive layouts, and custom styling" },
    ],
  },
  {
    index: "03",
    category: "Backend Development",
    summary: "Server-side APIs, authentication, and business-logic services.",
    items: [
      { name: "Node.js", context: "JavaScript runtime for server-side applications" },
      { name: "Express.js", context: "REST API routing and request handling" },
      { name: "REST APIs", context: "Resource-oriented endpoints for products, users, and transactions" },
      { name: "JWT Authentication", context: "Token-based user authentication and protected routes" },
    ],
  },
  {
    index: "04",
    category: "Databases and ORM",
    summary: "Persistent data storage and typed database access.",
    items: [
      { name: "PostgreSQL", context: "Relational database for the migrated inventory system" },
      { name: "MySQL", context: "Relational database used in earlier PHP projects" },
      { name: "Prisma ORM", context: "Schema modeling and type-safe database client" },
      { name: "Neon", context: "Serverless PostgreSQL hosting for deployed applications" },
    ],
  },
  {
    index: "05",
    category: "Development Tools and Deployment",
    summary: "Version control, editing, and shipping applications to production.",
    items: [
      { name: "Git", context: "Version control, branching, and resolving merge conflicts" },
      { name: "GitHub", context: "Repositories and collaborative pull-request workflows" },
      { name: "VS Code", context: "Primary code editor and debugging environment" },
      { name: "Vercel", context: "Frontend deployment for the live inventory demo" },
      { name: "Render", context: "Backend service hosting" },
    ],
  },
  {
    index: "06",
    category: "Applied Mathematics and Optimization",
    summary: "Quantitative methods from my Applied Mathematics degree, implemented as software.",
    items: [
      { name: "Operations Research", context: "Inventory models and production sequencing optimization" },
      { name: "EOQ and ROP", context: "Economic Order Quantity, Reorder Point, and Economic Order Interval calculations" },
      { name: "Johnson's Method", context: "Two-stage flow-shop sequencing to minimize makespan" },
      { name: "Mathematical Modeling", context: "Translating operational problems into computable formulations" },
      { name: "NumPy", context: "Array computation for scheduling calculations" },
      { name: "Pandas", context: "Tabular job data structuring and schedule metrics" },
      { name: "Streamlit", context: "Interactive optimization web applications" },
    ],
  },
];

// Homepage skills preview chips (full breakdown lives on /skills).
// Plain names only — arbitrary proficiency percentages were removed.
export const skills = [
  "JavaScript",
  "React",
  "Node.js",
  "Express.js",
  "PostgreSQL",
  "Prisma ORM",
  "Python",
  "REST APIs",
  "Vite",
];

export const tools = [
  "JavaScript",
  "Python",
  "PHP",
  "Java",
  "SQL",
  "React",
  "Vite",
  "HTML5",
  "CSS3",
  "Node.js",
  "Express.js",
  "REST APIs",
  "JWT Authentication",
  "PostgreSQL",
  "MySQL",
  "Prisma ORM",
  "Neon",
  "Git",
  "GitHub",
  "VS Code",
  "Vercel",
  "Render",
  "NumPy",
  "Pandas",
  "Streamlit",
  "Operations Research",
];

export const toolsNote =
  "My current direction is full-stack software development: React and Vite on the frontend, Node.js and Express REST APIs on the backend, and PostgreSQL with Prisma ORM for data — supported by the mathematical modeling background from my Applied Mathematics studies.";

// PROJECTS — Editorial Case Studies (Inventory Management System prioritized first)
export const projects = [
  {
    id: "inventory-management-system",
    index: "01",
    year: "2026",
    title: "Optimized Inventory Management System",
    subtitle: "Full-Stack Web Application with Mathematical Inventory Control",
    category: "web",
    tag: "Full-Stack / Operations Research",
    featured: true,
    diagramType: "inventory",

    // Authentic screenshot of the deployed app (dashboard), captured from the
    // project's responsive audit in the frontend repository. Shown as the
    // primary thumbnail; the EOQ/ROP diagram below remains a supporting
    // visual inside the detailed case study.
    screenshot: "inventory-dashboard",

    description:
      "A full-stack inventory management application — React and Vite on the frontend, a Node.js/Express REST API on the backend, and PostgreSQL (via Prisma ORM, hosted on Neon) for data. It combines product CRUD, stock-in/stock-out transactions, and JWT-based authentication for protected API endpoints, combined with mathematical inventory models — EOQ, ROP, and EOI — so restock decisions are computed, not guessed.",

    problem:
      "Small-scale inventory tracking often relies on manual tallies or static spreadsheets that only record current stock levels without answering two critical operational questions: how much to order at once to minimize holding and ordering costs, and when to trigger a restock before running out. The original PHP/MySQL version of this system already supported user authentication, PHP endpoints for its product and transaction operations, and EOQ/ROP calculations — but the interface, calculations, and database access were tightly coupled in server-rendered pages, making the system harder to maintain and evolve.",

    solution:
      "Migrated the system to a modern full-stack architecture: a React + Vite frontend talks to a Node.js/Express REST API backed by PostgreSQL (Prisma ORM on Neon), with JWT-based authentication for protected API endpoints. The PHP/MySQL-to-Express/PostgreSQL migration preserved the existing workflows — the inventory dashboard, product CRUD, stock-in and stock-out transactions, transaction history, user authentication, and the proven EOQ/ROP/EOI calculations — while decoupling them into a frontend, a REST API, and a relational database. Backend transaction validation and automated tests for the transaction rules were added on the new API. Low-stock and out-of-stock states are derived from each product's Reorder Point, and EOQ/EOI guide order quantity and timing.",

    contributions: [
      "Migrated the application from PHP/MySQL to Express/PostgreSQL — reimplementing the server side as a REST API (Prisma ORM on Neon) without changing the user-facing workflows.",
      "Designed the PostgreSQL schema (via Prisma) for products, stock transactions, demand rates, cost parameters, and lead times.",
      "Carried the EOQ, ROP, and EOI calculations over from the PHP implementation to the new stack (ROP = daily demand × lead time, floored; no safety-stock term) and wired them into the dashboard so low-stock and out-of-stock items are flagged automatically.",
      "Rebuilt the frontend in React and Vite, preserving the existing workflows: inventory dashboard, product CRUD views, stock-in/stock-out transaction flows, and transaction history.",
      "Moved user authentication to JWT-based authentication for protected API endpoints, and added backend transaction validation with automated tests covering the transaction rules.",
    ],

    features: [
      "Product CRUD operations",
      "Inventory dashboard",
      "Stock-in & stock-out transactions",
      "Transaction history",
      "User authentication (JWT)",
      "Economic Order Quantity (EOQ)",
      "Reorder Point (ROP)",
      "Economic Order Interval (EOI)",
      "Low-stock & out-of-stock indicators",
      "Backend transaction validation",
      "Automated testing",
    ],

    tags: ["React", "Vite", "JavaScript", "Node.js", "Express.js", "Prisma ORM", "PostgreSQL", "REST API", "EOQ · ROP · EOI"],

    code: "https://github.com/macalinaojhim-cmyk/inventory",
    codeLabel: "Frontend Repository",
    backendCode: "https://github.com/macalinaojhim-cmyk/inventory-api",
    live: "https://inventory-demo-flame.vercel.app/",
    liveLabel: "Live Demo",
  },

  {
    id: "print-laminate-optimizer",
    index: "02",
    year: "2026",
    title: "Print-Laminate Schedule Optimizer",
    subtitle: "Two-Stage Production Sequencing & Scheduling Application",
    category: "web",
    tag: "Optimization / Data Science",
    featured: true,
    diagramType: "scheduler",

    description:
      "A mathematics-driven scheduling application designed to optimize print-laminate job sequences. It applies computational logic and data processing to organize work orders, helping reduce scheduling conflicts and unnecessary idle time.",

    problem:
      "In two-stage print-and-laminate workflows, processing work orders in arbitrary or first-come order creates bottlenecks: the lamination station sits idle waiting for long print jobs or builds up queues, extending total completion time (makespan).",

    solution:
      "Built an interactive Python and Streamlit web application using NumPy and Pandas that processes job processing times across both stages and computes an optimized production sequence, minimizing machine idle time and overall schedule duration.",

    contributions: [
      "Formulated and implemented the sequencing logic in Python (`sequence.py`) to order multi-stage print and laminate jobs systematically.",
      "Used Pandas and NumPy to structure job tables, calculate cumulative start/finish times, and evaluate idle intervals.",
      "Created an interactive Streamlit interface allowing users to input job durations, inspect optimized sequences, and compare schedule metrics.",
    ],

    tags: ["Python", "NumPy", "Pandas", "Streamlit", "Optimization"],

    code: "https://github.com/macalinaojhim-cmyk/nwc/blob/main/sequence.py",
    live: "https://cvgdy7laubetp4f2mprlbc.streamlit.app/",
  },
];

// EDUCATION
export const education = {
  degree: "BS Applied Mathematics",
  school: "University of Camarines Norte",
  status: "4th Year — Currently Enrolled",
  focus: ["Full-Stack Development", "Operations Research", "Applied Mathematics"],
  summary:
    "My academic training in Applied Mathematics — quantitative reasoning, structured logic, and formal modeling — grounds the way I approach software: understand the system first, then build the solution.",
};

// EXPERIENCE
export const experience = [
  {
    index: "01",
    role: "Software Development Intern",
    company: "HeroApps Software Development Services",
    period: "September – October 2026",
    hours: "200 Hours OJT",
    desc:
      "Completed a 200-hour software development internship contributing to a production administrative web application alongside the HeroApps development team.",
    contributions: [
      "Implemented date-filtering functionality for an administrative events page.",
      "Improved responsive layouts and frontend components.",
      "Resolved Git merge conflicts across collaborative branches.",
      "Addressed CI validation issues so changes could pass checks and merge cleanly.",
      "Participated in collaborative Git and pull-request workflows, including code review rounds.",
    ],
    current: false,
  },
  {
    index: "02",
    role: "Independent Software Development",
    company: "Academic & Personal Projects",
    period: "2026 – Present",
    hours: "Ongoing",
    desc:
      "Building full-stack applications that connect mathematical models with production software — most recently migrating the inventory system from PHP/MySQL to a React, Express, and PostgreSQL architecture with JWT authentication.",
    current: true,
  },
];

// TESTIMONIALS
export const testimonials = [];

// CONTACT DETAILS
export const contact = {
  email: "macalinaojhim@gmail.com",
  phone: "+63956 309 0725",
  location: "Mercedes, Camarines Norte, Philippines",
};

// FORM BACKEND
export const formEndpoint = null;
