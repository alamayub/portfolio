import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Section, SectionHeader, GlassCard, Badge, Image } from './ui';
import { TechBadge } from './TechBadge';
import { PROJECTS } from '../constants/portfolio';
import { Github, ExternalLink, ArrowRight, X, Layers, Zap, Info, Search, Lock } from 'lucide-react';
import { cn } from '../lib/utils';

export function Projects() {
  const [selectedProject, setSelectedProject] = useState<typeof PROJECTS[0] | null>(null);
  const [activeCategory, setActiveCategory] = useState('All');
  const [activeTech, setActiveTech] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    if (selectedProject) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [selectedProject]);

  const categories = ['All', 'Professional', 'Personal'];
  const allTech = ['All', ...Array.from(new Set(PROJECTS.flatMap(p => p.tech)))].sort((a, b) => {
    if (a === 'All') return -1;
    if (b === 'All') return 1;
    return a.localeCompare(b);
  });

  const filteredProjects = PROJECTS.filter(project => {
    const categoryMatch = activeCategory === 'All' || project.category === activeCategory;
    const techMatch = activeTech === 'All' || project.tech.includes(activeTech);
    const query = searchQuery.trim().toLowerCase();
    const searchMatch = !query || 
      project.title.toLowerCase().includes(query) ||
      project.description.toLowerCase().includes(query) ||
      project.features.some(f => f.toLowerCase().includes(query)) ||
      project.tech.some(t => t.toLowerCase().includes(query));
    return categoryMatch && techMatch && searchMatch;
  });

  return (
    <Section id="projects">
      <span className="text-xs font-bold uppercase tracking-[0.25em] text-indigo-600 dark:text-indigo-400 mb-2 block text-center">
        Engineered Systems · {PROJECTS.length} Selected Works
      </span>
      <SectionHeader 
        title="Featured Works" 
        subtitle="Exploring the intersections of AI, real-time data, and mobile excellence through high-impact engineering."
      />

      {/* Search & Filters */}
      <div className="flex flex-col gap-4 mb-8">
        <div className="relative max-w-md mx-auto w-full">
          <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-neutral-400" />
          <input
            type="text"
            placeholder="Search by keyword, tech, or feature..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-11 pr-10 py-2.5 sm:py-3 bg-white dark:bg-white/5 border border-neutral-200 dark:border-white/10 rounded-xl sm:rounded-2xl text-sm font-medium text-neutral-900 dark:text-white placeholder:text-neutral-400 focus:outline-none focus:border-indigo-500 transition-colors shadow-sm"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery('')}
              className="absolute right-3.5 top-1/2 -translate-y-1/2 text-neutral-400 hover:text-white"
            >
              <X size={16} />
            </button>
          )}
        </div>
        <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-2.5">
          <span className="text-xs font-semibold uppercase tracking-wider text-neutral-400 mr-1 sm:mr-2">Category:</span>
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={cn(
                "px-3 py-1.5 sm:px-3.5 sm:py-2 rounded-xl text-xs font-semibold uppercase tracking-wider transition-all",
                activeCategory === cat 
                  ? "bg-indigo-600 text-white shadow-md shadow-indigo-600/20" 
                  : "bg-white dark:bg-white/5 text-neutral-500 hover:text-indigo-600 border border-neutral-200 dark:border-white/10"
              )}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-center justify-center gap-1.5 sm:gap-2 max-w-4xl mx-auto">
          <span className="text-xs font-semibold uppercase tracking-wider text-neutral-400 mr-1 sm:mr-2">Tech Stack:</span>
          {allTech.map((tech) => (
            <button
              key={tech}
              onClick={() => setActiveTech(tech)}
              className={cn(
                "px-2.5 py-1 sm:px-3 sm:py-1.5 rounded-lg text-[10px] font-semibold uppercase tracking-wider transition-all",
                activeTech === tech
                  ? "bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 border border-indigo-500/30"
                  : "bg-white dark:bg-white/5 text-neutral-400 hover:text-neutral-600 dark:hover:text-white border border-neutral-200 dark:border-white/10"
              )}
            >
              {tech}
            </button>
          ))}
        </div>
      </div>

      <motion.div 
        layout
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 lg:gap-6"
      >
        <AnimatePresence mode="popLayout">
          {filteredProjects.map((project) => (
            <motion.div
              key={project.id}
              layoutId={`project-${project.id}`}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 15 }}
              whileHover={{ y: -4 }}
              transition={{ duration: 0.25, ease: "easeOut" }}
              onClick={() => setSelectedProject(project)}
              className="cursor-pointer group"
            >
            <GlassCard className="p-0 overflow-hidden border-transparent hover:border-indigo-500/40 transition-colors duration-200 shadow-lg hover:shadow-xl rounded-2xl flex flex-col justify-between h-full" hover={false}>
              <div>
                <div className="relative aspect-[16/10] overflow-hidden">
                  <Image 
                    src={project.image} 
                    alt={project.title}
                    className={project.imageContain ? "w-full h-full bg-white dark:bg-neutral-900 p-2.5 sm:p-3" : "w-full h-full"}
                    imgClassName={project.imageContain ? "object-contain" : undefined}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-neutral-950 via-transparent to-transparent opacity-80" />
                  <div className="absolute top-2.5 left-2.5 sm:top-3 sm:left-3 flex flex-wrap gap-1.5">
                    {project.tech.slice(0, 3).map((t, i) => (
                      <TechBadge 
                        key={`${project.id}-${t}-${i}`} 
                        tech={t}
                        size="xs"
                      />
                    ))}
                  </div>
                </div>
                <div className="p-4 sm:p-5">
                  <h3 className="text-base sm:text-lg font-bold text-neutral-900 dark:text-white mb-1.5 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors tracking-tight">
                    {project.title}
                  </h3>
                  <p className="text-neutral-500 dark:text-neutral-400 font-medium text-xs sm:text-sm line-clamp-2 mb-3 leading-relaxed">
                    {project.description}
                  </p>
                  <div className="flex flex-wrap gap-1.5 pt-0.5">
                    {project.tech.slice(0, 4).map((t, i) => (
                      <TechBadge 
                        key={`body-${project.id}-${t}-${i}`} 
                        tech={t} 
                        size="xs" 
                      />
                    ))}
                    {project.tech.length > 4 && (
                      <span className="text-[10px] font-semibold text-neutral-400 dark:text-neutral-500 self-center px-1">
                        +{project.tech.length - 4} more
                      </span>
                    )}
                  </div>
                </div>
              </div>
              <div className="px-4 pb-4 sm:px-5 sm:pb-5 pt-0 flex items-center justify-between">
                <div className="flex items-center text-indigo-500 font-semibold text-xs uppercase tracking-wider gap-1.5">
                  Open Project <ArrowRight size={13} strokeWidth={2.5} className="group-hover:translate-x-1 transition-transform" />
                </div>
                <div className="flex gap-2">
                  <Github size={15} className="text-neutral-400 opacity-0 group-hover:opacity-100 transition-all delay-100" />
                  <ExternalLink size={15} className="text-neutral-400 opacity-0 group-hover:opacity-100 transition-all delay-200" />
                </div>
              </div>
            </GlassCard>
          </motion.div>
        ))}
        </AnimatePresence>
      </motion.div>

      {filteredProjects.length === 0 && (
        <div className="py-16 text-center">
          <GlassCard className="max-w-md mx-auto p-8 border-indigo-500/20">
            <p className="text-lg font-bold text-neutral-900 dark:text-white mb-2">No projects match your filter</p>
            <p className="text-sm text-neutral-500 dark:text-neutral-400 mb-6 font-medium">
              Try clearing your search terms or selecting a different category.
            </p>
            <button
              onClick={() => {
                setActiveCategory('All');
                setActiveTech('All');
                setSearchQuery('');
              }}
              className="px-6 py-2.5 bg-indigo-600 text-white rounded-xl text-xs font-semibold uppercase tracking-wider hover:bg-indigo-700 transition-all shadow-md"
            >
              Reset All Filters
            </button>
          </GlassCard>
        </div>
      )}

      {/* Project Detail Modal */}
      <AnimatePresence>
        {selectedProject && (
          <div className="fixed inset-0 z-[80] flex items-center justify-center p-2 sm:p-4 md:p-6 overflow-hidden">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedProject(null)}
              className="absolute inset-0 bg-neutral-900/90 dark:bg-neutral-950/98 backdrop-blur-xl"
            />
            
            <motion.div
              layoutId={`project-${selectedProject.id}`}
              className="glass-card w-full max-w-5xl max-h-[92vh] z-10 border-indigo-500/30 rounded-2xl sm:rounded-3xl shadow-[0_0_80px_rgba(99,102,241,0.2)] overflow-hidden flex flex-col"
            >
              <div className="flex-1 overflow-y-auto w-full h-full">
                <div className="relative aspect-[16/10] sm:aspect-[21/8]">
                  <Image 
                    src={selectedProject.image} 
                    alt={selectedProject.title}
                    className={selectedProject.imageContain ? "w-full h-full bg-white dark:bg-neutral-900 p-6 sm:p-8" : "w-full h-full"}
                    imgClassName={selectedProject.imageContain ? "object-contain" : undefined}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-neutral-950/90 via-neutral-950/40 to-transparent" />
                  <motion.button 
                    whileHover={{ rotate: 90 }}
                    whileTap={{ opacity: 0.75 }}
                    onClick={() => setSelectedProject(null)}
                    className="absolute top-3 right-3 sm:top-4 sm:right-4 p-2 sm:p-2.5 bg-neutral-950/60 hover:bg-neutral-950 backdrop-blur-md rounded-xl text-white transition-all duration-300 border border-white/20 z-10"
                    aria-label="Close modal"
                  >
                    <X size={18} />
                  </motion.button>

                  <div className="absolute bottom-3 left-3 sm:bottom-6 sm:left-6 right-3 sm:right-6">
                    <div className="flex items-center gap-2 mb-1.5 sm:mb-2">
                      <Badge variant="indigo" className="px-2.5 py-0.5 font-semibold uppercase text-[10px] tracking-wider">
                        Live Project
                      </Badge>
                    </div>
                    <h2 
                      className="text-xl sm:text-3xl lg:text-4xl font-extrabold text-white tracking-tight leading-tight mb-1"
                      style={{ textWrap: 'balance' }}
                    >
                      {selectedProject.title}
                    </h2>
                  </div>
                </div>

                <div className="p-4 sm:p-6 lg:p-8">
                  <div className="flex flex-col lg:flex-row justify-between items-start gap-4 sm:gap-6 mb-6 sm:mb-8">
                    <div className="lg:max-w-2xl">
                      <div className="flex items-center gap-2 mb-2 sm:mb-3">
                        <div className="w-8 sm:w-10 h-0.5 bg-indigo-500" />
                        <span className="text-[11px] font-bold uppercase tracking-wider text-neutral-400">Executive Summary</span>
                      </div>
                      <p className="text-base sm:text-lg lg:text-xl font-bold text-neutral-800 dark:text-neutral-200 leading-[1.35] italic">
                        "{selectedProject.description}"
                      </p>
                    </div>
                    <div className="flex flex-wrap items-center gap-2.5 w-full sm:w-auto shrink-0">
                      {selectedProject.github ? (
                        <motion.a 
                          whileHover={{ y: -2 }}
                          whileTap={{ y: 0 }}
                          href={selectedProject.github}
                          target="_blank"
                          rel="noreferrer"
                          className="flex-1 sm:flex-none flex items-center justify-center gap-2 px-4 py-2.5 bg-white dark:bg-white/5 hover:bg-neutral-50 dark:hover:bg-white/10 border border-neutral-300 dark:border-white/10 text-neutral-900 dark:text-white transition-all rounded-xl font-semibold uppercase tracking-wider text-xs shadow-xs"
                        >
                          <Github size={15} />
                          Source Code
                        </motion.a>
                      ) : (
                        <div className="flex items-center gap-2 px-3.5 py-2 bg-neutral-100 dark:bg-white/5 border border-neutral-200 dark:border-white/10 text-neutral-500 rounded-xl text-xs font-semibold">
                          <Lock size={13} className="text-neutral-400" />
                          <span>Enterprise Codebase (NDA)</span>
                        </div>
                      )}
                      {selectedProject.live ? (
                        <motion.a 
                          whileHover={{ y: -2 }}
                          whileTap={{ y: 0 }}
                          href={selectedProject.live} 
                          target="_blank" 
                          rel="noreferrer"
                          className="flex-1 sm:flex-none flex items-center justify-center gap-2 px-4 py-2.5 bg-indigo-600 text-white hover:bg-indigo-700 transition-all rounded-xl font-semibold uppercase tracking-wider text-xs shadow-md glow-indigo"
                        >
                          <ExternalLink size={15} />
                          Live Demo
                        </motion.a>
                      ) : (
                        <div className="flex items-center gap-2 px-3.5 py-2 bg-neutral-100 dark:bg-white/5 border border-neutral-200 dark:border-white/10 text-neutral-500 rounded-xl text-xs font-semibold">
                          <span>Internal Platform</span>
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 sm:gap-8">
                    <div className="lg:col-span-2 space-y-5 sm:space-y-6">
                      <div>
                        <h4 className="text-xs uppercase tracking-wider font-bold text-indigo-600 dark:text-indigo-400 mb-2 sm:mb-3 flex items-center gap-2">
                          <Info size={16} strokeWidth={2.5} /> The Challenge
                        </h4>
                        <p className="text-neutral-600 dark:text-neutral-300 leading-relaxed text-sm sm:text-base font-medium opacity-90" style={{ textWrap: 'pretty' }}>
                          {selectedProject.problem}
                        </p>
                      </div>
                      <div>
                        <h4 className="text-xs uppercase tracking-wider font-bold text-indigo-600 dark:text-indigo-400 mb-2 sm:mb-3 flex items-center gap-2">
                          <Layers size={16} strokeWidth={2.5} /> Architectural Insights
                        </h4>
                        <div className="glass-card p-4 sm:p-5 border-indigo-500/10 bg-indigo-500/5 rounded-xl sm:rounded-2xl">
                          <p className="text-neutral-700 dark:text-neutral-300 leading-relaxed font-semibold italic text-xs sm:text-sm">
                            {selectedProject.architecture}
                          </p>
                        </div>
                      </div>
                    </div>

                    <div className="space-y-5 sm:space-y-6">
                      <div>
                        <h4 className="text-xs uppercase tracking-wider font-bold text-indigo-600 dark:text-indigo-400 mb-2 sm:mb-3 flex items-center gap-2">
                          <Zap size={16} strokeWidth={2.5} /> Core Capabilities
                        </h4>
                        <div className="grid grid-cols-1 gap-2">
                          {selectedProject.features.map((f, i) => (
                            <div key={i} className="flex items-center gap-2.5 p-2.5 sm:p-3 bg-neutral-50 dark:bg-white/5 border border-neutral-100 dark:border-white/5 rounded-xl group/feat">
                              <span className="w-1.5 h-1.5 bg-indigo-500 rounded-full transition-colors shrink-0" />
                              <span className="text-xs font-semibold text-neutral-800 dark:text-neutral-200 tracking-tight">{f}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                      <div>
                        <h4 className="text-xs uppercase tracking-wider font-bold text-indigo-500 mb-2 sm:mb-3">Technologies Integrated</h4>
                        <div className="flex flex-wrap gap-1.5 sm:gap-2">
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
