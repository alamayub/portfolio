import { motion } from 'motion/react';
import { Section, SectionHeader } from './ui';
import { EXPERIENCE } from '../constants/portfolio';

export function Experience() {
  return (
    <Section id="experience">
      <SectionHeader
        kicker="Career history"
        title="Experience"
        as="h1"
        subtitle="Track record of architecting scalable systems, leading engineering teams, and shipping production software across mobile, desktop, and web."
      />

      <div className="border-t border-zinc-200 dark:border-zinc-800 divide-y divide-zinc-200 dark:divide-zinc-800">
        {EXPERIENCE.map((exp, idx) => (
          <motion.article
            key={idx}
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
            className="py-8 sm:py-10 grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-10"
          >
            {/* Left Meta Column */}
            <div className="md:col-span-4 space-y-1">
              <p className="font-mono text-xs tabular-nums text-zinc-600 dark:text-zinc-400">
                {exp.period}
              </p>
              <p className="text-sm font-medium text-zinc-900 dark:text-zinc-100">
                {exp.company}
              </p>
            </div>

            {/* Right Content Column */}
            <div className="md:col-span-8">
              <h2 className="font-display text-xl sm:text-2xl font-semibold text-zinc-900 dark:text-zinc-50 tracking-tight mb-2">
                {exp.role}
              </h2>

              <p className="text-sm sm:text-[15px] text-zinc-600 dark:text-zinc-400 leading-relaxed mb-5">
                {exp.desc}
              </p>

              <ul className="space-y-2 mb-5">
                {exp.highlights.map((h, i) => (
                  <li
                    key={i}
                    className="flex items-start gap-3 text-sm text-zinc-700 dark:text-zinc-300 leading-relaxed"
                  >
                    <span
                      aria-hidden="true"
                      className="text-zinc-300 dark:text-zinc-700 select-none mt-[2px]"
                    >
                      —
                    </span>
                    <span>{h}</span>
                  </li>
                ))}
              </ul>

              {exp.tech && (
                <p className="text-xs font-mono text-zinc-600 dark:text-zinc-400 pt-3 border-t border-zinc-100 dark:border-zinc-900">
                  {exp.tech.join(' · ')}
                </p>
              )}
            </div>
          </motion.article>
        ))}
      </div>
    </Section>
  );
}
