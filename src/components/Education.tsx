import { motion } from 'motion/react';
import { Section, SectionHeader, GlassCard, Badge } from './ui';
import { EDUCATION_DATA } from '../constants/portfolio';
import { GraduationCap, Award, CheckCircle2 } from 'lucide-react';

export function Education() {
  const { degree, certifications, learningTracks } = EDUCATION_DATA;

  return (
    <Section id="learning">
      <SectionHeader
        kicker="Foundation & Credentials"
        title="Academic & Continuous Learning"
        as="h1"
        subtitle="Bridging formal computer science theory with modern production engineering practices."
      />

      {/* Academic Base & Certifications */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start mb-14 sm:mb-16">
        <div className="lg:col-span-7 space-y-5">
          <GlassCard className="p-5 sm:p-7" hover={false}>
            <div className="flex flex-col sm:flex-row items-start gap-4 sm:gap-5">
              <div className="w-12 h-12 bg-indigo-50 dark:bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 rounded-xl flex items-center justify-center shrink-0 border border-indigo-100 dark:border-indigo-500/20">
                <GraduationCap size={24} strokeWidth={1.7} />
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-2.5 mb-2 flex-wrap">
                  <Badge variant="indigo" className="text-[11px]">
                    {degree.badge}
                  </Badge>
                  <span className="text-xs font-mono tabular-nums text-zinc-500 dark:text-zinc-400">
                    {degree.period}
                  </span>
                </div>
                <h3
                  className="font-display text-xl sm:text-2xl font-bold text-zinc-900 dark:text-white mb-1 leading-tight tracking-tight"
                  style={{ textWrap: 'balance' }}
                >
                  {degree.title}
                </h3>
                <p className="text-sm sm:text-base text-indigo-600 dark:text-indigo-400 font-semibold mb-0.5">
                  {degree.major}
                </p>
                <p className="text-zinc-500 dark:text-zinc-400 text-xs sm:text-sm mb-5">
                  {degree.institution}
                </p>

                <div className="pt-4 border-t border-zinc-100 dark:border-zinc-800">
                  <p className="text-xs font-semibold uppercase tracking-[0.12em] text-zinc-500 dark:text-zinc-400 mb-3">
                    Core Computer Science Coursework
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {degree.coursework.map((course, idx) => (
                      <div
                        key={idx}
                        className="flex items-center gap-2 text-xs sm:text-sm font-medium text-zinc-700 dark:text-zinc-300"
                      >
                        <CheckCircle2
                          size={14}
                          className="text-indigo-600 dark:text-indigo-400 shrink-0"
                        />
                        <span>{course}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </GlassCard>

          <GlassCard className="p-5 sm:p-6" hover={false}>
            <h3 className="font-display text-zinc-900 dark:text-white font-bold text-base sm:text-lg mb-2 tracking-tight">
              The Autodidact Philosophy
            </h3>
            <p className="text-zinc-600 dark:text-zinc-400 text-xs sm:text-sm leading-relaxed">
              Beyond formal coursework, software engineering demands continual study. I dedicate focused time to distributed systems literature, memory profiling in WebAssembly, local-first CRDT protocols, and structured LLM reasoning workflows.
            </p>
          </GlassCard>
        </div>

        {/* Certifications */}
        <div className="lg:col-span-5 space-y-3">
          <div className="flex items-center gap-2 mb-2 px-0.5">
            <Award className="text-indigo-600 dark:text-indigo-400" size={18} />
            <h3 className="font-display text-base sm:text-lg font-bold text-zinc-900 dark:text-white tracking-tight">
              Professional Certifications
            </h3>
          </div>
          {certifications.map((cert, idx) => (
            <GlassCard key={idx} className="p-4 sm:p-4.5">
              <div className="flex justify-between items-center mb-1.5">
                <span className="text-[11px] font-semibold text-indigo-600 dark:text-indigo-400">
                  {cert.issuer}
                </span>
                <span className="text-xs font-mono tabular-nums text-zinc-400">
                  {cert.year}
                </span>
              </div>
              <h4 className="font-display text-sm font-bold text-zinc-900 dark:text-white mb-1 leading-snug">
                {cert.title}
              </h4>
              <p className="text-xs text-zinc-500 dark:text-zinc-400 leading-relaxed">
                {cert.desc}
              </p>
            </GlassCard>
          ))}
        </div>
      </div>

      {/* Active Specialization Tracks */}
      <div>
        <div className="text-center mb-8 sm:mb-10">
          <h3
            className="font-display text-2xl sm:text-3xl font-bold text-zinc-900 dark:text-white mb-2 tracking-tight"
            style={{ textWrap: 'balance' }}
          >
            Active Engineering Specializations
          </h3>
          <p className="text-zinc-600 dark:text-zinc-400 text-xs sm:text-sm max-w-2xl mx-auto">
            Deep-dive areas where I actively benchmark architectures and contribute to production systems.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
          {learningTracks.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.04, duration: 0.25, ease: 'easeOut' }}
            >
              <GlassCard className="h-full flex flex-col p-5">
                <div className="w-10 h-10 rounded-xl bg-indigo-50 dark:bg-indigo-500/10 border border-indigo-100 dark:border-indigo-500/20 text-indigo-600 dark:text-indigo-400 flex items-center justify-center mb-4">
                  <item.icon size={18} />
                </div>
                <h4 className="font-display text-base font-bold text-zinc-900 dark:text-white mb-1.5 tracking-tight">
                  {item.title}
                </h4>
                <p className="text-xs sm:text-sm text-zinc-500 dark:text-zinc-400 leading-relaxed">
                  {item.desc}
                </p>
              </GlassCard>
            </motion.div>
          ))}
        </div>
      </div>
    </Section>
  );
}
