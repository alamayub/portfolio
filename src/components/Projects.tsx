import { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useSearchParams } from 'react-router-dom';
import { Section, SectionHeader, GlassCard, Badge, Image } from './ui';
import { TechBadge } from './TechBadge';
import { PROJECTS } from '../constants/portfolio';
import {
  Github,
  ExternalLink,
  ArrowRight,
  X,
  Layers,
  CheckCircle2,
  Info,
  Search,
  Lock,
  SlidersHorizontal,
} from 'lucide-react';
import { cn } from '../lib/utils';

export function Projects() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [selectedProject, setSelectedProject] = useState<(typeof PROJECTS)[0] | null>(() => {
    const idParam = searchParams.get('project');
    if (idParam) {
      const found = PROJECTS.find((p) => String(p.id) === idParam);
      if (found) return found;
    }
    return null;
  });
  const [activeCategory, setActiveCategory] = useState('All');
  const [activeTech, setActiveTech] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [showAllTech, setShowAllTech] = useState(false);

  // Sync URL query param -> selected modal if route updates
  useEffect(() => {
    const idParam = searchParams.get('project');
    if (idParam) {
      const found = PROJECTS.find((p) => String(p.id) === idParam);
      if (found) setSelectedProject(found);
    }
  }, [searchParams]);

  const openProject = (project: (typeof PROJECTS)[0]) => {
    setSelectedProject(project);
    setSearchParams({ project: String(project.id) }, { replace: true });
  };

  const closeProject = () => {
    setSelectedProject(null);
    if (searchParams.has('project')) {
      const next = new URLSearchParams(searchParams);
      next.delete('project');
      setSearchParams(next, { replace: true });
    }
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeProject();
    };
    if (selectedProject) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [selectedProject]);

  const categories = ['All', 'Professional', 'Personal'];

  const allTech = useMemo(() => {
    const counts = new Map<string, number>();
    PROJECTS.forEach((p) => {
      p.tech.forEach((t) => counts.set(t, (counts.get(t) || 0) + 1));
    });
    const sorted = Array.from(counts.keys()).sort((a, b) => {
      const diff = (counts.get(b) || 0) - (counts.get(a) || 0);
      return diff !== 0 ? diff : a.localeCompare(b);
    });
    return ['All', ...sorted];
  }, []);

  const visibleTech = showAllTech ? allTech : allTech.slice(0, 10);

  const filteredProjects = PROJECTS.filter((project) => {
    const categoryMatch = activeCategory === 'All' || project.category === activeCategory;
    const techMatch = activeTech === 'All' || project.tech.includes(activeTech);
    const query = searchQuery.trim().toLowerCase();
    const searchMatch =
      !query ||
      project.title.toLowerCase().includes(query) ||
      project.description.toLowerCase().includes(query) ||
      project.features.some((f) => f.toLowerCase().includes(query)) ||
      project.tech.some((t) => t.toLowerCase().includes(query));
    return categoryMatch && techMatch && searchMatch;
  });

  return (
    <Section id="projects">
      <SectionHeader
        kicker={`Engineered Systems · ${PROJECTS.length} Selected Works`}
        title="Featured Works"
        as="h1"
        subtitle="Production web platforms, offline-first desktop engines, mobile ecosystems, and AI-powered developer tools."
      />

      {/* Streamlined Search & Filter Controls */}
      <div className="bg-white dark:bg-zinc-900/80 border border-zinc-200/85 dark:border-zinc-800/85 rounded-2xl p-4 sm:p-5 mb-8 sm:mb-10 space-y-4">
        <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3">
          {/* Search Input */}
          <div className="relative flex-1 max-w-md">
            <Search
              size={16}
              className="absolute left-3.5 top-1/2 -translate-y-1/2 text-zinc-400"
            />
            <input
              type="text"
              placeholder="Search projects, technologies, or features..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-9 py-2.5 bg-zinc-50 dark:bg-zinc-950/60 border border-zinc-200 dark:border-zinc-800 rounded-xl text-sm text-zinc-900 dark:text-white placeholder:text-zinc-400 focus:outline-none focus:border-indigo-500 transition-colors"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                aria-label="Clear search"
                className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-400 hover:text-zinc-700 dark:hover:text-white"
              >
                <X size={15} />
              </button>
            )}
          </div>

          {/* Segmented Category Control */}
          <div className="inline-flex items-center p-1 bg-zinc-100 dark:bg-zinc-800/80 rounded-xl self-start md:self-auto">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={cn(
                  'px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer',
                  activeCategory === cat
                    ? 'bg-white dark:bg-zinc-900 text-zinc-900 dark:text-white shadow-xs'
                    : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white'
                )}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Technology Filter Strip */}
        <div className="pt-3 border-t border-zinc-100 dark:border-zinc-800/80 flex flex-wrap items-center gap-1.5">
          <span className="inline-flex items-center gap-1.5 text-xs font-medium text-zinc-500 dark:text-zinc-400 mr-1.5">
            <SlidersHorizontal size={13} />
            Stack:
          </span>
          {visibleTech.map((tech) => (
            <button
              key={tech}
              onClick={() => setActiveTech(tech)}
              className={cn(
                'px-2.5 py-1 rounded-lg text-xs font-medium transition-colors cursor-pointer border',
                activeTech === tech
                  ? 'bg-indigo-600 text-white border-indigo-600'
                  : 'bg-zinc-50 dark:bg-zinc-800/50 text-zinc-600 dark:text-zinc-400 border-zinc-200/80 dark:border-zinc-700/70 hover:text-zinc-900 dark:hover:text-white'
              )}
            >
              {tech}
            </button>
          ))}
          {allTech.length > 10 && (
            <button
              onClick={() => setShowAllTech(!showAllTech)}
              className="px-2.5 py-1 rounded-lg text-xs font-medium text-indigo-600 dark:text-indigo-400 hover:bg-indigo-50 dark:hover:bg-indigo-500/10 transition-colors cursor-pointer"
            >
              {showAllTech ? 'Show fewer' : `+${allTech.length - 10} more`}
            </button>
          )}
        </div>
      </div>

      {/* Projects Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
        {filteredProjects.map((project) => (
          <div
            key={project.id}
            onClick={() => openProject(project)}
            className="cursor-pointer group transition-transform duration-150 ease-out hover:-translate-y-0.5"
          >
            <GlassCard
              className="p-0 overflow-hidden flex flex-col justify-between h-full"
              hover={true}
            >
              <div>
                <div className="relative aspect-[16/10] overflow-hidden border-b border-zinc-100 dark:border-zinc-800">
                  <Image
                    src={project.image}
                    alt={project.title}
                    className={
                      project.imageContain
                        ? 'w-full h-full bg-white dark:bg-zinc-950 p-4 sm:p-5'
                        : 'w-full h-full'
                    }
                    imgClassName={
                      project.imageContain
                        ? 'object-contain group-hover:scale-[1.03] transition-transform duration-300'
                        : 'group-hover:scale-[1.03] transition-transform duration-300'
                    }
                  />
                </div>

                <div className="p-5">
                  <div className="flex items-center justify-between gap-2 text-xs font-medium mb-1.5">
                    <span className="text-[11px] font-semibold uppercase tracking-[0.12em] text-indigo-600 dark:text-indigo-400">
                      {project.category}
                    </span>
                    {project.live && (
                      <span className="font-mono text-[11px] text-zinc-400 dark:text-zinc-500">
                        Live
                      </span>
                    )}
                  </div>

                  <h3 className="font-display text-lg font-bold text-zinc-900 dark:text-white mb-1.5 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors tracking-tight">
                    {project.title}
                  </h3>

                  <p className="text-zinc-600 dark:text-zinc-400 text-xs sm:text-sm line-clamp-2 mb-4 leading-relaxed">
                    {project.description}
                  </p>

                  <div className="flex flex-wrap gap-1.5">
                    {project.tech.slice(0, 4).map((t, i) => (
                      <TechBadge
                        key={`body-${project.id}-${t}-${i}`}
                        tech={t}
                        size="xs"
                      />
                    ))}
                    {project.tech.length > 4 && (
                      <span className="text-[11px] font-medium text-zinc-400 dark:text-zinc-500 self-center px-1">
                        +{project.tech.length - 4}
                      </span>
                    )}
                  </div>
                </div>
              </div>

              <div className="px-5 pb-4 pt-3 border-t border-zinc-100 dark:border-zinc-800/80 flex items-center justify-between">
                <span className="inline-flex items-center text-indigo-600 dark:text-indigo-400 font-semibold text-xs gap-1.5">
                  Inspect Case Study
                  <ArrowRight
                    size={13}
                    strokeWidth={2.2}
                    className="group-hover:translate-x-0.5 transition-transform"
                  />
                </span>
                <div className="flex items-center gap-2 text-zinc-400">
                  {project.github && <Github size={14} />}
                  {project.live && <ExternalLink size={14} />}
                </div>
              </div>
            </GlassCard>
          </div>
        ))}
      </div>

      {filteredProjects.length === 0 && (
        <div className="py-14 text-center">
          <GlassCard className="max-w-md mx-auto p-8" hover={false}>
            <p className="font-display text-lg font-bold text-zinc-900 dark:text-white mb-2">
              No projects match your filter
            </p>
            <p className="text-sm text-zinc-500 dark:text-zinc-400 mb-6">
              Try clearing your search terms or selecting a different technology.
            </p>
            <button
              onClick={() => {
                setActiveCategory('All');
                setActiveTech('All');
                setSearchQuery('');
              }}
              className="px-5 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs font-semibold transition-colors cursor-pointer"
            >
              Reset All Filters
            </button>
          </GlassCard>
        </div>
      )}

      {/* Project Detail Case-Study Modal */}
      <AnimatePresence>
        {selectedProject && (
          <div className="fixed inset-0 z-[80] flex items-center justify-center p-2 sm:p-4 md:p-6 overflow-hidden">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.14, ease: 'easeOut' }}
              onClick={closeProject}
              className="absolute inset-0 bg-zinc-950/80"
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.97, y: 8 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.98, y: 6 }}
              transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
              className="relative w-full max-w-4xl max-h-[92vh] z-10 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl sm:rounded-3xl shadow-2xl overflow-hidden flex flex-col will-change-transform"
            >
              <div className="flex-1 overflow-y-auto w-full h-full">
                {/* Unobstructed Preview Banner */}
                <div className="relative aspect-[16/9] sm:aspect-[21/9] border-b border-zinc-200 dark:border-zinc-800">
                  <Image
                    src={selectedProject.image}
                    alt={selectedProject.title}
                    className={
                      selectedProject.imageContain
                        ? 'w-full h-full bg-white dark:bg-zinc-950 p-6 sm:p-10'
                        : 'w-full h-full'
                    }
                    imgClassName={
                      selectedProject.imageContain ? 'object-contain' : undefined
                    }
                  />
                  <button
                    onClick={closeProject}
                    className="absolute top-3 right-3 sm:top-4 sm:right-4 p-2 bg-zinc-900/85 hover:bg-zinc-900 rounded-xl text-white transition-transform duration-150 hover:scale-105 border border-white/15 z-10 cursor-pointer"
                    aria-label="Close project details"
                  >
                    <X size={18} />
                  </button>
                </div>

                {/* High-Contrast Dedicated Header Strip */}
                <div className="px-5 py-5 sm:px-8 sm:py-6 border-b border-zinc-200 dark:border-zinc-800 bg-zinc-50/70 dark:bg-zinc-950/40 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <div className="flex items-center gap-2 mb-1.5">
                      <Badge variant="indigo" className="text-[11px]">
                        {selectedProject.category}
                      </Badge>
                      {selectedProject.live && (
                        <span className="text-xs font-mono text-zinc-500 dark:text-zinc-400">
                          · Production Release
                        </span>
                      )}
                    </div>
                    <h2
                      className="font-display text-2xl sm:text-3xl font-bold text-zinc-900 dark:text-white tracking-tight"
                      style={{ textWrap: 'balance' }}
                    >
                      {selectedProject.title}
                    </h2>
                  </div>

                  <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                    {selectedProject.github ? (
                      <a
                        href={selectedProject.github}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center justify-center gap-2 px-4 py-2 bg-white dark:bg-zinc-800 hover:bg-zinc-50 dark:hover:bg-zinc-700 border border-zinc-200 dark:border-zinc-700 text-zinc-900 dark:text-white rounded-xl font-semibold text-xs transition-colors"
                      >
                        <Github size={14} />
                        Source Code
                      </a>
                    ) : (
                      <div className="inline-flex items-center gap-1.5 px-3 py-2 bg-zinc-100 dark:bg-zinc-800/70 border border-zinc-200 dark:border-zinc-700 text-zinc-500 dark:text-zinc-400 rounded-xl text-xs font-medium">
                        <Lock size={13} />
                        <span>Enterprise NDA</span>
                      </div>
                    )}

                    {selectedProject.live ? (
                      <a
                        href={selectedProject.live}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center justify-center gap-2 px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl font-semibold text-xs transition-colors"
                      >
                        <ExternalLink size={14} />
                        Live Demo
                      </a>
                    ) : (
                      <div className="inline-flex items-center gap-1.5 px-3 py-2 bg-zinc-100 dark:bg-zinc-800/70 border border-zinc-200 dark:border-zinc-700 text-zinc-500 dark:text-zinc-400 rounded-xl text-xs font-medium">
                        <span>Internal System</span>
                      </div>
                    )}
                  </div>
                </div>

                {/* Case-Study Content */}
                <div className="p-5 sm:p-8 space-y-6 sm:space-y-8">
                  <p className="text-base sm:text-lg font-medium text-zinc-800 dark:text-zinc-200 leading-relaxed">
                    {selectedProject.description}
                  </p>

                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8">
                    <div className="lg:col-span-7 space-y-6">
                      <div>
                        <h3 className="text-xs uppercase tracking-[0.14em] font-semibold text-indigo-600 dark:text-indigo-400 mb-2 flex items-center gap-2">
                          <Info size={15} />
                          The Problem & Context
                        </h3>
                        <p
                          className="text-zinc-600 dark:text-zinc-300 leading-relaxed text-sm sm:text-base"
                          style={{ textWrap: 'pretty' }}
                        >
                          {selectedProject.problem}
                        </p>
                      </div>

                      <div>
                        <h3 className="text-xs uppercase tracking-[0.14em] font-semibold text-indigo-600 dark:text-indigo-400 mb-2.5 flex items-center gap-2">
                          <Layers size={15} />
                          System Architecture
                        </h3>
                        <div className="p-4 sm:p-5 rounded-xl bg-zinc-50 dark:bg-zinc-950/60 border border-zinc-200/80 dark:border-zinc-800">
                          <p className="text-zinc-700 dark:text-zinc-300 leading-relaxed text-xs sm:text-sm">
                            {selectedProject.architecture}
                          </p>
                        </div>
                      </div>
                    </div>

                    <div className="lg:col-span-5 space-y-6">
                      <div>
                        <h3 className="text-xs uppercase tracking-[0.14em] font-semibold text-indigo-600 dark:text-indigo-400 mb-2.5">
                          Core Capabilities
                        </h3>
                        <ul className="space-y-2">
                          {selectedProject.features.map((f, i) => (
                            <li
                              key={i}
                              className="flex items-start gap-2.5 text-xs sm:text-sm text-zinc-700 dark:text-zinc-300 leading-snug"
                            >
                              <CheckCircle2
                                size={15}
                                className="text-indigo-600 dark:text-indigo-400 shrink-0 mt-0.5"
                              />
                              <span>{f}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="pt-4 border-t border-zinc-100 dark:border-zinc-800">
                        <h3 className="text-xs uppercase tracking-[0.14em] font-semibold text-zinc-500 dark:text-zinc-400 mb-2.5">
                          Technologies Integrated
                        </h3>
                        <div className="flex flex-wrap gap-1.5">
                          {selectedProject.tech.map((t, i) => (
                            <TechBadge
                              key={`modal-tech-${selectedProject.id}-${t}-${i}`}
                              tech={t}
                              size="sm"
                            />
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </Section>
  );
}
