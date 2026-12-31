import { motion } from 'motion/react';
import { Award, Languages } from 'lucide-react';
import { Section, SectionHeader } from './ui';
import { EDUCATION_DATA, PERSONAL_INFO } from '../constants/portfolio';

export function Education() {
  const { degree, previousEducation = [], certifications, learningTracks } = EDUCATION_DATA;

  return (
    <Section id="learning">
      <SectionHeader
        kicker="Credentials"
        title="Education"
        as="h1"
        subtitle="Formal computer science foundations paired with ongoing research in distributed systems and modern client engineering."
      />

      {/* Academic Timeline (Hairline Editorial Rows) */}
      <div className="border-t border-b border-zinc-200 dark:border-zinc-800 divide-y divide-zinc-200 dark:divide-zinc-800 mb-14 sm:mb-16">
        <div className="py-8 sm:py-10 grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-10">
          <div className="md:col-span-4 space-y-1">
            <p className="font-mono text-xs tabular-nums text-zinc-600 dark:text-zinc-400">
              {degree.period}
            </p>
            <p className="text-sm font-medium text-zinc-900 dark:text-zinc-100">
              {degree.institution}
            </p>
            <p className="text-xs text-indigo-600 dark:text-indigo-400">
              {degree.badge}
            </p>
          </div>

          <div className="md:col-span-8">
            <h2 className="font-display text-xl sm:text-2xl font-semibold text-zinc-900 dark:text-zinc-50 tracking-tight mb-1">
              {degree.title}
            </h2>
            <p className="text-sm text-zinc-600 dark:text-zinc-400 mb-5">
              {degree.major}
            </p>

            <p className="text-xs font-medium text-zinc-600 dark:text-zinc-400 mb-2">
              Core coursework
            </p>
            <p className="text-sm text-zinc-700 dark:text-zinc-300 leading-relaxed mb-6">
              {degree.coursework.join(' · ')}
            </p>

            <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed pt-5 border-t border-zinc-100 dark:border-zinc-900">
              Beyond formal coursework, I dedicate focused study time to distributed
              systems literature, WebAssembly memory profiling, local-first CRDT
              protocols, and structured LLM reasoning workflows.
            </p>
          </div>
        </div>

        {previousEducation.map((edu, idx) => (
          <div
            key={idx}
            className="py-6 sm:py-7 grid grid-cols-1 md:grid-cols-12 gap-2 md:gap-10 items-baseline"
          >
            <div className="md:col-span-4 space-y-1">
              <p className="font-mono text-xs tabular-nums text-zinc-600 dark:text-zinc-400">
                {edu.period}
              </p>
              <p className="text-sm font-medium text-zinc-900 dark:text-zinc-100">
                {edu.institution}
              </p>
              {edu.badge && (
                <p className="text-xs text-zinc-600 dark:text-zinc-400">
                  {edu.badge}
                </p>
              )}
            </div>

            <div className="md:col-span-8">
              <h3 className="font-display text-lg font-semibold text-zinc-900 dark:text-zinc-50 tracking-tight mb-0.5">
                {edu.title}
              </h3>
              <p className="text-sm text-zinc-600 dark:text-zinc-400">
                {edu.major}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Certifications Ledger */}
      <div className="mb-14 sm:mb-16">
        <div className="mb-6">
          <p className="text-xs font-medium text-zinc-600 dark:text-zinc-400 mb-1.5">
            Verified credentials
          </p>
          <h2 className="inline-flex items-center gap-2 font-display text-2xl font-semibold tracking-[-0.02em] text-zinc-900 dark:text-zinc-50">
            <Award size={20} strokeWidth={1.75} aria-hidden="true" className="text-indigo-600 dark:text-indigo-400 shrink-0" />
            <span>Certifications</span>
          </h2>
        </div>

        <div className="border-t border-b border-zinc-200 dark:border-zinc-800 divide-y divide-zinc-200 dark:divide-zinc-800">
          {certifications.map((cert, idx) => (
            <div
              key={idx}
              className="py-5 grid grid-cols-1 md:grid-cols-12 gap-1.5 md:gap-8 items-baseline"
            >
              <div className="md:col-span-3 flex items-baseline gap-3">
                <span className="font-mono text-xs tabular-nums text-zinc-600 dark:text-zinc-400 shrink-0">
                  {cert.year}
                </span>
                <span className="text-xs font-medium text-zinc-600 dark:text-zinc-400">
                  {cert.issuer}
                </span>
              </div>
              <div className="md:col-span-9">
                <h3 className="font-display text-base font-semibold text-zinc-900 dark:text-zinc-100">
                  {cert.title}
                </h3>
                <p className="text-sm text-zinc-600 dark:text-zinc-400 mt-0.5 leading-relaxed">
                  {cert.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Spoken Languages */}
      <div className="mb-14 sm:mb-16">
        <div className="mb-6">
          <p className="text-xs font-medium text-zinc-600 dark:text-zinc-400 mb-1.5">
            Communication
          </p>
          <h2 className="inline-flex items-center gap-2 font-display text-2xl font-semibold tracking-[-0.02em] text-zinc-900 dark:text-zinc-50">
            <Languages size={20} strokeWidth={1.75} aria-hidden="true" className="text-indigo-600 dark:text-indigo-400 shrink-0" />
            <span>Languages</span>
          </h2>
        </div>

        <div className="border-t border-b border-zinc-200 dark:border-zinc-800 grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-zinc-200 dark:divide-zinc-800">
          {PERSONAL_INFO.languages.map((lang) => (
            <div key={lang.name} className="py-5 sm:px-6 first:sm:pl-0 last:sm:pr-0">
              <p className="font-display text-base font-semibold text-zinc-900 dark:text-zinc-100">
                {lang.name}
              </p>
              <p className="text-xs text-zinc-600 dark:text-zinc-400 mt-0.5">
                {lang.proficiency}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Active Specialization Tracks */}
      <div>
        <div className="mb-8">
          <p className="text-xs font-medium text-zinc-600 dark:text-zinc-400 mb-1.5">
            Ongoing research
          </p>
          <h2 className="font-display text-2xl font-semibold tracking-[-0.02em] text-zinc-900 dark:text-zinc-50">
            Active engineering specializations
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-8 border-t border-zinc-200 dark:border-zinc-800 pt-8">
          {learningTracks.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.03, duration: 0.22, ease: 'easeOut' }}
            >
              <div className="flex items-center gap-2.5 mb-2">
                <item.icon
                  size={16}
                  aria-hidden="true"
                  className="text-indigo-600 dark:text-indigo-400 shrink-0"
                />
                <h3 className="font-display text-sm sm:text-base font-semibold text-zinc-900 dark:text-zinc-100">
                  {item.title}
                </h3>
              </div>
              <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
                {item.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </Section>
  );
}
