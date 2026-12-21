import { motion } from 'motion/react';
import { Section, SectionHeader, Image } from './ui';
import { ABOUT_ME, PERSONAL_INFO } from '../constants/portfolio';

export function About() {
  return (
    <Section id="about">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start mb-16 sm:mb-20">
        <div className="lg:col-span-7">
          <SectionHeader
            kicker="Biography"
            title={ABOUT_ME.title}
            align="left"
            as="h1"
            subtitle="Bridging high-level distributed systems architecture with fluid, resilient client applications."
            className="mb-8"
          />

          <div className="space-y-4 text-zinc-600 dark:text-zinc-400 text-sm sm:text-[15px] leading-relaxed mb-8">
            {ABOUT_ME.content.split('\n\n').map((para, i) => (
              <p key={i}>{para}</p>
            ))}
          </div>

          <div className="pt-6 border-t border-zinc-200 dark:border-zinc-800">
            <p className="text-xs font-medium text-zinc-500 dark:text-zinc-400 mb-4">
              Core focus areas
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-2.5 gap-x-6">
              {ABOUT_ME.focus.map((item: string, i: number) => (
                <div
                  key={i}
                  className="flex items-start gap-2.5 text-sm text-zinc-800 dark:text-zinc-200"
                >
                  <span
                    aria-hidden="true"
                    className="text-indigo-600 dark:text-indigo-400 font-mono text-xs mt-0.5"
                  >
                    +
                  </span>
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-5 max-w-sm lg:max-w-none w-full"
        >
          <div className="aspect-[4/4.6] rounded-xl overflow-hidden bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800">
            <Image
              src={PERSONAL_INFO.avatar}
              alt={PERSONAL_INFO.name}
              referrerPolicy="no-referrer"
              className="w-full h-full"
              imgClassName="object-cover object-top"
            />
          </div>
          <div className="mt-3 flex items-baseline justify-between gap-3 text-xs">
            <div>
              <p className="font-medium text-zinc-900 dark:text-zinc-100">
                {PERSONAL_INFO.name}
              </p>
              <p className="text-zinc-500 dark:text-zinc-400">
                {PERSONAL_INFO.location}
              </p>
            </div>
            <span className="font-mono tabular-nums text-zinc-500 dark:text-zinc-400">
              5+ yrs experience
            </span>
          </div>
        </motion.div>
      </div>

      {/* Flush Metrics Band */}
      <div className="border-y border-zinc-200 dark:border-zinc-800 grid grid-cols-2 md:grid-cols-4 divide-y md:divide-y-0 md:divide-x divide-zinc-200 dark:divide-zinc-800 mb-16 sm:mb-20">
        {PERSONAL_INFO.stats.map((stat, idx) => (
          <div key={idx} className="py-6 sm:py-7 px-2 md:px-6 first:md:pl-0 last:md:pr-0">
            <p className="font-mono text-2xl sm:text-3xl font-semibold tabular-nums text-zinc-900 dark:text-zinc-50 tracking-tight">
              {stat.value}
            </p>
            <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1">
              {stat.label}
            </p>
          </div>
        ))}
      </div>

      {/* Core Engineering Principles */}
      <div>
        <SectionHeader
          kicker="Methodology"
          title="Engineering principles"
          subtitle="Mental models and architectural standards behind every system and technical design."
        />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-8 border-t border-zinc-200 dark:border-zinc-800 pt-8">
          {ABOUT_ME.principles.map((p, idx) => (
            <div key={idx}>
              <p className="font-mono text-xs text-zinc-400 dark:text-zinc-500 mb-2">
                0{idx + 1}
              </p>
              <h3 className="font-display text-base font-semibold text-zinc-900 dark:text-zinc-50 mb-1.5 tracking-tight">
                {p.title}
              </h3>
              <p className="text-zinc-600 dark:text-zinc-400 text-sm leading-relaxed">
                {p.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
}
