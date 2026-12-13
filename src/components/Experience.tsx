import { motion } from 'motion/react';
import { Section, SectionHeader, GlassCard } from './ui';
import { EXPERIENCE } from '../constants/portfolio';
import { Briefcase, CheckCircle2 } from 'lucide-react';

export function Experience() {
  return (
    <Section
      id="experience"
      className="bg-zinc-100/70 dark:bg-zinc-900/35 border-y border-zinc-200/70 dark:border-zinc-800/70"
    >
      <SectionHeader
        kicker="Career Trajectory"
        title="Professional Journey"
        as="h1"
        subtitle="A proven track record of architecting scalable systems and leading high-performance engineering teams."
      />

      <div className="relative max-w-5xl mx-auto">
        {/* Crisp Vertical Spine */}
        <div className="absolute left-4 md:left-1/2 top-2 bottom-2 w-[2px] bg-zinc-200 dark:bg-zinc-800 -translate-x-1/2 overflow-hidden">
          <motion.div
            initial={{ scaleY: 0 }}
            whileInView={{ scaleY: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="w-full h-full origin-top bg-indigo-600 dark:bg-indigo-500"
          />
        </div>

        <div className="space-y-8 md:space-y-12">
          {EXPERIENCE.map((exp, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
              className={`relative flex flex-col md:flex-row items-start md:items-center gap-4 md:gap-8 ${
                idx % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
              }`}
            >
              {/* Timeline Node */}
              <div className="absolute left-4 md:left-1/2 -translate-x-1/2 top-5 md:top-1/2 md:-translate-y-1/2 w-8 h-8 bg-white dark:bg-zinc-900 rounded-full border-2 border-indigo-600 dark:border-indigo-400 z-10 flex items-center justify-center shadow-xs">
                <Briefcase size={14} className="text-indigo-600 dark:text-indigo-400" />
              </div>

              <div
                className={`w-full pl-11 sm:pl-12 md:pl-0 md:w-[46%] flex ${
                  idx % 2 === 0 ? 'justify-end' : 'justify-start'
                }`}
              >
                <GlassCard className="w-full p-5 sm:p-6">
                  <div className="flex items-center justify-between gap-2 mb-3 flex-wrap">
                    <span className="font-mono text-xs font-semibold tabular-nums text-indigo-600 dark:text-indigo-400">
                      {exp.period}
                    </span>
                    <span className="text-[11px] font-medium text-zinc-500 dark:text-zinc-400">
                      {exp.company}
                    </span>
                  </div>

                  <h3 className="font-display text-lg sm:text-xl font-bold text-zinc-900 dark:text-white mb-2 leading-snug tracking-tight">
                    {exp.role}
                  </h3>

                  <p className="text-zinc-600 dark:text-zinc-400 mb-4 text-xs sm:text-sm leading-relaxed">
                    {exp.desc}
                  </p>

                  <ul className="space-y-2">
                    {exp.highlights.map((h, i) => (
                      <li
                        key={i}
                        className="flex items-start gap-2.5 text-xs sm:text-sm text-zinc-700 dark:text-zinc-300 leading-snug"
                      >
                        <CheckCircle2
                          size={14}
                          className="text-indigo-600 dark:text-indigo-400 mt-0.5 shrink-0"
                        />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>

                  {exp.tech && (
                    <div className="flex flex-wrap gap-1.5 mt-5 pt-4 border-t border-zinc-100 dark:border-zinc-800">
                      {exp.tech.map((t: string, tIdx: number) => (
                        <span
                          key={tIdx}
                          className="px-2 py-0.5 rounded-md text-[11px] font-medium bg-zinc-100 dark:bg-zinc-800/80 text-zinc-700 dark:text-zinc-300 border border-zinc-200/70 dark:border-zinc-700/70"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  )}
                </GlassCard>
              </div>
              <div className="hidden md:block w-[46%]" />
            </motion.div>
          ))}
        </div>
      </div>
    </Section>
  );
}
