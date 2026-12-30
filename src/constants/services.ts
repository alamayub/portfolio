export interface ServiceFAQ {
  question: string;
  answer: string;
}

export interface ServiceOffering {
  slug: string;
  name: string;
  shortTitle: string;
  kicker: string;
  seoTitle: string;
  metaDescription: string;
  keywords: string[];
  summary: string;
  overview: string[];
  serviceType: string;
  problemsSolved: string[];
  deliverables: string[];
  techStack: string[];
  relatedProjectIds: number[];
  idealFor: string[];
  locationContext: string;
  faqs: ServiceFAQ[];
}

export const SERVICE_AREAS = {
  primaryBase: 'Bengaluru, Karnataka, India',
  rootsAndRegionalFocus: 'Birgunj, Parsa, Madhesh Pradesh, Nepal',
  nepal: [
    'Birgunj',
    'Parsa',
    'Madhesh Pradesh (Madhesh Province)',
    'Narayani',
    'Bara',
    'Janakpur',
    'Kathmandu',
    'Pokhara',
  ],
  india: ['Bengaluru (Bangalore)', 'Karnataka', 'Remote across India'],
  summary:
    'Based in Bengaluru, India with academic roots in Birgunj, Parsa, Madhesh Pradesh, Nepal. All projects are delivered directly via remote collaboration across Nepal, India, and international time zones in English, Hindi, and Nepali.',
};

export const SERVICE_OFFERINGS: ServiceOffering[] = [
  {
    slug: 'custom-software-development',
    name: 'Custom Software Development',
    shortTitle: 'Custom Software & SaaS',
    kicker: 'SaaS · ERP · Offline-First Desktop',
    seoTitle: 'Custom Software Development in Nepal & India',
    metaDescription:
      'Custom software, SaaS, ERP, CRM, and offline-first POS development by Ayub Alam for businesses in Birgunj, Parsa, Nepal, and Bengaluru, India.',
    keywords: [
      'Custom Software Development',
      'Custom Business Software',
      'Enterprise Software Development',
      'SaaS Development',
      'Business Management Software',
      'CRM Development',
      'ERP Development',
      'Offline-First POS Software',
      'Custom Software Development in Nepal',
      'Custom Software Development in Parsa',
      'Software Development in Birgunj',
      'Software Development in Madhesh Pradesh',
    ],
    summary:
      'Tailored business management software, multi-tenant SaaS platforms, school/retail ERP systems, CRM pipelines, and offline-first desktop applications built for real operational reliability.',
    overview: [
      'Off-the-shelf tools break down when a business has specialized workflows, unreliable internet connectivity, local currency/payment requirements (such as eSewa, Khalti, Fonepay, or Stripe), or multi-branch commission and inventory logic. I architect and ship custom software designed directly around how your team actually operates.',
      'My production systems span multi-tenant SaaS platforms like SajhaBook (for clinics, dental practices, salons, and studios in Nepal), offline-first cross-platform desktop inventory and POS software like StockForge (built with Tauri and SQLite for Linux, macOS, and Windows), and role-based school management ERP systems like WeAreKids.',
    ],
    serviceType: 'Custom Software Development',
    problemsSolved: [
      'Replacing manual spreadsheets, paper ledgers, and disconnected chat bookings with one unified workspace.',
      'Eliminating checkout and inventory downtime during internet outages with offline-first local SQLite persistence.',
      'Automating staff commissions, advance deposits, invoicing, khata ledgers, and P&L reporting.',
      'Enforcing granular role-based access control across admins, managers, staff, teachers, parents, and clients.',
    ],
    deliverables: [
      'Technical discovery, database schema design, and architecture specification',
      'Multi-tenant SaaS web applications with subscription or role-based workflows',
      'Custom CRM, ERP, billing, booking, and inventory management modules',
      'Cross-platform desktop apps (Windows, macOS, Linux) using Tauri 2.0 & SQLite',
      'Regional payment gateway integration (eSewa, Khalti, Fonepay, Stripe) and automated WhatsApp/email notifications',
      'Automated CI/CD deployment, documentation, and ongoing software maintenance',
    ],
    techStack: [
      'React 19',
      'TypeScript',
      'Node.js',
      'Express',
      'Tauri 2.0',
      'SQLite',
      'PostgreSQL',
      'MySQL',
      'Cloudflare D1 & R2',
      'Firebase Firestore',
      'Zod',
    ],
    relatedProjectIds: [16, 10, 1, 7],
    idealFor: [
      'Clinics, dental practices, salons, spas, and service studios needing booking & CRM SaaS',
      'Retailers, wholesalers, and trading houses in Birgunj & Parsa needing offline-first POS & khata inventory',
      'Schools and educational institutions requiring ERP, attendance, gradebooks, and fee management',
      'Startups building a production SaaS MVP ready for paying customers',
    ],
    locationContext:
      'Delivered remotely for organizations in Birgunj, Parsa, Bara, Narayani, Madhesh Pradesh, Janakpur, Kathmandu, Pokhara, Bengaluru, and across Nepal and India — supporting NPR (रु), INR, Asia/Kathmandu, and IST workflows.',
    faqs: [
      {
        question: 'Can you build offline-first billing and inventory software for businesses in Birgunj and Parsa?',
        answer:
          'Yes. Using Tauri 2.0 and embedded SQLite (as demonstrated in StockForge), I build lightweight desktop POS, multi-unit inventory, barcode scanning, khata ledger, and invoicing software that works 100% offline on Windows, macOS, and Linux.',
      },
      {
        question: 'Do you support Nepali payment gateways like eSewa, Khalti, and Fonepay?',
        answer:
          'Yes. I have experience integrating regional payment gateways including eSewa, Khalti, Fonepay, and Stripe, along with NPR invoicing and automated notification workflows (such as WhatsApp reminders and transactional email).',
      },
      {
        question: 'How do you handle maintenance after custom software launches?',
        answer:
          'Every project ships with clean modular code, schema validation, documentation, and automated deployment pipelines. Ongoing maintenance, feature additions, security updates, and performance tuning are available on a retainer or milestone basis.',
      },
    ],
  },
  {
    slug: 'website-development',
    name: 'Website Development',
    shortTitle: 'Business & Custom Websites',
    kicker: 'Corporate · Portals · Responsive Web',
    seoTitle: 'Website Development — Nepal & India',
    metaDescription:
      'Fast, responsive business, corporate, e-commerce, news portal, and custom website development with built-in SEO by Ayub Alam for Nepal and India.',
    keywords: [
      'Website Development',
      'Professional Website Development',
      'Business Website Development',
      'Corporate Website Development',
      'E-commerce Website Development',
      'Custom Website Development',
      'Website Design and Development',
      'Responsive Website Development',
      'Web Portal Development',
      'Website Maintenance',
      'Website Development in Birgunj',
      'Website Developer in Nepal',
    ],
    summary:
      'Fast, mobile-first business websites, corporate sites, editorial news portals, booking websites, and custom storefronts engineered for Core Web Vitals, accessibility, and search visibility.',
    overview: [
      'A business website should load quickly on mobile networks, present your services clearly to both customers and search engines, and turn visitors into direct enquiries. I design and build custom websites from scratch using modern React, TypeScript, and Tailwind CSS — never bloated templates.',
      'Recent production websites include Raut Legal Associates (a bilingual English/Nepali legal consultation platform in Kathmandu), Pradeshik Khabar (a regional digital newsroom backed by Cloudflare D1 and R2), and Coiffure M-va Salon (a booking and service showcase website).',
    ],
    serviceType: 'Website Development',
    problemsSolved: [
      'Slow, template-heavy websites that lose mobile visitors and rank poorly on Google and Bing.',
      'Lack of streamlined online consultation booking, service discovery, or editorial publishing panels.',
      'Missing bilingual English and Nepali support for businesses serving local and international audiences.',
      'Client-side websites that return empty HTML to search engines and AI crawlers.',
    ],
    deliverables: [
      'Custom responsive UI/UX design aligned with your brand identity and accessibility standards (WCAG AA)',
      'Fast React / TypeScript / Vue.js frontends deployed on global edge networks (Cloudflare Pages)',
      'CMS / editorial admin panels for managing news articles, teams, services, and customer enquiries',
      'Pre-rendered HTML, technical SEO metadata, Open Graph cards, sitemap, and structured data included by default',
      'Contact forms, appointment booking flows, and Google/analytics integration',
      'Website maintenance, speed optimization, and security hardening',
    ],
    techStack: [
      'React 19',
      'TypeScript',
      'Vue.js',
      'Tailwind CSS',
      'Vite',
      'Cloudflare Pages',
      'Cloudflare D1 & R2',
      'Firebase Firestore',
      'Framer Motion',
    ],
    relatedProjectIds: [15, 14, 7, 8],
    idealFor: [
      'Law firms, clinics, salons, and local businesses in Birgunj, Kathmandu, Pokhara, and Bengaluru',
      'Regional newsrooms and digital publishers needing fast editorial portals',
      'Growing companies migrating off slow legacy CMS sites to custom edge-hosted web platforms',
      'E-commerce and service brands needing mobile-first storefronts and booking flows',
    ],
    locationContext:
      'Building custom business websites and web portals for clients across Birgunj, Parsa, Janakpur, Bara, Kathmandu, Pokhara, Madhesh Pradesh, Bengaluru, and remote teams across Nepal and India.',
    faqs: [
      {
        question: 'Are your websites mobile-friendly and SEO-ready from launch?',
        answer:
          'Yes. Every website is built mobile-first, optimized for Core Web Vitals, pre-rendered with semantic HTML so Google, Bing, Yahoo, and AI crawlers read full content, and configured with Open Graph cards, canonical URLs, sitemap.xml, and structured data.',
      },
      {
        question: 'Can you build bilingual websites in English and Nepali?',
        answer:
          'Yes. I have delivered bilingual English and Nepali web platforms (such as Raut Legal Associates and PSC Nepal) with Devanagari typography support and localized navigation and booking workflows.',
      },
      {
        question: 'Do you also provide website redesigns and ongoing maintenance?',
        answer:
          'Yes. I modernize outdated or slow websites, migrate them to fast edge hosting like Cloudflare Pages, fix technical SEO or accessibility issues, and handle ongoing updates and feature requests.',
      },
    ],
  },
  {
    slug: 'full-stack-development',
    name: 'Full-Stack, Frontend & Backend Development',
    shortTitle: 'Full-Stack & API Engineering',
    kicker: 'React 19 · Node.js · Real-Time APIs',
    seoTitle: 'Full-Stack Developer — React, Node.js & APIs',
    metaDescription:
      'Hire Ayub Alam for full-stack, frontend (React 19, TypeScript), backend (Node.js, Express), REST & WebSocket API development across Nepal and Bengaluru.',
    keywords: [
      'Full Stack Development',
      'Frontend Development',
      'Backend Development',
      'API Development',
      'Web Application Development',
      'React 19 Developer',
      'Node.js Developer',
      'TypeScript Engineer',
      'Full Stack Developer in Narayani',
      'Full Stack Developer in Bangalore',
      'Software Developer in Bengaluru',
      'WebSockets Real-Time API',
    ],
    summary:
      'End-to-end web application architecture across modern React 19/TypeScript frontends, resilient Node.js/Express backends, real-time WebSocket systems, and SQL/NoSQL data layers.',
    overview: [
      'With 5+ years of full-stack production experience, I own the entire lifecycle from database indexing and REST/WebSocket API design to fluid component-driven interfaces and CI/CD pipelines. My focus is clean domain boundaries, predictable state management, and sub-100ms perceived latency.',
      'Production examples include Nepal MCQ (React 19, RTK Query, Node.js, KaTeX math rendering, national leaderboards), PSC Nepal (canvas-based OMR exam simulator and interactive PDF reader), Pulkiss (sub-50ms synchronized WebRTC & Socket.IO watch rooms), and Toeato (event-driven multi-app delivery backend).',
    ],
    serviceType: 'Full-Stack Web Application Development',
    problemsSolved: [
      'Slow or fragile APIs and unindexed SQL queries causing bottlenecks under traffic spikes.',
      'Inconsistent real-time state across dashboards, live feeds, chat, and multiplayer/collaborative rooms.',
      'Hard-to-maintain frontends lacking TypeScript safety, shared component libraries, or clean state isolation.',
      'Long manual release cycles without automated linting, testing, or CI/CD deployment.',
    ],
    deliverables: [
      'Component-driven React 19 / Vue.js / TypeScript frontends with Tailwind CSS',
      'RESTful APIs and real-time Socket.IO / WebSocket / WebRTC services in Node.js & Express',
      'Database design and query optimization (PostgreSQL, MySQL, SQLite, MongoDB, Cloudflare D1, Firestore)',
      'Authentication and authorization (JWT, OAuth2, Firebase Auth, granular RBAC)',
      'Redis caching layers, background queues, and serverless Cloud Functions',
      'Automated GitHub Actions CI/CD, Docker containerization, and application modernization',
    ],
    techStack: [
      'React 19',
      'Vue.js',
      'TypeScript',
      'JavaScript (ES6+)',
      'Redux Toolkit',
      'Tailwind CSS',
      'Node.js',
      'Express',
      'Socket.IO / WebRTC',
      'PostgreSQL',
      'MySQL',
      'Redis',
      'Docker',
    ],
    relatedProjectIds: [13, 12, 2, 3],
    idealFor: [
      'Product teams in Bengaluru and India seeking a senior full-stack or frontend engineer',
      'Startups in Nepal scaling MVPs into resilient multi-user web applications',
      'Companies needing legacy frontend/backend modernization and database tuning',
      'Businesses building dashboards, exam portals, or real-time booking/dispatch APIs',
    ],
    locationContext:
      'Operating from Bengaluru (Bangalore), Karnataka, India while actively partnering with product teams and founders across Kathmandu, Birgunj, Narayani, Madhesh Pradesh, and international remote teams.',
    faqs: [
      {
        question: 'Can I hire you solely for frontend (React/TypeScript) or backend (Node.js/API) work?',
        answer:
          'Yes. While I frequently deliver complete end-to-end systems, I also take on focused engagements for React 19 / TypeScript frontend engineering, Node.js API design, WebSocket integration, or database performance optimization.',
      },
      {
        question: 'How do you handle real-time features like live tracking, chat, or dashboards?',
        answer:
          'I architect event-driven backends with Socket.IO, WebSockets, Redis pub/sub, and optimistic Firestore updates — proven in production across live broadcast chat for 10,000+ concurrent viewers, GPS rider dispatch (Toeato), and synchronized WebRTC rooms (Pulkiss).',
      },
      {
        question: 'Can you modernize an existing slow React or Node.js application?',
        answer:
          'Yes. I audit bundle size, rendering bottlenecks, SQL/Firestore query patterns, and state management, then refactor incrementally to improve Core Web Vitals, API throughput, and maintainability without breaking live features.',
      },
    ],
  },
  {
    slug: 'mobile-app-development',
    name: 'Mobile App Development',
    shortTitle: 'Android & iOS (Flutter)',
    kicker: 'Flutter · Dart · Offline-First',
    seoTitle: 'Flutter Mobile App Development',
    metaDescription:
      'Cross-platform Android and iOS mobile app development using Flutter, Dart, BLoC, and offline-first sync by Ayub Alam for Nepal and India.',
    keywords: [
      'Mobile App Development',
      'Android App Development',
      'iOS App Development',
      'Cross-platform App Development',
      'Flutter Development',
      'Custom Mobile Applications',
      'Mobile App Developer in Nepal',
      'Flutter Developer Bengaluru',
      'App Development Nepal',
      'Offline-First Mobile App',
    ],
    summary:
      'Production Android and iOS applications built from a single high-performance Flutter & Dart codebase with BLoC/Riverpod clean architecture, offline-first caching, and Play Store / App Store delivery.',
    overview: [
      'I specialize in cross-platform mobile engineering with Flutter and Dart — delivering 60fps native-feel experiences across Android and iOS without maintaining two separate native codebases. My background includes leading mobile engineering for high-concurrency interactive media apps and scaling the Ulipsu K-12 learning app to 10,000+ active students.',
      'Note on stack transparency: My primary production framework is Flutter & Dart (along with responsive PWAs for web). Every mobile app is engineered with careful memory management, graceful cellular-dropout recovery, and automated Fastlane release pipelines.',
    ],
    serviceType: 'Mobile Application Development',
    problemsSolved: [
      'High cost and slow delivery of maintaining separate native Android and iOS codebases.',
      'Frame drops, crashes, and poor responsiveness on budget Android devices.',
      'Apps that break in areas with fluctuating 3G/4G connectivity due to missing offline caching.',
      'Error-prone manual builds and slow Google Play Store / Apple App Store release cycles.',
    ],
    deliverables: [
      'Cross-platform Android & iOS applications in Flutter & Dart (Riverpod / BLoC)',
      'Offline-first local persistence (SQLite / Drift / Hive) with background sync queues',
      'Real-time GPS tracking, WebSockets, live streaming (HLS/DASH), and push notifications (FCM)',
      'Payment gateway integration (eSewa, Khalti, Stripe, in-app subscriptions)',
      'Companion admin/vendor web portals sharing unified backend APIs',
      'Automated Fastlane & GitHub Actions CI/CD pipelines and store publishing support',
    ],
    techStack: [
      'Flutter',
      'Dart',
      'BLoC Architecture',
      'Riverpod',
      'SQLite / Drift',
      'Hive',
      'Firebase & FCM',
      'WebSockets / Socket.IO',
      'AWS S3',
      'Fastlane',
    ],
    relatedProjectIds: [11, 3, 5, 1],
    idealFor: [
      'Startups launching an Android & iOS MVP quickly from a single maintainable codebase',
      'EdTech platforms, delivery marketplaces, and booking businesses serving Nepal and India',
      'Existing Flutter teams needing performance profiling, crash-rate reduction, or clean architecture refactoring',
      'Companies needing live media streaming or real-time dispatch mobile apps',
    ],
    locationContext:
      'Built for emerging-market and global network conditions — serving founders and enterprises across Nepal (Birgunj, Kathmandu, Pokhara, Madhesh Pradesh) and India (Bengaluru, Karnataka, nationwide).',
    faqs: [
      {
        question: 'Do you build mobile apps with Flutter or React Native?',
        answer:
          'My primary production mobile stack is Flutter & Dart, with 5+ years shipping large-scale Android and iOS apps serving 10,000+ active users and 99%+ crash-free stability. For browser-based mobile apps, I also build responsive PWAs in React 19 and TypeScript.',
      },
      {
        question: 'Can your mobile apps work offline on unreliable networks?',
        answer:
          'Yes. Offline-first reliability is a core strength. I implement local caching with SQLite/Drift or Hive, optimistic UI updates, and automatic background sync queues so users can continue working during cellular dropouts.',
      },
      {
        question: 'Do you handle Google Play Store and Apple App Store releases?',
        answer:
          'Yes. I configure automated Fastlane and GitHub Actions CI/CD pipelines, manage build signing and store assets, and support deployment to both the Google Play Store and Apple App Store.',
      },
    ],
  },
  {
    slug: 'seo-services',
    name: 'Technical SEO, Local SEO & AI Search Optimization',
    shortTitle: 'SEO, GEO & AI Visibility',
    kicker: 'Technical SEO · Local · GEO / AEO',
    seoTitle: 'SEO Services & Technical SEO',
    metaDescription:
      'Technical SEO, Core Web Vitals, structured data, local SEO, and GEO/AEO optimization for Google, Bing, Yahoo, ChatGPT, and Gemini by Ayub Alam.',
    keywords: [
      'SEO Services',
      'Search Engine Optimization',
      'Technical SEO',
      'Local SEO Nepal',
      'SEO Services in Birgunj',
      'Core Web Vitals Optimization',
      'Schema Markup JSON-LD',
      'Generative Engine Optimization',
      'Answer Engine Optimization',
      'AI Search Visibility',
    ],
    summary:
      'Developer-led Technical SEO, Core Web Vitals engineering, Schema.org entity graphs, static prerendering for JavaScript apps, Local SEO, and ethical GEO/AEO optimization for modern search engines and AI assistants.',
    overview: [
      'Most SEO agencies only edit copy and meta tags — they cannot fix JavaScript rendering gaps, empty SPA shells, slow LCP/CLS, canonical misconfigurations, or server headers. Because I am a senior software engineer, I solve technical SEO directly in your codebase.',
      'I optimize sites for Google, Bing, Yahoo, and DuckDuckGo as well as crawler eligibility for AI search systems (OAI-SearchBot, PerplexityBot, and Googlebot). No spam backlinks or fake claims — only clean architecture, semantic HTML, accurate structured data, and real discoverability.',
    ],
    serviceType: 'Search Engine Optimization (SEO)',
    problemsSolved: [
      'React/Vite single-page apps failing to index on Bing, Yahoo, DuckDuckGo, and non-JS AI crawlers.',
      'Slow Largest Contentful Paint (LCP), high Cumulative Layout Shift (CLS), and low Lighthouse scores.',
      'Duplicate domain indexing, wrong canonical tags, trailing-slash redirect chains, or broken sitemaps.',
      'Unclear brand identity, missing service descriptions, and invalid or incomplete Schema.org JSON-LD.',
    ],
    deliverables: [
      'Full technical SEO audit covering crawlability, HTTP status codes, canonicals, and redirects',
      'Build-time HTML prerendering or SSR setup so every route serves complete HTML and unique metadata',
      'Core Web Vitals engineering (LCP, INP, CLS, WebP/AVIF images, font preloading, bundle splitting)',
      'Structured data implementation (Person, ProfessionalService, Service, BreadcrumbList, FAQPage, ItemList)',
      'robots.txt strategy for search engines and AI crawlers, XML sitemap, and llms.txt / llms-full.txt documentation',
      'Local SEO guidance (honest NAP consistency, Google Business Profile eligibility, Bing Webmaster Tools)',
    ],
    techStack: [
      'Semantic HTML5',
      'Schema.org JSON-LD',
      'Google Search Console',
      'Bing Webmaster Tools',
      'Lighthouse & CWV',
      'Cloudflare Headers & Redirects',
      'Prerendering / SSG',
      'llms.txt',
    ],
    relatedProjectIds: [15, 14, 16, 13],
    idealFor: [
      'Businesses in Birgunj, Parsa, Kathmandu, and across Nepal wanting better local and organic search visibility',
      'React, Vue, or Vite web apps that rank on Google but fail to appear on Bing, Yahoo, or AI search tools',
      'Startups preparing for product launches that need fast Lighthouse performance and clean social share cards',
      'Professionals and service providers wanting unambiguous entity data for AI discovery',
    ],
    locationContext:
      'Providing developer-led technical SEO, Local SEO, and GEO/AEO services for businesses in Birgunj, Parsa, Madhesh Pradesh, Kathmandu, Pokhara, Bengaluru, and remote clients across Nepal and India.',
    faqs: [
      {
        question: 'Can you fix a React or Vite website that works on Google but fails on Yahoo and Bing?',
        answer:
          'Yes. Non-Google search engines often rely on initial raw HTML rather than executing heavy client-side JavaScript. I implement build-time static HTML prerendering, per-route canonicals, clean sitemaps, and Bing Webmaster Tools setup so every page is readable immediately.',
      },
      {
        question: 'Do schema markup and llms.txt guarantee recommendations in ChatGPT or Gemini?',
        answer:
          'No single file guarantees AI recommendations — AI systems weigh crawl accessibility, content clarity, domain authority, and third-party citations together. Technical GEO/AEO ensures your site is unambiguously readable, accurate, and eligible to be cited.',
      },
      {
        question: 'Do you use link schemes or keyword stuffing?',
        answer:
          'No. I strictly follow ethical, white-hat search engineering practices: fast performance, useful human-first content, valid structured data, honest location signals, and legitimate authority recommendations.',
      },
    ],
  },
  {
    slug: 'it-consulting',
    name: 'IT Consulting, Automation & AI Integration',
    shortTitle: 'IT Consulting & AI Automation',
    kicker: 'Advisory · AI Agents · Mentorship',
    seoTitle: 'IT Consulting, Automation & AI',
    metaDescription:
      'IT consulting, business automation, Gemini AI integration, architecture reviews, CI/CD DevOps, and technical mentorship by Ayub Alam.',
    keywords: [
      'IT Consulting',
      'IT Services',
      'Business Automation',
      'Digital Transformation',
      'Web Technology Consulting',
      'Application Modernization',
      'Software Maintenance',
      'AI Integration',
      'IT Services in Madhesh Pradesh',
      'IT Services in India',
      'Technical Mentorship',
    ],
    summary:
      'Practical IT consulting, workflow automation, Gemini LLM integrations, cloud architecture reviews, CI/CD pipeline engineering, and 1-on-1 developer mentorship.',
    overview: [
      'Good technology decisions save months of rework and recurring cloud costs. Drawing on 5+ years leading engineering squads of 5+ developers and reducing release cycles by 80%, I advise founders, businesses, and growing teams on architecture, tooling, automation, and delivery speed.',
      'From building LLM-powered context extraction engines (LinkWise AI) and automated PR review bots (AI Code Reviewer) to streamlining WhatsApp/email reminders and Cloudflare/AWS deployments, I turn manual bottlenecks into reliable automated workflows.',
    ],
    serviceType: 'IT Consulting & Technology Advisory',
    problemsSolved: [
      'Unclear technical scoping, risky stack choices, or runaway cloud infrastructure bills.',
      'Manual, error-prone operational tasks that can be automated with APIs, reminders, or AI workflows.',
      'Slow manual deployments and lack of code quality gates across growing engineering teams.',
      'Junior or mid-level developers needing structured mentorship on architecture, debugging, and shipping.',
    ],
    deliverables: [
      'System architecture reviews, technical roadmaps, and database scaling audits',
      'Business workflow automation (notifications, invoicing triggers, onboarding pipelines, integrations)',
      'Production AI & LLM integrations using Google Gemini API (extraction, summarization, structured agents)',
      'CI/CD automation (GitHub Actions, Fastlane, Docker) and edge cloud setup (Cloudflare, AWS, GCP)',
      'Security baseline reviews (OWASP, auth/RBAC hardening, input validation)',
      '1-on-1 or team technical mentorship for Flutter, React, TypeScript, and system design',
    ],
    techStack: [
      'Gemini API',
      'Node.js',
      'Python',
      'Docker',
      'GitHub Actions',
      'Fastlane',
      'AWS & GCP',
      'Cloudflare Pages/D1/R2',
      'Firebase',
      'Cursor AI',
    ],
    relatedProjectIds: [6, 4, 16, 9],
    idealFor: [
      'Non-technical founders needing a senior engineering partner for scoping and vendor oversight',
      'Businesses across Birgunj, Madhesh Pradesh, Kathmandu, and Bengaluru digitizing manual workflows',
      'Startups integrating practical AI features without over-engineering or vendor lock-in',
      'Developers and small squads seeking practical mentorship on Flutter, React, and production delivery',
    ],
    locationContext:
      'Available for remote IT consulting, business automation, and mentorship sessions in English, Hindi, and Nepali for clients in Birgunj, Parsa, Madhesh Pradesh, Kathmandu, Pokhara, Bengaluru, and worldwide.',
    faqs: [
      {
        question: 'Can you help businesses digitize manual operations without building everything from scratch?',
        answer:
          'Yes. I evaluate what can be solved with lightweight automation and existing cloud services versus where custom software provides clear ROI, then design a phased roadmap that fits your budget and team.',
      },
      {
        question: 'What kind of AI features do you build?',
        answer:
          'I integrate practical, verifiable LLM workflows using the Gemini API — such as URL/document intelligence extraction (LinkWise AI), automated code review (AI Code Reviewer), structured data parsing, and customer consultation flows — always with server-side API key security.',
      },
      {
        question: 'Do you offer mentorship for developers in Nepal and India?',
        answer:
          'Yes. Since March 2026 I actively mentor junior and mid-level developers on Flutter, React, TypeScript, clean architecture, debugging, system design, and shipping production-ready applications.',
      },
    ],
  },
];

export const GLOBAL_FAQS: ServiceFAQ[] = [
  {
    question: 'Who is Ayub Alam?',
    answer:
      'Ayub Alam is a Senior Full-Stack Software Engineer, independent freelancer, and technical mentor with 5+ years of production experience across mobile (Flutter), desktop (Tauri & SQLite), and web (React 19, TypeScript, Node.js). He holds a B.Tech in Computer Science and Engineering from Lovely Professional University, with prior schooling in Birgunj and Bhisawa, Parsa, Nepal, and is currently based in Bengaluru, India.',
  },
  {
    question: 'What services does Ayub Alam provide?',
    answer:
      'He provides Custom Software & SaaS Development (ERP, CRM, offline-first POS), Website Development (business, corporate, news portals, responsive sites), Full-Stack / Frontend / Backend & API Development, Cross-Platform Mobile App Development (Flutter for Android & iOS), Technical SEO & GEO/AEO Optimization, and IT Consulting, Business Automation, AI Integration, and developer mentorship.',
  },
  {
    question: 'Does Ayub Alam develop custom software?',
    answer:
      'Yes. He architects and ships custom business software, multi-tenant SaaS platforms, booking and billing systems, school ERP/LMS portals, and offline-first desktop POS and inventory engines — demonstrated in production projects including SajhaBook, StockForge, and WeAreKids.',
  },
  {
    question: 'Does Ayub Alam build websites?',
    answer:
      'Yes. He designs and develops custom, mobile-first, SEO-ready business websites, corporate portals, digital newsrooms, and booking platforms using React 19, TypeScript, Vue.js, Tailwind CSS, and Cloudflare edge infrastructure — such as Raut Legal Associates, Pradeshik Khabar, and Coiffure M-va Salon.',
  },
  {
    question: 'Can Ayub Alam develop mobile applications?',
    answer:
      'Yes. He builds cross-platform Android and iOS mobile apps primarily using Flutter and Dart with clean BLoC/Riverpod architecture, offline-first caching, real-time WebSockets, and automated Play Store / App Store delivery — including Ulipsu (10,000+ active students), Toeato, and Ride App.',
  },
  {
    question: 'Does Ayub Alam provide SEO services?',
    answer:
      'Yes. He offers developer-led Technical SEO, Core Web Vitals optimization, build-time HTML prerendering for JavaScript sites, structured data (Schema.org JSON-LD), Local SEO guidance, and GEO/AEO improvements to improve eligibility across Google, Bing, Yahoo, DuckDuckGo, and AI search engines.',
  },
  {
    question: 'Is Ayub Alam available for freelance projects?',
    answer:
      'Yes. Since March 2026, Ayub Alam works independently as a freelance full-stack engineer and technical mentor, taking on end-to-end product builds, architecture reviews, performance/SEO audits, and ongoing engineering partnerships.',
  },
  {
    question: 'Can businesses in Nepal hire Ayub Alam?',
    answer:
      'Yes. Ayub Alam actively builds software and websites for businesses across Nepal — including Birgunj, Parsa, Bara, Narayani, Madhesh Pradesh (Madhesh Province), Janakpur, Kathmandu, and Pokhara — with support for Nepali/English bilingual UIs, NPR (रु) invoicing, and local gateways like eSewa, Khalti, and Fonepay. All work is delivered remotely with roots in Parsa, Nepal (no fake branch offices).',
  },
  {
    question: 'Does Ayub Alam work with clients in India?',
    answer:
      'Yes. He is currently based in Bengaluru (Bangalore), Karnataka, India, has worked with Indian engineering teams including Collective Artists Network India and Kidvento Education, and collaborates remotely with startups and enterprises across India.',
  },
  {
    question: 'What technologies does Ayub Alam use?',
    answer:
      'His core production stack includes Flutter, Dart, React 19, Vue.js, TypeScript, JavaScript, Python, Tailwind CSS, Node.js, Express, Socket.IO/WebSockets, WebRTC, Tauri 2.0, SQLite, PostgreSQL, MySQL, MongoDB, Firebase/Firestore, Redis, Cloudflare Pages/D1/R2, Docker, AWS, GCP, GitHub Actions, Fastlane, and the Google Gemini API.',
  },
  {
    question: 'How can I contact Ayub Alam for a software development project?',
    answer:
      'You can reach out directly via email at alamayub85@gmail.com, submit a project brief on https://ayubalam.com.np/contact, or connect on LinkedIn (linkedin.com/in/alamayub) and GitHub (github.com/alamayub). He communicates in English, Hindi, and Nepali.',
  },
];

export const getServiceBySlug = (slug: string): ServiceOffering | undefined =>
  SERVICE_OFFERINGS.find((s) => s.slug === slug);
