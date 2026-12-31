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

export interface LifecycleStage {
  step: string;
  title: string;
  desc: string;
}

export const DELIVERY_LIFECYCLE: LifecycleStage[] = [
  {
    step: '01',
    title: 'Requirement Discovery',
    desc: 'Clarify business goals, user workflows, technical constraints, timeline, and budget into an actionable specification.',
  },
  {
    step: '02',
    title: 'UI/UX & Architecture',
    desc: 'Design responsive screens, database schemas, API contracts, and security boundaries before writing production code.',
  },
  {
    step: '03',
    title: 'Full-Stack Development',
    desc: 'Build web, mobile, desktop, CRM, and API layers iteratively with clean modular code and weekly progress demos.',
  },
  {
    step: '04',
    title: 'Testing & QA',
    desc: 'Verify reliability across devices with unit/integration tests, performance profiling, SEO checks, and security reviews.',
  },
  {
    step: '05',
    title: 'Hosting & Deployment',
    desc: 'Configure domains, DNS, SSL, cloud/edge servers, CI/CD pipelines, and Google Play / Apple App Store releases.',
  },
  {
    step: '06',
    title: 'Support & Maintenance',
    desc: 'Provide post-launch monitoring, bug fixes, OS/dependency upgrades, backups, and iterative feature enhancements.',
  },
];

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
    relatedProjectIds: [3, 17, 16, 10],
    idealFor: [
      'Clinics, dental practices, salons, spas, and service studios needing booking & CRM SaaS',
      'Retailers, wholesalers, and trading houses needing offline-first POS & khata inventory',
      'Schools and educational institutions requiring ERP, attendance, gradebooks, and fee management',
      'Startups building a production SaaS MVP ready for paying customers',
    ],
    locationContext:
      'Delivered remotely for organizations in Birgunj, Parsa, Bara, Narayani, Madhesh Pradesh, Janakpur, Kathmandu, Pokhara, Bengaluru, and across Nepal and India — supporting NPR (रु), INR, Asia/Kathmandu, and IST workflows.',
    faqs: [
      {
        question: 'Can you build offline-first billing and inventory software?',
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
    relatedProjectIds: [14, 15, 17, 7],
    idealFor: [
      'Law firms, clinics, salons, and local businesses needing modern service portals',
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
      'Product teams seeking a senior full-stack or frontend engineer',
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
          'My primary production mobile stack is Flutter & Dart (with BLoC, Riverpod, Provider, and 75%+ unit test coverage), alongside React Native experience for cross-platform Android and iOS apps. I have scaled apps serving 10,000+ active users with 99%+ crash-free stability, and also build responsive PWAs in React 19 and TypeScript.',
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
    relatedProjectIds: [14, 15, 17, 16],
    idealFor: [
      'Businesses wanting better local and organic search visibility',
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
      'Businesses digitizing manual operations into automated workflows',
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
  {
    slug: 'on-demand-app-development',
    name: 'On-Demand App Development',
    shortTitle: 'Apps on Demand & Dispatch',
    kicker: 'Delivery · Booking · Real-Time Fleet',
    seoTitle: 'On-Demand App Development',
    metaDescription:
      'Custom on-demand food delivery, ride-hailing, service booking, and multi-vendor marketplace apps with live GPS dispatch by Ayub Alam for Nepal and India.',
    keywords: [
      'On-Demand App Development',
      'Apps on Demand',
      'Food Delivery App Development',
      'Ride Hailing App Development',
      'Multi-Vendor Marketplace App',
      'Booking App Development',
      'Delivery Dispatch Software',
      'Flutter On-Demand Apps',
      'On-Demand App Developer Nepal',
      'Delivery App Developer Bengaluru',
    ],
    summary:
      'End-to-end on-demand mobile and web platforms covering customer ordering, vendor/partner portals, real-time GPS rider dispatch, live order state machines, and local/international payment gateways.',
    overview: [
      'On-demand businesses live or die on real-time reliability: syncing customers, vendors, and delivery partners simultaneously without dropped orders or stale GPS locations. I engineer complete multi-sided ecosystems from a single maintainable backend and cross-platform Flutter apps.',
      'Proven in production with Toeato (multi-app food delivery monorepo handling 1,000+ daily orders with sub-second Socket.IO updates and +30% delivery efficiency), Ride App (OTP-gated ride lifecycles, Redis geospatial dispatch, and KYC), and SajhaBook (service booking across clinics, salons, and studios).',
    ],
    serviceType: 'On-Demand Application Development',
    problemsSolved: [
      'Coordinating real-time order status across customer, merchant, rider, and admin apps simultaneously.',
      'Inefficient manual phone/chat dispatch that delays deliveries and loses track of field staff.',
      'Handling peak traffic bursts, duplicate bookings, and payment verification failures cleanly.',
      'High cost of launching separate native apps for three or four user roles.',
    ],
    deliverables: [
      'Customer Android, iOS & web ordering/booking apps (Flutter + React 19)',
      'Vendor / restaurant / service provider portal with live menu & availability toggles',
      'Driver / rider dispatch app with real-time GPS tracking, route assignment & OTP verification',
      'Admin operations dashboard for orders, commissions, payouts, KYC & analytics',
      'Payment integration (eSewa, Khalti, Fonepay, Cash on Delivery, Stripe) and FCM push alerts',
      'Event-driven backend (Node.js, Express, Socket.IO, Redis, MongoDB / Firestore) and store deployment',
    ],
    techStack: [
      'Flutter',
      'Dart',
      'React 19',
      'Node.js',
      'Express',
      'Socket.IO',
      'Redis',
      'MongoDB',
      'MySQL',
      'Firebase & FCM',
    ],
    relatedProjectIds: [3, 5, 16, 7],
    idealFor: [
      'Food, grocery, and pharmacy delivery startups launching in Nepal or India',
      'Local taxi, courier, bike-ride, and logistics operators needing live fleet dispatch',
      'Home-service, healthcare, salon, and appointment-booking marketplaces',
      'Existing delivery operators upgrading off slow, buggy white-label scripts',
    ],
    locationContext:
      'Built for real-world network conditions in Birgunj, Parsa, Janakpur, Kathmandu, Pokhara, Madhesh Pradesh, Bengaluru, and across Nepal and India — with NPR/INR pricing and local payment gateways.',
    faqs: [
      {
        question: 'Can you build a complete food delivery or ride-hailing platform like Toeato?',
        answer:
          'Yes. I deliver the full ecosystem: customer app, merchant/vendor portal, rider/driver app with live GPS tracking, admin operations console, real-time Socket.IO backend, payments, push notifications, and Play Store / App Store release.',
      },
      {
        question: 'Do on-demand apps support eSewa, Khalti, Fonepay, and Cash on Delivery?',
        answer:
          'Yes. Platforms can be configured with Cash on Delivery alongside Nepali gateways (eSewa, Khalti, Fonepay) or international gateways like Stripe, complete with automated order receipts and settlement tracking.',
      },
      {
        question: 'Can I start with a single city MVP and scale to multiple regions later?',
        answer:
          'Yes. I architect multi-zone, multi-tenant data models from day one so you can launch lean in one city and expand without rebuilding your backend.',
      },
    ],
  },
  {
    slug: 'crm-erp-solutions',
    name: 'CRM, ERP & Business Management Solutions',
    shortTitle: 'CRM, ERP & Dashboards',
    kicker: 'Pipelines · Billing · Operations',
    seoTitle: 'CRM, ERP & Business Automation',
    metaDescription:
      'Custom CRM, ERP, school management, billing, khata ledger, and business workflow automation software tailored for teams in Nepal and India.',
    keywords: [
      'CRM Development',
      'Custom CRM Software',
      'ERP Development',
      'Business Management Software',
      'Lead Management System',
      'Inventory & Billing Software',
      'School ERP Development',
      'Staff Commission Tracking',
      'Business Software Birgunj',
      'Custom ERP Nepal',
    ],
    summary:
      'Custom CRM pipelines, lead and enquiry hubs, school and retail ERP suites, billing/invoicing engines, staff commission trackers, and offline-capable inventory systems tailored to your exact workflows.',
    overview: [
      'Generic subscription CRMs charge per seat for features you never use while missing your actual business rules — like local tax/invoice formats, khata credit balances, Nepali/Indian payment flows, or role-specific dashboards.',
      'I build focused operational systems you own outright — backed by production platforms such as SajhaBook (booking, client CRM, commissions, P&L, WhatsApp reminders), WeAreKids (school ERP & LMS), and StockForge (offline-first POS & khata ledger).',
    ],
    serviceType: 'CRM & ERP Software Development',
    problemsSolved: [
      'Lost customer leads and missed follow-ups spread across WhatsApp, notebooks, and spreadsheets.',
      'Lack of real-time visibility into staff commissions, pending dues, stock levels, and daily margins.',
      'Paying high recurring per-user fees for rigid SaaS tools that do not match local operations.',
      'Security risks from sharing one login across managers, receptionists, accountants, and staff.',
    ],
    deliverables: [
      'Custom CRM with lead capture, sales pipelines, client history, follow-ups & activity logs',
      'Role-based admin, manager, staff, teacher, parent, and customer web/mobile portals',
      'Invoicing, advance deposits, NPR/INR billing, tax summaries, khata ledgers & P&L reporting',
      'Automated WhatsApp Business, SMS, and transactional email reminders',
      'Multi-unit inventory control, barcode scanning, thermal/A4 receipts & offline SQLite sync',
      'CSV/PDF data exports, audit trails, and migration from existing Excel/legacy spreadsheets',
    ],
    techStack: [
      'React 19',
      'TypeScript',
      'Node.js',
      'Express',
      'PostgreSQL',
      'MySQL',
      'SQLite',
      'Cloudflare D1',
      'Tauri 2.0',
      'Tailwind CSS',
    ],
    relatedProjectIds: [16, 1, 10, 17],
    idealFor: [
      'Growing SMBs, wholesalers, and trading houses managing inventory and credit',
      'Clinics, dental practices, salons, spas, and service agencies managing repeat clients',
      'Schools, colleges, and coaching institutes needing attendance, exams, fees & parent apps',
      'Sales and service teams replacing messy spreadsheets with a clean central CRM',
    ],
    locationContext:
      'Tailored for teams across Birgunj, Parsa, Bara, Narayani, Madhesh Pradesh, Janakpur, Kathmandu, Pokhara, Bengaluru, and remote organizations worldwide.',
    faqs: [
      {
        question: 'Can you migrate our existing Excel spreadsheets or legacy records into a custom CRM/ERP?',
        answer:
          'Yes. I clean, validate, and import historical client lists, product catalogs, balances, and transaction histories into a structured SQL database so your team transitions smoothly without losing records.',
      },
      {
        question: 'Can we start with core CRM/billing modules and add ERP features later?',
        answer:
          'Yes. I recommend a phased rollout: launch the highest-ROI module first (for example lead management, booking, or billing), validate with your team, and expand into inventory, HR/commissions, or analytics over time.',
      },
      {
        question: 'Will our team get training and documentation?',
        answer:
          'Yes. Every CRM/ERP delivery includes clear role-based usage guides, onboarding walkthroughs, and post-launch support so staff can adopt the system quickly.',
      },
    ],
  },
  {
    slug: 'ui-ux-requirements-architecture',
    name: 'Requirements, UI/UX Design & Architecture',
    shortTitle: 'Discovery, UI/UX & Scoping',
    kicker: 'Requirements · Wireframes · Blueprints',
    seoTitle: 'Requirements, UI/UX & Architecture',
    metaDescription:
      'Software requirement analysis, UI/UX design, prototyping, database schema design, and technical scoping before development begins — by Ayub Alam.',
    keywords: [
      'Software Requirement Analysis',
      'UI/UX Design',
      'Product Discovery',
      'System Architecture Design',
      'Technical Scoping',
      'Wireframing and Prototyping',
      'Database Schema Design',
      'MVP Planning',
      'Design Systems',
      'Software Blueprinting',
    ],
    summary:
      'Turn rough business ideas into unambiguous requirements, clean responsive UI/UX designs, normalized database schemas, API contracts, and realistic milestone estimates before a single sprint is wasted.',
    overview: [
      'Most software projects go over budget before coding even starts because requirements are vague, edge cases are unmapped, and architecture decisions are rushed. Starting with structured discovery saves weeks of rework.',
      'I work directly with founders and business owners to translate goals into clear user journeys, modern accessible interfaces (light & dark themes, WCAG AA contrast, bilingual English/Nepali typography), and scalable technical blueprints ready for execution.',
    ],
    serviceType: 'UI/UX Design & Software Architecture',
    problemsSolved: [
      'Unclear scope, surprise costs, and endless mid-project changes caused by skipped discovery.',
      'Cluttered, outdated, or mobile-unfriendly interfaces that hurt user trust and conversions.',
      'Inconsistent components and poor accessibility across web and mobile apps.',
      'Weak database/API planning that forces costly rewrites once real customers arrive.',
    ],
    deliverables: [
      'Structured requirements specification (PRD), user roles, feature matrix & edge-case mapping',
      'Responsive UI/UX designs, interactive user flows & reusable component systems',
      'Bilingual English/Nepali and Devanagari typography planning when needed',
      'Database ER diagrams, REST/WebSocket API specifications & auth/RBAC security model',
      'Infrastructure cost estimates (Cloudflare, Firebase, AWS, GCP, VPS) and delivery roadmap',
      'Honest build-vs-buy guidance so you only pay to engineer what drives real value',
    ],
    techStack: [
      'System Design',
      'Tailwind CSS',
      'React 19',
      'Flutter Material 3',
      'WCAG AA Accessibility',
      'OpenAPI / REST',
      'SQL & NoSQL Modeling',
      'Zod Validation',
    ],
    relatedProjectIds: [17, 15, 16, 13],
    idealFor: [
      'Founders preparing an MVP or SaaS launch who want a clear plan and accurate budget',
      'Businesses digitizing manual workflows before committing to full engineering spend',
      'Product teams redesigning legacy dashboards, websites, or mobile experiences',
      'Startups seeking an independent architecture review before scaling traffic',
    ],
    locationContext:
      'Discovery workshops and design reviews conducted remotely in English, Hindi, and Nepali for clients across Birgunj, Kathmandu, Pokhara, Madhesh Pradesh, Bengaluru, and international time zones.',
    faqs: [
      {
        question: 'Can I book requirement analysis and architecture scoping before committing to full development?',
        answer:
          'Yes. Discovery can be completed as a standalone phase producing a clear feature spec, architecture plan, UI direction, timeline, and fixed or milestone estimate that you can build with me or your own team.',
      },
      {
        question: 'Do you design interfaces for both web and mobile apps?',
        answer:
          'Yes. I craft responsive, accessible, mobile-first interfaces across React/Tailwind web apps and Flutter Android/iOS apps with clean typography, dark/light theme support, and reusable design tokens.',
      },
      {
        question: 'How do you handle evolving requirements during a project?',
        answer:
          'Work runs in focused milestones with weekly staging demos so we review real software early, absorb priority refinements cleanly, and keep scope and delivery transparent.',
      },
    ],
  },
  {
    slug: 'testing-qa-modernization',
    name: 'Testing, QA & Application Modernization',
    shortTitle: 'Testing, QA & Upgrades',
    kicker: 'Automated Tests · Bug Fixes · Refactor',
    seoTitle: 'Testing, QA & App Modernization',
    metaDescription:
      'Automated unit and integration testing (Flutter Test, Jest), performance tuning, bug fixing, app customization, and legacy code modernization by Ayub Alam.',
    keywords: [
      'Software Testing Services',
      'QA Services',
      'Flutter Unit Testing',
      'Jest Testing',
      'Application Modernization',
      'App Customization',
      'Bug Fixing Services',
      'Performance Optimization',
      'Code Review Services',
      'Legacy App Refactoring',
    ],
    summary:
      'Automated unit and integration testing, code reviews, performance profiling, bug remediation, feature customization, and safe modernization of existing web, mobile, and backend systems.',
    overview: [
      'Shipping features fast only works if releases stay stable. In production roles, I maintained 75%+ unit test coverage, cut widget rebuilds by 40%, reduced query latency by 25%, kept post-release defects under 2%, and sustained 99%+ crash-free sessions across 10,000+ active users.',
      'Whether you need to rescue a buggy codebase, add custom features to an existing web or Flutter app, optimize slow APIs, or prepare an app for growth with automated test coverage, I step in pragmatically without unnecessary rewrites.',
    ],
    serviceType: 'Software Quality Assurance & Modernization',
    problemsSolved: [
      'Frequent regressions, production crashes, and bugs returning after every small release.',
      'Sluggish pages, janky mobile scrolling, slow SQL queries, and high cloud bills.',
      'Unmaintained React, Vue, Flutter, or Node.js apps stuck on outdated dependencies.',
      'Security gaps such as missing input validation, weak auth rules, or exposed keys.',
    ],
    deliverables: [
      'Automated unit, widget & integration test suites (Flutter Test, Jest)',
      'Performance audits & tuning across Core Web Vitals, React rendering, Flutter frames & SQL queries',
      'Targeted bug fixes, crash-rate reduction & error boundary hardening',
      'App customization: new modules, payment gateways, APIs & UI refreshes on existing codebases',
      'Dependency upgrades, TypeScript migration, clean architecture refactoring & code reviews',
      'Security baseline hardening (OWASP checks, Zod validation, RBAC, CSP/HSTS headers)',
    ],
    techStack: [
      'Flutter Test',
      'Jest',
      'TypeScript',
      'React 19',
      'Vue.js',
      'Node.js',
      'Lighthouse',
      'SQL Profiling',
      'GitHub Actions',
      'OWASP Baseline',
    ],
    relatedProjectIds: [11, 12, 3, 10],
    idealFor: [
      'Businesses with an existing app or website that feels slow, unstable, or outdated',
      'Engineering teams raising code quality, test coverage, and review standards',
      'Founders needing custom enhancements on top of a working MVP before fundraising or launch',
      'Products preparing for Play Store, App Store, or high-traffic campaign readiness',
    ],
    locationContext:
      'Supporting product teams and business owners remotely across Nepal, India (Bengaluru & nationwide), and global time zones.',
    faqs: [
      {
        question: 'Can you fix and extend an app built by another developer?',
        answer:
          'Yes. I regularly audit inherited React, Vue, Flutter, and Node.js repositories, stabilize critical bugs, establish clean test/build pipelines, and ship new features incrementally.',
      },
      {
        question: 'Do I have to rewrite my entire application to make it faster?',
        answer:
          'Rarely. Targeted improvements — bundle splitting, caching, query indexing, state/rebuild optimization, and edge hosting — typically deliver huge speed and stability gains at a fraction of a full rewrite cost.',
      },
      {
        question: 'What testing frameworks do you use?',
        answer:
          'I use Flutter Test for unit, widget, and integration tests on mobile, Jest for JavaScript/TypeScript APIs and business logic, automated TypeScript/ESLint checks in CI, and cross-device manual QA checklists before launch.',
      },
    ],
  },
  {
    slug: 'hosting-cloud-deployment',
    name: 'Cloud Hosting, Domains & Deployment',
    shortTitle: 'Hosting, Domains & DevOps',
    kicker: 'Cloud · DNS · CI/CD · App Stores',
    seoTitle: 'Cloud Hosting, Domains & DevOps',
    metaDescription:
      'End-to-end cloud hosting, domain & DNS setup, SSL, email deliverability, CI/CD pipelines, Docker, and Google Play / Apple App Store deployment by Ayub Alam.',
    keywords: [
      'Web Hosting Setup',
      'Cloud Hosting Services',
      'Domain and DNS Management',
      'SSL Certificate Setup',
      'DevOps and CI/CD',
      'Cloudflare Pages Deployment',
      'AWS and GCP Setup',
      'Play Store App Deployment',
      'App Store Publishing',
      'Server Deployment Nepal India',
    ],
    summary:
      'Complete production launch infrastructure: domain setup, DNS & SSL, business email deliverability, edge/cloud hosting (Cloudflare, AWS, GCP, DigitalOcean, Render, Firebase), automated CI/CD, and mobile app store publishing.',
    overview: [
      'Great code means nothing if deployment is brittle, downtime is frequent, SSL expires, or app store reviews stall. I handle the full deployment pipeline so your product launches smoothly and stays fast, secure, and cost-efficient.',
      'I previously reduced deployment times by 64% (from 4 hours to under 45 minutes) and production incidents by 40% via automated CI/CD, and routinely ship edge-hosted web apps on Cloudflare Pages/D1/R2 as well as signed mobile builds to Google Play and the Apple App Store.',
    ],
    serviceType: 'Cloud Hosting, DevOps & Deployment',
    problemsSolved: [
      'Slow, fragile manual uploads that break live websites and cause avoidable downtime.',
      'Confusing domain registrar transfers, DNS misconfigurations, missing SSL, or spam-folder emails.',
      'Overpaying for oversized cloud servers when edge/serverless hosting costs a fraction.',
      'Blocked Google Play Store or Apple App Store submissions from signing or provisioning errors.',
    ],
    deliverables: [
      'Domain sourcing/transfer guidance, DNS records, CDN caching & automated HTTPS/SSL (HSTS)',
      'Business email DNS configuration (SPF, DKIM, DMARC) for reliable inbox deliverability',
      'Hosting setup on Cloudflare (Pages, D1, R2), Firebase Hosting, Render, DigitalOcean, AWS, or GCP',
      'Security headers (CSP, referrer policy, CORS), environment variable hygiene & automated backups',
      'Docker containerization and automated GitHub Actions / Fastlane CI/CD pipelines',
      'Android/iOS app signing, provisioning profiles, TestFlight betas, Play Store & App Store releases',
    ],
    techStack: [
      'Cloudflare Pages/D1/R2',
      'Firebase Hosting',
      'AWS',
      'GCP',
      'DigitalOcean',
      'Render',
      'Docker',
      'GitHub Actions',
      'Fastlane',
      'TestFlight & Signing',
    ],
    relatedProjectIds: [14, 17, 16, 11],
    idealFor: [
      'Businesses launching a new website, portal, or SaaS app who want zero-stress setup',
      'Startups migrating from slow shared hosting to fast, low-cost global edge hosting',
      'Mobile teams automating repetitive TestFlight, App Store, and Play Store release builds',
      'Companies needing clean domain, DNS, SSL, and backup foundations',
    ],
    locationContext:
      'Managing production launches and cloud hosting architectures remotely for clients in Nepal (Birgunj, Kathmandu, Pokhara, Madhesh Pradesh), India (Bengaluru & nationwide), and globally.',
    faqs: [
      {
        question: 'Can you help us choose a domain, configure DNS/SSL, and deploy our site?',
        answer:
          'Yes. I handle the full launch setup: domain registration/transfer guidance, Cloudflare DNS, HTTPS/SSL, security headers, redirects, business email DNS (SPF/DKIM/DMARC), and automated deployments from Git.',
      },
      {
        question: 'Who owns the hosting accounts and domain name?',
        answer:
          'You do. I always set up domains, cloud hosting, databases, and app store accounts directly under your own email/organization so you retain 100% ownership and control.',
      },
      {
        question: 'Can you publish my Flutter or React Native app to Google Play and the App Store?',
        answer:
          'Yes. I handle keystore/signing setup, Apple provisioning profiles, TestFlight beta testing, privacy declarations, automated Fastlane builds, and Play Store / App Store submission support.',
      },
    ],
  },
  {
    slug: 'maintenance-support',
    name: 'Maintenance, Monitoring & Technical Support',
    shortTitle: 'Maintenance & Support',
    kicker: 'Retainers · Bug Fixes · Upgrades',
    seoTitle: 'Maintenance & Technical Support',
    metaDescription:
      'Ongoing website, mobile app, and custom software maintenance, bug fixes, security patches, backups, monitoring, and retainer support by Ayub Alam.',
    keywords: [
      'Software Maintenance',
      'Website Maintenance',
      'Mobile App Maintenance',
      'Technical Support Services',
      'Post-Launch Support',
      'Security Patching',
      'Bug Fix Retainer',
      'Database Backups',
      'App Store OS Compatibility',
      'Ongoing Developer Support',
    ],
    summary:
      'Reliable post-launch maintenance, monitoring, hotfixes, OS/SDK compatibility updates, security patches, backups, and continuous improvements so your software keeps running smoothly as you grow.',
    overview: [
      'Launching software is only the start. Browsers update, Android and iOS release new OS versions, third-party APIs deprecate endpoints, and real users uncover new feature needs. Ongoing support keeps your investment fast, secure, and profitable.',
      'I provide flexible monthly retainers or on-demand support blocks directly — no ticket queues or hand-offs to junior staff. You communicate straight with the senior engineer who understands your architecture.',
    ],
    serviceType: 'Software Maintenance & Technical Support',
    problemsSolved: [
      'Abandoned websites or mobile apps breaking after OS, browser, or payment gateway updates.',
      'Slow response times or lost revenue when production bugs or outages hit unexpectedly.',
      'Unpatched npm, Dart, or server vulnerabilities and missing database backup routines.',
      'Losing momentum after launch because no engineer is available for small monthly improvements.',
    ],
    deliverables: [
      'Ongoing bug fixes, crash investigation, hotfix releases & production issue resolution',
      'Routine framework, SDK, npm/pub package & Android/iOS OS compatibility upgrades',
      'Security patching, SSL/domain renewal checks & access/permission audits',
      'Automated database backup verification, uptime monitoring & performance tuning',
      'Content updates, SEO/metadata tweaks, new API hooks & small monthly feature enhancements',
      'Direct email, phone, and WhatsApp communication in English, Hindi, or Nepali',
    ],
    techStack: [
      'Flutter & Dart',
      'React 19 / Vue.js',
      'Node.js & Express',
      'Firebase / Firestore',
      'Cloudflare',
      'PostgreSQL / MySQL / SQLite',
      'GitHub Actions',
      'Fastlane',
    ],
    relatedProjectIds: [3, 11, 14, 15],
    idealFor: [
      'Businesses running revenue-critical websites, e-commerce sites, or booking platforms',
      'Startups with live Android/iOS apps that need steady updates without hiring a full-time lead',
      'Organizations needing dependable backups, security updates, and on-call troubleshooting',
      'Clients who want one trusted engineering partner from launch into long-term growth',
    ],
    locationContext:
      'Direct ongoing support across IST and Nepal Standard Time (NPT) for businesses in Birgunj, Parsa, Madhesh Pradesh, Kathmandu, Pokhara, Bengaluru, and remote teams worldwide.',
    faqs: [
      {
        question: 'Do you offer monthly maintenance plans as well as one-time fixes?',
        answer:
          'Yes. You can choose a lightweight monthly retainer for monitoring, updates, backups, and reserved enhancement hours, or reach out on an ad-hoc basis for specific bug fixes and upgrades.',
      },
      {
        question: 'Do you maintain projects that you did not originally build?',
        answer:
          'Yes. After a short codebase and hosting audit to understand dependencies, credentials, and risks, I can take over ongoing maintenance and improvements cleanly.',
      },
      {
        question: 'What languages and channels are available for support?',
        answer:
          'Direct support is available in English (Fluent), Hindi (Fluent), and Nepali (Native) via email (alamayub85@gmail.com), phone (+91 7483334286), or scheduled video calls.',
      },
    ],
  },
];

export const GLOBAL_FAQS: ServiceFAQ[] = [
  {
    question: 'Who is Ayub Alam?',
    answer:
      'Ayub Alam is a Full-Stack AI Developer and Senior Software Engineer, independent freelancer, and technical mentor with 5+ years of production experience across mobile (Flutter, React Native), desktop (Tauri & SQLite), and web (React 19, Vue.js, TypeScript, Node.js). He previously worked in Birgunj, Nepal (Agram Infotech) and Bengaluru, India (Kidvento Education, Collective Artists Network India), holds a B.Tech CSE from Lovely Professional University, Punjab, and is currently based in Bengaluru, India.',
  },
  {
    question: 'What services does Ayub Alam provide?',
    answer:
      'He provides end-to-end full-stack software services from requirement to deployment and support: Custom Software & SaaS Development, CRM & ERP Solutions, On-Demand App Development (delivery, booking, fleet dispatch), Website Development, Full-Stack / Frontend / Backend & API Engineering, Mobile App Development (Flutter & React Native), Requirements / UI/UX & System Architecture, Testing / QA & Modernization, Cloud Hosting / Domains / DevOps & App Store Deployment, Technical SEO & GEO/AEO, IT Consulting / Automation / AI Integration, and Ongoing Maintenance & Technical Support.',
  },
  {
    question: 'Does Ayub Alam handle projects end-to-end from requirements to deployment and support?',
    answer:
      'Yes. Every engagement follows a clear 6-stage lifecycle: (1) Requirement discovery and scoping, (2) UI/UX design and system architecture, (3) Full-stack web, mobile, or desktop development with weekly demos, (4) Automated testing, QA, and performance tuning, (5) Domain, DNS, SSL, cloud hosting, CI/CD, and Play Store / App Store deployment, and (6) Ongoing monitoring, maintenance, bug fixes, and support.',
  },
  {
    question: 'Does Ayub Alam develop custom software and CRM/ERP systems?',
    answer:
      'Yes. He architects and ships custom business software, multi-tenant SaaS platforms, CRM pipelines, booking and billing systems, school ERP/LMS portals, and offline-first desktop POS and inventory engines — demonstrated in production projects including SajhaBook, StockForge, and WeAreKids.',
  },
  {
    question: 'Can Ayub Alam build on-demand delivery or booking apps?',
    answer:
      'Yes. He builds complete multi-sided on-demand ecosystems spanning customer apps, vendor portals, real-time GPS rider/driver dispatch apps, admin consoles, Socket.IO backends, and local/international payment gateways — demonstrated in Toeato (1,000+ daily orders), Ride App, and SajhaBook.',
  },
  {
    question: 'Does Ayub Alam build websites?',
    answer:
      'Yes. He designs and develops custom, mobile-first, SEO-ready business websites, corporate portals, digital newsrooms, and booking platforms using React 19, TypeScript, Vue.js, Tailwind CSS, and Cloudflare edge infrastructure — such as Pradeshik Khabar, Raut Legal Associates, DSA Infotech, and Coiffure M-va Salon.',
  },
  {
    question: 'Can Ayub Alam develop mobile applications?',
    answer:
      'Yes. He builds cross-platform Android and iOS mobile apps primarily using Flutter and Dart with clean BLoC/Riverpod architecture (plus React Native experience), offline-first caching, real-time WebSockets, and automated Play Store / App Store delivery — including Ulipsu (10,000+ active students), Toeato, and Ride App.',
  },
  {
    question: 'Does Ayub Alam provide hosting, domain setup, deployment, and post-launch support?',
    answer:
      'Yes. He handles domain/DNS/SSL configuration, business email deliverability (SPF/DKIM/DMARC), Cloudflare/Firebase/AWS/GCP/DigitalOcean/Render hosting, Docker and GitHub Actions CI/CD, Google Play & App Store publishing, and flexible post-launch maintenance, bug fixing, backups, and security updates.',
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
    question: 'Do you work with clients in Nepal and India?',
    answer:
      'Yes. Ayub Alam is based in Bengaluru, India with prior engineering experience in Birgunj, Nepal (Agram Infotech). He collaborates remotely with businesses across Nepal, India, and worldwide — supporting bilingual English/Nepali UIs, NPR/INR billing, and local payment gateways like eSewa, Khalti, Fonepay, and Stripe.',
  },
  {
    question: 'What languages do you communicate in?',
    answer:
      'Project calls, documentation, and ongoing support are available in English (Fluent), Hindi (Fluent), and Nepali (Native).',
  },
  {
    question: 'What technologies does Ayub Alam use?',
    answer:
      'His core production stack includes Flutter, Dart, React Native, React 19, Vue.js, TypeScript, JavaScript, PHP, Python, Tailwind CSS, Node.js, Express, Socket.IO/WebSockets, WebRTC, Tauri 2.0, SQLite, PostgreSQL, MySQL, MongoDB, Firebase/Firestore, Redis, Cloudflare Pages/D1/R2, Docker, AWS, GCP, Flutter Test, Jest, GitHub Actions, Fastlane, and the Google Gemini API.',
  },
  {
    question: 'How can I contact Ayub Alam for a software development project?',
    answer:
      'You can reach out directly via email at alamayub85@gmail.com, call +91 7483334286, submit a project brief on https://ayubalam.com.np/contact, or connect on LinkedIn (linkedin.com/in/alamayub) and GitHub (github.com/alamayub). He speaks English (Fluent), Hindi (Fluent), and Nepali (Native).',
  },
];

export const getServiceBySlug = (slug: string): ServiceOffering | undefined =>
  SERVICE_OFFERINGS.find((s) => s.slug === slug);
