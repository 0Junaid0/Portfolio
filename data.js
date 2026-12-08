// Authentic portfolio data sourced from https://github.com/0Junaid0
const PORTFOLIO_DATA = {
  profile: {
    name: "Junaid",
    handle: "0Junaid0",
    tagline: "Full-Stack Systems Engineer & AI/ML Researcher",
    roles: [
      "multi-tenant SaaS platforms.",
      "LLM-assisted optimization engines.",
      "multimodal vision pipelines.",
      "decentralized P2P networks.",
      "full-stack web & mobile apps."
    ],
    bio: "Computer Science & Engineering student at the University of Asia Pacific (UAP) and former Software Engineering Intern at Eutropia IT (Aug–Dec 2026), where I built and shipped the MyoneZ cross-platform CRM across Vercel and Android. Passionate about multi-tenant SaaS, LLM-assisted optimization, multimodal computer vision, and networked systems.",
    avatar: "https://avatars.githubusercontent.com/u/168801994?v=4",
    githubUrl: "https://github.com/0Junaid0",
    location: "Dhaka, Bangladesh",
    institution: "University of Asia Pacific (UAP)",
    stats: [
      { label: "Public Repositories", value: 14, suffix: "+" },
      { label: "Flagship Systems", value: 8, suffix: "" },
      { label: "Core Languages", value: 6, suffix: "" },
      { label: "Production Stacks", value: 5, suffix: "+" }
    ]
  },

  experience: [
    {
      role: "Software Engineering Intern",
      company: "Eutropia IT",
      companyUrl: "https://eutropia-it.com/",
      period: "August 2026 – December 2026",
      location: "Dhaka, Bangladesh",
      projectId: "myonez",
      summary: "Designed, built, and deployed MyoneZ — an API-first Personal Relationship Manager spanning a Django + PostgreSQL + Celery backend, web application, and Expo React Native Android app.",
      highlights: [
        "Engineered the end-to-end Django REST API with rotating JWT cookies, 6-digit email OTP verification, and Idempotency-Key protected messaging workflows",
        "Built the cross-platform Expo + React Native mobile client with SecureStore auth, push notifications, and WhatsApp/SMS/Telegram handoff",
        "Integrated memory-aware AI message drafting (Gemini / OpenAI) with deterministic fallback templates",
        "Deployed the production backend & web app on Vercel and shipped the installable Android build via Expo EAS"
      ],
      links: [
        { label: "Eutropia IT", url: "https://eutropia-it.com/", kind: "company" },
        { label: "Live Web App (Vercel)", url: "https://myonez.vercel.app/", kind: "live" },
        { label: "Download Android APK", url: "https://expo.dev/artifacts/eas/o4byyAWY6H37KXXvcSybVVGN2TFyY6z7UInJzQwFXco.apk", kind: "apk" }
      ]
    }
  ],

  projects: [
    {
      id: "taskflow",
      name: "TaskFlow",
      subtitle: "Multi-Tenant Project Management SaaS",
      category: "fullstack",
      featured: true,
      language: "Python",
      languageColor: "#3572A5",
      year: "2026",
      updated: "Dec 2026",
      repoUrl: "https://github.com/0Junaid0/TaskFlow",
      demoUrl: null,
      summary: "Production-oriented, multi-tenant project management SaaS built as a Django REST Framework modular monolith with a React 18 + TypeScript SPA, real-time WebSockets, analytics, RBAC, and a provider-agnostic AI assistant.",
      highlights: [
        "All 10 development phases complete: Auth, Multi-Tenant Workspaces, Projects, Tasks, Collaboration, Analytics & AI Assistant",
        "Supports Kanban, List, Calendar, and Timeline views with drag-and-drop (dnd-kit) and Recharts analytics",
        "Real-time collaboration & notifications powered by Django Channels, Redis 7, and Celery workers",
        "Hardened with RBAC, audit trails, security/IDOR testing, Docker Compose, and GitHub Actions CI"
      ],
      stack: ["Python", "Django 5.1", "DRF", "React 18", "TypeScript", "Tailwind CSS", "PostgreSQL 16", "Redis 7", "Celery", "WebSockets", "Docker"],
      architecture: [
        { step: "Client SPA", detail: "React 18 + TypeScript + TanStack Query + Zustand + dnd-kit" },
        { step: "API & Realtime", detail: "Django 5.1 + DRF + SimpleJWT + Django Channels (ASGI)" },
        { step: "Async & AI", detail: "Celery Workers + Provider-Agnostic AI Assistant" },
        { step: "Data & Ops", detail: "PostgreSQL 16 + Redis 7 + Docker + GitHub Actions CI" }
      ]
    },
    {
      id: "myonez",
      name: "MyoneZ",
      subtitle: "API-First Personal Relationship Manager · Built @ Eutropia IT",
      category: "fullstack",
      featured: true,
      language: "TypeScript",
      languageColor: "#3178C6",
      year: "2026",
      updated: "Dec 2026",
      repoUrl: "https://github.com/0Junaid0/MyoneZ",
      demoUrl: "https://myonez.vercel.app/",
      demoLabel: "Live Web App (Vercel)",
      apkUrl: "https://expo.dev/artifacts/eas/o4byyAWY6H37KXXvcSybVVGN2TFyY6z7UInJzQwFXco.apk",
      summary: "Built and deployed during my internship at Eutropia IT (Aug–Dec 2026): a cross-platform Pocket CRM featuring a Django REST API, Vercel-hosted web app, and Expo React Native Android APK with AI-assisted drafting and 6-digit OTP authentication.",
      highlights: [
        "Built and shipped end-to-end during my Software Engineering Internship at Eutropia IT (Aug–Dec 2026)",
        "Unified Django backend deployed on Vercel powering both the browser app and Expo React Native Android APK",
        "Rotating JWT auth in HttpOnly cookies (web) and Bearer tokens (mobile) with 6-digit email OTP verification",
        "Memory-aware AI drafting via Gemini / OpenAI with deterministic fallback templates and Expo Push Notifications"
      ],
      stack: ["TypeScript", "React Native", "Expo", "Django", "PostgreSQL", "Redis", "Celery", "Gemini API", "Docker", "Vercel"],
      architecture: [
        { step: "Clients", detail: "Expo React Native Mobile App & Browser Web App" },
        { step: "Auth & API", detail: "Django REST + 6-Digit OTP + Rotating JWT + Idempotency Keys" },
        { step: "AI Drafting", detail: "Memory Opt-In Context -> Gemini/OpenAI -> Safe Fallback" },
        { step: "Delivery", detail: "Celery Beat Scheduler -> Expo Push & WhatsApp/Telegram Handoff" }
      ]
    },
    {
      id: "gridwise",
      name: "GridWise (BUP Hackathon)",
      subtitle: "LLM-Assisted Microgrid Energy Optimizer",
      category: "ai",
      featured: true,
      language: "Python",
      languageColor: "#3572A5",
      year: "2026",
      updated: "Sep 2026",
      repoUrl: "https://github.com/0Junaid0/BUP_Hackathon",
      demoUrl: null,
      summary: "BUP CSE Fest 2026 Hackathon submission that translates free-form operator notes into mathematically optimal 24-hour battery + solar + grid schedules—combining LLM semantic extraction with classical Linear Programming.",
      highlights: [
        "Deterministic-where-it-matters design: LLM extracts directive semantics, while PuLP/CBC solves exact cost-minimizing LP",
        "Zero-trust numeric guardrail: strict Pydantic coercion and range clamping before any number reaches the solver",
        "Independent post-validation layer re-verifies energy balance, SOC bounds, and tariff totals to 0.01 kWh / BDT precision",
        "33 automated pytest suites with offline mock LLM provider and containerized FastAPI deployment"
      ],
      stack: ["Python", "FastAPI", "Pydantic", "PuLP / CBC", "OpenAI API", "Pytest", "Docker"],
      architecture: [
        { step: "Operator Note", detail: "Free-form natural language constraints via POST /optimize-energy" },
        { step: "LLM Interpreter", detail: "Extracts structured DirectiveInterpretation JSON" },
        { step: "Strict Validator", detail: "Clamps ranges & rejects hallucinated or invalid parameters" },
        { step: "LP Solver & Audit", detail: "PuLP/CBC 24h Optimization -> Independent Post-Validation" }
      ]
    },
    {
      id: "attention-model",
      name: "Classroom Attention Pipeline",
      subtitle: "6-Stage Multimodal Computer Vision Thesis System",
      category: "ai",
      featured: true,
      language: "Python",
      languageColor: "#3572A5",
      year: "2026",
      updated: "Oct 2026",
      repoUrl: "https://github.com/0Junaid0/Attention-analysis-model",
      demoUrl: null,
      summary: "Six-stage multimodal classroom attention analysis pipeline fusing pose tracking, 3D gaze estimation, and classroom behavior recognition to detect attention drops and recommend teacher interventions.",
      highlights: [
        "Multi-person detection & persistent tracking using YOLO11-Pose + DeepSORT",
        "Dual-modality signal extraction: L2CS-Net Gaze360 estimation + SCB-dataset action recognition (reading, writing, hand-raising)",
        "0–100 attention rubric and optional DAiSEE-trained multimodal fusion model",
        "Automated attention-drop trigger engine with annotated classroom video overlay generation"
      ],
      stack: ["Python", "PyTorch", "YOLO11-Pose", "DeepSORT", "L2CS-Net", "SCB-Dataset", "DAiSEE", "OpenCV"],
      architecture: [
        { step: "Video & Tracking", detail: "Classroom Video -> YOLO11-Pose + DeepSORT ID Tracking" },
        { step: "Multimodal Signals", detail: "L2CS-Net 3D Gaze + SCB YOLO Behavior Classification" },
        { step: "Fusion Scoring", detail: "Rubric + DAiSEE Multimodal Fusion (0–100 Attention Score)" },
        { step: "Intervention", detail: "Attention-Drop Trigger -> Real-Time Teacher Recommendation" }
      ]
    },
    {
      id: "p2p-network",
      name: "Decentralized P2P Network",
      subtitle: "Raw TCP Messaging & Chunked Binary File Sharing",
      category: "systems",
      featured: true,
      language: "Python",
      languageColor: "#3572A5",
      year: "2026",
      updated: "Oct 2026",
      repoUrl: "https://github.com/0Junaid0/Simple-Peer-to-Peer-Network-Communication-and-File-Sharing",
      demoUrl: null,
      summary: "Lightweight, fully decentralized peer-to-peer communication and binary file-sharing application built purely with Python's standard library using raw TCP sockets, multithreading, and custom length-prefixed framing.",
      highlights: [
        "Every node operates simultaneously as a multi-threaded TCP server and client—zero central server",
        "Custom binary framing protocol ([4-byte big-endian length][UTF-8 JSON]) solving TCP stream boundary coalescing",
        "Streams arbitrary binary files (video, audio, PDFs, ZIPs) in constant-memory 64 KB chunks",
        "Includes Tkinter GUI and headless automated test suite with SHA-256 file integrity verification"
      ],
      stack: ["Python", "TCP Sockets", "Multithreading", "Binary Framing", "Tkinter", "SHA-256"],
      architecture: [
        { step: "Dual Peer Node", detail: "Simultaneous TCP Listener + Outgoing Client Threads" },
        { step: "Handshake", detail: "HELLO / HELLO_ACK exchanging peer_id, name & listening port" },
        { step: "Framing Layer", detail: "4-Byte Big-Endian Length Prefix + UTF-8 JSON Control Packets" },
        { step: "File Streamer", detail: "Metadata Header -> 64 KB Raw Binary Chunks -> Local Disk" }
      ]
    },
    {
      id: "vlsi-xilinx",
      name: "VLSI-Xilinx",
      subtitle: "Digital Logic & Hardware Design in VHDL",
      category: "systems",
      featured: false,
      language: "VHDL",
      languageColor: "#adb2cb",
      year: "2026",
      updated: "Oct 2026",
      repoUrl: "https://github.com/0Junaid0/VLSI-Xilinx",
      demoUrl: null,
      summary: "Hardware description modules, RTL architectures, and simulation testbenches written in VHDL targeting Xilinx VLSI/FPGA synthesis toolchains.",
      highlights: [
        "Register-Transfer Level (RTL) digital circuit designs in VHDL",
        "Structured for Xilinx synthesis, timing verification, and waveform simulation",
        "Bridges low-level hardware engineering with software systems fundamentals"
      ],
      stack: ["VHDL", "Xilinx", "RTL Design", "Digital Logic", "FPGA"],
      architecture: [
        { step: "RTL Spec", detail: "Behavioral & Structural VHDL Entity/Architecture Modules" },
        { step: "Simulation", detail: "Testbench Waveform Verification & Logic Validation" },
        { step: "Synthesis", detail: "Xilinx Toolchain Mapping & Hardware Gate Optimization" }
      ]
    },
    {
      id: "cartzilla",
      name: "Cartzilla & Ecommerce",
      subtitle: "Full-Stack Django E-Commerce Platforms",
      category: "web",
      featured: false,
      language: "Python",
      languageColor: "#3572A5",
      year: "2025",
      updated: "May 2025",
      repoUrl: "https://github.com/0Junaid0/cartzilla",
      demoUrl: null,
      summary: "Full-stack e-commerce web applications built with Django and Python featuring product catalogs, shopping cart workflows, database migrations, and storefront UI.",
      highlights: [
        "Django MTV architecture with relational ORM models and migrations",
        "Complete storefront browsing, cart management, and checkout workflow",
        "Clean virtual-environment setup and modular Django app layout"
      ],
      stack: ["Python", "Django", "HTML", "CSS", "SQLite / PostgreSQL"],
      architecture: [
        { step: "Storefront", detail: "Responsive Django Templates & Storefront Catalog UI" },
        { step: "Views & Cart", detail: "Django Views, Session Cart & Order Processing" },
        { step: "Data Layer", detail: "Django ORM Models & Automated Schema Migrations" }
      ]
    },
    {
      id: "quiz-javafx",
      name: "Quiz JavaFX App",
      subtitle: "Desktop Quiz Management System with Admin & Student Roles",
      category: "web",
      featured: false,
      language: "Java",
      languageColor: "#b07219",
      year: "2024",
      updated: "May 2024",
      repoUrl: "https://github.com/0Junaid0/quiz-javafx",
      demoUrl: "https://www.youtube.com/watch?v=PL9bCn1A2Yo",
      summary: "Interactive desktop quiz application built in Java and JavaFX for a university software project, supporting separate Admin and Student authentication portals.",
      highlights: [
        "Role-based login for Admin (question/quiz management) and Student (quiz taking & scoring)",
        "Rich JavaFX desktop GUI with scene navigation and real-time score evaluation",
        "Includes full walkthrough demonstration video on YouTube"
      ],
      stack: ["Java", "JavaFX", "OOP", "Desktop GUI"],
      architecture: [
        { step: "Auth Portal", detail: "Role-Based Login Routing (Admin vs Student)" },
        { step: "JavaFX UI", detail: "Interactive Quiz Scenes, Timers & Management Controls" },
        { step: "Quiz Engine", detail: "Object-Oriented Question Bank & Score Evaluator" }
      ]
    },
    {
      id: "voluntree",
      name: "Voluntree",
      subtitle: "Community Volunteering Web Platform",
      category: "web",
      featured: false,
      language: "JavaScript",
      languageColor: "#f1e05a",
      year: "2025",
      updated: "Oct 2025",
      repoUrl: "https://github.com/0Junaid0/voluntree",
      demoUrl: null,
      summary: "Web platform connecting volunteers with community initiatives, evolved across Voluntree and Voluntree 2.0 with modern HTML, CSS, and JavaScript.",
      highlights: [
        "Built for community engagement and volunteer event discovery",
        "Iterated across v1 (HTML/CSS) and collaborative v2.0 (JavaScript)",
        "Clean frontend architecture focused on accessibility and usability"
      ],
      stack: ["JavaScript", "HTML5", "CSS3", "Git Collaboration"],
      architecture: [
        { step: "Discovery UI", detail: "Volunteer Opportunity Listings & Event Cards" },
        { step: "Interactivity", detail: "Client-Side JavaScript Filtering & Participation Flows" }
      ]
    }
  ],

  skills: {
    "Backend & APIs": [
      { name: "Python", level: 95, projects: ["taskflow", "myonez", "gridwise", "attention-model", "p2p-network", "cartzilla"] },
      { name: "Django & DRF", level: 92, projects: ["taskflow", "myonez", "cartzilla"] },
      { name: "FastAPI & Pydantic", level: 88, projects: ["gridwise"] },
      { name: "PostgreSQL & Redis", level: 86, projects: ["taskflow", "myonez"] },
      { name: "Celery & WebSockets", level: 84, projects: ["taskflow", "myonez"] }
    ],
    "AI / ML & Vision": [
      { name: "YOLO11-Pose & DeepSORT", level: 88, projects: ["attention-model"] },
      { name: "L2CS-Net & Multimodal Fusion", level: 85, projects: ["attention-model"] },
      { name: "LLM Integration (OpenAI / Gemini)", level: 90, projects: ["gridwise", "myonez", "taskflow"] },
      { name: "Linear Programming (PuLP / CBC)", level: 84, projects: ["gridwise"] },
      { name: "PyTorch & OpenCV", level: 82, projects: ["attention-model"] }
    ],
    "Frontend & Mobile": [
      { name: "TypeScript & JavaScript", level: 88, projects: ["taskflow", "myonez", "voluntree"] },
      { name: "React 18 & Vite", level: 86, projects: ["taskflow"] },
      { name: "Expo & React Native", level: 84, projects: ["myonez"] },
      { name: "Tailwind CSS & shadcn/ui", level: 85, projects: ["taskflow"] },
      { name: "JavaFX Desktop UI", level: 80, projects: ["quiz-javafx"] }
    ],
    "Systems & DevOps": [
      { name: "TCP Sockets & P2P Protocols", level: 88, projects: ["p2p-network"] },
      { name: "Docker & Docker Compose", level: 86, projects: ["taskflow", "myonez", "gridwise"] },
      { name: "VHDL & Xilinx VLSI", level: 78, projects: ["vlsi-xilinx"] },
      { name: "Pytest, Ruff & CI/CD", level: 85, projects: ["gridwise", "taskflow", "myonez"] },
      { name: "Java & OOP Architecture", level: 82, projects: ["quiz-javafx"] }
    ]
  },

  timeline: [
    {
      period: "Aug – Dec 2026",
      title: "Software Engineering Intern — Built & Shipped MyoneZ",
      org: "Eutropia IT (eutropia-it.com)",
      orgUrl: "https://eutropia-it.com/",
      description: "Worked as a Software Engineering Intern at Eutropia IT from August to December 2026. Architected, built, and deployed the MyoneZ Personal Relationship Manager across Django, PostgreSQL, Vercel (myonez.vercel.app), and an Expo EAS Android APK."
    },
    {
      period: "Late 2026",
      title: "Multi-Tenant SaaS Architecture",
      org: "TaskFlow",
      description: "Architected TaskFlow — a 10-phase multi-tenant project management SaaS with Django 5.1, DRF, Channels (WebSockets), Celery, React 18, TypeScript, RBAC, and an integrated AI assistant."
    },
    {
      period: "Sep – Oct 2026",
      title: "AI Research, Hackathons & Low-Level Systems",
      org: "UAP CSE & BUP CSE Fest 2026",
      description: "Built GridWise (LLM + PuLP Linear Programming microgrid optimizer for BUP Hackathon), a 6-stage multimodal classroom attention pipeline (YOLO11-Pose + L2CS-Net), a raw-TCP P2P file-sharing network, and VHDL modules for Xilinx VLSI."
    },
    {
      period: "2025",
      title: "Full-Stack Web & Community Platforms",
      org: "Cartzilla, Voluntree & DevFolio",
      description: "Developed Django e-commerce platforms (Cartzilla, Ecommerce), collaborated on the Voluntree community platform, and crafted early portfolio interfaces."
    },
    {
      period: "2024",
      title: "Foundations in Software Engineering",
      org: "University of Asia Pacific (UAP)",
      description: "Built the Quiz JavaFX desktop application with Admin & Student portals, establishing strong object-oriented design and UI engineering fundamentals."
    }
  ]
};
