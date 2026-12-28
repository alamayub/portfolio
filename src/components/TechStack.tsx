import { useState } from 'react';
import { Section, SectionHeader } from './ui';
import { TECH_STACK, SkillCategory, Skill } from '../constants/portfolio';
import { Search, X } from 'lucide-react';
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
        kicker="Engineering toolkit"
        title="Skills & Stack"
        as="h1"
        subtitle="Core computer science foundations, production frameworks, and AI-augmented developer workflows."
      />

      {/* Minimal Workflow Note */}
      <div className="border-y border-zinc-200 dark:border-zinc-800 py-6 mb-10 grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8">
        <div className="md:col-span-4">
          <p className="text-xs font-medium text-zinc-600 dark:text-zinc-400">
            Daily workflow
          </p>
          <p className="font-display text-base font-semibold text-zinc-900 dark:text-zinc-100 mt-1">
            AI-augmented engineering
          </p>
        </div>
        <div className="md:col-span-8 space-y-2">
          <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
            Combining strict typing and architectural rigor with structured agentic
            workflows across <span className="text-zinc-900 dark:text-zinc-100 font-medium">Cursor</span>,{' '}
            <span className="text-zinc-900 dark:text-zinc-100 font-medium">Claude</span>,{' '}
            <span className="text-zinc-900 dark:text-zinc-100 font-medium">Google AI Studio</span>, and{' '}
            <span className="text-zinc-900 dark:text-zinc-100 font-medium">GitHub Copilot</span> to ship
            resilient software without sacrificing maintainability.
          </p>
        </div>
      </div>

      {/* Search & Category Filter */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
        <div className="relative flex-1 max-w-sm">
          <Search
            size={15}
            aria-hidden="true"
            className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500 dark:text-zinc-400"
          />
          <input
            type="text"
            aria-label="Filter languages, tools, frameworks"
            placeholder="Filter languages, tools, frameworks..."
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

        <div className="flex flex-wrap items-center gap-1.5">
          {categoryNames.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={cn(
                'px-2.5 py-1 rounded text-xs font-medium transition-colors cursor-pointer border',
                selectedCategory === cat
                  ? 'bg-zinc-900 dark:bg-zinc-100 text-white dark:text-zinc-950 border-zinc-900 dark:border-zinc-100'
                  : 'bg-transparent text-zinc-600 dark:text-zinc-400 border-zinc-200 dark:border-zinc-800 hover:text-zinc-900 dark:hover:text-zinc-100'
              )}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Hairline Specification Table */}
      <div className="border-t border-b border-zinc-200 dark:border-zinc-800 divide-y divide-zinc-200 dark:divide-zinc-800">
        {filteredCategories.map((category: SkillCategory) => (
          <div
            key={category.category}
            className="py-6 sm:py-7 grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-10"
          >
            <div className="md:col-span-4">
              <div className="flex items-baseline gap-2">
                <h2 className="font-display text-base font-semibold text-zinc-900 dark:text-zinc-50">
                  {category.category}
                </h2>
                <span className="font-mono text-[11px] tabular-nums text-zinc-600 dark:text-zinc-400">
                  {category.skills.length}
                </span>
              </div>
              {category.description && (
                <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 mt-1 leading-relaxed">
                  {category.description}
                </p>
              )}
            </div>

            <div className="md:col-span-8 flex flex-wrap gap-x-5 gap-y-2.5 items-center">
              {category.skills.map((skill: Skill) => {
                const IconComponent = skill.icon;
                return (
                  <div
                    key={skill.name}
                    className="inline-flex items-center gap-1.5 text-sm text-zinc-800 dark:text-zinc-200"
                  >
                    <IconComponent
                      size={14}
                      aria-hidden="true"
                      className="text-zinc-500 dark:text-zinc-400 shrink-0"
                    />
                    <span>{skill.name}</span>
                    {skill.badge && (
                      <span className="text-[11px] text-indigo-600 dark:text-indigo-400 font-normal">
                        ({skill.badge})
                      </span>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        ))}
      </div>

      {filteredCategories.length === 0 && (
        <div className="py-14 text-center">
          <p className="font-display text-base font-semibold text-zinc-900 dark:text-zinc-50 mb-1.5">
            No matching technologies
          </p>
          <p className="text-sm text-zinc-600 dark:text-zinc-400 mb-5">
            Try another keyword or clear the active category.
          </p>
          <button
            onClick={() => {
              setSelectedCategory('All');
              setSearchQuery('');
            }}
            className="px-4 py-2 bg-zinc-900 dark:bg-zinc-50 text-white dark:text-zinc-950 rounded-md text-xs font-medium cursor-pointer"
          >
            Reset filters
          </button>
        </div>
      )}
    </Section>
  );
}
