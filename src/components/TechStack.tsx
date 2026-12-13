import { useState } from 'react';
import { motion } from 'motion/react';
import { Section, SectionHeader, GlassCard } from './ui';
import { TECH_STACK, SkillCategory, Skill } from '../constants/portfolio';
import { Terminal, Cpu, Bot, Search, X } from 'lucide-react';
import { cn } from '../lib/utils';

export function TechStack() {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState('');

  const categoryNames = ['All', ...TECH_STACK.map((c) => c.category)];

  const filteredCategories = TECH_STACK.filter((category) => {
    const matchesCategory =
      selectedCategory === 'All' || category.category === selectedCategory;
    const query = searchQuery.trim().toLowerCase();
    const matchesQuery =
      !query ||
      category.category.toLowerCase().includes(query) ||
      (category.description &&
        category.description.toLowerCase().includes(query)) ||
      category.skills.some(
        (s) =>
          s.name.toLowerCase().includes(query) ||
          (s.badge && s.badge.toLowerCase().includes(query))
      );
    return matchesCategory && matchesQuery;
  });

  return (
    <Section id="skills">
      <SectionHeader
        kicker="Engineering Toolkit & Modern Workflow"
        title="Technical Arsenal"
        as="h1"
        subtitle="Bridging core computer science foundations with AI-augmented developer workflows."
      />

      {/* AI Developer Tooling Feature Callout */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.25, ease: 'easeOut' }}
        className="mb-8 p-6 sm:p-8 bg-white dark:bg-zinc-900 border border-zinc-200/85 dark:border-zinc-800 rounded-2xl shadow-xs"
      >
        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-indigo-600 dark:text-indigo-400 mb-2">
              AI-Augmented Engineering
            </p>
            <h3 className="font-display text-xl sm:text-2xl font-bold text-zinc-900 dark:text-white tracking-tight mb-2.5">
              Next-Gen Developer Velocity
            </h3>
            <p className="text-sm text-zinc-600 dark:text-zinc-300 leading-relaxed">
              Modern software engineering combines deep domain architecture and
              strict typing with structured agentic workflows across{' '}
              <strong className="text-zinc-900 dark:text-white font-semibold">
                Cursor
              </strong>
              ,{' '}
              <strong className="text-zinc-900 dark:text-white font-semibold">
                Claude
              </strong>
              ,{' '}
              <strong className="text-zinc-900 dark:text-white font-semibold">
                Google AI Studio
              </strong>
              , and{' '}
              <strong className="text-zinc-900 dark:text-white font-semibold">
                GitHub Copilot
              </strong>{' '}
              to ship resilient systems rapidly without compromising code
              quality.
            </p>
          </div>

          <div className="flex flex-wrap lg:flex-col gap-2 w-full lg:w-auto shrink-0">
            <div className="flex items-center gap-2.5 px-3.5 py-2 rounded-xl bg-zinc-50 dark:bg-zinc-800/60 border border-zinc-200/80 dark:border-zinc-700/70 text-xs font-medium text-zinc-800 dark:text-zinc-200">
              <Terminal size={14} className="text-indigo-600 dark:text-indigo-400" />
              <span>Primary IDE: Cursor</span>
            </div>
            <div className="flex items-center gap-2.5 px-3.5 py-2 rounded-xl bg-zinc-50 dark:bg-zinc-800/60 border border-zinc-200/80 dark:border-zinc-700/70 text-xs font-medium text-zinc-800 dark:text-zinc-200">
              <Bot size={14} className="text-indigo-600 dark:text-indigo-400" />
              <span>Deep Reasoning: Claude 3.7</span>
            </div>
            <div className="flex items-center gap-2.5 px-3.5 py-2 rounded-xl bg-zinc-50 dark:bg-zinc-800/60 border border-zinc-200/80 dark:border-zinc-700/70 text-xs font-medium text-zinc-800 dark:text-zinc-200">
              <Cpu size={14} className="text-indigo-600 dark:text-indigo-400" />
              <span>Google AI Studio & Antigravity</span>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Search & Category Filter */}
      <div className="bg-white dark:bg-zinc-900/80 border border-zinc-200/85 dark:border-zinc-800/85 rounded-2xl p-4 sm:p-5 mb-8 space-y-4">
        <div className="relative max-w-md mx-auto w-full">
          <Search
            size={16}
            className="absolute left-3.5 top-1/2 -translate-y-1/2 text-zinc-400"
          />
          <input
            type="text"
            placeholder="Search language, tool, or framework..."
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

        <div className="flex flex-wrap items-center justify-center gap-1.5 max-w-4xl mx-auto">
          {categoryNames.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={cn(
                'px-3 py-1.5 rounded-lg text-xs font-medium transition-colors cursor-pointer border',
                selectedCategory === cat
                  ? 'bg-indigo-600 text-white border-indigo-600'
                  : 'bg-zinc-50 dark:bg-zinc-800/50 text-zinc-600 dark:text-zinc-400 border-zinc-200/80 dark:border-zinc-700/70 hover:text-zinc-900 dark:hover:text-white'
              )}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Category Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {filteredCategories.map((category: SkillCategory) => (
          <GlassCard
            key={category.category}
            className="h-full p-5 sm:p-6 flex flex-col justify-between"
          >
            <div>
              <div className="flex items-start justify-between gap-3 mb-2">
                <div>
                  <h3 className="font-display text-lg font-bold text-zinc-900 dark:text-white tracking-tight leading-snug">
                    {category.category}
                  </h3>
                  {category.badge && (
                    <span className="text-[11px] font-medium text-indigo-600 dark:text-indigo-400">
                      {category.badge}
                    </span>
                  )}
                </div>
                <span className="font-mono text-xs text-zinc-400 tabular-nums shrink-0">
                  {category.skills.length}
                </span>
              </div>

              {category.description && (
                <p className="text-xs sm:text-sm text-zinc-500 dark:text-zinc-400 mb-4 leading-relaxed">
                  {category.description}
                </p>
              )}

              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill: Skill) => {
                  const IconComponent = skill.icon;
                  return (
                    <div
                      key={skill.name}
                      className="flex items-center gap-2 py-1.5 px-2.5 bg-zinc-50 dark:bg-zinc-800/60 rounded-lg border border-zinc-200/80 dark:border-zinc-700/70 text-xs font-medium text-zinc-800 dark:text-zinc-200"
                    >
                      <IconComponent size={14} className="shrink-0" />
                      <span>{skill.name}</span>
                      {skill.badge && (
                        <span className="text-[10px] font-medium px-1.5 py-0.5 rounded bg-indigo-50 dark:bg-indigo-500/15 text-indigo-600 dark:text-indigo-300">
                          {skill.badge}
                        </span>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </GlassCard>
        ))}
      </div>

      {filteredCategories.length === 0 && (
        <div className="py-14 text-center">
          <GlassCard className="max-w-md mx-auto p-8" hover={false}>
            <p className="font-display text-lg font-bold text-zinc-900 dark:text-white mb-2">
              No technologies found
            </p>
            <p className="text-sm text-zinc-500 dark:text-zinc-400 mb-6">
              Try searching with another keyword or reset the category filter.
            </p>
            <button
              onClick={() => {
                setSelectedCategory('All');
                setSearchQuery('');
              }}
              className="px-5 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs font-semibold transition-colors cursor-pointer"
            >
              Reset Filters
            </button>
          </GlassCard>
        </div>
      )}
    </Section>
  );
}
