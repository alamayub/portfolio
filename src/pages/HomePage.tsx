import { Link } from 'react-router-dom';
import { Hero } from '../components/Hero';
import { Testimonials } from '../components/Testimonials';
import { Section, SectionHeader, GlassCard, Image } from '../components/ui';
import { TechBadge } from '../components/TechBadge';
import {
  PROJECTS,
  TECH_STACK,
  ABOUT_ME,
  PERSONAL_INFO,
  Skill,
} from '../constants/portfolio';
import {
  ArrowRight,
  ArrowUpRight,
  Layers,
  Briefcase,
  GraduationCap,
  CheckCircle2,
  ShieldCheck,
} from 'lucide-react';
import { SEO } from '../components/SEO';

export function HomePage() {
  const featuredProjects = PROJECTS.slice(0, 4);
  const featuredSkills = TECH_STACK;

  const siteOrigin =
    typeof window !== 'undefined' && window.location.origin
      ? window.location.origin
      : 'https://ayub.pages.dev';

  return (
    <div>
      <SEO
        title="Senior Full-Stack Software Engineer"
        description="Senior Full-Stack Engineer with 5+ years shipping scalable Flutter, React 19, Tauri, and Node.js systems across mobile, desktop, and web."
        keywords={[
          'Ayub Alam',
          'Senior Software Engineer',
          'Full-Stack Developer',
          'Flutter Developer',
          'React 19',
          'Tauri',
          'Node.js',
          'SQLite',
          'Distributed Systems',
          'Bengaluru Software Engineer',
        ]}
        structuredData={{
          '@context': 'https://schema.org',
          '@type': 'ProfilePage',
          name: 'Ayub Alam - Senior Full-Stack Software Engineer Portfolio',
          url: `${siteOrigin}/`,
          mainEntity: {
            '@type': 'Person',
            name: 'Ayub Alam',
            jobTitle: 'Senior Full-Stack Software Engineer',
            url: `${siteOrigin}/`,
            email: 'mailto:alamayub85@gmail.com',
            sameAs: [
              'https://ayub.pages.dev/',
              'https://ayubalam.com.np/',
              'https://github.com/alamayub/',
              'https://linkedin.com/in/alamayub/',
              'https://x.com/alamayub85',
              'https://instagram.com/imayubalam',
            ],
            address: {
              '@type': 'PostalAddress',
              addressLocality: 'Bengaluru',
              addressCountry: 'India',
            },
            alumniOf: {
              '@type': 'EducationalOrganization',
              name: 'Lovely Professional University',
            },
            knowsAbout: [
              'Flutter',
              'React 19',
              'Tauri',
              'Node.js',
              'TypeScript',
              'SQLite',
              'Distributed Systems',
              'WebSockets',
            ],
          },
        }}
      />

      {/* Executive Split Hero */}
      <Hero />

      {/* Impact Metrics Strip */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-10 lg:px-12 pb-6 sm:pb-8">
        <div className="grid grid-cols-2 md:grid-cols-4 bg-white dark:bg-zinc-900/80 border border-zinc-200/85 dark:border-zinc-800/85 rounded-2xl divide-y sm:divide-y-0 sm:divide-x divide-zinc-200/80 dark:divide-zinc-800/80">
          {PERSONAL_INFO.stats.map((stat, idx) => (
            <div key={idx} className="px-5 py-5 sm:py-6 text-center md:text-left">
              <p className="text-2xl sm:text-3xl font-bold font-mono tabular-nums text-zinc-900 dark:text-white tracking-tight">
                {stat.value}
              </p>
              <p className="text-xs font-medium text-zinc-500 dark:text-zinc-400 mt-1">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Overview / At a Glance */}
      <Section id="overview">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          <div className="lg:col-span-7">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-indigo-600 dark:text-indigo-400 mb-2.5">
              At a Glance
            </p>
            <h2
              className="font-display text-3xl sm:text-4xl font-bold tracking-[-0.02em] text-zinc-900 dark:text-white mb-4 leading-[1.15]"
              style={{ textWrap: 'balance' }}
            >
              Bridging rigorous architecture with{' '}
              <span className="text-indigo-600 dark:text-indigo-400">
                fluid product craft
              </span>
              .
            </h2>
            <p className="text-base text-zinc-600 dark:text-zinc-400 leading-relaxed mb-6">
              {ABOUT_ME.content.split('\n\n')[0]}
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-7">
              {ABOUT_ME.focus.slice(0, 6).map((item, idx) => (
                <div
                  key={idx}
                  className="flex items-center gap-2.5 text-sm font-medium text-zinc-700 dark:text-zinc-300"
                >
                  <CheckCircle2
                    size={16}
                    className="text-indigo-600 dark:text-indigo-400 shrink-0"
                  />
                  <span>{item}</span>
                </div>
              ))}
            </div>
            <Link
              to="/about"
              className="group inline-flex items-center gap-2 px-5 py-2.5 bg-zinc-900 dark:bg-white text-white dark:text-zinc-900 rounded-xl font-semibold text-sm hover:bg-indigo-600 dark:hover:bg-indigo-500 dark:hover:text-white transition-colors"
            >
              <span>Read Full Bio & Principles</span>
              <ArrowRight
                size={15}
                className="group-hover:translate-x-0.5 transition-transform"
              />
            </Link>
          </div>

          <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-3.5">
            {[
              {
                icon: Briefcase,
                title: '5+ Years Leadership',
                desc: 'Production software delivery & engineering squad ownership',
              },
              {
                icon: Layers,
                title: 'Multi-Platform Systems',
                desc: 'Flutter, React 19, Node.js, Tauri & embedded SQLite',
              },
              {
                icon: ShieldCheck,
                title: 'Offline-First Reliability',
                desc: 'Deterministic state, ACID local persistence & sync queues',
              },
              {
                icon: GraduationCap,
                title: 'B.Tech Computer Science',
                desc: 'Honors graduate with deep distributed systems grounding',
              },
            ].map((item, idx) => (
              <GlassCard key={idx} className="p-4 sm:p-4.5">
                <div className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-indigo-50 dark:bg-indigo-500/10 border border-indigo-100 dark:border-indigo-500/20 flex items-center justify-center text-indigo-600 dark:text-indigo-400 shrink-0">
                    <item.icon size={18} />
                  </div>
                  <div>
                    <h3 className="font-display text-base font-bold text-zinc-900 dark:text-white leading-snug">
                      {item.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-zinc-500 dark:text-zinc-400 mt-0.5">
                      {item.desc}
                    </p>
                  </div>
                </div>
              </GlassCard>
            ))}
          </div>
        </div>
      </Section>

      {/* Featured Systems & Applications */}
      <Section
        id="featured-projects"
        className="bg-zinc-100/70 dark:bg-zinc-900/35 border-y border-zinc-200/70 dark:border-zinc-800/70"
      >
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-indigo-600 dark:text-indigo-400 mb-2">
              Selected Works
            </p>
            <h2
              className="font-display text-3xl sm:text-4xl font-bold tracking-[-0.02em] text-zinc-900 dark:text-white"
              style={{ textWrap: 'balance' }}
            >
              Featured Systems & Applications
            </h2>
            <p className="text-sm sm:text-base text-zinc-600 dark:text-zinc-400 mt-2 max-w-2xl">
              Production news platforms, high-scale EdTech systems, offline-first
              desktop engines, and real-time distributed software.
            </p>
          </div>
          <Link
            to="/projects"
            className="group inline-flex items-center gap-2 px-5 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl font-semibold text-sm transition-colors shrink-0 self-start md:self-auto"
          >
            <span>Explore All Projects ({PROJECTS.length})</span>
            <ArrowRight
              size={15}
              className="group-hover:translate-x-0.5 transition-transform"
            />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {featuredProjects.map((project) => (
            <GlassCard
              key={project.id}
              className="p-0 overflow-hidden flex flex-col justify-between group h-full"
            >
              <div>
                <Link
                  to={`/projects?project=${project.id}`}
                  className="block relative aspect-[16/9] overflow-hidden border-b border-zinc-100 dark:border-zinc-800"
                >
                  <Image
                    src={project.image}
                    alt={project.title}
                    className={
                      project.imageContain
                        ? 'w-full h-full bg-white dark:bg-zinc-950 p-6 sm:p-8'
                        : 'w-full h-full'
                    }
                    imgClassName={
                      project.imageContain
                        ? 'object-contain group-hover:scale-[1.03] transition-transform duration-300'
                        : 'group-hover:scale-[1.03] transition-transform duration-300'
                    }
                  />
                </Link>

                <div className="p-5 sm:p-6">
                  <div className="flex items-center justify-between gap-2 text-xs font-medium text-zinc-500 dark:text-zinc-400 mb-2">
                    <span className="uppercase tracking-[0.14em] text-indigo-600 dark:text-indigo-400 font-semibold">
                      {project.category}
                    </span>
                    {project.live && project.live !== '#' && (
                      <span className="font-mono text-[11px] text-zinc-500 dark:text-zinc-400">
                        Live Production
                      </span>
                    )}
                  </div>

                  <Link to={`/projects?project=${project.id}`}>
                    <h3 className="font-display text-xl font-bold text-zinc-900 dark:text-white mb-2 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors tracking-tight">
                      {project.title}
                    </h3>
                  </Link>

                  <p className="text-zinc-600 dark:text-zinc-400 text-sm line-clamp-2 leading-relaxed mb-4">
                    {project.description}
                  </p>

                  <div className="flex flex-wrap gap-1.5">
                    {project.tech.slice(0, 4).map((t, i) => (
                      <TechBadge
                        key={`home-${project.id}-${t}-${i}`}
                        tech={t}
                        size="xs"
                      />
                    ))}
                    {project.tech.length > 4 && (
                      <span className="text-[11px] font-medium text-zinc-400 dark:text-zinc-500 self-center px-1.5">
                        +{project.tech.length - 4}
                      </span>
                    )}
                  </div>
                </div>
              </div>

              <div className="px-5 pb-5 sm:px-6 sm:pb-6 pt-3 border-t border-zinc-100 dark:border-zinc-800/80 flex items-center justify-between">
                <Link
                  to={`/projects?project=${project.id}`}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-indigo-600 dark:text-indigo-400 hover:text-indigo-700 dark:hover:text-indigo-300 transition-colors"
                >
                  <span>View Case Study</span>
                  <ArrowRight
                    size={14}
                    className="group-hover:translate-x-0.5 transition-transform"
                  />
                </Link>
                {project.live && project.live !== '#' && (
                  <a
                    href={project.live}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-medium text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white transition-colors"
                  >
                    <span>Visit Site</span>
                    <ArrowUpRight size={13} />
                  </a>
                )}
              </div>
            </GlassCard>
          ))}
        </div>
      </Section>

      {/* Tech Stack Preview */}
      <Section id="tech-preview">
        <SectionHeader
          kicker="Capabilities"
          title="Technical Arsenal"
          subtitle="Modern frameworks, strongly typed languages, and cloud infrastructure engineered for scale."
        />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 mb-10">
          {featuredSkills.map((cat, idx) => (
            <GlassCard key={idx} className="p-4 sm:p-5 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <h3 className="font-display text-sm font-bold text-zinc-900 dark:text-white tracking-tight">
                    {cat.category}
                  </h3>
                  {cat.badge && (
                    <span className="text-[11px] font-medium text-indigo-600 dark:text-indigo-400">
                      {cat.badge}
                    </span>
                  )}
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {cat.skills.map((skill: Skill, sIdx: number) => {
                    const SkillIcon = skill.icon;
                    return (
                      <span
                        key={sIdx}
                        className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-zinc-50 dark:bg-zinc-800/60 border border-zinc-200/80 dark:border-zinc-700/70 text-xs font-medium text-zinc-700 dark:text-zinc-200"
                      >
                        <SkillIcon size={12} className="shrink-0" />
                        <span>{skill.name}</span>
                      </span>
                    );
                  })}
                </div>
              </div>
            </GlassCard>
          ))}
        </div>
        <div className="text-center">
          <Link
            to="/skills"
            className="group inline-flex items-center gap-2 px-6 py-2.5 bg-zinc-900 dark:bg-white text-white dark:text-zinc-900 rounded-xl font-semibold text-sm hover:bg-indigo-600 dark:hover:bg-indigo-500 dark:hover:text-white transition-colors"
          >
            <span>Explore Complete Tech Stack</span>
            <ArrowRight
              size={15}
              className="group-hover:translate-x-0.5 transition-transform"
            />
          </Link>
        </div>
      </Section>

      {/* Testimonials */}
      <Testimonials />

      {/* Direct Collaboration Callout */}
      <Section id="cta">
        <div className="relative overflow-hidden rounded-3xl p-8 sm:p-12 md:p-14 bg-zinc-900 dark:bg-zinc-900 border border-zinc-800 text-white">
          <div className="max-w-2xl mx-auto text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-indigo-400 mb-3">
              Direct Collaboration
            </p>
            <h2
              className="font-display text-3xl sm:text-4xl font-bold tracking-[-0.02em] text-white mb-4"
              style={{ textWrap: 'balance' }}
            >
              Let's Build Something Exceptional Together
            </h2>
            <p className="text-sm sm:text-base text-zinc-300 mb-8 leading-relaxed">
              Whether you need a high-performance cross-platform application,
              scalable cloud services, or AI integration, I'm ready to ship
              production software with measurable impact.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
              <Link
                to="/contact"
                className="w-full sm:w-auto px-6 py-3 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl font-semibold text-sm transition-colors"
              >
                Start a Conversation
              </Link>
              <Link
                to="/experience"
                className="w-full sm:w-auto px-6 py-3 bg-zinc-800 hover:bg-zinc-700 border border-zinc-700 text-white rounded-xl font-semibold text-sm transition-colors"
              >
                View Career Journey
              </Link>
            </div>
          </div>
        </div>
      </Section>
    </div>
  );
}
