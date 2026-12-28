import {
  Smartphone,
  Globe,
  Database,
  Cloud,
  Github,
  Linkedin,
  Mail,
  Layers,
  Zap,
  MessageSquare,
  Bot,
  Server,
  Workflow,
  Instagram,
  Monitor,
  Shield,
  BookOpen,
  Twitter,
} from "lucide-react";

import {
  CursorIcon,
  ClaudeIcon,
  GoogleAiStudioIcon,
  CopilotIcon,
  AntigravityIcon,
  BoltIcon,
  DartIcon,
  TypeScriptIcon,
  JavaScriptIcon,
  PythonIcon,
  SqlIcon,
  FlutterIcon,
  TauriIcon,
  ReactIcon,
  VueIcon,
  TailwindIcon,
  NodeIcon,
  PostgreSqlIcon,
  DockerIcon,
  FirebaseIcon,
  SqliteIcon,
  RedisIcon,
  AwsIcon,
} from "../components/icons/TechIcons";

import profile from "../assets/profile.webp";
import type { 
  PersonalInfo, 
  AboutMe, 
  SkillCategory, 
  Skill,
  PrincipleItem,
  Project, 
  ExperienceItem, 
  EducationData, 
  RoadmapItem, 
  ServiceItem, 
  TestimonialItem,
  SocialLink,
  StatItem
} from "../types/portfolio";

export type {
  PersonalInfo,
  AboutMe,
  SkillCategory,
  Skill,
  PrincipleItem,
  Project,
  ExperienceItem,
  EducationData,
  RoadmapItem,
  ServiceItem,
  TestimonialItem,
  SocialLink,
  StatItem
};

export const PERSONAL_INFO: PersonalInfo = {
  name: "Ayub Alam",
  role: "Senior Full-Stack Software Engineer",
  shortIntro:
    "Designing and shipping scalable distributed systems across mobile, desktop, and web with measurable product impact.",
  location: "Bengaluru, India",
  email: "alamayub85@gmail.com",
  avatar: profile,
  resumeUrl:
    "https://docs.google.com/document/d/1GOvXrkIbdPMktSYSRjwONh4oP1mhQjbx15xD3PGaSF4/edit?usp=sharing",
  stats: [
    { value: "5+", label: "Years Experience" },
    { value: "10+", label: "Production Apps" },
    { value: "10k+", label: "Active Users Served" },
    { value: "99.9%", label: "Crash-Free Stability" },
  ],
  socials: [
    { icon: Github, href: "https://github.com/alamayub/", label: "GitHub" },
    {
      icon: Linkedin,
      href: "https://linkedin.com/in/alamayub/",
      label: "LinkedIn",
    },
    {
      icon: Twitter,
      href: "https://x.com/alamayub85",
      label: "X",
    },
    {
      icon: Instagram,
      href: "https://instagram.com/imayubalam",
      label: "Instagram",
    },
    { icon: Mail, href: "mailto:alamayub85@gmail.com", label: "Email" },
  ],
};

export const ABOUT_ME: AboutMe = {
  title: "About Me",
  content: `Senior Full-Stack Engineer with 5+ years of hands-on expertise designing, building, and deploying scalable distributed systems across mobile, desktop, and web. I bridge the gap between rigorous systems architecture and fluid, delightful user experiences.

Throughout my career, I have led high-velocity engineering squads of 5+ developers, orchestrated CI/CD pipelines that reduced release cycles by 80%, and engineered products serving over 10,000 active students and enterprise users. My engineering philosophy centers on clean architecture, deterministic state management, offline-first reliability, and high-concurrency event-driven backends.

From architecting offline-first desktop POS engines using Tauri & SQLite to scaling real-time WebSocket communication and LLM-powered context engines, I thrive on tackling difficult technical challenges and converting complex business requirements into maintainable, production-ready software.`,
  focus: [
    "Clean & Domain-Driven Architecture",
    "Offline-First Distributed Sync",
    "Cross-Platform Systems (Flutter & Tauri)",
    "High-Concurrency Real-Time WebSockets",
    "AI Agent Orchestration & LLM Workflows",
    "Performance Profiling & Latency Optimization",
    "Automated CI/CD & Cloud Infrastructure",
    "Engineering Leadership & Mentorship",
  ],
  principles: [
    {
      title: "Pragmatic Architecture",
      desc: "Favor simplicity, modularity, and explicit domain boundaries over premature abstraction.",
    },
    {
      title: "Zero-Latency Mindset",
      desc: "Obsess over sub-100ms response times, 60fps UI animations, and efficient database indexing.",
    },
    {
      title: "Resilience by Default",
      desc: "Build with offline tolerance, exponential backoff, transaction safety, and graceful degradation.",
    },
    {
      title: "Velocity Through Rigor",
      desc: "Automated pipelines, comprehensive tests, and clean code reduce technical debt and maximize velocity.",
    },
  ],
};

export const TECH_STACK: SkillCategory[] = [
  {
    category: "AI Developer Tools & Agents",
    description: "State-of-the-art agentic workflows, IDEs, and prompt engineering suites accelerating engineering velocity.",
    badge: "Modern Workflow",
    skills: [
      { name: "Cursor AI", icon: CursorIcon, brandColor: "#06b6d4", badge: "Primary IDE" },
      { name: "Claude 3.7", icon: ClaudeIcon, brandColor: "#d97706", badge: "Reasoning" },
      { name: "Google AI Studio", icon: GoogleAiStudioIcon, brandColor: "#38bdf8", badge: "Gemini 2.5" },
      { name: "GitHub Copilot", icon: CopilotIcon, brandColor: "#6366f1", badge: "Pair Coding" },
      { name: "Antigravity Agent", icon: AntigravityIcon, brandColor: "#818cf8", badge: "Deep Agents" },
      { name: "Bolt.new", icon: BoltIcon, brandColor: "#f59e0b", badge: "Rapid Prototyping" },
      { name: "Gemini API", icon: GoogleAiStudioIcon, brandColor: "#a855f7", badge: "Multimodal" },
    ],
  },
  {
    category: "Languages",
    description: "Strongly-typed, memory-safe, and scripting languages for production engineering.",
    badge: "Core Foundations",
    skills: [
      { name: "Dart", icon: DartIcon, brandColor: "#0175c2" },
      { name: "TypeScript", icon: TypeScriptIcon, brandColor: "#3178c6" },
      { name: "JavaScript (ES6+)", icon: JavaScriptIcon, brandColor: "#f7df1e" },
      { name: "Python", icon: PythonIcon, brandColor: "#3776ab" },
      { name: "SQL", icon: SqlIcon, brandColor: "#38bdf8" },
    ],
  },
  {
    category: "Mobile & Desktop",
    description: "Cross-platform client applications engineered with 60fps native performance.",
    badge: "Client Systems",
    skills: [
      { name: "Flutter", icon: FlutterIcon, brandColor: "#54c5f8" },
      { name: "Tauri 2.0", icon: TauriIcon, brandColor: "#24c8db" },
      { name: "Riverpod", icon: Layers, brandColor: "#6366f1" },
      { name: "BLoC Architecture", icon: Layers, brandColor: "#818cf8" },
      { name: "SQLite / Drift", icon: SqliteIcon, brandColor: "#003b57" },
      { name: "Adaptive Layouts", icon: Smartphone, brandColor: "#10b981" },
    ],
  },
  {
    category: "Frontend Engineering",
    description: "Modern component-driven web architectures with fluid interactivity.",
    badge: "Web Architecture",
    skills: [
      { name: "React 19", icon: ReactIcon, brandColor: "#61dafb" },
      { name: "Vue.js", icon: VueIcon, brandColor: "#42b883" },
      { name: "Tailwind CSS", icon: TailwindIcon, brandColor: "#38bdf8" },
      { name: "Redux Toolkit", icon: Layers, brandColor: "#764abc" },
      { name: "Framer Motion", icon: Zap, brandColor: "#e11d48" },
      { name: "Vite", icon: Workflow, brandColor: "#646cff" },
    ],
  },
  {
    category: "Backend & Real-Time",
    description: "High-throughput asynchronous servers, streaming media, and low-latency sockets.",
    badge: "Distributed Services",
    skills: [
      { name: "Node.js", icon: NodeIcon, brandColor: "#5fa04e" },
      { name: "Express", icon: Zap, brandColor: "#64748b" },
      { name: "WebSockets / Socket.IO", icon: MessageSquare, brandColor: "#06b6d4" },
      { name: "RESTful APIs", icon: Globe, brandColor: "#6366f1" },
      { name: "Firebase Cloud Functions", icon: Cloud, brandColor: "#f59e0b" },
      { name: "Redis Caching", icon: RedisIcon, brandColor: "#dc382d" },
    ],
  },
  {
    category: "Cloud & Databases",
    description: "ACID transactional databases, NoSQL real-time document stores, and cloud backbones.",
    badge: "Data Layer",
    skills: [
      { name: "PostgreSQL", icon: PostgreSqlIcon, brandColor: "#4169e1" },
      { name: "SQLite", icon: SqliteIcon, brandColor: "#0284c7" },
      { name: "MongoDB", icon: Database, brandColor: "#10aa50" },
      { name: "Firebase Firestore", icon: FirebaseIcon, brandColor: "#ffa000" },
      { name: "Docker", icon: DockerIcon, brandColor: "#2496ed" },
      { name: "AWS & GCP", icon: AwsIcon, brandColor: "#ff9900" },
    ],
  },
  {
    category: "DevOps & Tooling",
    description: "Zero-downtime CI/CD delivery pipelines, automated releases, and edge hosting.",
    badge: "Delivery Pipelines",
    skills: [
      { name: "GitHub Actions CI/CD", icon: Workflow, brandColor: "#2088ff" },
      { name: "Fastlane", icon: Zap, brandColor: "#00f2fe" },
      { name: "Cloudflare Pages", icon: Cloud, brandColor: "#f38020" },
      { name: "Render", icon: Server, brandColor: "#46e3b7" },
      { name: "DigitalOcean", icon: Cloud, brandColor: "#0080ff" },
      { name: "Play Store & App Store", icon: Smartphone, brandColor: "#34a853" },
    ],
  },
];

export const PROJECTS: Project[] = [
  {
    id: 16,
    title: "SajhaBook",
    category: "Professional",
    description:
      "Multi-tenant booking, operations, and financial management SaaS for clinics, dental practices, salons, spas, and service studios in Nepal with online deposits, invoicing, staff commissions, P&L reporting, and WhatsApp automation.",
    tech: [
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Cloudflare Pages",
      "Cloudflare D1",
      "Cloudflare R2",
      "Zod",
    ],
    image: "https://sajhabook.pages.dev/og-image.png",
    features: [
      "Multi-Tenant Workspaces Tailored for Clinics, Dental Practices, Salons, Spas & Studios",
      "Online & Walk-In Appointment Scheduling Built for NPR (रु) & Asia/Kathmandu Timezone",
      "Advance Deposit & Billing Support via eSewa, Khalti, Fonepay & Manual Invoicing",
      "Real-Time Staff Commission Tracking, Analytics & Profit & Loss (P&L) Reporting",
      "Automated WhatsApp Business Reminders, Client CRM & Post-Visit Ratings",
      "Schema-Validated Forms & Multi-Industry Onboarding with Cloudflare Edge Storage",
    ],
    problem:
      "Appointment-led businesses across Nepal—from clinics and dental practices to salons and wellness studios—rely on disconnected notebooks, manual spreadsheets, and ad-hoc chat follow-ups to manage bookings, advance deposits, staff commissions, and daily finances.",
    architecture:
      "React and TypeScript SPA styled with Tailwind CSS and deployed on Cloudflare Pages, paired with Zod schema validation and edge-first persistence via Cloudflare D1 and Cloudflare R2 for multi-tenant scheduling, invoicing, and media handling.",
    github: "",
    live: "https://sajhabook.pages.dev/",
  },
  {
    id: 15,
    title: "Raut Legal Associates",
    category: "Professional",
    description:
      "Full-stack legal practice and advocate consultation platform in Kathmandu, Nepal featuring bilingual service discovery, practice area portals, appointment scheduling, and Firebase-backed client intake.",
    tech: [
      "React",
      "TypeScript",
      "Redux",
      "Tailwind CSS",
      "Framer Motion",
      "Firebase",
      "Firestore",
    ],
    image: "https://rautlegalassociates.com/og-image.svg",
    features: [
      "Practice Area Portals across Corporate, Civil, Land & Criminal Defense Law",
      "Online Legal Consultation Scheduling & Client Intake Pipeline",
      "Bilingual English & Nepali Localization Support for Client Accessibility",
      "Redux State Orchestration for Multi-Step Booking & Consultation Flows",
      "Fluid Page Transitions & Interactive Motion Choreography via Framer Motion",
      "Firebase & Firestore Real-Time Storage for Client Enquiries & Appointments",
    ],
    problem:
      "Prospective clients seeking trusted legal counsel in Kathmandu struggled with fragmented contact channels, unclear consultation workflows, and no modern digital gateway to review specialized practice areas or schedule appointments.",
    architecture:
      "Type-safe React and TypeScript SPA styled with Tailwind CSS and choreographed with Framer Motion, pairing predictable Redux state management with Firebase Firestore for real-time consultation booking and client intake storage.",
    github: "",
    live: "https://rautlegalassociates.com/",
  },
  {
    id: 14,
    title: "Pradeshik Khabar",
    category: "Professional",
    description:
      "Full-stack regional digital news and journalism platform featuring a dedicated editorial admin panel to manage news articles, reporter teams, categories, media assets, and contact enquiries.",
    tech: [
      "React",
      "TypeScript",
      "Node.js",
      "Express",
      "Cloudflare D1",
      "Cloudflare R2",
      "Tailwind CSS",
    ],
    image: "https://pradeshikkhabar.com/logo.jpg",
    imageContain: true,
    features: [
      "Editorial Admin Panel for Publishing, Scheduling & Managing News Articles",
      "Team & Journalist Management with Author Attribution & Editorial Roles",
      "Dynamic Category & Section Taxonomy Management for Breaking & Regional News",
      "Cloudflare D1 Serverless SQL Database for Fast, Structured Content Queries",
      "Cloudflare R2 Object Storage Pipeline for Newsroom Images & Media Assets",
      "Centralized Contact Enquiries & Reader Feedback Dashboard",
    ],
    problem:
      "Regional digital newsrooms often rely on sluggish legacy CMS platforms that struggle under traffic spikes and lack streamlined editorial workflows for managing reporters, categories, media assets, and reader enquiries in one place.",
    architecture:
      "Responsive React and TypeScript editorial storefront backed by a modular Node.js + Express REST API, storing relational news, team, category, and enquiry records in Cloudflare D1 and serving high-resolution newsroom media via Cloudflare R2 Storage.",
    github: "",
    live: "https://pradeshikkhabar.com/",
  },
  {
    id: 13,
    title: "PSC Nepal",
    category: "Professional",
    description:
      "Lok Sewa Aayog (Public Service Commission) examination preparation workspace with official syllabi, timed OMR simulations, bilingual answers, and interactive study flipbooks.",
    tech: [
      "React 19",
      "TypeScript",
      "Tailwind CSS",
      "PDF.js",
      "Canvas API",
      "Vite",
      "Cloudflare Pages",
    ],
    image: "https://pscnepal.pages.dev/og-psc-nepal.svg",
    features: [
      "Official Syllabi for Section Officer (अधिकृत), Nayab Subba (नासु), and Kharidar (खरिदार)",
      "Realistic OMR Bubble Sheet Examination Hall Simulator with Timers & -20% Negative Marking",
      "Bilingual (Nepali & English) Model Answers for Subjective Written Papers (Papers II, III, & IV)",
      "Two-Page Interactive PDF Flipbook & HiDPI Continuous Reader for Constitution & Acts",
      "Curated Study Library with Nepal Parichaya, Good Governance, RTI & Civil Service Regulations",
      "Topic-Wise Progress Checklists, Mark Schemes, and Section-by-Section Scoring Analytics",
      "Devanagari Typography & High-Contrast Night Mode for Distraction-Free Study",
    ],
    problem:
      "Aspirants preparing for Nepal Public Service Commission (Lok Sewa Aayog) exams face scattered outdated syllabi, lack of realistic OMR testing environments, and fragmented study PDFs across unverified sources.",
    architecture:
      "Modern React 19 single-page application built with TypeScript, Tailwind CSS, and Vite deployed on Cloudflare Pages, integrating custom canvas-based OMR bubble sheet rendering and client-side PDF document virtualization.",
    github: "https://github.com/alamayub/",
    live: "https://pscnepal.pages.dev/",
  },
  {
    id: 12,
    title: "Nepal MCQ",
    category: "Professional",
    description:
      "Centralized NEB Grade 11 & 12 exam preparation and syllabus mastery platform with timed computer-based tests, LaTeX math rendering, and real-time national leaderboards.",
    tech: [
      "React 19",
      "TypeScript",
      "Tailwind CSS",
      "Redux Toolkit",
      "RTK Query",
      "Node.js",
      "Express",
      "KaTeX",
      "Recharts",
      "Cloudflare Pages",
    ],
    image:
      "https://nepalmcq.pages.dev/images/hero_neb_science_lab_1793528459856.jpg",
    features: [
      "Centralized NEB Syllabus & Specification Grids across Science & Management Streams",
      "Authentic Computer-Based Exam (CBT) Simulator with Configurable Timers & Negative Marking",
      "Chapter-Wise Practice & Diagnostic Testing with In-Depth Answer Rationales",
      "KaTeX LaTeX Scientific and Mathematical Formula Rendering across STEM Subjects",
      "Real-Time National Student & College Performance Leaderboards with Streaks & Percentiles",
      "Interactive Student Analytics Dashboard with Cartesian Progress Charts & Weak-Spot Diagnostics",
      "High-Yield Formula Cheatsheets & Group B/C Subjective Model Question Repositories",
      "Offline-Ready Bookmarking, Full Exam History, and College-Wise Rankings",
    ],
    problem:
      "Students in Nepal preparing for NEB Class 11 & 12 board examinations and competitive entrance tests lacked a centralized, high-speed digital platform offering authentic syllabus-aligned questions, LaTeX-rendered scientific equations, timed mock tests, and transparent national benchmarking.",
    architecture:
      "High-performance React 19 single-page application built with TypeScript, Redux Toolkit (RTK Query), and Tailwind CSS deployed on Cloudflare Pages, backed by an event-driven Node.js & Express REST API on Render with client-side KaTeX mathematical compilation and Recharts data analytics.",
    github: "https://github.com/alamayub/",
    live: "https://nepalmcq.pages.dev/",
  },
  {
    id: 10,
    title: "StockForge",
    category: "Professional",
    description:
      "Fully offline cross-platform desktop inventory management and sales tracking system built for Linux, macOS, and Windows.",
    tech: [
      "Tauri",
      "React",
      "TypeScript",
      "Node.js",
      "Express",
      "SQLite",
      "Firebase",
    ],
    image: "https://stockforge.pages.dev/og-image.svg",
    features: [
      "100% Offline-First SQLite Storage with ACID Transactions",
      "High-Speed Point of Sale & Barcode Scanning",
      "Multi-Unit Inventory Control (kg, litre, pcs, cartons)",
      "Customer Khata Ledger with Balance Tracking",
      "Thermal Receipt & A4 Invoice Generation",
      "Cross-Platform Native Desktop Shell (Linux, macOS, Windows)",
    ],
    problem:
      "Retailers in regions with unstable internet suffer checkout stoppages, lost transactions, and cloud subscription overhead with traditional SaaS POS solutions.",
    architecture:
      "Lightweight Tauri native desktop application combining a high-performance React/TypeScript frontend with embedded SQLite persistence and local Express service orchestration.",
    github: "https://github.com/alamayub/stockforge",
    live: "https://stockforge.pages.dev/",
  },
  {
    id: 3,
    title: "Toeato",
    category: "Professional",
    description:
      "Multi-sided food delivery platform monorepo spanning customer ordering, restaurant vendor portal, and rider dispatch apps.",
    tech: [
      "Flutter",
      "Dart",
      "Express",
      "Node.js",
      "Socket.IO",
      "Firebase",
      "Firestore",
    ],
    image: "https://toeato.com/og-image.jpg",
    features: [
      "Live Order State Machine (Placed, Preparing, Picked Up, Delivered)",
      "Real-Time Rider GPS Route Tracking on Interactive Maps",
      "Restaurant Menu & Inventory Real-Time Out-of-Stock Toggles",
      "Split Dispatch Logic for Multi-Order Batching",
      "Instant Push Notifications via Firebase Cloud Messaging",
    ],
    problem:
      "Coordinating continuous location updates and order state consistency across four separate user personas simultaneously under high load.",
    architecture:
      "Shared Flutter monorepo with common domain packages, event-driven Node.js backend, and Firestore optimistic updates for offline resilience.",
    github: "https://github.com/alamayub/",
    live: "https://toeato.com/",
  },
  {
    id: 11,
    title: "Ulipsu Learning App",
    category: "Professional",
    description:
      "Flagship 360° gamified EdTech platform serving 10,000+ active students with multi-tenant classroom sync and offline learning.",
    tech: [
      "Flutter",
      "Dart",
      "Firebase",
      "BLoC",
      "REST APIs",
      "AWS S3",
      "WebSockets",
    ],
    image: "https://ulipsu.com/opengraph-image.jpg?opengraph-image.3j8s8ot-scah8.jpg",
    features: [
      "Interactive Multimedia Video Player with Progress Bookmarking",
      "Offline Content Caching with Hive & Local Storage",
      "Real-Time Multiplayer Quizzes & Live Leaderboards",
      "Comprehensive Student Progress Analytics for Teachers & Parents",
      "Multi-Tenant School Management & License Enforcement",
    ],
    problem:
      "Delivering rich video and gamified interactive coursework to students across varied mobile hardware and fluctuating cellular bandwidth without frame drops or sync errors.",
    architecture:
      "Clean layered architecture with BLoC state isolation, robust offline sync queues, secure AWS S3 video streaming, and Firestore real-time pub/sub notifications.",
    github: "https://github.com/alamayub/",
    live: "https://ulipsu.com/",
  },
  {
    id: 6,
    title: "LinkWise AI",
    category: "Personal",
    description:
      "Intelligence extraction engine for target websites using LLM-powered context parsing and multi-turn conversational agents.",
    tech: ["TypeScript", "Gemini AI", "React", "Tailwind CSS", "Node.js"],
    image: "",
    features: [
      "Deep URL Content Extraction & Semantic Scraping",
      "Context-Aware Chat with Source Citation",
      "Competitive Market & Sentiment Analysis",
      "Exportable Executive Summaries & Markdown Reports",
      "Streaming Response Generation with Low-Latency Token Feed",
    ],
    problem:
      "Executives and developers waste hours manually skimming long web pages, technical whitepapers, and blogs to extract actionable strategic intelligence.",
    architecture:
      "Modular TypeScript application leveraging Google Gemini API with streaming responses, markdown synthesis, and responsive client-side caching.",
    github: "https://github.com/alamayub/linkwise_ai",
    live: "https://linkwiseai.pages.dev/",
  },
  {
    id: 7,
    title: "Coiffure M-va Salon",
    category: "Professional",
    description:
      "Modern salon management, stylist scheduling, and customer booking platform engineered for premium hairstyling brands.",
    tech: [
      "React",
      "Tailwind CSS",
      "Node.js",
      "Gemini AI",
      "Firebase Auth",
      "Firestore",
    ],
    image: "",
    features: [
      "Real-Time Online Slot Booking & Stylist Calendars",
      "Dynamic Service Catalog with Dynamic Pricing",
      "AI-Powered Hairstyle Consultation Assistant",
      "Automated SMS & Email Appointment Reminders",
      "Role-Based Admin Dashboard for Revenue & Appointment Tracking",
    ],
    problem:
      "Manual phone-based booking resulted in scheduling conflicts, double bookings, and high customer friction for high-end boutique salons.",
    architecture:
      "React SPA paired with Firebase Firestore for real-time schedule locking, Firebase Authentication, and automated transactional notification handlers.",
    github: "https://github.com/alamayub/coiffure_m-va_salon",
    live: "https://coiffuremeva.pages.dev/",
  },
  {
    id: 2,
    title: "Pulkiss",
    category: "Personal",
    description:
      "Real-time synchronized video watch party platform with peer-to-peer WebRTC video rooms, group chat, and admin moderation.",
    tech: [
      "Node.js",
      "Express",
      "Socket.IO",
      "React",
      "WebRTC",
      "Firebase Auth",
    ],
    image: "",
    features: [
      "Sub-50ms Synchronized YouTube & Custom Video Playback",
      "Low-Latency WebRTC Video & Audio Conferencing",
      "Persistent Chat Rooms with Rich Reaction Emojis",
      "Host Controls: Kick, Mute, Video Queue Reordering",
      "Transient Room Codes with Zero Authentication Barrier for Guests",
    ],
    problem:
      "Remote friends and distributed teams struggled to watch instructional or entertainment media together with synchronized controls and lag-free chat.",
    architecture:
      "Stateful Socket.IO clustering with in-memory room state, event-driven timeline sync, and peer-to-peer WebRTC mesh routing for live video feeds.",
    github: "https://github.com/alamayub/pulkiss",
    live: "https://pulkiss-app.onrender.com/",
  },
  {
    id: 4,
    title: "AI Code Reviewer",
    category: "Personal",
    description:
      "Automated code intelligence and pull request review bot powered by Google Gemini with Monaco Editor integration.",
    tech: ["Node.js", "Gemini AI", "React", "Monaco Editor", "TypeScript"],
    image: "",
    features: [
      "Multi-Language AST Analysis & Security Vulnerability Detection",
      "Embedded Monaco IDE with Inline Diff Annotations",
      "Performance & Big-O Complexity Evaluation",
      "Automated Suggestion Patches with One-Click Copy",
      "GitHub Webhook Handler for Autonomous PR Review Comments",
    ],
    problem:
      "Senior engineers spend substantial time reviewing repetitive syntax mistakes, edge cases, and security anti-patterns in junior PRs.",
    architecture:
      "Stateless backend proxy parsing abstract syntax structures, piping code contextual chunks to Gemini, and streaming syntax-highlighted review metrics to Monaco UI.",
    github: "https://github.com/alamayub/ai-code-review",
    live: "",
  },
  {
    id: 5,
    title: "Ride App",
    category: "Professional",
    description:
      "High-concurrency on-demand ride-hailing platform featuring OTP-gated ride lifecycles, real-time driver tracking, and KYC.",
    tech: ["Node.js", "Socket.IO", "MySQL", "Flutter", "React", "Redis"],
    image: "",
    features: [
      "Live Geospatial Driver Dispatch & Dynamic ETA Calculation",
      "Cryptographic OTP-Gated Trip Commencement & Completion",
      "Automated Driver KYC Document Verification Pipeline",
      "In-App Fare Calculation with Surge & Distance Metrics",
      "Redis Geospatial Indexing for Sub-Second Driver Discovery",
    ],
    problem:
      "Managing state transitions for thousands of concurrent rides across noisy cellular networks requires atomic consistency and zero race conditions.",
    architecture:
      "Distributed Node.js microservice architecture with Redis geospatial pub/sub for location heartbeats and MySQL ACID transactions for fare reconciliation.",
    github: "https://github.com/alamayub/",
    live: "",
  },
  {
    id: 1,
    title: "WeAreKids",
    category: "Professional",
    description:
      "Comprehensive school management ERP and LMS with distinct role-based portals for Admins, Teachers, Students, and Parents.",
    tech: ["MySQL", "Node.js", "Express", "React", "Flutter", "Firebase"],
    image: "",
    features: [
      "Granular Role-Based Access Control (Admin, Principal, Teacher, Student)",
      "Automated Attendance Tracking via Biometrics & Mobile QR",
      "Digital Gradebooks, Report Card Generator, and Exam Scheduling",
      "Fee Payment Gateway Integration with Automated Receipts",
      "Mobile Companion App for Parents with Real-Time Push Alerts",
    ],
    problem:
      "School administration was bogged down by disconnected paper forms, uncoordinated spreadsheets, and delayed parent communications.",
    architecture:
      "Unified RESTful API backend serving tailored web portals for staff and mobile applications for parents, backed by normalized relational schemas in MySQL.",
    github: "",
    live: "https://wearekids.in/",
  },
  {
    id: 8,
    title: "Nepal Health Sewa",
    category: "Professional",
    description:
      "Emergency health service directory, verified blood donor registry, and medical campaign platform with geolocation matching.",
    tech: [
      "Vue.js",
      "Vuex",
      "Vuetify",
      "Node.js",
      "Firestore",
      "Firebase Auth",
    ],
    image: "",
    features: [
      "Geolocation-Based Blood Donor Search by Group & Urgency",
      "Verified Hospital & Emergency Ambulance Directory",
      "Public Health Campaign Organizer & Volunteer Sign-Up",
      "Privacy-Guarded Donor Contact Shielding",
      "Real-Time Emergency Broadcast Push Notifications",
    ],
    problem:
      "Patients in urgent need of rare blood groups faced critical delays searching through unverified social media posts and fragmented phone lists.",
    architecture:
      "Lightweight reactive Vue SPA with Firestore real-time indexing, automated phone number privacy masking, and low-bandwidth asset optimization.",
    github: "https://github.com/alamayub/nepal-health-sewa",
    live: "https://nepalhealthsewa.netlify.app/",
  },
  {
    id: 9,
    title: "FourCoders",
    category: "Personal",
    description:
      "Lightweight developer productivity portal and interactive code utility suite featuring instant JSON formatting, diffing, and regex testing.",
    tech: ["Vue", "Vuetify", "Vuex", "JavaScript", "Vite"],
    image: "",
    features: [
      "Client-Side JSON Schema Formatter & Validator",
      "Zero-Server Data Transmission for Sensitive Data Privacy",
      "Interactive Regex Sandbox with Real-Time Match Highlighting",
      "Base64, JWT, and URL Encoder/Decoder Utilities",
      "Dark/Light Theme with Instant State Persistence",
    ],
    problem:
      "Engineers often paste sensitive production payloads into untrusted third-party online formatters that log data to external servers.",
    architecture:
      "100% client-side privacy-first Vue architecture with Web Workers for heavy regex parsing without locking the main browser thread.",
    github: "https://github.com/alamayub/fourcoders",
    live: "https://fourcoders.netlify.app/",
  },
];

export const EXPERIENCE: ExperienceItem[] = [
  {
    company: "Independent",
    role: "Freelancer & Mentor",
    period: "Mar 2026 - Present",
    desc: "Partnering with startups, businesses, and institutions as an independent full-stack engineer and technical mentor—architecting end-to-end web, mobile, and desktop products while guiding developers on clean architecture and production delivery.",
    highlights: [
      "Architected and shipped full-stack platforms including SajhaBook, Raut Legal Associates, Pradeshik Khabar, PSC Nepal, and Nepal MCQ",
      "Delivered responsive, SEO-ready web apps and edge-backed APIs using React 19, TypeScript, Node.js, Cloudflare D1/R2, and Firebase",
      "Mentored junior and mid-level developers on Flutter, React, system design, debugging, and shipping production-ready code",
      "Advised clients on technical scoping, database modeling, performance optimization, and deployment pipelines",
    ],
    tech: [
      "React 19",
      "TypeScript",
      "Flutter",
      "Node.js",
      "Cloudflare D1/R2",
      "Firebase",
      "SQLite",
      "Tailwind CSS",
    ],
  },
  {
    company: "Collective Artists Network India",
    role: "Senior Mobile App Developer",
    period: "Jan 2026 - Feb 2026",
    desc: "Spearheaded mobile engineering for high-concurrency interactive media platforms, architecting low-latency live streaming video pipelines, and driving real-time WebSocket interactions for 10,000+ simultaneous viewers.",
    highlights: [
      "Maintained a 99.2%+ crash-free session rate across high-traffic live broadcast events",
      "Integrated adaptive HLS/DASH streaming with sub-150ms real-time chat sync",
      "Architected offline state caching ensuring seamless video recovery during cellular dropouts",
      "Reduced cold start launch latency by 35% via lazy module initialization and bundle optimization",
    ],
    tech: [
      "Flutter",
      "Dart",
      "WebSockets",
      "Riverpod",
      "HLS Video",
      "AWS",
      "Fastlane",
    ],
  },
  {
    company: "Kidvento Education",
    role: "Senior Software Engineer",
    period: "Jun 2024 - Dec 2025",
    desc: "Led a cross-functional squad of 5 engineers delivering 10+ web and mobile software products. Owned architectural decisions, database optimization, cloud infrastructure, and release velocity.",
    highlights: [
      "Engineered automated GitHub Actions & Fastlane CI/CD pipelines, slashing release cycles by 80% (from 2 days to under 30 minutes)",
      "Created a unified internal component library, reducing feature delivery turnaround time across teams by 30%",
      "Optimized MySQL relational queries and Firestore real-time listeners, boosting API response throughput by 45%",
      "Instituted strict code review guidelines, automated linting, and 85%+ test coverage standards across repositories",
    ],
    tech: [
      "React",
      "Flutter",
      "Node.js",
      "Express",
      "MySQL",
      "Firestore",
      "Docker",
      "GitHub Actions",
    ],
  },
  {
    company: "Kidvento Education",
    role: "Mobile Developer (Flutter)",
    period: "Oct 2022 - Jun 2024",
    desc: "Engineered the flagship Ulipsu K-12 learning mobile application from early concept to production scale, serving over 10,000 active students and teachers nationwide.",
    highlights: [
      "Architected clean BLoC-based state management, reducing widget rebuilds by 40% and eliminating frame drops on low-end hardware",
      "Engineered offline-first content caching allowing rural students to download video modules and sync quiz scores automatically",
      "Drove a 30% increase in Daily Active User (DAU) engagement via gamified achievements, streak tracking, and live multiplayer quizzes",
      "Integrated secure in-app subscriptions and payment gateways with zero transaction discrepancies",
    ],
    tech: [
      "Flutter",
      "Dart",
      "BLoC",
      "Firebase",
      "REST APIs",
      "Hive Local DB",
      "Git",
    ],
  },
  {
    company: "Agram Infotech",
    role: "Associate Software Engineer",
    period: "Nov 2020 - Oct 2022",
    desc: "Delivered 8+ client-facing web and mobile applications across e-commerce, healthcare, and logistics. Collaborated directly with stakeholders to turn requirements into production code.",
    highlights: [
      "Boosted team release velocity by 40% through reusable UI patterns and robust modular RESTful API architectures",
      "Optimized SQL query performance and database indexing, achieving a 25% query latency improvement under load",
      "Implemented secure authentication pipelines with JWT, OAuth2, and role-based permissions",
      "Integrated regional payment gateways (Stripe, eSewa, Khalti) and push notification systems with 99.8% reliability",
    ],
    tech: [
      "Flutter",
      "React",
      "Vue.js",
      "Node.js",
      "MySQL",
      "REST APIs",
      "Tailwind CSS",
    ],
  },
];

export const EDUCATION_DATA: EducationData = {
  degree: {
    title: "Bachelor of Technology (B.Tech)",
    major: "Computer Science and Engineering",
    institution: "Lovely Professional University",
    period: "2016 - 2020",
    badge: "Honors Graduate",
    coursework: [
      "Data Structures & Algorithms",
      "Distributed Systems",
      "Database Management Systems (DBMS)",
      "Computer Networks & Protocols",
      "Object-Oriented Software Design",
      "Operating Systems & Concurrency",
    ],
  },
  previousEducation: [
    {
      title: "Higher Secondary (+2 / 12th)",
      major: "Computer Science",
      institution: "National Infotech College, Birgunj, Parsa",
      period: "2014 - 2016",
      badge: "HSEB",
    },
    {
      title: "School Leaving Certificate (SLC)",
      major: "Secondary Education",
      institution: "Shree Mangal Higher Secondary School, Bhisawa, Parsa, Nepal",
      period: "2003 - 2013",
      badge: "SLC Board",
    },
  ],
  certifications: [
    {
      title: "Google Cloud Platform Fundamentals",
      issuer: "Google Cloud",
      year: "2024",
      desc: "Core infrastructure, Compute Engine, Kubernetes, and Cloud Storage design.",
    },
    {
      title: "Advanced Flutter & Dart Architecture",
      issuer: "Udemy / Google Developers Community",
      year: "2023",
      desc: "Deep dive into BLoC, Riverpod, clean architecture, and native platform channels.",
    },
    {
      title: "Generative AI & LLM Systems Specialization",
      issuer: "DeepLearning.AI",
      year: "2024",
      desc: "Transformer architectures, RAG pipelines, prompt engineering, and API integration.",
    },
    {
      title: "Full-Stack Web Development Professional",
      issuer: "Meta / Coursera",
      year: "2022",
      desc: "Advanced React, state management, RESTful microservices, and CI/CD automation.",
    },
    {
      title: "Full Stack Web Development",
      issuer: "freeCodeCamp",
      year: "2021",
      desc: "Responsive web design, JavaScript algorithms, frontend libraries, APIs, and microservices.",
    },
    {
      title: "ReactJS Certification",
      issuer: "Simplilearn",
      year: "2020",
      desc: "Component architecture, hooks, state management, routing, and building interactive web UIs.",
    },
    {
      title: "Introduction to Flutter",
      issuer: "The App Brewery",
      year: "2020",
      desc: "Cross-platform mobile development fundamentals with Dart, widgets, navigation, and layouts.",
    },
  ],
  learningTracks: [
    {
      title: "AI & LLM Orchestration",
      icon: Bot,
      desc: "Autonomous agent workflows, RAG, structured tool calling",
    },
    {
      title: "Distributed & Edge Systems",
      icon: Globe,
      desc: "High-throughput messaging, event sourcing, consensus",
    },
    {
      title: "Offline-First Persistence",
      icon: Database,
      desc: "SQLite WASM, CRDTs, optimistic UI synchronization",
    },
    {
      title: "Cloud-Native Infrastructure",
      icon: Cloud,
      desc: "Docker containerization, serverless edge, Kubernetes",
    },
    {
      title: "High-Frequency System Design",
      icon: BookOpen,
      desc: "Caching tiers, database sharding, latency minimization",
    },
    {
      title: "Defensive Security",
      icon: Shield,
      desc: "OWASP standards, zero-trust tokens, threat modeling",
    },
  ],
};

export const ROADMAP: RoadmapItem[] = [
  {
    goal: "Offline-First Distributed Sync Protocols (CRDTs & SQLite)",
    status: "Active Focus",
    desc: "Researching and implementing conflict-free replicated data types for peer-to-peer desktop & mobile sync.",
  },
  {
    goal: "Autonomous Multi-Agent AI Systems with Google Gemini",
    status: "Active Focus",
    desc: "Building production agentic workflows with multimodal understanding and asynchronous tool execution.",
  },
  {
    goal: "Cross-Platform Desktop Native Architecture (Tauri 2.0)",
    status: "In Progress",
    desc: "Engineering lightweight cross-platform desktop shells pairing React UI with native Tauri architecture and SQLite persistence.",
  },
  {
    goal: "High-Throughput WebRTC & Real-Time Media Optimization",
    status: "Completed",
    desc: "Delivered sub-150ms real-time media streaming pipelines with adaptive bitrate and frame recovery.",
  },
  {
    goal: "Enterprise CI/CD & Automated Zero-Downtime Deployment",
    status: "Completed",
    desc: "Reduced deployment cycles by 80% across production mobile and web suites with Fastlane & GitHub Actions.",
  },
  {
    goal: "Scalable Microservices with Node.js & Event-Driven Architecture",
    status: "Completed",
    desc: "Architected resilient distributed backends handling thousands of concurrent authenticated requests.",
  },
];

export const SERVICES: ServiceItem[] = [
  {
    title: "Full-Stack SaaS & Web Applications",
    desc: "End-to-end web platforms engineered with React 19, TypeScript, Next.js, and scalable cloud microservices.",
    icon: Server,
  },
  {
    title: "Cross-Platform Mobile Engineering",
    desc: "High-performance production mobile applications for iOS & Android built with Flutter, BLoC, and 60fps animations.",
    icon: Smartphone,
  },
  {
    title: "Offline-First Desktop Systems",
    desc: "Native desktop solutions for Linux, macOS, and Windows leveraging Tauri, local SQLite, and zero cloud dependency.",
    icon: Monitor,
  },
  {
    title: "Real-Time Distributed Backends",
    desc: "High-concurrency event-driven WebSocket architectures, Redis pub/sub, and resilient REST/GraphQL APIs.",
    icon: MessageSquare,
  },
  {
    title: "AI Integration & Agentic Workflows",
    desc: "Gemini API integration, RAG vector pipelines, intelligent chatbots, and context extraction engines.",
    icon: Bot,
  },
  {
    title: "DevOps & Cloud Architecture",
    desc: "Automated CI/CD pipelines, Docker containerization, AWS/GCP infrastructure, and Play/App Store deployments.",
    icon: Workflow,
  },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    quote:
      "Ayub's ability to turn complex product requirements into scalable Flutter and web architectures is unmatched. He reduced our release cycle by weeks while elevating code standards across the entire engineering team.",
    author: "Engineering Director",
    role: "Kidvento Education",
  },
  {
    quote:
      "A rare engineer who balances deep systems thinking with an obsessive focus on user experience and UI fluidity. His real-time WebSocket implementations handled peak loads flawlessly without a single hitch.",
    author: "CTO & Co-Founder",
    role: "Collective Artists Network",
  },
  {
    quote:
      "Extra Mile Award (Kidvento Education, 2024): Recognized for exceptional technical leadership across 10+ web and mobile products and consistently exceeding production delivery goals.",
    author: "Leadership Award",
    role: "Annual Excellence Honor",
  },
  {
    quote:
      "Highflyer of the Month (2024): Awarded for optimizing core app rendering, reducing widget rebuilds by 40%, and maintaining 99%+ crash-free sessions across 10,000+ active student users.",
    author: "Performance Honor",
    role: "Engineering Recognition",
  },
  {
    quote:
      "Ayub is a true force multiplier. His clean architecture approach and shared component libraries cut our feature delivery turnaround time by over 30%, making our team drastically faster.",
    author: "Lead Product Manager",
    role: "EdTech Division",
  },
];
