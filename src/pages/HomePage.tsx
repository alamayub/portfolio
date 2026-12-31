import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Hero } from '../components/Hero';
import { Testimonials } from '../components/Testimonials';
import { Section } from '../components/ui';
import { ProjectPreview } from '../components/ProjectPreview';
import { TechMarquee } from '../components/TechMarquee';
import {
  PROJECTS,
  ABOUT_ME,
  PERSONAL_INFO,
  EXPERIENCE,
} from '../constants/portfolio';
import { ArrowRight, ArrowUpRight, Mail } from 'lucide-react';
import { SEO } from '../components/SEO';
import { ServiceIcon } from '../components/ServiceIcon';
import {
  SERVICE_OFFERINGS,
  DELIVERY_LIFECYCLE,
} from '../constants/services';

export function HomePage() {
  const featuredProjects = PROJECTS.slice(0, 4);
  const [activeProjectIndex, setActiveProjectIndex] = useState(0);
  const activeProject = featuredProjects[activeProjectIndex] || featuredProjects[0];
  const recentRoles = EXPERIENCE.slice(0, 3);

  return (
    <div>
      <SEO
        title="Full-Stack Software Engineer — Nepal & India"
        type="profile"
        description="Full-Stack Engineer building custom software, business websites, Flutter apps, and SEO-ready web systems for Birgunj, Nepal, and Bengaluru, India."
        keywords={[
          'Ayub Alam',
          'Full-Stack Software Engineer',
          'Custom Software Development Nepal',
          'Software Developer Birgunj',
          'Website Development Birgunj',
          'Mobile App Developer Nepal',
          'Flutter Developer Bengaluru',
          'React 19',
          'Tauri',
          'Node.js',
          'SEO Services Birgunj',
          'IT Services Madhesh Pradesh',
        ]}
        structuredData={{
          '@context': 'https://schema.org',
          '@graph': [
            {
              '@type': 'WebSite',
              '@id': 'https://ayubalam.com.np/#website',
              url: 'https://ayubalam.com.np/',
              sameAs: 'https://ayub.pages.dev/',
              name: 'Ayub Alam',
              alternateName: ['Ayub Alam Portfolio', 'ayubalam.com.np'],
              inLanguage: 'en',
              description:
                'Official engineering portfolio and software services website of Ayub Alam.',
              publisher: { '@id': 'https://ayubalam.com.np/#person' },
            },
            {
              '@type': 'ProfilePage',
              '@id': 'https://ayubalam.com.np/#profilepage',
              name: 'Ayub Alam | Senior Full-Stack Software Engineer',
              dateModified: '2026-12-31',
              url: 'https://ayubalam.com.np/',
              inLanguage: 'en',
              isPartOf: { '@id': 'https://ayubalam.com.np/#website' },
              primaryImageOfPage: {
                '@type': 'ImageObject',
                url: 'https://ayubalam.com.np/og-image.png',
                width: 1200,
                height: 630,
              },
              mainEntity: { '@id': 'https://ayubalam.com.np/#person' },
            },
            {
              '@type': 'Person',
              '@id': 'https://ayubalam.com.np/#person',
              name: 'Ayub Alam',
              alternateName: 'alamayub',
              jobTitle: 'Senior Full-Stack Software Engineer',
              url: 'https://ayubalam.com.np/',
              email: 'mailto:alamayub85@gmail.com',
              telephone: '+91-7483334286',
              image: 'https://ayubalam.com.np/og-image.png',
              award: [
                'Extra Mile Award — Kidvento Education (2024)',
                'Highflyer of the Month — Kidvento Education (2024)',
                'Best Newcomer of the Year — Kidvento Education (2023)',
              ],
              worksFor: {
                '@type': 'Organization',
                name: 'Independent (Freelance & Mentorship)',
              },
              sameAs: [
                'https://ayubalam.com.np/',
                'https://ayub.pages.dev/',
                'https://github.com/alamayub/',
                'https://linkedin.com/in/alamayub/',
                'https://x.com/alamayub85',
                'https://instagram.com/imayubalam',
              ],
              address: {
                '@type': 'PostalAddress',
                addressLocality: 'Bengaluru',
                addressRegion: 'Karnataka',
                addressCountry: 'IN',
              },
              alumniOf: [
                {
                  '@type': 'EducationalOrganization',
                  name: 'Lovely Professional University',
                },
                {
                  '@type': 'EducationalOrganization',
                  name: 'National Infotech College, Birgunj, Parsa',
                },
                {
                  '@type': 'EducationalOrganization',
                  name: 'Shree Mangal Higher Secondary School, Bhisawa, Parsa, Nepal',
                },
              ],
              knowsLanguage: ['English', 'Hindi', 'Nepali'],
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
                'SQLite',
                'Technical SEO',
                'Distributed Systems',
                'WebSockets',
              ],
            },
            {
              '@type': 'ProfessionalService',
              '@id': 'https://ayubalam.com.np/#service',
              name: 'Ayub Alam — Software Engineering & IT Services',
              url: 'https://ayubalam.com.np/services',
              provider: { '@id': 'https://ayubalam.com.np/#person' },
              email: 'mailto:alamayub85@gmail.com',
              availableLanguage: ['English', 'Hindi', 'Nepali'],
              areaServed: [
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
              ],
            },
          ],
        }}
      />

      {/* Minimal Editorial Hero */}
      <Hero />

      {/* Flush Metrics Band */}
      <div className="px-5 sm:px-8">
        <div className="max-w-6xl mx-auto border-y border-zinc-200 dark:border-zinc-800 grid grid-cols-2 md:grid-cols-4 divide-y md:divide-y-0 md:divide-x divide-zinc-200 dark:divide-zinc-800">
          {PERSONAL_INFO.stats.map((stat, idx) => (
            <div key={idx} className="py-6 sm:py-7 px-2 md:px-6 first:md:pl-0 last:md:pr-0">
              <p className="font-mono text-2xl sm:text-3xl font-semibold tabular-nums text-zinc-900 dark:text-zinc-50 tracking-tight">
                {stat.value}
              </p>
              <p className="text-xs text-zinc-600 dark:text-zinc-400 mt-1">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Selected Work (Compact Interactive Index + Live Preview) */}
      <Section id="featured-projects" className="py-12 sm:py-16">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-7 sm:mb-8">
          <div>
            <p className="text-xs font-medium text-zinc-600 dark:text-zinc-400 mb-1.5">
              Selected Work
            </p>
            <h2
              className="font-display text-2xl sm:text-3xl font-semibold tracking-[-0.025em] text-zinc-900 dark:text-zinc-50"
              style={{ textWrap: 'balance' }}
            >
              Featured systems &amp; production applications
            </h2>
          </div>
          <Link
            to="/projects"
            className="group inline-flex items-center gap-1.5 text-sm font-medium text-indigo-600 dark:text-indigo-400 hover:text-indigo-700 dark:hover:text-indigo-300 transition-colors shrink-0 self-start sm:self-auto whitespace-nowrap"
          >
            <span>All {PROJECTS.length} projects</span>
            <ArrowRight
              size={14}
              aria-hidden="true"
              className="group-hover:translate-x-0.5 transition-transform"
            />
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start lg:items-center">
          {/* Left: Ultra-Compact 4-Row Project Index */}
          <div className="lg:col-span-7 border-t border-b border-zinc-200 dark:border-zinc-800 divide-y divide-zinc-200 dark:divide-zinc-800">
            {featuredProjects.map((project, idx) => {
              const isActive = idx === activeProjectIndex;
              const hasLive = Boolean(project.live && project.live !== '#');
              return (
                <article
                  key={project.id}
                  onMouseEnter={() => setActiveProjectIndex(idx)}
                  onFocus={() => setActiveProjectIndex(idx)}
                  className={`group relative transition-colors duration-150 ${
                    isActive
                      ? 'lg:bg-zinc-50/90 lg:dark:bg-zinc-900/50'
                      : 'hover:bg-zinc-50/60 dark:hover:bg-zinc-900/30'
                  }`}
                >
                  <div className="flex items-start sm:items-center gap-3.5 sm:gap-4 py-3.5 sm:py-4 px-2 sm:px-3">
                    {/* Mobile/Tablet Compact Thumbnail */}
                    <Link
                      to={`/projects?project=${project.id}`}
                      aria-label={`View ${project.title} case study`}
                      className="lg:hidden relative w-20 sm:w-28 shrink-0 aspect-[16/10] rounded-md overflow-hidden border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 mt-0.5 sm:mt-0"
                    >
                      <ProjectPreview
                        project={project}
                        imgClassName="group-hover:scale-[1.03] transition-transform duration-200"
                      />
                    </Link>

                    {/* Editorial Index Number */}
                    <span
                      className={`hidden sm:inline-block font-mono text-xs tabular-nums w-6 shrink-0 transition-colors ${
                        isActive
                          ? 'text-indigo-600 dark:text-indigo-400 font-medium'
                          : 'text-zinc-500 dark:text-zinc-400'
                      }`}
                    >
                      {String(idx + 1).padStart(2, '0')}
                    </span>

                    {/* Project Meta */}
                    <div className="min-w-0 flex-1">
                      <div className="flex items-baseline justify-between gap-2">
                        <Link
                          to={`/projects?project=${project.id}`}
                          className={`font-display text-base sm:text-[17px] font-semibold tracking-tight transition-colors truncate focus-visible:outline-none focus-visible:underline ${
                            isActive
                              ? 'lg:text-indigo-600 lg:dark:text-indigo-400 text-zinc-900 dark:text-zinc-50'
                              : 'text-zinc-900 dark:text-zinc-50 group-hover:text-indigo-600 dark:group-hover:text-indigo-400'
                          }`}
                        >
                          {project.title}
                        </Link>
                        <div className="flex items-center gap-2.5 shrink-0">
                          {hasLive && (
                            <a
                              href={project.live}
                              target="_blank"
                              rel="noreferrer"
                              aria-label={`Visit ${project.title} live website`}
                              className="inline-flex items-center gap-0.5 text-xs font-medium text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors whitespace-nowrap"
                            >
                              <span className="hidden sm:inline">Live</span>
                              <ArrowUpRight size={13} aria-hidden="true" />
                            </a>
                          )}
                          <Link
                            to={`/projects?project=${project.id}`}
                            aria-label={`Open ${project.title} case study`}
                            className={`inline-flex items-center transition-all duration-150 ${
                              isActive
                                ? 'text-indigo-600 dark:text-indigo-400 translate-x-0.5'
                                : 'text-zinc-500 dark:text-zinc-400 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 group-hover:translate-x-0.5'
                            }`}
                          >
                            <ArrowRight size={14} aria-hidden="true" />
                          </Link>
                        </div>
                      </div>

                      <p className="text-xs sm:text-[13px] text-zinc-600 dark:text-zinc-400 line-clamp-1 mt-0.5 leading-snug">
                        {project.description}
                      </p>

                      <p className="text-[11px] font-mono text-zinc-600 dark:text-zinc-400 mt-1 truncate">
                        {project.category}
                        <span aria-hidden="true" className="mx-1.5 text-zinc-300 dark:text-zinc-700">
                          ·
                        </span>
                        {project.tech.slice(0, 3).join(' · ')}
                        {project.tech.length > 3 ? ` +${project.tech.length - 3}` : ''}
                      </p>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>

          {/* Right: Desktop Single Live Preview Panel */}
          <div className="hidden lg:block lg:col-span-5">
            <Link
              to={`/projects?project=${activeProject.id}`}
              aria-label={`View ${activeProject.title} case study`}
              className="group block relative aspect-[16/10] rounded-lg overflow-hidden border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900"
            >
              <ProjectPreview
                key={activeProject.id}
                project={activeProject}
                imgClassName="group-hover:scale-[1.02] transition-transform duration-200"
              />
            </Link>

            <div className="mt-3 flex items-baseline justify-between gap-4 text-xs">
              <div className="min-w-0">
                <p className="font-display text-sm font-semibold text-zinc-900 dark:text-zinc-50 truncate">
                  {activeProject.title}
                </p>
                <p className="text-zinc-600 dark:text-zinc-400 truncate mt-0.5">
                  {activeProject.category} · {activeProject.tech.slice(0, 4).join(', ')}
                </p>
              </div>
              <div className="flex items-center gap-3 shrink-0">
                {activeProject.live && activeProject.live !== '#' && (
                  <a
                    href={activeProject.live}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-0.5 font-medium text-zinc-700 dark:text-zinc-300 hover:text-zinc-900 dark:hover:text-zinc-50 transition-colors whitespace-nowrap"
                  >
                    <span>Visit site</span>
                    <ArrowUpRight size={12} aria-hidden="true" />
                  </a>
                )}
                <Link
                  to={`/projects?project=${activeProject.id}`}
                  className="inline-flex items-center gap-1 font-medium text-indigo-600 dark:text-indigo-400 hover:text-indigo-700 dark:hover:text-indigo-300 transition-colors whitespace-nowrap"
                >
                  <span>Details</span>
                  <ArrowRight size={12} aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </Section>

      {/* Experience Snapshot (Industry-Standard Hairline Rows) */}
      <Section id="experience-preview" className="border-t border-zinc-200 dark:border-zinc-800">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <p className="text-xs font-medium text-zinc-600 dark:text-zinc-400 mb-2">
              Experience
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-semibold tracking-[-0.025em] text-zinc-900 dark:text-zinc-50">
              Recent leadership & engineering roles
            </h2>
          </div>
          <Link
            to="/experience"
            className="group inline-flex items-center gap-1.5 text-sm font-medium text-indigo-600 dark:text-indigo-400 hover:text-indigo-700 dark:hover:text-indigo-300 transition-colors shrink-0"
          >
            <span>Full timeline</span>
            <ArrowRight
              size={14}
              aria-hidden="true"
              className="group-hover:translate-x-0.5 transition-transform"
            />
          </Link>
        </div>

        <div className="divide-y divide-zinc-200 dark:divide-zinc-800 border-t border-b border-zinc-200 dark:border-zinc-800">
          {recentRoles.map((exp, idx) => (
            <div
              key={idx}
              className="py-6 sm:py-7 grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-8"
            >
              <div className="md:col-span-4">
                <p className="font-mono text-xs tabular-nums text-zinc-600 dark:text-zinc-400">
                  {exp.period}
                </p>
                <p className="text-sm font-medium text-zinc-800 dark:text-zinc-200 mt-0.5">
                  {exp.company}
                </p>
              </div>
              <div className="md:col-span-8">
                <h3 className="font-display text-base sm:text-lg font-semibold text-zinc-900 dark:text-zinc-50 mb-1.5">
                  {exp.role}
                </h3>
                <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed mb-2.5">
                  {exp.desc}
                </p>
                {exp.tech && (
                  <p className="text-xs font-mono text-zinc-600 dark:text-zinc-400">
                    {exp.tech.slice(0, 5).join(' · ')}
                  </p>
                )}
              </div>
            </div>
          ))}
        </div>
      </Section>

      {/* About / At a Glance */}
      <Section id="overview" className="border-t border-zinc-200 dark:border-zinc-800">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
          <div className="lg:col-span-5">
            <p className="text-xs font-medium text-zinc-600 dark:text-zinc-400 mb-2">
              Overview
            </p>
            <h2
              className="font-display text-2xl sm:text-3xl font-semibold tracking-[-0.025em] text-zinc-900 dark:text-zinc-50 leading-tight mb-4"
              style={{ textWrap: 'balance' }}
            >
              Bridging rigorous architecture with fluid product craft.
            </h2>
            <Link
              to="/about"
              className="group inline-flex items-center gap-1.5 text-sm font-medium text-indigo-600 dark:text-indigo-400 hover:text-indigo-700 dark:hover:text-indigo-300 transition-colors"
            >
              <span>Read bio & principles</span>
              <ArrowRight
                size={14}
                aria-hidden="true"
                className="group-hover:translate-x-0.5 transition-transform"
              />
            </Link>
          </div>

          <div className="lg:col-span-7 space-y-6">
            <p className="text-sm sm:text-base text-zinc-600 dark:text-zinc-400 leading-relaxed">
              {ABOUT_ME.content.split('\n\n')[0]}
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-4 pt-5 border-t border-zinc-200 dark:border-zinc-800">
              {ABOUT_ME.principles.map((p, idx) => (
                <div key={idx}>
                  <p className="text-xs font-mono text-zinc-600 dark:text-zinc-400 mb-1">
                    0{idx + 1}
                  </p>
                  <h3 className="font-display text-sm font-semibold text-zinc-900 dark:text-zinc-100 mb-1">
                    {p.title}
                  </h3>
                  <p className="text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed">
                    {p.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Section>

      {/* Technical Stack (Dual-Row Marquee) */}
      <TechMarquee />

      {/* Services & Service Areas (Compact Hairline Grid + Lifecycle Strip) */}
      <Section id="services-preview" className="border-t border-zinc-200 dark:border-zinc-800 py-14 sm:py-16">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
          <div>
            <p className="text-xs font-medium text-zinc-600 dark:text-zinc-400 mb-1.5">
              Services · Requirement to Support
            </p>
            <h2
              className="font-display text-2xl sm:text-3xl font-semibold tracking-[-0.025em] text-zinc-900 dark:text-zinc-50"
              style={{ textWrap: 'balance' }}
            >
              Software, apps on demand, CRM, hosting &amp; support
            </h2>
          </div>
          <Link
            to="/services"
            className="group inline-flex items-center gap-1.5 text-sm font-medium text-indigo-600 dark:text-indigo-400 hover:text-indigo-700 dark:hover:text-indigo-300 transition-colors shrink-0 self-start sm:self-auto whitespace-nowrap"
          >
            <span>All {SERVICE_OFFERINGS.length} services &amp; lifecycle</span>
            <ArrowRight
              size={14}
              aria-hidden="true"
              className="group-hover:translate-x-0.5 transition-transform"
            />
          </Link>
        </div>

        {/* Inline 6-Stage Delivery Lifecycle Strip */}
        <ol className="flex flex-wrap items-center gap-x-5 gap-y-2 py-3.5 mb-7 border-y border-zinc-200 dark:border-zinc-800 text-xs text-zinc-600 dark:text-zinc-400">
          {DELIVERY_LIFECYCLE.map((stage, idx) => (
            <li key={stage.step} className="inline-flex items-center gap-1.5">
              <span className="font-mono text-indigo-600 dark:text-indigo-400 tabular-nums">
                {stage.step}
              </span>
              <span className="font-medium text-zinc-800 dark:text-zinc-200">
                {stage.title}
              </span>
              {idx < DELIVERY_LIFECYCLE.length - 1 && (
                <span aria-hidden="true" className="text-zinc-300 dark:text-zinc-700 ml-3 hidden sm:inline">
                  &rarr;
                </span>
              )}
            </li>
          ))}
        </ol>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-5 mb-7">
          {SERVICE_OFFERINGS.map((service, idx) => (
            <Link
              key={service.slug}
              to={`/services/${service.slug}`}
              className="group block py-1 space-y-1 transition-colors"
            >
              <div className="flex items-center justify-between gap-2">
                <h3 className="inline-flex items-center gap-2 font-display text-[15px] font-semibold text-zinc-900 dark:text-zinc-50 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors tracking-tight min-w-0">
                  <ServiceIcon
                    slug={service.slug}
                    size={15}
                    className="text-indigo-600 dark:text-indigo-400 shrink-0"
                  />
                  <span className="truncate">{service.shortTitle}</span>
                </h3>
                <span className="font-mono text-[11px] tabular-nums text-zinc-500 dark:text-zinc-400 shrink-0">
                  {String(idx + 1).padStart(2, '0')}
                </span>
              </div>
              <p className="text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed line-clamp-2">
                {service.summary}
              </p>
            </Link>
          ))}
        </div>
      </Section>

      {/* Testimonials */}
      <Testimonials />

      {/* Minimal Closing Band */}
      <Section id="cta" className="border-t border-zinc-200 dark:border-zinc-800">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="max-w-xl">
            <p className="text-xs font-medium text-zinc-600 dark:text-zinc-400 mb-2">
              Open for collaboration
            </p>
            <h2
              className="font-display text-2xl sm:text-3xl font-semibold tracking-[-0.025em] text-zinc-900 dark:text-zinc-50 mb-2"
              style={{ textWrap: 'balance' }}
            >
              Building something ambitious? Let's talk.
            </h2>
            <p className="text-sm text-zinc-600 dark:text-zinc-400">
              Available for senior engineering roles, architecture reviews, and
              product builds across mobile, desktop, and web.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <Link
              to="/contact"
              className="px-5 py-2.5 bg-zinc-900 dark:bg-zinc-50 hover:bg-indigo-600 dark:hover:bg-indigo-500 text-white dark:text-zinc-950 dark:hover:text-white rounded-md font-medium text-sm transition-colors"
            >
              Start a conversation
            </Link>
            <a
              href={`mailto:${PERSONAL_INFO.email}`}
              className="inline-flex items-center gap-2 px-5 py-2.5 border border-zinc-200 dark:border-zinc-800 text-zinc-800 dark:text-zinc-200 hover:border-zinc-400 dark:hover:border-zinc-600 rounded-md font-medium text-sm transition-colors"
            >
              <Mail size={14} aria-hidden="true" className="text-zinc-500 dark:text-zinc-400 shrink-0" />
              <span>{PERSONAL_INFO.email}</span>
            </a>
          </div>
        </div>
      </Section>
    </div>
  );
}
