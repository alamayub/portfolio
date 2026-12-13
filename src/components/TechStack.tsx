import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Section, SectionHeader, GlassCard } from './ui';
import { TECH_STACK, SkillCategory, Skill } from '../constants/portfolio';
import { Sparkles, Terminal, Cpu, Bot, Search, X } from 'lucide-react';
import { cn } from '../lib/utils';

export function TechStack() {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState('');

  const categoryNames = ['All', ...TECH_STACK.map(c => c.category)];

  const filteredCategories = TECH_STACK.filter(category => {
    const matchesCategory = selectedCategory === 'All' || category.category === selectedCategory;
    const query = searchQuery.trim().toLowerCase();
    const matchesQuery = !query || 
      category.category.toLowerCase().includes(query) ||
      (category.description && category.description.toLowerCase().includes(query)) ||
      category.skills.some(s => s.name.toLowerCase().includes(query) || (s.badge && s.badge.toLowerCase().includes(query)));
    return matchesCategory && matchesQuery;
  });

  return (
    <Section id="skills" className="bg-neutral-100/50 dark:bg-neutral-900/30">
      <span className="text-xs font-bold uppercase tracking-[0.25em] text-indigo-600 dark:text-indigo-400 mb-2 block text-center">
        Engineering Toolkit & Modern Workflow
      </span>
      <SectionHeader 
        title="Technical Arsenal" 
        subtitle="Bridging core computer science foundations with state-of-the-art AI-augmented developer workflows."
      />

      {/* Featured AI Developer Tooling & Velocity Showcase Banner */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="mb-8 p-4 sm:p-6 md:p-7 glass-card rounded-2xl border-indigo-500/30 bg-gradient-to-br from-indigo-950/20 via-neutral-950/30 to-purple-950/20 relative overflow-hidden"
      >
        <div className="absolute top-0 right-0 w-80 h-80 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none -mr-20 -mt-20" />
        <div className="relative z-10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-2.5 py-0.5 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-600 dark:text-indigo-400 text-xs font-bold uppercase tracking-wider mb-2">
              <Sparkles size={12} className="animate-pulse" />
              <span>AI-Augmented Engineering Paradigm</span>
            </div>
            <h3 className="text-xl sm:text-2xl font-extrabold text-neutral-900 dark:text-white tracking-tight mb-2">
              Next-Gen Developer Velocity
            </h3>
            <p className="text-xs sm:text-sm text-neutral-600 dark:text-neutral-300 font-medium leading-relaxed">
              Modern software engineering isn't just about syntax—it's about leverage. I combine deep domain architecture and strict typing with agentic workflows across <strong className="text-indigo-600 dark:text-indigo-400 font-bold">Cursor</strong>, <strong className="text-amber-600 dark:text-amber-400 font-bold">Claude</strong>, <strong className="text-sky-600 dark:text-sky-400 font-bold">Google AI Studio</strong>, <strong className="text-violet-600 dark:text-violet-400 font-bold">GitHub Copilot</strong>, and <strong className="text-cyan-600 dark:text-cyan-400 font-bold">Antigravity</strong> to ship robust systems 3x faster without compromising code quality.
            </p>
          </div>

          <div className="flex flex-wrap lg:flex-col gap-2 w-full lg:w-auto shrink-0">
            <div className="flex items-center gap-2 px-3 py-2 rounded-xl bg-white/80 dark:bg-white/5 border border-neutral-200 dark:border-white/10 text-xs font-bold text-neutral-800 dark:text-neutral-200 shadow-xs">
              <Terminal size={14} className="text-indigo-500" />
              <span>Full-Stack AI IDE: Cursor</span>
            </div>
            <div className="flex items-center gap-2 px-3 py-2 rounded-xl bg-white/80 dark:bg-white/5 border border-neutral-200 dark:border-white/10 text-xs font-bold text-neutral-800 dark:text-neutral-200 shadow-xs">
              <Bot size={14} className="text-amber-500" />
              <span>Deep Reasoning: Claude 3.7</span>
            </div>
            <div className="flex items-center gap-2 px-3 py-2 rounded-xl bg-white/80 dark:bg-white/5 border border-neutral-200 dark:border-white/10 text-xs font-bold text-neutral-800 dark:text-neutral-200 shadow-xs">
              <Cpu size={14} className="text-cyan-500" />
              <span>Google AI Studio & Antigravity</span>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Filter and Search Bar */}
      <div className="flex flex-col gap-4 mb-8">
        <div className="relative max-w-md mx-auto w-full">
          <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-neutral-400" />
          <input
            type="text"
            placeholder="Search language, tool, or framework (e.g. Cursor, Dart, React)..."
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

        <div className="flex flex-wrap items-center justify-center gap-1.5 sm:gap-2 max-w-4xl mx-auto">
          {categoryNames.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={cn(
                "px-3 py-1.5 rounded-xl text-xs font-semibold uppercase tracking-wider transition-all",
                selectedCategory === cat
                  ? "bg-indigo-600 text-white shadow-md shadow-indigo-600/20"
                  : "bg-white dark:bg-white/5 text-neutral-500 hover:text-indigo-600 dark:hover:text-white border border-neutral-200 dark:border-white/10"
              )}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Grid of Categories and Skills */}
      <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 lg:gap-6">
        <AnimatePresence mode="popLayout">
          {filteredCategories.map((category: SkillCategory, idx: number) => (
            <motion.div
              key={category.category}
              layout
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ delay: idx * 0.04, duration: 0.3, ease: "easeOut" }}
            >
              <GlassCard className="h-full p-4 sm:p-5 lg:p-6 border-indigo-500/10 hover:border-indigo-500/30 group/card bg-white dark:bg-neutral-900/50 rounded-2xl flex flex-col justify-between">
                <div>
                  <div className="flex items-start justify-between gap-3 mb-3">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-indigo-500/10 flex items-center justify-center text-indigo-500 group-hover/card:bg-indigo-600 group-hover/card:text-white transition-all duration-300 shadow-xs border border-indigo-500/10 shrink-0 font-mono font-bold text-xs">
                        0{idx + 1}
                      </div>
                      <div>
                        <h3 className="text-base sm:text-lg font-bold text-neutral-900 dark:text-white tracking-tight leading-snug">
                          {category.category}
                        </h3>
                        {category.badge && (
                          <span className="text-[9px] font-bold uppercase tracking-widest text-indigo-500">
                            {category.badge}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>

                  {category.description && (
                    <p className="text-xs text-neutral-500 dark:text-neutral-400 font-medium mb-3.5 leading-relaxed">
                      {category.description}
                    </p>
                  )}

                  <div className="flex flex-wrap gap-2">
                    {category.skills.map((skill: Skill) => {
                      const IconComponent = skill.icon;
                      return (
                        <motion.div 
                          key={skill.name}
                          whileHover={{ y: -2, scale: 1.01 }}
                          className="flex items-center gap-2 py-1.5 px-2.5 sm:px-3 bg-neutral-50 dark:bg-white/5 backdrop-blur-md rounded-lg sm:rounded-xl border border-neutral-200 dark:border-white/10 hover:border-indigo-500/40 hover:bg-white dark:hover:bg-white/10 hover:shadow-xs transition-all duration-200 group/skill cursor-default"
                        >
                          <span className="shrink-0 transition-transform group-hover/skill:scale-110">
                            <IconComponent size={15} className="transition-colors" />
                          </span>
                          <span className="text-xs font-semibold text-neutral-800 dark:text-neutral-200 group-hover/skill:text-indigo-600 dark:group-hover/skill:text-indigo-400 transition-colors tracking-tight">
                            {skill.name}
                          </span>
                          {skill.badge && (
                            <span 
                              className="text-[9px] font-bold uppercase tracking-wider px-1.5 py-0.5 rounded-md bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 border border-indigo-500/20"
                            >
                              {skill.badge}
                            </span>
                          )}
                        </motion.div>
                      );
                    })}
                  </div>
                </div>

                <div className="mt-4 pt-3 border-t border-neutral-100 dark:border-white/5 flex items-center justify-between text-[11px] font-semibold text-neutral-400">
                  <span>{category.skills.length} Technologies</span>
                  <span className="text-indigo-500 group-hover/card:translate-x-1 transition-transform">Verified Stack &rarr;</span>
                </div>
              </GlassCard>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>

      {filteredCategories.length === 0 && (
        <div className="py-16 text-center">
          <GlassCard className="max-w-md mx-auto p-8 border-indigo-500/20 rounded-3xl">
            <p className="text-lg font-bold text-neutral-900 dark:text-white mb-2">No technologies found</p>
            <p className="text-sm text-neutral-500 dark:text-neutral-400 mb-6 font-medium">
              Try searching with another keyword or reset the category filter.
            </p>
            <button
              onClick={() => {
                setSelectedCategory('All');
                setSearchQuery('');
              }}
              className="px-6 py-2.5 bg-indigo-600 text-white rounded-xl text-xs font-semibold uppercase tracking-wider hover:bg-indigo-700 transition-all shadow-md"
            >
              Reset Filters
            </button>
          </GlassCard>
        </div>
      )}
    </Section>
  );
}
