import { motion } from 'motion/react';
import { Section, SectionHeader, Image, GlassCard } from './ui';
import { ABOUT_ME, PERSONAL_INFO } from '../constants/portfolio';
import { CheckCircle2, Award, Coffee, Code2, Users, Cpu, ShieldCheck } from 'lucide-react';

export function About() {
  const highlights = [
    { icon: Award, label: '5+ Years Experience' },
    { icon: Code2, label: 'Clean Architecture' },
    { icon: Users, label: 'Team Leadership' },
    { icon: Cpu, label: 'Systems Design' },
    { icon: ShieldCheck, label: 'Offline-First' },
    { icon: Coffee, label: 'Continuous Builder' },
  ];

  return (
    <Section id="about">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start mb-14 sm:mb-20">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-5 max-w-md mx-auto lg:mx-0 w-full"
        >
          <div className="bg-white dark:bg-zinc-900 border border-zinc-200/90 dark:border-zinc-800 rounded-2xl p-3 shadow-xs">
            <div className="aspect-[4/5] rounded-xl overflow-hidden bg-zinc-100 dark:bg-zinc-800">
              <Image
                src={PERSONAL_INFO.avatar}
                alt={PERSONAL_INFO.name}
                referrerPolicy="no-referrer"
                className="w-full h-full"
                imgClassName="object-cover object-top"
              />
            </div>
            <div className="pt-3.5 px-1 pb-1 flex items-center justify-between gap-3">
              <div>
                <p className="font-display text-sm font-bold text-zinc-900 dark:text-white">
                  {PERSONAL_INFO.name}
                </p>
                <p className="text-xs text-zinc-500 dark:text-zinc-400">
                  {PERSONAL_INFO.location}
                </p>
              </div>
              <div className="text-right">
                <p className="font-mono text-base font-bold tabular-nums text-indigo-600 dark:text-indigo-400">
                  5+ yrs
                </p>
                <p className="text-[11px] text-zinc-500 dark:text-zinc-400">
                  Building at Scale
                </p>
              </div>
            </div>
          </div>
        </motion.div>

        <div className="lg:col-span-7">
          <SectionHeader
            kicker="Who I Am"
            title={ABOUT_ME.title}
            align="left"
            as="h1"
            subtitle="Bridging high-level distributed systems architecture with fluid, resilient client applications."
            className="mb-6 sm:mb-8"
          />

          <div className="space-y-4 text-zinc-600 dark:text-zinc-400 text-sm sm:text-base leading-relaxed mb-8">
            {ABOUT_ME.content.split('\n\n').map((para, i) => (
              <p key={i}>{para}</p>
            ))}
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 sm:gap-3 mb-8">
            {highlights.map((h, i) => (
              <div
                key={i}
                className="flex items-center gap-2.5 p-3 bg-white dark:bg-zinc-900/70 border border-zinc-200/85 dark:border-zinc-800 rounded-xl"
              >
                <h.icon
                  className="text-indigo-600 dark:text-indigo-400 shrink-0"
                  size={16}
                />
                <span className="text-xs font-semibold text-zinc-800 dark:text-zinc-200 tracking-tight">
                  {h.label}
                </span>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-2.5 gap-x-5 pt-4 border-t border-zinc-200/80 dark:border-zinc-800">
            {ABOUT_ME.focus.map((item: string, i: number) => (
              <div key={i} className="flex items-center gap-2.5">
                <CheckCircle2
                  size={15}
                  className="text-indigo-600 dark:text-indigo-400 shrink-0"
                />
                <span className="font-medium text-xs sm:text-sm text-zinc-800 dark:text-zinc-200">
                  {item}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Production Impact Stats Strip */}
      <div className="grid grid-cols-2 lg:grid-cols-4 bg-white dark:bg-zinc-900/80 border border-zinc-200/85 dark:border-zinc-800/85 rounded-2xl divide-y sm:divide-y-0 sm:divide-x divide-zinc-200/80 dark:divide-zinc-800/80 mb-14 sm:mb-20">
        {PERSONAL_INFO.stats.map((stat, idx) => (
          <div key={idx} className="px-5 py-5 sm:py-6 text-center lg:text-left">
            <p className="text-2xl sm:text-3xl font-bold font-mono tabular-nums text-zinc-900 dark:text-white tracking-tight">
              {stat.value}
            </p>
            <p className="text-xs font-medium text-zinc-500 dark:text-zinc-400 mt-1">
              {stat.label}
            </p>
          </div>
        ))}
      </div>

      {/* Core Engineering Principles */}
      <div>
        <SectionHeader
          kicker="Methodology"
          title="Core Engineering Principles"
          subtitle="The mental models and architectural guidelines behind every system and technical design."
        />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
          {ABOUT_ME.principles.map((p, idx) => (
            <GlassCard key={idx} className="p-5 sm:p-6 flex flex-col justify-between">
              <div>
                <p className="font-mono text-xs font-semibold text-indigo-600 dark:text-indigo-400 mb-3">
                  0{idx + 1}
                </p>
                <h3 className="font-display text-lg font-bold text-zinc-900 dark:text-white mb-2 tracking-tight">
                  {p.title}
                </h3>
                <p className="text-zinc-600 dark:text-zinc-400 text-xs sm:text-sm leading-relaxed">
                  {p.desc}
                </p>
              </div>
            </GlassCard>
          ))}
        </div>
      </div>
    </Section>
  );
}
