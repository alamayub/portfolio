import { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useSearchParams } from 'react-router-dom';
import { Section, SectionHeader, Image } from './ui';
import { TechBadge } from './TechBadge';
import { PROJECTS } from '../constants/portfolio';
import {
  Github,
  ExternalLink,
  ArrowRight,
  ArrowUpRight,
  X,
  CheckCircle2,
  Search,
  Lock,
  SlidersHorizontal,
  LayoutGrid,
  List,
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
  const [showTechFilter, setShowTechFilter] = useState(false);
  const [viewMode, setViewMode] = useState<'grid' | 'index'>('grid');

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

  const hasActiveFilters =
    activeCategory !== 'All' || activeTech !== 'All' || searchQuery.trim() !== '';

  return (
    <Section id="projects">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
        <SectionHeader
          kicker={`Selected Systems · ${PROJECTS.length} works`}
          title="Projects"
          as="h1"
          subtitle="Production web platforms, offline-first desktop engines, mobile ecosystems, and developer tooling."
          className="mb-0"
        />
        <p className="text-xs font-mono tabular-nums text-zinc-600 dark:text-zinc-400 shrink-0">
          Showing {filteredProjects.length} of {PROJECTS.length}
        </p>
      </div>

      {/* Minimal Single-Row Toolbar */}
      <div className="border-y border-zinc-200 dark:border-zinc-800 py-3 mb-10 space-y-3">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
          {/* Search */}
          <div className="relative flex-1 max-w-sm">
            <Search
              size={15}
              aria-hidden="true"
              className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500 dark:text-zinc-400"
            />
            <input
              type="text"
              aria-label="Search projects or stack"
              placeholder="Search projects or stack..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-8 py-1.5 bg-transparent border border-zinc-200 dark:border-zinc-800 rounded-md text-sm text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-500 dark:placeholder:text-zinc-400 focus:outline-none focus:border-zinc-400 dark:focus:border-zinc-600 transition-colors"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                aria-label="Clear search"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100 cursor-pointer"
              >
                <X size={14} aria-hidden="true" />
              </button>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-2 sm:gap-3">
            {/* Category Tabs */}
            <div className="inline-flex items-center p-0.5 bg-zinc-100 dark:bg-zinc-900 rounded-md border border-zinc-200/80 dark:border-zinc-800">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  aria-pressed={activeCategory === cat}
                  className={cn(
                    'px-3 py-1 rounded text-xs font-medium transition-colors cursor-pointer',
                    activeCategory === cat
                      ? 'bg-white dark:bg-zinc-800 text-zinc-900 dark:text-zinc-50'
                      : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-200'
                  )}
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* Stack Drawer Toggle */}
            <button
              onClick={() => setShowTechFilter((prev) => !prev)}
              className={cn(
                'inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md border text-xs font-medium transition-colors cursor-pointer',
                showTechFilter || activeTech !== 'All'
                  ? 'border-indigo-300 dark:border-indigo-500/40 text-indigo-600 dark:text-indigo-400 bg-indigo-50/50 dark:bg-indigo-500/10'
                  : 'border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100'
              )}
            >
              <SlidersHorizontal size={13} />
              <span>{activeTech === 'All' ? 'Stack' : activeTech}</span>
            </button>

            {/* Grid / Index View Toggle */}
            <div className="inline-flex items-center p-0.5 bg-zinc-100 dark:bg-zinc-900 rounded-md border border-zinc-200/80 dark:border-zinc-800">
              <button
                onClick={() => setViewMode('grid')}
                aria-label="Grid view"
                aria-pressed={viewMode === 'grid'}
                className={cn(
                  'p-1.5 rounded transition-colors cursor-pointer',
                  viewMode === 'grid'
                    ? 'bg-white dark:bg-zinc-800 text-zinc-900 dark:text-zinc-50'
                    : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-200'
                )}
              >
                <LayoutGrid size={14} aria-hidden="true" />
              </button>
              <button
                onClick={() => setViewMode('index')}
                aria-label="Index list view"
                aria-pressed={viewMode === 'index'}
                className={cn(
                  'p-1.5 rounded transition-colors cursor-pointer',
                  viewMode === 'index'
                    ? 'bg-white dark:bg-zinc-800 text-zinc-900 dark:text-zinc-50'
                    : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-200'
                )}
              >
                <List size={14} aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>

        {/* Collapsible Stack Filter */}
        {showTechFilter && (
          <div className="pt-3 border-t border-zinc-100 dark:border-zinc-900 flex flex-wrap gap-1.5">
            {allTech.map((tech) => (
              <button
                key={tech}
                onClick={() => setActiveTech(tech)}
                className={cn(
                  'px-2.5 py-1 rounded text-xs font-medium transition-colors cursor-pointer border',
                  activeTech === tech
                    ? 'bg-zinc-900 dark:bg-zinc-100 text-white dark:text-zinc-950 border-zinc-900 dark:border-zinc-100'
                    : 'bg-transparent text-zinc-600 dark:text-zinc-400 border-zinc-200 dark:border-zinc-800 hover:border-zinc-400 dark:hover:border-zinc-600 hover:text-zinc-900 dark:hover:text-zinc-100'
                )}
              >
                {tech}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Grid View */}
      {viewMode === 'grid' ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-7 gap-y-11">
          {filteredProjects.map((project) => (
            <article
              key={project.id}
              onClick={() => openProject(project)}
              className="group cursor-pointer flex flex-col"
            >
              <div className="relative aspect-[16/10] rounded-lg overflow-hidden border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 mb-3.5">
                <Image
                  src={project.image}
                  alt={project.title}
                  className={
                    project.imageContain
                      ? 'w-full h-full bg-white dark:bg-zinc-950 p-5 sm:p-6'
                      : 'w-full h-full'
                  }
                  imgClassName={
                    project.imageContain
                      ? 'object-contain group-hover:scale-[1.03] transition-transform duration-300'
                      : 'group-hover:scale-[1.03] transition-transform duration-300'
                  }
                />
              </div>

              <div className="flex items-center justify-between gap-2 text-xs text-zinc-600 dark:text-zinc-400 mb-1">
                <span>
                  {project.category}
                  {project.live ? ' · Live' : ''}
                </span>
                <div className="flex items-center gap-2 text-zinc-600 dark:text-zinc-400" aria-hidden="true">
                  {project.github && <Github size={13} />}
                  {project.live && <ExternalLink size={13} />}
                </div>
              </div>

              <h3 className="font-display text-lg font-semibold text-zinc-900 dark:text-zinc-50 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors tracking-tight mb-1.5">
                {project.title}
              </h3>

              <p className="text-zinc-600 dark:text-zinc-400 text-sm line-clamp-2 leading-relaxed mb-3">
                {project.description}
              </p>

              <p className="text-xs font-mono text-zinc-600 dark:text-zinc-400 mt-auto pt-2.5 border-t border-zinc-100 dark:border-zinc-900 flex items-center justify-between gap-2">
                <span className="truncate">
                  {project.tech.slice(0, 3).join(' · ')}
                  {project.tech.length > 3 ? ` +${project.tech.length - 3}` : ''}
                </span>
                <ArrowRight
                  size={13}
                  aria-hidden="true"
                  className="shrink-0 text-zinc-500 dark:text-zinc-400 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 group-hover:translate-x-0.5 transition-transform"
                />
              </p>
            </article>
          ))}
        </div>
      ) : (
        /* Index View — Ultra-Minimal Scannable Table */
        <div className="border-t border-zinc-200 dark:border-zinc-800 divide-y divide-zinc-200 dark:divide-zinc-800">
          {filteredProjects.map((project, idx) => (
            <div
              key={project.id}
              onClick={() => openProject(project)}
              className="group py-4 sm:py-5 grid grid-cols-1 md:grid-cols-12 gap-2 md:gap-6 items-baseline cursor-pointer hover:bg-zinc-50/70 dark:hover:bg-zinc-900/40 -mx-3 px-3 rounded-md transition-colors"
            >
              <div className="md:col-span-1 font-mono text-xs tabular-nums text-zinc-600 dark:text-zinc-400 hidden md:block">
                {String(idx + 1).padStart(2, '0')}
              </div>

              <div className="md:col-span-4">
                <h3 className="font-display text-base font-semibold text-zinc-900 dark:text-zinc-50 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                  {project.title}
                </h3>
                <p className="text-xs text-zinc-600 dark:text-zinc-400 mt-0.5">
                  {project.category}
                  {project.live ? ' · Live' : ' · Internal'}
                </p>
              </div>

              <div className="md:col-span-4 text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 line-clamp-1">
                {project.description}
              </div>

              <div className="md:col-span-2 text-xs font-mono text-zinc-600 dark:text-zinc-400 truncate">
                {project.tech.slice(0, 2).join(', ')}
                {project.tech.length > 2 ? ` +${project.tech.length - 2}` : ''}
              </div>

              <div className="md:col-span-1 flex items-center md:justify-end gap-2.5 text-zinc-600 dark:text-zinc-400">
                {project.live && (
                  <a
                    href={project.live}
                    target="_blank"
                    rel="noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    aria-label={`Visit ${project.title} live website`}
                    className="hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors"
                  >
                    <ArrowUpRight size={15} aria-hidden="true" />
                  </a>
                )}
                <ArrowRight
                  size={14}
                  aria-hidden="true"
                  className="group-hover:text-indigo-600 dark:group-hover:text-indigo-400 group-hover:translate-x-0.5 transition-transform"
                />
              </div>
            </div>
          ))}
        </div>
      )}

      {filteredProjects.length === 0 && (
        <div className="py-16 text-center border-b border-zinc-200 dark:border-zinc-800">
          <p className="font-display text-lg font-semibold text-zinc-900 dark:text-zinc-50 mb-1.5">
            No matching projects
          </p>
          <p className="text-sm text-zinc-600 dark:text-zinc-400 mb-5">
            Try clearing your search or selecting a different stack filter.
          </p>
          {hasActiveFilters && (
            <button
              onClick={() => {
                setActiveCategory('All');
                setActiveTech('All');
                setSearchQuery('');
              }}
              className="px-4 py-2 bg-zinc-900 dark:bg-zinc-50 text-white dark:text-zinc-950 rounded-md text-xs font-medium cursor-pointer"
            >
              Reset filters
            </button>
          )}
        </div>
      )}

      {/* Case-Study Modal */}
      <AnimatePresence>
        {selectedProject && (
          <div className="fixed inset-0 z-[80] flex items-center justify-center p-2 sm:p-4 md:p-6 overflow-hidden">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.14, ease: 'easeOut' }}
              onClick={closeProject}
              className="absolute inset-0 bg-zinc-950/75"
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.98, y: 8 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.98, y: 6 }}
              transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
              className="relative w-full max-w-4xl max-h-[92vh] z-10 bg-white dark:bg-[#09090B] border border-zinc-200 dark:border-zinc-800 rounded-xl shadow-2xl overflow-hidden flex flex-col will-change-transform"
            >
              <div className="flex-1 overflow-y-auto w-full h-full">
                {/* Preview Banner */}
                <div className="relative aspect-[16/9] sm:aspect-[21/9] border-b border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900">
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
                    className="absolute top-3 right-3 sm:top-4 sm:right-4 p-2 bg-zinc-950/85 hover:bg-zinc-950 rounded-md text-white transition-colors z-10 cursor-pointer"
                    aria-label="Close project details"
                  >
                    <X size={16} />
                  </button>
                </div>

                {/* Title & Action Strip */}
                <div className="px-5 py-5 sm:px-8 sm:py-6 border-b border-zinc-200 dark:border-zinc-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <p className="text-xs text-zinc-600 dark:text-zinc-400 mb-1">
                      {selectedProject.category}
                      {selectedProject.live ? ' · Production Release' : ' · Internal System'}
                    </p>
                    <h2
                      className="font-display text-2xl sm:text-3xl font-semibold text-zinc-900 dark:text-zinc-50 tracking-tight"
                      style={{ textWrap: 'balance' }}
                    >
                      {selectedProject.title}
                    </h2>
                  </div>

                  <div className="flex flex-wrap items-center gap-2 shrink-0">
                    {selectedProject.github ? (
                      <a
                        href={selectedProject.github}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 border border-zinc-200 dark:border-zinc-800 hover:border-zinc-400 dark:hover:border-zinc-600 text-zinc-900 dark:text-zinc-100 rounded-md font-medium text-xs transition-colors"
                      >
                        <Github size={13} />
                        Source
                      </a>
                    ) : (
                      <span className="inline-flex items-center gap-1.5 px-3 py-2 text-zinc-600 dark:text-zinc-400 text-xs">
                        <Lock size={12} aria-hidden="true" />
                        Private / NDA
                      </span>
                    )}

                    {selectedProject.live && (
                      <a
                        href={selectedProject.live}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-zinc-900 dark:bg-zinc-50 hover:bg-indigo-600 dark:hover:bg-indigo-500 text-white dark:text-zinc-950 dark:hover:text-white rounded-md font-medium text-xs transition-colors"
                      >
                        <ExternalLink size={13} />
                        Live site
                      </a>
                    )}
                  </div>
                </div>

                {/* Case-Study Body */}
                <div className="p-5 sm:p-8 space-y-8">
                  <p className="text-base text-zinc-700 dark:text-zinc-300 leading-relaxed max-w-3xl">
                    {selectedProject.description}
                  </p>

                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pt-6 border-t border-zinc-200 dark:border-zinc-800">
                    <div className="lg:col-span-7 space-y-6">
                      <div>
                        <h3 className="text-xs font-medium text-zinc-600 dark:text-zinc-400 mb-2">
                          Context & problem
                        </h3>
                        <p className="text-zinc-700 dark:text-zinc-300 leading-relaxed text-sm sm:text-[15px]">
                          {selectedProject.problem}
                        </p>
                      </div>

                      <div className="pt-5 border-t border-zinc-100 dark:border-zinc-900">
                        <h3 className="text-xs font-medium text-zinc-600 dark:text-zinc-400 mb-2">
                          Architecture
                        </h3>
                        <p className="text-zinc-700 dark:text-zinc-300 leading-relaxed text-sm">
                          {selectedProject.architecture}
                        </p>
                      </div>
                    </div>

                    <div className="lg:col-span-5 space-y-6">
                      <div>
                        <h3 className="text-xs font-medium text-zinc-600 dark:text-zinc-400 mb-2.5">
                          Key capabilities
                        </h3>
                        <ul className="space-y-2">
                          {selectedProject.features.map((f, i) => (
                            <li
                              key={i}
                              className="flex items-start gap-2 text-sm text-zinc-700 dark:text-zinc-300 leading-snug"
                            >
                              <CheckCircle2
                                size={14}
                                className="text-indigo-600 dark:text-indigo-400 shrink-0 mt-0.5"
                              />
                              <span>{f}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="pt-5 border-t border-zinc-100 dark:border-zinc-900">
                        <h3 className="text-xs font-medium text-zinc-600 dark:text-zinc-400 mb-2.5">
                          Technologies
                        </h3>
                        <div className="flex flex-wrap gap-1.5">
                          {selectedProject.tech.map((t, i) => (
                            <TechBadge
                              key={`modal-tech-${selectedProject.id}-${t}-${i}`}
                              tech={t}
                              size="xs"
                              variant="neutral"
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
