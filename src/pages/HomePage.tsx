import { Link } from 'react-router-dom';
import { Hero } from '../components/Hero';
import { Testimonials } from '../components/Testimonials';
import { Section, SectionHeader, GlassCard, Image } from '../components/ui';
import { TechBadge } from '../components/TechBadge';
import { PROJECTS, TECH_STACK, ABOUT_ME, PERSONAL_INFO, Skill } from '../constants/portfolio';
import { ArrowRight, Layers, Briefcase, GraduationCap, CheckCircle2, ShieldCheck } from 'lucide-react';
import { SEO } from '../components/SEO';

export function HomePage() {
  const featuredProjects = PROJECTS.slice(0, 4);
  const featuredSkills = TECH_STACK;

  return (
    <div className="space-y-12">
      <SEO 
        title="Senior Full-Stack Software Engineer"
        description="Senior Full-Stack Engineer specializing in Flutter, React 19, Tauri, Node.js, and distributed systems. 5+ years shipping scalable mobile and web products."
        keywords={[
          "Ayub Alam",
          "Senior Software Engineer",
          "Full-Stack Developer",
          "Flutter Developer",
          "React 19",
          "Tauri",
          "Node.js",
          "SQLite",
          "Distributed Systems",
          "Bengaluru Software Engineer"
        ]}
        structuredData={{
          "@context": "https://schema.org",
          "@type": "ProfilePage",
          "name": "Ayub Alam - Senior Full-Stack Software Engineer Portfolio",
          "url": "https://ayub.pages.dev/",
          "mainEntity": {
            "@type": "Person",
            "name": "Ayub Alam",
            "jobTitle": "Senior Full-Stack Software Engineer",
            "url": "https://ayub.pages.dev/",
            "email": "mailto:alamayub85@gmail.com",
            "address": {
              "@type": "PostalAddress",
              "addressLocality": "Bengaluru",
              "addressCountry": "India"
            },
            "alumniOf": {
              "@type": "EducationalOrganization",
              "name": "Lovely Professional University"
            },
            "knowsAbout": [
              "Flutter",
              "React 19",
              "Tauri",
              "Node.js",
              "TypeScript",
              "SQLite",
              "Distributed Systems",
              "WebSockets"
            ]
          }
        }}
      />
      {/* Hero Section */}
      <Hero />

      {/* Production Impact Stats Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-10 -mt-6 sm:-mt-8 mb-6 sm:mb-8 relative z-20">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4">
          {PERSONAL_INFO.stats.map((stat, idx) => (
            <GlassCard key={idx} className="p-3.5 sm:p-4 text-center border-indigo-500/10 hover:border-indigo-500/30 rounded-xl sm:rounded-2xl">
              <p className="text-2xl sm:text-3xl font-extrabold font-mono tabular-nums text-indigo-600 dark:text-indigo-400 mb-0.5">{stat.value}</p>
              <p className="text-[10px] sm:text-[11px] font-semibold uppercase tracking-wider text-neutral-500 dark:text-neutral-400">{stat.label}</p>
            </GlassCard>
          ))}
        </div>
      </div>

      {/* Quick About Teaser */}
      <Section id="overview" className="pt-4 pb-12 sm:pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <div className="lg:col-span-7">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-indigo-600 dark:text-indigo-400 mb-2 block">
              At a Glance
            </span>
            <h2 
              className="text-2xl sm:text-4xl font-extrabold tracking-tight text-neutral-900 dark:text-white mb-4 leading-tight"
              style={{ textWrap: 'balance' }}
            >
              Engineering High-Impact Systems Across <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-500 to-purple-500">Mobile, Desktop & Web</span>.
            </h2>
            <p className="text-base sm:text-lg text-neutral-600 dark:text-neutral-400 font-medium leading-relaxed mb-6">
              {ABOUT_ME.content.split('\n\n')[0]}
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 mb-6">
              {ABOUT_ME.focus.slice(0, 6).map((item, idx) => (
                <div key={idx} className="flex items-center gap-2 text-xs font-semibold text-neutral-700 dark:text-neutral-300">
                  <CheckCircle2 size={15} className="text-indigo-500 shrink-0" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
            <Link
              to="/about"
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-neutral-900 dark:bg-white text-white dark:text-neutral-900 rounded-xl font-bold text-xs uppercase tracking-wider hover:bg-indigo-600 dark:hover:bg-indigo-500 dark:hover:text-white transition-all duration-300 shadow-xs group"
            >
              Read Full Bio & Principles
              <ArrowRight size={13} className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>

          <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-3">
            <GlassCard className="p-3.5 sm:p-4 border-indigo-500/10 hover:border-indigo-500/30 rounded-xl sm:rounded-2xl">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-indigo-500/10 flex items-center justify-center text-indigo-500 shrink-0">
                  <Briefcase size={20} />
                </div>
                <div>
                  <h4 className="text-base sm:text-lg font-bold font-mono tabular-nums text-neutral-900 dark:text-white leading-tight">5+ Years</h4>
                  <p className="text-[11px] font-semibold text-neutral-500 uppercase tracking-wider">Production Software Leadership</p>
                </div>
              </div>
            </GlassCard>

            <GlassCard className="p-3.5 sm:p-4 border-indigo-500/10 hover:border-indigo-500/30 rounded-xl sm:rounded-2xl">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-indigo-500/10 flex items-center justify-center text-indigo-500 shrink-0">
                  <Layers size={20} />
                </div>
                <div>
                  <h4 className="text-base sm:text-lg font-bold text-neutral-900 dark:text-white leading-tight">Multi-Platform</h4>
                  <p className="text-[11px] font-semibold text-neutral-500 uppercase tracking-wider">Flutter, React, Node.js, Tauri & SQLite</p>
                </div>
              </div>
            </GlassCard>

            <GlassCard className="p-3.5 sm:p-4 border-indigo-500/10 hover:border-indigo-500/30 rounded-xl sm:rounded-2xl">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-indigo-500/10 flex items-center justify-center text-indigo-500 shrink-0">
                  <ShieldCheck size={20} />
                </div>
                <div>
                  <h4 className="text-base sm:text-lg font-bold text-neutral-900 dark:text-white leading-tight">Offline-First</h4>
                  <p className="text-[11px] font-semibold text-neutral-500 uppercase tracking-wider">Deterministic State & High Availability</p>
                </div>
              </div>
            </GlassCard>

            <GlassCard className="p-3.5 sm:p-4 border-indigo-500/10 hover:border-indigo-500/30 rounded-xl sm:rounded-2xl">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-indigo-500/10 flex items-center justify-center text-indigo-500 shrink-0">
                  <GraduationCap size={20} />
                </div>
                <div>
                  <h4 className="text-base sm:text-lg font-bold text-neutral-900 dark:text-white leading-tight">B.Tech CS</h4>
                  <p className="text-[11px] font-semibold text-neutral-500 uppercase tracking-wider">Computer Science Honors Graduate</p>
                </div>
              </div>
            </GlassCard>
          </div>
        </div>
      </Section>

      {/* Featured Projects Highlight */}
      <Section id="featured-projects" className="py-10 sm:py-14 bg-neutral-100/50 dark:bg-neutral-900/30">
        <div className="flex justify-between items-end mb-8 sm:mb-10 flex-wrap gap-4">
          <div>
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-indigo-600 dark:text-indigo-400 mb-1.5 block">
              Flagship Portfolio
            </span>
            <h2 
              className="text-2xl sm:text-4xl font-extrabold tracking-tight text-neutral-900 dark:text-white"
              style={{ textWrap: 'balance' }}
            >
              Featured Systems & Applications
            </h2>
            <p className="text-neutral-500 dark:text-neutral-400 mt-1 font-medium text-xs sm:text-sm">
              Production desktop software, high-scale EdTech systems, real-time media, and AI integrations.
            </p>
          </div>
          <Link
            to="/projects"
            className="inline-flex items-center gap-2 px-5 py-2.5 bg-indigo-600 text-white rounded-xl font-bold text-xs uppercase tracking-wider hover:bg-indigo-700 transition-all shadow-md glow-indigo group"
          >
            Explore All Projects ({PROJECTS.length})
            <ArrowRight size={13} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
          {featuredProjects.map((project) => (
            <GlassCard 
              key={project.id} 
              className="p-0 overflow-hidden border-transparent hover:border-indigo-500/40 transition-all duration-300 flex flex-col justify-between group rounded-2xl h-full"
            >
              <div>
                <div className="relative aspect-[16/10] overflow-hidden">
                  <Image 
                    src={project.image} 
                    alt={project.title}
                    className={project.imageContain ? "w-full h-full bg-white dark:bg-neutral-900 p-2.5 sm:p-3" : "w-full h-full"}
                    imgClassName={project.imageContain ? "object-contain" : undefined}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-neutral-950 via-transparent to-transparent opacity-80" />
                  <div className="absolute top-2.5 left-2.5 flex flex-wrap gap-1.5">
                    {project.tech.slice(0, 2).map((t, i) => (
                      <TechBadge 
                        key={`${project.id}-${t}-${i}`} 
                        tech={t}
                        size="xs"
                      />
                    ))}
                  </div>
                </div>
                <div className="p-3.5 sm:p-4">
                  <h3 className="text-sm sm:text-base font-bold text-neutral-900 dark:text-white mb-1 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors tracking-tight">
                    {project.title}
                  </h3>
                  <p className="text-neutral-500 dark:text-neutral-400 font-medium text-xs line-clamp-3 leading-relaxed mb-3">
                    {project.description}
                  </p>
                  <div className="flex flex-wrap gap-1.5 pt-0.5">
                    {project.tech.slice(0, 3).map((t, i) => (
                      <TechBadge key={`home-body-${project.id}-${t}-${i}`} tech={t} size="xs" />
                    ))}
                    {project.tech.length > 3 && (
                      <span className="text-[10px] font-semibold text-neutral-400 dark:text-neutral-500 self-center px-1">
                        +{project.tech.length - 3}
                      </span>
                    )}
                  </div>
                </div>
              </div>

              <div className="px-3.5 pb-3.5 sm:px-4 sm:pb-4 pt-0 flex items-center justify-between">
                <Link 
                  to="/projects"
                  className="flex items-center text-indigo-500 font-bold text-xs uppercase tracking-wider gap-1.5 group-hover:translate-x-1 transition-transform"
                >
                  Details <ArrowRight size={13} strokeWidth={2.5} />
                </Link>
                {project.live && project.live !== "#" && (
                  <a 
                    href={project.live} 
                    target="_blank" 
                    rel="noreferrer"
                    className="text-xs font-bold text-neutral-400 hover:text-indigo-500 transition-colors"
                  >
                    Live Demo
                  </a>
                )}
              </div>
            </GlassCard>
          ))}
        </div>
      </Section>

      {/* Tech Stack Preview */}
      <Section id="tech-preview" className="py-10 sm:py-14">
        <SectionHeader 
          title="Technical Arsenal" 
          subtitle="Modern frameworks, languages, and distributed infrastructure engineered for scale."
        />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3 sm:gap-4 mb-8">
          {featuredSkills.map((cat, idx) => (
            <GlassCard key={idx} className="p-3.5 sm:p-4 border-indigo-500/10 hover:border-indigo-500/30 rounded-xl sm:rounded-2xl flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-2.5">
                  <h4 className="text-xs sm:text-sm font-bold text-neutral-900 dark:text-white flex items-center gap-2 tracking-tight">
                    <span className="w-1.5 h-1.5 rounded-full bg-indigo-500" />
                    {cat.category}
                  </h4>
                  {cat.badge && (
                    <span className="text-[9px] font-bold uppercase tracking-wider text-indigo-500 bg-indigo-500/10 px-1.5 py-0.5 rounded">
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
                        className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-neutral-100/80 dark:bg-white/5 border border-neutral-200 dark:border-white/10 text-[10px] font-semibold text-neutral-800 dark:text-neutral-200 hover:border-indigo-500/40 hover:bg-white dark:hover:bg-white/10 transition-all cursor-default"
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
            className="inline-flex items-center gap-2 px-6 py-2.5 bg-neutral-900 dark:bg-white text-white dark:text-neutral-900 rounded-xl font-bold text-xs uppercase tracking-wider hover:bg-indigo-600 dark:hover:bg-indigo-500 dark:hover:text-white transition-all shadow-sm group"
          >
            Explore Complete Tech Stack
            <ArrowRight size={13} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </Section>

      {/* Testimonials */}
      <Testimonials />

      {/* Call to action section */}
      <Section id="cta" className="py-10 sm:py-14">
        <div className="relative overflow-hidden rounded-2xl sm:rounded-3xl p-6 sm:p-10 md:p-12 text-center border border-indigo-200/80 dark:border-indigo-500/30 bg-gradient-to-br from-indigo-50 via-white to-purple-50/70 dark:from-neutral-950 dark:via-indigo-950/40 dark:to-neutral-900 shadow-xl dark:shadow-2xl dark:shadow-indigo-950/50">
          <div className="relative z-10 max-w-2xl mx-auto">
            <span className="text-xs font-bold uppercase tracking-[0.25em] text-indigo-600 dark:text-indigo-400 mb-2 block">
              Direct Collaboration
            </span>
            <h2 
              className="text-2xl sm:text-4xl font-extrabold text-neutral-900 dark:text-white tracking-tight mb-3"
              style={{ textWrap: 'balance' }}
            >
              Let's Build Something Exceptional Together
            </h2>
            <p className="text-sm sm:text-base text-neutral-600 dark:text-neutral-300 mb-6 leading-relaxed font-medium">
              Whether you need a high-performance cross-platform application, scalable cloud services, or AI integration, I'm ready to bring your vision to life.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
              <Link
                to="/contact"
                className="w-full sm:w-auto px-6 py-3 bg-indigo-600 text-white rounded-xl font-bold text-xs sm:text-sm uppercase tracking-wider hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-600/25 glow-indigo"
              >
                Start a Conversation
              </Link>
              <Link
                to="/experience"
                className="w-full sm:w-auto px-6 py-3 bg-neutral-100 hover:bg-neutral-200 dark:bg-white/5 dark:hover:bg-white/10 border border-neutral-300 dark:border-white/10 text-neutral-800 dark:text-white rounded-xl font-bold text-xs sm:text-sm uppercase tracking-wider transition-all"
              >
                View Career Journey
              </Link>
            </div>
          </div>
          <div className="absolute top-0 right-0 w-80 h-80 bg-indigo-500/10 dark:bg-indigo-500/20 rounded-full blur-3xl pointer-events-none -mr-20 -mt-20" />
          <div className="absolute bottom-0 left-0 w-80 h-80 bg-purple-500/10 dark:bg-purple-500/15 rounded-full blur-3xl pointer-events-none -ml-20 -mb-20" />
        </div>
      </Section>
    </div>
  );
}
