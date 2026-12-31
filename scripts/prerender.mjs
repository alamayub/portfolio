import fs from 'node:fs';
import path from 'node:path';
import { build } from 'esbuild';

const DIST_DIR = path.resolve('dist');
const BASE_URL = 'https://ayubalam.com.np';
const OG_IMAGE = `${BASE_URL}/og-image.png`;
const DATE_MODIFIED = '2026-12-31';

// Load single-source-of-truth service data straight from TypeScript via esbuild
const bundledServices = await build({
  entryPoints: [path.resolve('src/constants/services.ts')],
  bundle: true,
  format: 'esm',
  platform: 'node',
  write: false,
});
const servicesModule = await import(
  `data:text/javascript;base64,${Buffer.from(bundledServices.outputFiles[0].text).toString('base64')}`
);
const { SERVICE_OFFERINGS, DELIVERY_LIFECYCLE } = servicesModule;

const esc = (s) =>
  String(s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');

const SHARED_NAV = `
  <header class="fixed top-0 left-0 right-0 z-50 h-16 px-5 sm:px-8 border-b border-transparent bg-white/80 dark:bg-[#09090B]/80">
    <div class="max-w-6xl mx-auto h-full flex items-center justify-between gap-4">
      <a href="/" class="font-display text-lg font-bold tracking-tight text-zinc-900 dark:text-zinc-50">AYUB<span class="text-indigo-600 dark:text-indigo-400">.</span></a>
      <nav aria-label="Primary Navigation" class="hidden md:flex items-center gap-6 text-[13px] font-medium text-zinc-600 dark:text-zinc-400">
        <a href="/services">Services</a>
        <a href="/projects">Projects</a>
        <a href="/experience">Experience</a>
        <a href="/about">About</a>
        <a href="/skills">Skills</a>
        <a href="/education">Education</a>
        <a href="/contact">Contact</a>
      </nav>
    </div>
  </header>
`;

const SHARED_FOOTER = `
  <footer class="py-10 px-5 sm:px-8 border-t border-zinc-200 dark:border-zinc-800">
    <div class="max-w-6xl mx-auto flex flex-col gap-3 text-xs text-zinc-600 dark:text-zinc-400">
      <div class="flex flex-col sm:flex-row justify-between gap-4">
        <p>&copy; 2026 Ayub Alam &middot; Senior Full-Stack Software Engineer &middot; Bengaluru, India</p>
        <p>
          <a href="/">Home</a> &middot;
          <a href="/services">Services</a> &middot;
          <a href="/projects">Projects</a> &middot;
          <a href="/experience">Experience</a> &middot;
          <a href="/about">About</a> &middot;
          <a href="/skills">Skills</a> &middot;
          <a href="/education">Education</a> &middot;
          <a href="/contact">Contact</a>
        </p>
      </div>
      <p>
        ${SERVICE_OFFERINGS.map((s) => `<a href="/services/${esc(s.slug)}">${esc(s.shortTitle)}</a>`).join(' &middot; ')}
      </p>
    </div>
  </footer>
`;

const wrapPage = (mainContent) =>
  `<div class="bg-white dark:bg-[#09090B] text-zinc-900 dark:text-zinc-100 font-sans min-h-screen flex flex-col">${SHARED_NAV}<main class="flex-1 pt-16"><div class="max-w-6xl mx-auto px-5 sm:px-8 py-12 sm:py-16">${mainContent}</div></main>${SHARED_FOOTER}</div>`;

const PERSON_REF = { '@id': `${BASE_URL}/#person` };

const breadcrumb = (label, routePath) => ({
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: `${BASE_URL}/` },
    { '@type': 'ListItem', position: 2, name: label, item: `${BASE_URL}${routePath}` },
  ],
});

const personEntity = {
  '@type': 'Person',
  '@id': `${BASE_URL}/#person`,
  name: 'Ayub Alam',
  alternateName: 'alamayub',
  jobTitle: 'Senior Full-Stack Software Engineer',
  url: `${BASE_URL}/`,
  email: 'mailto:alamayub85@gmail.com',
  telephone: '+91-7483334286',
  image: OG_IMAGE,
  award: [
    'Extra Mile Award — Kidvento Education (2024)',
    'Highflyer of the Month — Kidvento Education (2024)',
    'Best Newcomer of the Year — Kidvento Education (2023)',
  ],
  worksFor: {
    '@type': 'Organization',
    name: 'Independent (Freelance & Mentorship)',
  },
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Bengaluru',
    addressRegion: 'Karnataka',
    addressCountry: 'IN',
  },
  knowsLanguage: ['English', 'Hindi', 'Nepali'],
  alumniOf: [
    { '@type': 'EducationalOrganization', name: 'Lovely Professional University, Punjab' },
    { '@type': 'EducationalOrganization', name: 'National Infotech College, Birgunj, Parsa' },
    {
      '@type': 'EducationalOrganization',
      name: 'Shree Mangal Higher Secondary School, Bhisawa, Parsa, Nepal',
    },
  ],
  sameAs: [
    `${BASE_URL}/`,
    'https://ayub.pages.dev/',
    'https://github.com/alamayub/',
    'https://linkedin.com/in/alamayub/',
    'https://x.com/alamayub85',
    'https://instagram.com/imayubalam',
  ],
  knowsAbout: [
    'Custom Software Development',
    'Website Development',
    'Full-Stack Development',
    'Mobile App Development',
    'Flutter',
    'React 19',
    'Tauri',
    'Node.js',
    'TypeScript',
    'JavaScript',
    'SQLite',
    'Firebase',
    'WebSockets',
    'Technical SEO',
    'Cloud Infrastructure',
    'Artificial Intelligence',
    'Distributed Systems',
  ],
  description:
    'Senior Full-Stack Software Engineer with 5+ years of experience building custom software, websites, mobile apps, and offline-first desktop systems for clients in Nepal and India.',
};

const AREA_SERVED = [
  { '@type': 'City', name: 'Birgunj' },
  { '@type': 'AdministrativeArea', name: 'Parsa' },
  { '@type': 'AdministrativeArea', name: 'Madhesh Pradesh' },
  { '@type': 'AdministrativeArea', name: 'Bara' },
  { '@type': 'City', name: 'Janakpur' },
  { '@type': 'City', name: 'Kathmandu' },
  { '@type': 'City', name: 'Pokhara' },
  { '@type': 'Country', name: 'Nepal' },
  { '@type': 'City', name: 'Bengaluru' },
  { '@type': 'AdministrativeArea', name: 'Karnataka' },
  { '@type': 'Country', name: 'India' },
];

const WEBSITE_REF = { '@id': `${BASE_URL}/#website` };

const personStub = {
  '@type': 'Person',
  '@id': `${BASE_URL}/#person`,
  name: 'Ayub Alam',
  jobTitle: 'Senior Full-Stack Software Engineer',
  url: `${BASE_URL}/`,
  sameAs: [
    `${BASE_URL}/`,
    'https://ayub.pages.dev/',
    'https://github.com/alamayub/',
    'https://linkedin.com/in/alamayub/',
    'https://x.com/alamayub85',
  ],
};

const websiteStub = {
  '@type': 'WebSite',
  '@id': `${BASE_URL}/#website`,
  url: `${BASE_URL}/`,
  sameAs: 'https://ayub.pages.dev/',
  name: 'Ayub Alam',
  alternateName: ['Ayub Alam Portfolio', 'ayubalam.com.np'],
  inLanguage: 'en',
  publisher: PERSON_REF,
};

const professionalServiceEntity = {
  '@type': 'ProfessionalService',
  '@id': `${BASE_URL}/#service`,
  name: 'Ayub Alam — Software Engineering & IT Services',
  url: `${BASE_URL}/services`,
  provider: PERSON_REF,
  email: 'mailto:alamayub85@gmail.com',
  availableLanguage: ['English', 'Hindi', 'Nepali'],
  areaServed: AREA_SERVED,
};

const projects = [
  {
    title: 'Toeato',
    category: 'Professional',
    live: 'https://toeato.com/',
    desc: 'Multi-sided food delivery platform monorepo spanning customer ordering, restaurant vendor portal, and rider dispatch apps handling 1,000+ daily orders.',
  },
  {
    title: 'Pradeshik Khabar',
    category: 'Professional',
    live: 'https://pradeshikkhabar.com/',
    desc: 'Full-stack regional digital news and journalism platform featuring a dedicated editorial admin panel backed by Cloudflare D1 and R2.',
  },
  {
    title: 'Raut Legal Associates',
    category: 'Professional',
    live: 'https://rautlegalassociates.com/',
    desc: 'Full-stack legal practice and advocate consultation platform in Kathmandu, Nepal with bilingual service discovery and appointment scheduling.',
  },
  {
    title: 'DSA Infotech',
    category: 'Professional',
    live: 'https://dsainfotech.com/',
    desc: 'Software engineering, SaaS, mobile app, and IT solutions platform for DSA Infotech in Birgunj, Madhesh Province, Nepal with 21 services, structured quotations, technical SEO, and AI search discoverability.',
  },
  {
    title: 'SajhaBook',
    category: 'Professional',
    live: 'https://sajhabook.pages.dev/',
    desc: 'Multi-tenant booking, operations, and financial management SaaS for clinics, dental practices, salons, spas, and service studios in Nepal.',
  },
  {
    title: 'PSC Nepal',
    category: 'Professional',
    live: 'https://pscnepal.pages.dev/',
    desc: 'Lok Sewa Aayog (Public Service Commission) examination preparation workspace with official syllabi, timed OMR simulations, and PDF flipbooks.',
  },
  {
    title: 'Nepal MCQ',
    category: 'Professional',
    live: 'https://nepalmcq.pages.dev/',
    desc: 'NEB Grade 11 & 12 exam preparation platform with computer-based tests, KaTeX math rendering, and real-time national leaderboards.',
  },
  {
    title: 'StockForge',
    category: 'Professional',
    live: 'https://stockforge.pages.dev/',
    desc: 'Offline-first cross-platform desktop inventory management and POS system built with Tauri, React, TypeScript, and SQLite.',
  },
  {
    title: 'Ulipsu Learning App',
    category: 'Professional',
    live: 'https://ulipsu.com/',
    desc: 'Gamified EdTech platform serving 10,000+ active students with multi-tenant classroom sync and offline learning.',
  },
  {
    title: 'LinkWise AI',
    category: 'Personal',
    live: 'https://linkwiseai.pages.dev/',
    desc: 'AI intelligence extraction engine for websites using LLM-powered context parsing and multi-turn conversational chat.',
  },
  {
    title: 'Coiffure M-va Salon',
    category: 'Professional',
    live: 'https://coiffuremeva.pages.dev/',
    desc: 'Salon management, stylist scheduling, and customer booking platform with AI consultation workflows.',
  },
  {
    title: 'Pulkiss',
    category: 'Personal',
    live: 'https://pulkiss-app.onrender.com/',
    desc: 'Real-time synchronized video watch party platform with WebRTC video rooms, group chat, and moderation.',
  },
  {
    title: 'AI Code Reviewer',
    category: 'Personal',
    live: '',
    desc: 'Automated code intelligence and pull request review tool powered by Gemini with Monaco Editor integration.',
  },
  {
    title: 'Ride App',
    category: 'Professional',
    live: '',
    desc: 'High-concurrency on-demand ride-hailing platform with OTP-gated lifecycles, Redis geospatial dispatch, and KYC.',
  },
  {
    title: 'WeAreKids',
    category: 'Professional',
    live: 'https://wearekids.in/',
    desc: 'School management ERP and LMS with role-based portals for admins, teachers, students, and parents.',
  },
  {
    title: 'Nepal Health Sewa',
    category: 'Professional',
    live: 'https://nepalhealthsewa.netlify.app/',
    desc: 'Emergency health service directory, verified blood donor registry, and medical campaign platform.',
  },
  {
    title: 'FourCoders',
    category: 'Personal',
    live: 'https://fourcoders.netlify.app/',
    desc: 'Client-side developer productivity portal with JSON formatting, regex testing, and encoding utilities.',
  },
];

const routes = [
  {
    outFile: 'index.html',
    routePath: '/',
    type: 'profile',
    title: 'Full-Stack Software Engineer — Nepal & India | Ayub Alam',
    description:
      'Full-Stack Engineer building custom software, business websites, Flutter apps, and SEO-ready web systems for Birgunj, Nepal, and Bengaluru, India.',
    keywords:
      'Ayub Alam, Full-Stack Software Engineer, Custom Software Development Nepal, Software Developer Birgunj, Website Development Birgunj, Mobile App Developer Nepal, Flutter Developer Bengaluru, React 19, Tauri, Node.js, SEO Services Birgunj, IT Services Madhesh Pradesh',
    jsonLd: {
      '@context': 'https://schema.org',
      '@graph': [
        personEntity,
        professionalServiceEntity,
        {
          '@type': 'WebSite',
          '@id': `${BASE_URL}/#website`,
          url: `${BASE_URL}/`,
          sameAs: 'https://ayub.pages.dev/',
          name: 'Ayub Alam',
          alternateName: ['Ayub Alam Portfolio', 'ayubalam.com.np'],
          inLanguage: 'en',
          description:
            'Official engineering portfolio and software services website of Ayub Alam.',
          publisher: PERSON_REF,
        },
        {
          '@type': 'ProfilePage',
          '@id': `${BASE_URL}/#profilepage`,
          url: `${BASE_URL}/`,
          name: 'Full-Stack Software Engineer — Nepal & India | Ayub Alam',
          dateModified: DATE_MODIFIED,
          inLanguage: 'en',
          isPartOf: WEBSITE_REF,
          primaryImageOfPage: {
            '@type': 'ImageObject',
            url: OG_IMAGE,
            width: 1200,
            height: 630,
          },
          mainEntity: PERSON_REF,
        },
      ],
    },
    bodyHtml: wrapPage(`
      <section class="mb-12">
        <p class="text-xs font-medium text-zinc-600 dark:text-zinc-400 mb-3">Ayub Alam &middot; Senior Full-Stack Software Engineer &middot; Bengaluru, India</p>
        <h1 class="font-display text-4xl sm:text-5xl font-semibold tracking-tight mb-4">Engineering resilient software across mobile, desktop, and web.</h1>
        <p class="text-base text-zinc-600 dark:text-zinc-300 max-w-2xl leading-relaxed mb-6">Senior Full-Stack Engineer with 5+ years architecting custom software, business websites, Flutter mobile apps, Tauri desktop systems, and Node.js APIs. Currently working as an independent freelancer and mentor serving Nepal and India.</p>
        <p class="text-sm"><a href="/services">Explore Services</a> &middot; <a href="/projects">View Selected Work (17)</a> &middot; <a href="/experience">Experience</a> &middot; <a href="/contact">Contact</a></p>
      </section>
      <section class="mb-10">
        <h2 class="font-display text-2xl font-semibold mb-4">Featured Systems &amp; Production Applications</h2>
        <ul class="space-y-3 text-sm text-zinc-600 dark:text-zinc-400">
          ${projects
            .slice(0, 6)
            .map(
              (p) =>
                `<li><strong class="text-zinc-900 dark:text-zinc-100">${esc(p.title)}</strong> (${esc(p.category)}) &mdash; ${esc(p.desc)}${
                  p.live ? ` <a href="${esc(p.live)}">Visit ${esc(p.title)}</a>` : ''
                }</li>`
            )
            .join('')}
        </ul>
      </section>
      <section class="mb-10 pt-8 border-t border-zinc-200 dark:border-zinc-800">
        <h2 class="font-display text-2xl font-semibold mb-4">Recent Leadership &amp; Engineering Roles</h2>
        <ul class="space-y-2 text-sm text-zinc-600 dark:text-zinc-400">
          <li><strong class="text-zinc-900 dark:text-zinc-100">Freelancer &amp; Mentor</strong> &mdash; Independent (Mar 2026 - Present)</li>
          <li><strong class="text-zinc-900 dark:text-zinc-100">Senior Mobile App Developer</strong> &mdash; Collective Artists Network India (Jan 2026 - Feb 2026)</li>
          <li><strong class="text-zinc-900 dark:text-zinc-100">Senior Software Engineer</strong> &mdash; Kidvento Education (Jun 2024 - Dec 2025)</li>
        </ul>
      </section>
      <section class="mb-10 pt-8 border-t border-zinc-200 dark:border-zinc-800">
        <h2 class="font-display text-2xl font-semibold mb-4">Technologies I Use</h2>
        <p class="text-sm text-zinc-600 dark:text-zinc-400">Dart, TypeScript, JavaScript, Python, PHP, SQL, HTML5, CSS3, Flutter, React Native, Tauri 2.0, React 19, Vue.js, Tailwind CSS, Node.js, Express.js, Socket.IO, Redis, PostgreSQL, SQLite, MongoDB, Firebase Firestore, Docker, AWS, GCP, Cloudflare Pages, GitHub Actions, Fastlane, Cursor AI, and Google AI Studio. <a href="/skills">View full stack</a>.</p>
      </section>
      <section class="pt-8 border-t border-zinc-200 dark:border-zinc-800">
        <h2 class="font-display text-2xl font-semibold mb-4">Software, apps on demand, CRM, hosting &amp; support</h2>
        <ul class="space-y-3 text-sm text-zinc-600 dark:text-zinc-400 mb-5">
          ${SERVICE_OFFERINGS.map(
            (s) =>
              `<li><a href="/services/${esc(s.slug)}" class="font-semibold text-zinc-900 dark:text-zinc-100">${esc(s.name)}</a> &mdash; ${esc(s.summary)}</li>`
          ).join('')}
        </ul>
      </section>
    `),
  },
  {
    outFile: 'services.html',
    routePath: '/services',
    type: 'website',
    title: 'Software, Apps, CRM, Hosting & Support | Ayub Alam',
    description:
      'End-to-end full-stack services from requirements to support: custom software, CRM/ERP, on-demand apps, websites, cloud hosting, SEO, and maintenance.',
    keywords:
      'Software Development Services, Custom Software Development Nepal, On-Demand App Development, CRM and ERP Development, Website Development Birgunj, Mobile App Developer Nepal, Cloud Hosting and Deployment, Website and App Maintenance Support, Full Stack Developer Bengaluru, Technical SEO Services Birgunj, IT Services Madhesh Pradesh, Business Automation Nepal',
    jsonLd: {
      '@context': 'https://schema.org',
      '@graph': [
        personStub,
        websiteStub,
        {
          '@type': 'CollectionPage',
          '@id': `${BASE_URL}/services#webpage`,
          url: `${BASE_URL}/services`,
          name: 'Software, Apps, CRM, Hosting & Support | Ayub Alam',
          dateModified: DATE_MODIFIED,
          inLanguage: 'en',
          isPartOf: WEBSITE_REF,
          mainEntity: { '@id': `${BASE_URL}/#service` },
        },
        {
          ...professionalServiceEntity,
          description:
            'End-to-end full-stack software development from requirement discovery and UI/UX through development, QA testing, cloud hosting, deployment, and ongoing support — serving clients across Nepal and India.',
          hasOfferCatalog: {
            '@type': 'OfferCatalog',
            name: 'Full-Stack Software & IT Services',
            itemListElement: SERVICE_OFFERINGS.map((s) => ({
              '@type': 'Offer',
              itemOffered: {
                '@type': 'Service',
                name: s.name,
                serviceType: s.serviceType,
                url: `${BASE_URL}/services/${s.slug}`,
                description: s.summary,
              },
            })),
          },
        },
        breadcrumb('Services', '/services'),
      ],
    },
    bodyHtml: wrapPage(`
      <h1 class="font-display text-3xl sm:text-4xl font-semibold tracking-tight mb-3">Software engineering &amp; IT solutions</h1>
      <p class="text-sm sm:text-base text-zinc-600 dark:text-zinc-400 mb-8 max-w-2xl">From requirements and UI/UX through full-stack development, QA testing, cloud hosting, app store deployment, and ongoing maintenance and support.</p>
      <section class="mb-10 border-y border-zinc-200 dark:border-zinc-800 py-6">
        <h2 class="font-display text-lg font-semibold mb-4">How every project ships &mdash; Requirement to Support</h2>
        <ol class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 text-sm text-zinc-600 dark:text-zinc-400">
          ${DELIVERY_LIFECYCLE.map(
            (st) =>
              `<li><strong class="text-zinc-900 dark:text-zinc-100">${esc(st.step)} ${esc(st.title)}</strong> &mdash; ${esc(st.desc)}</li>`
          ).join('')}
        </ol>
      </section>
      <div class="space-y-6 mb-10">
        ${SERVICE_OFFERINGS.map(
          (s) =>
            `<article><h2 class="font-display text-xl font-semibold text-zinc-900 dark:text-zinc-50"><a href="/services/${esc(s.slug)}">${esc(s.name)}</a></h2><p class="text-xs text-zinc-600 dark:text-zinc-400 mb-1">${esc(s.kicker)}</p><p class="text-sm text-zinc-600 dark:text-zinc-400">${esc(s.summary)}</p><p class="text-xs font-mono text-zinc-600 dark:text-zinc-400 mt-1">${esc(s.techStack.slice(0, 6).join(' · '))}</p></article>`
        ).join('')}
      </div>
    `),
  },
  ...SERVICE_OFFERINGS.map((service) => ({
    outFile: `services/${service.slug}.html`,
    routePath: `/services/${service.slug}`,
    type: 'website',
    title: `${service.seoTitle} | Ayub Alam`,
    description: service.metaDescription,
    keywords: service.keywords.join(', '),
    jsonLd: {
      '@context': 'https://schema.org',
      '@graph': [
        personStub,
        websiteStub,
        {
          '@type': 'WebPage',
          '@id': `${BASE_URL}/services/${service.slug}#webpage`,
          url: `${BASE_URL}/services/${service.slug}`,
          name: `${service.seoTitle} | Ayub Alam`,
          dateModified: DATE_MODIFIED,
          inLanguage: 'en',
          isPartOf: WEBSITE_REF,
          mainEntity: { '@id': `${BASE_URL}/services/${service.slug}#service` },
        },
        {
          '@type': 'Service',
          '@id': `${BASE_URL}/services/${service.slug}#service`,
          name: service.name,
          serviceType: service.serviceType,
          category: service.kicker,
          url: `${BASE_URL}/services/${service.slug}`,
          description: service.metaDescription,
          provider: PERSON_REF,
          mainEntityOfPage: { '@id': `${BASE_URL}/services/${service.slug}#webpage` },
          availableChannel: {
            '@type': 'ServiceChannel',
            serviceUrl: `${BASE_URL}/contact`,
            availableLanguage: ['English', 'Hindi', 'Nepali'],
          },
          serviceOutput: service.deliverables.slice(0, 4),
          areaServed: [
            { '@type': 'City', name: 'Birgunj' },
            { '@type': 'AdministrativeArea', name: 'Parsa' },
            { '@type': 'AdministrativeArea', name: 'Madhesh Pradesh' },
            { '@type': 'Country', name: 'Nepal' },
            { '@type': 'City', name: 'Bengaluru' },
            { '@type': 'Country', name: 'India' },
          ],
        },
        {
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: `${BASE_URL}/` },
            { '@type': 'ListItem', position: 2, name: 'Services', item: `${BASE_URL}/services` },
            {
              '@type': 'ListItem',
              position: 3,
              name: service.shortTitle,
              item: `${BASE_URL}/services/${service.slug}`,
            },
          ],
        },
      ],
    },
    bodyHtml: wrapPage(`
      <nav aria-label="Breadcrumb" class="text-xs text-zinc-600 dark:text-zinc-400 mb-5"><a href="/">Home</a> / <a href="/services">Services</a> / <span>${esc(service.shortTitle)}</span></nav>
      <p class="font-mono text-xs text-indigo-600 dark:text-indigo-400 mb-2">${esc(service.kicker)}</p>
      <h1 class="font-display text-3xl sm:text-4xl font-semibold tracking-tight mb-4">${esc(service.name)}</h1>
      <p class="text-base text-zinc-600 dark:text-zinc-300 max-w-2xl leading-relaxed mb-8">${esc(service.summary)}</p>
      <section class="mb-8 space-y-3 text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed max-w-3xl">
        <h2 class="font-display text-xl font-semibold text-zinc-900 dark:text-zinc-50">Overview &amp; engineering approach</h2>
        ${service.overview.map((p) => `<p>${esc(p)}</p>`).join('')}
      </section>
      <section class="mb-8">
        <h2 class="font-display text-xl font-semibold mb-3">Problems solved</h2>
        <ul class="space-y-2 text-sm text-zinc-600 dark:text-zinc-400">${service.problemsSolved.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>
      </section>
      <section class="mb-8">
        <h2 class="font-display text-xl font-semibold mb-3">Key deliverables</h2>
        <ul class="space-y-2 text-sm text-zinc-600 dark:text-zinc-400">${service.deliverables.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>
      </section>
      <section class="mb-8">
        <h2 class="font-display text-xl font-semibold mb-2">Core technology stack</h2>
        <p class="text-sm font-mono text-zinc-600 dark:text-zinc-400">${esc(service.techStack.join(' · '))}</p>
      </section>
      <section class="mb-8">
        <h2 class="font-display text-xl font-semibold mb-2">Ideal for</h2>
        <ul class="space-y-2 text-sm text-zinc-600 dark:text-zinc-400">${service.idealFor.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>
      </section>
      <p class="mt-8 text-sm"><a href="/contact">Discuss this service</a> &middot; <a href="/projects">View portfolio</a> &middot; <a href="/services">All services</a></p>
    `),
  })),
  {
    outFile: 'projects.html',
    routePath: '/projects',
    type: 'website',
    title: 'Featured Projects & Software Architecture | Ayub Alam',
    description:
      'Explore 17 production systems by Ayub Alam, including Toeato, Pradeshik Khabar, Raut Legal Associates, DSA Infotech, SajhaBook, and StockForge POS.',
    keywords:
      'Toeato, Pradeshik Khabar, Raut Legal Associates, DSA Infotech, SajhaBook, PSC Nepal, Nepal MCQ, StockForge, Ulipsu, LinkWise AI, Ayub Alam Projects',
    jsonLd: {
      '@context': 'https://schema.org',
      '@graph': [
        personStub,
        websiteStub,
        {
          '@type': 'CollectionPage',
          '@id': `${BASE_URL}/projects#webpage`,
          url: `${BASE_URL}/projects`,
          name: 'Featured Projects & Software Architecture | Ayub Alam',
          dateModified: DATE_MODIFIED,
          inLanguage: 'en',
          isPartOf: WEBSITE_REF,
          mainEntity: { '@id': `${BASE_URL}/projects#list` },
        },
        {
          '@type': 'ItemList',
          '@id': `${BASE_URL}/projects#list`,
          name: 'Featured Software Engineering Projects by Ayub Alam',
          numberOfItems: projects.length,
          itemListElement: projects.map((p, idx) => ({
            '@type': 'ListItem',
            position: idx + 1,
            item: {
              '@type': 'SoftwareApplication',
              name: p.title,
              operatingSystem: 'Web, Android, iOS, Desktop',
              applicationCategory:
                p.category === 'Professional' ? 'BusinessApplication' : 'EducationalApplication',
              ...(p.live ? { url: p.live } : {}),
              description: p.desc,
              author: PERSON_REF,
            },
          })),
        },
        breadcrumb('Projects', '/projects'),
      ],
    },
    bodyHtml: wrapPage(`
      <h1 class="font-display text-3xl sm:text-4xl font-semibold tracking-tight mb-3">Projects</h1>
      <p class="text-sm sm:text-base text-zinc-600 dark:text-zinc-400 mb-8 max-w-2xl">Production web platforms, offline-first desktop engines, mobile ecosystems, and developer tooling built by Ayub Alam.</p>
      <div class="space-y-6">
        ${projects
          .map(
            (p) =>
              `<article><h2 class="font-display text-lg font-semibold text-zinc-900 dark:text-zinc-50">${esc(p.title)}</h2><p class="text-xs text-zinc-600 dark:text-zinc-400 mb-1">${esc(p.category)}</p><p class="text-sm text-zinc-600 dark:text-zinc-400">${esc(p.desc)}${
                p.live ? ` <a href="${esc(p.live)}">Visit ${esc(p.title)}</a>` : ''
              }</p></article>`
          )
          .join('')}
      </div>
    `),
  },
  {
    outFile: 'experience.html',
    routePath: '/experience',
    type: 'website',
    title: 'Professional Experience & Leadership | Ayub Alam',
    description:
      '5+ years of full-stack software engineering, freelancing, and mentorship across Collective Artists Network, Kidvento Education, and Agram Infotech.',
    keywords:
      'Ayub Alam Experience, Freelance Software Engineer, Technical Mentor, Senior Mobile App Developer, Collective Artists Network, Kidvento Education, Agram Infotech',
    jsonLd: {
      '@context': 'https://schema.org',
      '@graph': [
        personStub,
        websiteStub,
        {
          '@type': 'ProfilePage',
          '@id': `${BASE_URL}/experience#webpage`,
          url: `${BASE_URL}/experience`,
          name: 'Professional Experience & Leadership | Ayub Alam',
          dateModified: DATE_MODIFIED,
          inLanguage: 'en',
          isPartOf: WEBSITE_REF,
          mainEntity: PERSON_REF,
        },
        {
          '@type': 'ItemList',
          name: 'Ayub Alam — Professional Experience & Engineering Roles',
          numberOfItems: 5,
          itemListElement: [
            {
              '@type': 'ListItem',
              position: 1,
              item: {
                '@type': 'EmployeeRole',
                roleName: 'Freelancer & Mentor',
                memberOf: { '@type': 'Organization', name: 'Independent', location: 'Bengaluru, India / Remote' },
              },
            },
            {
              '@type': 'ListItem',
              position: 2,
              item: {
                '@type': 'EmployeeRole',
                roleName: 'Senior Mobile App Developer',
                memberOf: { '@type': 'Organization', name: 'Collective Artists Network India', location: 'Bengaluru, India' },
              },
            },
            {
              '@type': 'ListItem',
              position: 3,
              item: {
                '@type': 'EmployeeRole',
                roleName: 'Senior Software Engineer',
                memberOf: { '@type': 'Organization', name: 'Kidvento Education', location: 'Bengaluru, India' },
              },
            },
            {
              '@type': 'ListItem',
              position: 4,
              item: {
                '@type': 'EmployeeRole',
                roleName: 'Mobile Developer (Flutter)',
                memberOf: { '@type': 'Organization', name: 'Kidvento Education', location: 'Bengaluru, India' },
              },
            },
            {
              '@type': 'ListItem',
              position: 5,
              item: {
                '@type': 'EmployeeRole',
                roleName: 'Associate Software Engineer',
                memberOf: { '@type': 'Organization', name: 'Agram Infotech', location: 'Birgunj, Nepal' },
              },
            },
          ],
        },
        breadcrumb('Experience', '/experience'),
      ],
    },
    bodyHtml: wrapPage(`
      <h1 class="font-display text-3xl sm:text-4xl font-semibold tracking-tight mb-3">Experience</h1>
      <p class="text-sm sm:text-base text-zinc-600 dark:text-zinc-400 mb-8 max-w-2xl">Track record of architecting scalable systems, leading engineering teams, freelancing, mentoring developers, and shipping production software.</p>
      <div class="space-y-6 text-sm text-zinc-600 dark:text-zinc-400 mb-10">
        <article><h2 class="font-display text-xl font-semibold text-zinc-900 dark:text-zinc-50">Freelancer &amp; Mentor &mdash; Independent</h2><p>Mar 2026 - Present &middot; Bengaluru, India / Remote (Nepal &amp; India)</p><p>Architecting end-to-end web, mobile, and desktop products including SajhaBook, Raut Legal Associates, Pradeshik Khabar, PSC Nepal, and Nepal MCQ while mentoring developers on clean architecture and production delivery.</p></article>
        <article><h2 class="font-display text-xl font-semibold text-zinc-900 dark:text-zinc-50">Senior Mobile App Developer &mdash; Collective Artists Network India Pvt. Ltd.</h2><p>Jan 2026 - Feb 2026 &middot; Bengaluru, India</p><p>Managed cross-platform Flutter apps integrating REST APIs, WebSockets, Firebase RTDB, and media-streaming SDKs, maintaining a 99%+ crash-free rate on Google Play and Apple App Store.</p></article>
        <article><h2 class="font-display text-xl font-semibold text-zinc-900 dark:text-zinc-50">Senior Software Engineer &mdash; Kidvento Education and Research Pvt. Ltd.</h2><p>Jun 2024 - Dec 2025 &middot; Bengaluru, India</p><p>Led a distributed team of 5+ engineers across 10+ products; built Node.js/Express microservices on GCP supporting 5,000+ DAU with sub-200ms APIs; cut deployment time by 64% (4h to under 45m) and production incidents by 40%; built reusable Flutter + React.js component library accelerating features by 30%.</p></article>
        <article><h2 class="font-display text-xl font-semibold text-zinc-900 dark:text-zinc-50">Mobile Application Developer (Flutter) &mdash; Kidvento Education and Research Pvt. Ltd.</h2><p>Oct 2022 - Jun 2024 &middot; Bengaluru, India</p><p>Delivered 8+ production apps; scaled Ulipsu Learning App to 10,000+ students (+30% DAU engagement, -40% widget rebuilds, 75%+ unit test coverage); built real-time teacher portal supporting 500+ sessions and 200+ educators (-35% admin overhead).</p></article>
        <article><h2 class="font-display text-xl font-semibold text-zinc-900 dark:text-zinc-50">Associate Software Engineer &mdash; Agram Infotech Pvt. Ltd.</h2><p>Nov 2020 - Oct 2022 &middot; Birgunj, Nepal</p><p>Engineered full-stack web and mobile features with Flutter, React.js, Vue.js, and Node.js/Express; reduced query response time by 25% with under 2% post-release defects; integrated Stripe, eSewa, and Khalti.</p></article>
      </div>
      <section class="pt-8 border-t border-zinc-200 dark:border-zinc-800">
        <h2 class="font-display text-2xl font-semibold mb-3">Awards &amp; Recognitions</h2>
        <ul class="space-y-2 text-sm text-zinc-600 dark:text-zinc-400">
          <li><strong class="text-zinc-900 dark:text-zinc-100">Extra Mile Award</strong> &mdash; Kidvento Education (2024)</li>
          <li><strong class="text-zinc-900 dark:text-zinc-100">Highflyer of the Month</strong> &mdash; Kidvento Education (2024)</li>
          <li><strong class="text-zinc-900 dark:text-zinc-100">Best Newcomer of the Year</strong> &mdash; Kidvento Education (2023)</li>
        </ul>
      </section>
    `),
  },
  {
    outFile: 'about.html',
    routePath: '/about',
    type: 'website',
    title: 'About Me & Engineering Principles | Ayub Alam',
    description:
      "Learn about Ayub Alam's engineering principles, 5+ years building distributed systems, team leadership impact, and open-source GitHub work.",
    keywords:
      'Ayub Alam About, Software Engineering Principles, Clean Architecture, Distributed Systems Design, Engineering Leadership, GitHub Activity Ayub Alam',
    jsonLd: {
      '@context': 'https://schema.org',
      '@graph': [
        personEntity,
        websiteStub,
        {
          '@type': 'AboutPage',
          '@id': `${BASE_URL}/about#webpage`,
          name: 'About Ayub Alam — Engineering Philosophy & Leadership',
          url: `${BASE_URL}/about`,
          dateModified: DATE_MODIFIED,
          inLanguage: 'en',
          isPartOf: WEBSITE_REF,
          primaryImageOfPage: {
            '@type': 'ImageObject',
            url: OG_IMAGE,
            width: 1200,
            height: 630,
          },
          mainEntity: PERSON_REF,
        },
        breadcrumb('About', '/about'),
      ],
    },
    bodyHtml: wrapPage(`
      <h1 class="font-display text-3xl sm:text-4xl font-semibold tracking-tight mb-3">About Me</h1>
      <p class="text-sm sm:text-base text-zinc-600 dark:text-zinc-400 mb-6 max-w-2xl">Senior Full-Stack Software Engineer based in Bengaluru, India with 5+ years shipping scalable mobile, desktop, and web applications. Bridging high-level distributed systems architecture with resilient client applications.</p>
      <section class="mb-8">
        <h2 class="font-display text-2xl font-semibold mb-3">Engineering Principles</h2>
        <ul class="space-y-2 text-sm text-zinc-600 dark:text-zinc-400">
          <li><strong class="text-zinc-900 dark:text-zinc-100">Pragmatic Architecture:</strong> Favor clear, maintainable abstractions tailored to real constraints.</li>
          <li><strong class="text-zinc-900 dark:text-zinc-100">Zero-Latency Mindset:</strong> Engineer responsive client rendering and low-latency APIs.</li>
          <li><strong class="text-zinc-900 dark:text-zinc-100">Resilience by Default:</strong> Offline-first sync, clean error recovery, and strict type safety.</li>
          <li><strong class="text-zinc-900 dark:text-zinc-100">Velocity Through Rigor:</strong> Automated CI/CD, linting, and code reviews that speed up safe delivery.</li>
        </ul>
      </section>
      <section class="mb-8">
        <h2 class="font-display text-2xl font-semibold mb-3">Core Focus Areas</h2>
        <ul class="space-y-1 text-sm text-zinc-600 dark:text-zinc-400">
          <li>Clean &amp; Domain-Driven Architecture</li>
          <li>Offline-First Distributed Sync</li>
          <li>Cross-Platform Systems (Flutter &amp; Tauri)</li>
          <li>High-Concurrency Real-Time WebSockets</li>
          <li>AI Agent Orchestration &amp; LLM Workflows</li>
          <li>Performance Profiling &amp; Latency Optimization</li>
        </ul>
      </section>
      <section>
        <h2 class="font-display text-2xl font-semibold mb-3">Languages</h2>
        <p class="text-sm text-zinc-600 dark:text-zinc-400">English (Fluent) &middot; Hindi (Fluent) &middot; Nepali (Native)</p>
      </section>
    `),
  },
  {
    outFile: 'skills.html',
    routePath: '/skills',
    type: 'website',
    title: 'Skills & Tech Stack — Flutter, React & Node | Ayub Alam',
    description:
      "Explore Ayub Alam's engineering stack across Flutter, React 19, Tauri, Node.js, TypeScript, SQLite, PostgreSQL, Docker, and AI developer workflows.",
    keywords:
      'Flutter Developer Skills, React 19 Engineer, Tauri Architecture, Node.js Backend, TypeScript, WebSockets, SQLite Drift, PostgreSQL, Cloudflare Pages, AI Developer Tools, Cursor AI IDE, Google AI Studio, GitHub Copilot',
    jsonLd: {
      '@context': 'https://schema.org',
      '@graph': [
        personStub,
        websiteStub,
        {
          '@type': 'CollectionPage',
          '@id': `${BASE_URL}/skills#webpage`,
          url: `${BASE_URL}/skills`,
          name: 'Skills & Tech Stack — Flutter, React & Node | Ayub Alam',
          dateModified: DATE_MODIFIED,
          inLanguage: 'en',
          isPartOf: WEBSITE_REF,
          mainEntity: { '@id': `${BASE_URL}/skills#list` },
        },
        {
          '@type': 'ItemList',
          '@id': `${BASE_URL}/skills#list`,
          name: 'Ayub Alam — Technical Stack & Engineering Competencies',
          numberOfItems: 8,
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'AI Developer Tools (Cursor AI, Claude, Google AI Studio, GitHub Copilot, Antigravity, Bolt.new, Gemini API)' },
            { '@type': 'ListItem', position: 2, name: 'Languages (Dart, TypeScript, JavaScript ES6+, Python, PHP, SQL, HTML5, CSS3)' },
            { '@type': 'ListItem', position: 3, name: 'Mobile & Desktop (Flutter, React Native, Tauri 2.0, Riverpod, Provider, BLoC, SQLite / Drift)' },
            { '@type': 'ListItem', position: 4, name: 'Frontend (React 19, Vue.js 2 & 3, Tailwind CSS, Vuetify, Redux Toolkit, Vuex, Vite)' },
            { '@type': 'ListItem', position: 5, name: 'Backend & Real-Time (Node.js, Express.js, REST APIs, WebSockets / Socket.IO, Firebase Cloud Functions, Firebase RTDB, Redis)' },
            { '@type': 'ListItem', position: 6, name: 'Databases & Cloud (PostgreSQL, SQLite, MongoDB, Firestore, Docker, AWS, GCP)' },
            { '@type': 'ListItem', position: 7, name: 'Testing & Quality (Flutter Test, Jest, Unit Testing, Integration Testing, Code Reviews)' },
            { '@type': 'ListItem', position: 8, name: 'DevOps, Releases & Practices (GitHub Actions, Fastlane, Cloudflare Pages, Firebase Hosting, Play Store, App Store, TestFlight, App Signing, Agile, System Design)' },
          ],
        },
        breadcrumb('Skills & Stack', '/skills'),
      ],
    },
    bodyHtml: wrapPage(`
      <h1 class="font-display text-3xl sm:text-4xl font-semibold tracking-tight mb-3">Skills &amp; Stack</h1>
      <p class="text-sm sm:text-base text-zinc-600 dark:text-zinc-400 mb-8 max-w-2xl">Core computer science foundations, production frameworks, testing, store release workflows, and AI-augmented developer tooling.</p>
      <div class="space-y-6 text-sm text-zinc-600 dark:text-zinc-400">
        <section><h2 class="font-display text-lg font-semibold text-zinc-900 dark:text-zinc-50 mb-1">AI Developer Tools &amp; Agents</h2><p>Cursor AI, Claude 3.7, Google AI Studio, GitHub Copilot, Antigravity Agent, Bolt.new, Gemini API</p></section>
        <section><h2 class="font-display text-lg font-semibold text-zinc-900 dark:text-zinc-50 mb-1">Languages</h2><p>Dart, TypeScript, JavaScript (ES6+), Python, PHP, SQL, HTML5, CSS3</p></section>
        <section><h2 class="font-display text-lg font-semibold text-zinc-900 dark:text-zinc-50 mb-1">Mobile &amp; Desktop</h2><p>Flutter, React Native, Tauri 2.0, Riverpod, Provider, BLoC Architecture, SQLite / Drift, Adaptive Layouts</p></section>
        <section><h2 class="font-display text-lg font-semibold text-zinc-900 dark:text-zinc-50 mb-1">Frontend Engineering</h2><p>React 19, Vue.js (2 &amp; 3), Tailwind CSS, Vuetify, Redux Toolkit, Vuex, Framer Motion, Vite</p></section>
        <section><h2 class="font-display text-lg font-semibold text-zinc-900 dark:text-zinc-50 mb-1">Backend &amp; Real-Time</h2><p>Node.js, Express.js, REST APIs, Socket.IO, WebSockets, Firebase Cloud Functions, Firebase RTDB, Redis Caching</p></section>
        <section><h2 class="font-display text-lg font-semibold text-zinc-900 dark:text-zinc-50 mb-1">Cloud &amp; Databases</h2><p>PostgreSQL, MySQL, SQLite, MongoDB, Cloudflare D1/R2, Firebase Firestore, AWS, GCP, Docker</p></section>
        <section><h2 class="font-display text-lg font-semibold text-zinc-900 dark:text-zinc-50 mb-1">Testing &amp; Quality</h2><p>Flutter Test, Jest, Unit Testing, Integration Testing, Code Reviews</p></section>
        <section><h2 class="font-display text-lg font-semibold text-zinc-900 dark:text-zinc-50 mb-1">DevOps, Releases &amp; Practices</h2><p>GitHub Actions CI/CD, Fastlane, Cloudflare Pages, Firebase Hosting, Render, DigitalOcean, Play Store, App Store, TestFlight, App Signing, Provisioning Profiles, Agile &amp; System Design</p></section>
      </div>
    `),
  },
  {
    outFile: 'education.html',
    routePath: '/education',
    type: 'website',
    title: 'Education, Degrees & Certifications | Ayub Alam',
    description:
      'B.Tech CS (LPU), +2 Computer Science (National Infotech), SLC (Nepal), and certifications from Google Cloud, freeCodeCamp, Simplilearn, and The App Brewery.',
    keywords:
      'Ayub Alam Education, Lovely Professional University, National Infotech College Birgunj, Shree Mangal Higher Secondary School Bhisawa, B.Tech Computer Science, freeCodeCamp, Simplilearn, The App Brewery',
    jsonLd: {
      '@context': 'https://schema.org',
      '@graph': [
        personStub,
        websiteStub,
        {
          '@type': 'WebPage',
          '@id': `${BASE_URL}/education#webpage`,
          url: `${BASE_URL}/education`,
          name: 'Education, Degrees & Certifications | Ayub Alam',
          dateModified: DATE_MODIFIED,
          inLanguage: 'en',
          isPartOf: WEBSITE_REF,
          mainEntity: { '@id': `${BASE_URL}/education#list` },
        },
        {
          '@type': 'ItemList',
          '@id': `${BASE_URL}/education#list`,
          name: 'Ayub Alam — Education & Certifications',
          numberOfItems: 6,
          itemListElement: [
            { '@type': 'ListItem', position: 1, item: { '@type': 'EducationalOccupationalCredential', name: 'Bachelor of Technology (B.Tech) in Computer Science and Engineering', recognizedBy: { '@type': 'EducationalOrganization', name: 'Lovely Professional University' } } },
            { '@type': 'ListItem', position: 2, item: { '@type': 'EducationalOccupationalCredential', name: 'Higher Secondary (+2 / 12th) in Computer Science', recognizedBy: { '@type': 'EducationalOrganization', name: 'National Infotech College, Birgunj, Parsa' } } },
            { '@type': 'ListItem', position: 3, item: { '@type': 'EducationalOccupationalCredential', name: 'School Leaving Certificate (SLC)', recognizedBy: { '@type': 'EducationalOrganization', name: 'Shree Mangal Higher Secondary School, Bhisawa, Parsa, Nepal' } } },
            { '@type': 'ListItem', position: 4, item: { '@type': 'EducationalOccupationalCredential', name: 'Full Stack Web Development', dateCreated: '2021', recognizedBy: { '@type': 'Organization', name: 'freeCodeCamp' } } },
            { '@type': 'ListItem', position: 5, item: { '@type': 'EducationalOccupationalCredential', name: 'ReactJS Certification', dateCreated: '2020', recognizedBy: { '@type': 'Organization', name: 'Simplilearn' } } },
            { '@type': 'ListItem', position: 6, item: { '@type': 'EducationalOccupationalCredential', name: 'Introduction to Flutter', dateCreated: '2020', recognizedBy: { '@type': 'Organization', name: 'The App Brewery' } } },
          ],
        },
        breadcrumb('Education', '/education'),
      ],
    },
    bodyHtml: wrapPage(`
      <h1 class="font-display text-3xl sm:text-4xl font-semibold tracking-tight mb-3">Education</h1>
      <p class="text-sm sm:text-base text-zinc-600 dark:text-zinc-400 mb-6 max-w-2xl">Formal computer science foundations paired with verified certifications and ongoing research in distributed systems.</p>
      <div class="space-y-4 text-sm text-zinc-600 dark:text-zinc-400 mb-8">
        <article><h2 class="font-display text-xl font-semibold text-zinc-900 dark:text-zinc-50">Bachelor of Technology (B.Tech) &mdash; Computer Science and Engineering</h2><p>Lovely Professional University, Punjab (2016 - 2020)</p></article>
        <article><h2 class="font-display text-lg font-semibold text-zinc-900 dark:text-zinc-50">Higher Secondary (+2 / 12th) &mdash; Computer Science</h2><p>National Infotech College, Birgunj, Parsa (2014 - 2016)</p></article>
        <article><h2 class="font-display text-lg font-semibold text-zinc-900 dark:text-zinc-50">School Leaving Certificate (SLC)</h2><p>Shree Mangal Higher Secondary School, Bhisawa, Parsa, Nepal (2003 - 2013)</p></article>
      </div>
      <h2 class="font-display text-2xl font-semibold mb-3">Certifications</h2>
      <ul class="space-y-2 text-sm text-zinc-600 dark:text-zinc-400 mb-8">
        <li>Google Cloud Platform Fundamentals</li>
        <li>Advanced Flutter &amp; Dart Architecture</li>
        <li>Generative AI &amp; LLM Systems Specialization</li>
        <li>Full-Stack Web Development Professional</li>
        <li>Full Stack Web Development &mdash; freeCodeCamp (2021)</li>
        <li>ReactJS Certification &mdash; Simplilearn (2020)</li>
        <li>Introduction to Flutter &mdash; The App Brewery (2020)</li>
      </ul>
      <h2 class="font-display text-2xl font-semibold mb-3">Languages</h2>
      <ul class="space-y-1 text-sm text-zinc-600 dark:text-zinc-400">
        <li>English (Fluent)</li>
        <li>Hindi (Fluent)</li>
        <li>Nepali (Native)</li>
      </ul>
    `),
  },
  {
    outFile: 'contact.html',
    routePath: '/contact',
    type: 'website',
    title: 'Contact & Software Consulting — Nepal & India | Ayub Alam',
    description:
      'Hire Ayub Alam for custom software, website development, Flutter apps, SEO, and IT consulting across Birgunj, Parsa, Nepal, and Bengaluru, India.',
    keywords:
      'Contact Ayub Alam, Hire Software Developer Nepal, Hire Web Developer Birgunj, Custom Software Development Nepal, Flutter Consultant Bengaluru, SEO Services Birgunj, Freelance Full-Stack Developer India',
    jsonLd: {
      '@context': 'https://schema.org',
      '@graph': [
        websiteStub,
        {
          '@type': 'ContactPage',
          '@id': `${BASE_URL}/contact#webpage`,
          name: 'Contact Ayub Alam — Software Engineering & IT Consulting',
          url: `${BASE_URL}/contact`,
          dateModified: DATE_MODIFIED,
          inLanguage: 'en',
          isPartOf: WEBSITE_REF,
          mainEntity: PERSON_REF,
        },
        {
          '@type': 'Person',
          '@id': `${BASE_URL}/#person`,
          name: 'Ayub Alam',
          jobTitle: 'Senior Full-Stack Software Engineer',
          url: `${BASE_URL}/`,
          email: 'mailto:alamayub85@gmail.com',
          telephone: '+91-7483334286',
          address: {
            '@type': 'PostalAddress',
            addressLocality: 'Bengaluru',
            addressRegion: 'Karnataka',
            addressCountry: 'IN',
          },
          contactPoint: {
            '@type': 'ContactPoint',
            contactType: 'engineering consulting',
            email: 'alamayub85@gmail.com',
            telephone: '+91-7483334286',
            availableLanguage: ['English', 'Hindi', 'Nepali'],
            areaServed: ['NP', 'IN'],
          },
        },
        breadcrumb('Contact', '/contact'),
      ],
    },
    bodyHtml: wrapPage(`
      <h1 class="font-display text-3xl sm:text-4xl font-semibold tracking-tight mb-3">Contact Ayub Alam</h1>
      <p class="text-sm sm:text-base text-zinc-600 dark:text-zinc-400 mb-8 max-w-2xl">Available for freelance engineering, architecture reviews, technical mentorship, and full-stack product builds across mobile, desktop, and web.</p>
      <section class="mb-8">
        <h2 class="font-display text-xl font-semibold mb-3">Direct Contact</h2>
        <ul class="space-y-2 text-sm text-zinc-600 dark:text-zinc-400">
          <li>Email: <a href="mailto:alamayub85@gmail.com">alamayub85@gmail.com</a></li>
          <li>Phone: <a href="tel:+917483334286">+91 7483334286</a></li>
          <li>Languages: English (Fluent), Hindi (Fluent), Nepali (Native)</li>
        </ul>
      </section>
      <section class="mb-8">
        <h2 class="font-display text-xl font-semibold mb-3">Profiles</h2>
        <ul class="space-y-2 text-sm text-zinc-600 dark:text-zinc-400">
          <li>GitHub: <a href="https://github.com/alamayub/">github.com/alamayub</a></li>
          <li>LinkedIn: <a href="https://linkedin.com/in/alamayub/">linkedin.com/in/alamayub</a></li>
          <li>X (Twitter): <a href="https://x.com/alamayub85">x.com/alamayub85</a></li>
        </ul>
      </section>
      <section>
        <h2 class="font-display text-xl font-semibold mb-3">Availability</h2>
        <p class="text-sm text-zinc-600 dark:text-zinc-400">Available for remote collaboration worldwide on custom software, websites, Flutter mobile apps, cloud deployment, and ongoing technical support.</p>
      </section>
    `),
  },
  {
    outFile: 'admin.html',
    routePath: '/admin',
    type: 'website',
    noIndex: true,
    title: 'Admin Portal | Ayub Alam',
    description: 'Private administration portal for Ayub Alam portfolio.',
    keywords: '',
    jsonLd: null,
    bodyHtml: wrapPage(
      `<h1 class="font-display text-2xl font-semibold mb-2">Admin Portal</h1><p class="text-sm text-zinc-600 dark:text-zinc-400">Sign in required.</p>`
    ),
  },
];

const template = fs.readFileSync(path.join(DIST_DIR, 'index.html'), 'utf8');

function replaceOrInsertHeadMeta(html, route) {
  const canonicalUrl = `${BASE_URL}${route.routePath}`;
  const robotsValue = route.noIndex
    ? 'noindex, nofollow'
    : 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1';

  let out = html
    .replace(/<title>[\s\S]*?<\/title>/i, `<title>${esc(route.title)}</title>`)
    .replace(
      /<meta\s+name="description"\s+content="[^"]*"\s*\/>/i,
      `<meta name="description" content="${esc(route.description)}" />`
    )
    .replace(
      /<meta\s+name="keywords"\s+content="[^"]*"\s*\/>/i,
      route.keywords ? `<meta name="keywords" content="${esc(route.keywords)}" />` : ''
    )
    .replace(
      /<meta\s+name="robots"\s+content="[^"]*"\s*\/>/i,
      `<meta name="robots" content="${robotsValue}" />`
    )
    .replace(
      /<meta\s+name="googlebot"\s+content="[^"]*"\s*\/>/i,
      `<meta name="googlebot" content="${robotsValue}" />`
    )
    .replace(
      /<meta\s+name="bingbot"\s+content="[^"]*"\s*\/>/i,
      `<meta name="bingbot" content="${robotsValue}" />`
    )
    .replace(
      /<meta\s+property="og:type"\s+content="[^"]*"\s*\/>/i,
      `<meta property="og:type" content="${route.type}" />`
    )
    .replace(
      /<meta\s+property="og:url"\s+content="[^"]*"\s*\/>/i,
      `<meta property="og:url" content="${canonicalUrl}" />`
    )
    .replace(
      /<meta\s+property="og:title"\s+content="[^"]*"\s*\/>/i,
      `<meta property="og:title" content="${esc(route.title)}" />`
    )
    .replace(
      /<meta\s+property="og:description"\s+content="[^"]*"\s*\/>/i,
      `<meta property="og:description" content="${esc(route.description)}" />`
    )
    .replace(
      /<meta\s+name="twitter:url"\s+content="[^"]*"\s*\/>/i,
      `<meta name="twitter:url" content="${canonicalUrl}" />`
    )
    .replace(
      /<meta\s+name="twitter:title"\s+content="[^"]*"\s*\/>/i,
      `<meta name="twitter:title" content="${esc(route.title)}" />`
    )
    .replace(
      /<meta\s+name="twitter:description"\s+content="[^"]*"\s*\/>/i,
      `<meta name="twitter:description" content="${esc(route.description)}" />`
    );

  if (route.noIndex) {
    out = out
      .replace(/<link\s+rel="canonical"\s+href="[^"]*"\s*\/>\s*/i, '')
      .replace(/<link\s+rel="alternate"\s+hreflang="en"\s+href="[^"]*"\s*\/>\s*/i, '')
      .replace(/<link\s+rel="alternate"\s+hreflang="x-default"\s+href="[^"]*"\s*\/>\s*/i, '')
      .replace(/<meta\s+name="geo\.region"\s+content="[^"]*"\s*\/>\s*/i, '')
      .replace(/<meta\s+name="geo\.placename"\s+content="[^"]*"\s*\/>\s*/i, '')
      .replace(/<script\s+type="application\/ld\+json">[\s\S]*?<\/script>\s*/i, '');
  } else {
    out = out
      .replace(
        /<link\s+rel="canonical"\s+href="[^"]*"\s*\/>/i,
        `<link rel="canonical" href="${canonicalUrl}" />`
      )
      .replace(
        /<link\s+rel="alternate"\s+hreflang="en"\s+href="[^"]*"\s*\/>/i,
        `<link rel="alternate" hreflang="en" href="${canonicalUrl}" />`
      )
      .replace(
        /<link\s+rel="alternate"\s+hreflang="x-default"\s+href="[^"]*"\s*\/>/i,
        `<link rel="alternate" hreflang="x-default" href="${canonicalUrl}" />`
      )
      .replace(
        /<script\s+type="application\/ld\+json">[\s\S]*?<\/script>/i,
        `<script type="application/ld+json">${JSON.stringify(route.jsonLd)}</script>`
      );
  }

  const imageAlt = `${route.title.replace(/\s*\|\s*Ayub Alam$/, '')} — Ayub Alam`;
  out = out
    .replace(
      /<meta\s+property="og:image:alt"\s+content="[^"]*"\s*\/>/i,
      `<meta property="og:image:alt" content="${esc(imageAlt)}" />`
    )
    .replace(
      /<meta\s+name="twitter:image:alt"\s+content="[^"]*"\s*\/>/i,
      `<meta name="twitter:image:alt" content="${esc(imageAlt)}" />`
    );

  if (route.type !== 'profile') {
    out = out
      .replace(/<meta\s+property="profile:first_name"\s+content="[^"]*"\s*\/>\s*/i, '')
      .replace(/<meta\s+property="profile:last_name"\s+content="[^"]*"\s*\/>\s*/i, '')
      .replace(/<meta\s+property="profile:username"\s+content="[^"]*"\s*\/>\s*/i, '');
  }

  out = out
    .replace(/<div id="root"><\/div>/i, `<div id="root">${route.bodyHtml}</div>`)
    .replace(/\s*<noscript>\s*<main[\s\S]*?<\/main>\s*<\/noscript>/i, '');

  return out;
}

for (const route of routes) {
  const html = replaceOrInsertHeadMeta(template, route);
  const outPath = path.join(DIST_DIR, route.outFile);
  fs.mkdirSync(path.dirname(outPath), { recursive: true });
  fs.writeFileSync(outPath, html, 'utf8');
  console.log(`prerendered ${route.outFile} -> ${BASE_URL}${route.routePath}`);
}

// Keep sitemap.xml 100% synced with prerendered public routes
const priorityFor = (p) => {
  if (p === '/') return { changefreq: 'weekly', priority: '1.0', image: true };
  if (p === '/services') return { changefreq: 'weekly', priority: '0.95', image: true };
  if (p === '/projects') return { changefreq: 'weekly', priority: '0.9', image: true };
  if (p.startsWith('/services/')) return { changefreq: 'monthly', priority: '0.9', image: false };
  if (p === '/contact') return { changefreq: 'monthly', priority: '0.85', image: false };
  return { changefreq: 'monthly', priority: '0.8', image: false };
};

const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${routes
  .filter((r) => !r.noIndex)
  .map((r) => {
    const meta = priorityFor(r.routePath);
    const imgBlock = meta.image
      ? `\n    <image:image>\n      <image:loc>${OG_IMAGE}</image:loc>\n      <image:title>${esc(r.title)}</image:title>\n    </image:image>`
      : '';
    return `  <url>\n    <loc>${BASE_URL}${r.routePath}</loc>\n    <lastmod>${DATE_MODIFIED}</lastmod>\n    <changefreq>${meta.changefreq}</changefreq>\n    <priority>${meta.priority}</priority>${imgBlock}\n  </url>`;
  })
  .join('\n')}
</urlset>
`;

fs.writeFileSync(path.join(DIST_DIR, 'sitemap.xml'), sitemapXml, 'utf8');
console.log('generated dist/sitemap.xml');
