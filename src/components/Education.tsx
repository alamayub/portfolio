import { motion } from 'motion/react';
import { Section, SectionHeader, GlassCard, Badge } from './ui';
import { EDUCATION_DATA } from '../constants/portfolio';
import { GraduationCap, Award, CheckCircle2 } from 'lucide-react';

export function Education() {
  const { degree, certifications, learningTracks } = EDUCATION_DATA;

  return (
    <Section id="learning">
      <span className="text-xs font-bold uppercase tracking-[0.25em] text-indigo-600 dark:text-indigo-400 mb-2 block text-center">
        Foundation & Credentials
      </span>
      <SectionHeader 
        title="Academic & Continuous Learning" 
        subtitle="Bridging formal computer science theory with modern production engineering practices."
      />

      {/* Academic Base & Coursework */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start mb-10 sm:mb-12">
        <div className="lg:col-span-7 space-y-4 sm:space-y-5">
          <GlassCard className="border-indigo-500/20 bg-indigo-500/5 p-4 sm:p-6 lg:p-7 rounded-2xl" hover={false}>
            <div className="flex flex-col sm:flex-row items-start gap-4 sm:gap-5">
              <div className="w-12 h-12 sm:w-14 sm:h-14 bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 rounded-xl sm:rounded-2xl flex items-center justify-center shrink-0 shadow-xs border border-indigo-500/20">
                <GraduationCap size={28} className="sm:scale-105" strokeWidth={1.5} />
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1.5 flex-wrap">
                  <Badge variant="indigo" className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5">
                    {degree.badge}
                  </Badge>
                  <span className="text-xs font-semibold font-mono tabular-nums text-neutral-400">{degree.period}</span>
                </div>
                <h4 
                  className="text-lg sm:text-2xl lg:text-3xl font-extrabold text-neutral-900 dark:text-white mb-1 leading-tight tracking-tight"
                  style={{ textWrap: 'balance' }}
                >
                  {degree.title}
                </h4>
                <p className="text-sm sm:text-base text-indigo-600 dark:text-indigo-400 font-bold mb-0.5">
                  {degree.major}
                </p>
                <p className="text-neutral-500 dark:text-neutral-400 font-medium text-xs sm:text-sm mb-3.5 sm:mb-4">
                  {degree.institution}
                </p>

                <div>
                  <h5 className="text-[10px] sm:text-[11px] font-bold uppercase tracking-wider text-neutral-500 mb-2">
                    Key Computer Science Coursework:
                  </h5>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 sm:gap-2">
                    {degree.coursework.map((course, idx) => (
                      <div key={idx} className="flex items-center gap-2 text-xs font-semibold text-neutral-700 dark:text-neutral-300">
                        <CheckCircle2 size={13} className="text-indigo-500 shrink-0" />
                        <span>{course}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </GlassCard>

          <div className="p-4 sm:p-5 border border-neutral-200 dark:border-white/10 rounded-xl relative glass-card">
            <h4 className="text-neutral-900 dark:text-white font-bold text-base sm:text-lg mb-1.5 tracking-tight">The Autodidact Philosophy</h4>
            <p className="text-neutral-600 dark:text-neutral-400 text-xs sm:text-sm leading-relaxed font-medium">
              Beyond university lecture halls, software engineering demands constant reinvention. I dedicate daily hours to dissecting distributed systems papers, profiling memory allocators in WebAssembly, exploring local-first CRDT protocols, and mastering LLM reasoning loops.
            </p>
          </div>
        </div>

        {/* Certifications & Badges */}
        <div className="lg:col-span-5 space-y-3">
          <div className="flex items-center gap-2 mb-1.5">
            <Award className="text-indigo-500" size={18} />
            <h4 className="text-base sm:text-lg font-bold text-neutral-900 dark:text-white tracking-tight">Professional Certifications</h4>
          </div>
          {certifications.map((cert, idx) => (
            <GlassCard key={idx} className="p-3.5 sm:p-4 border-indigo-500/10 hover:border-indigo-500/30 transition-all rounded-xl">
              <div className="flex justify-between items-start mb-1.5">
                <span className="text-[9px] font-bold uppercase tracking-wider text-indigo-500 bg-indigo-500/10 px-2 py-0.5 rounded">
                  {cert.issuer}
                </span>
                <span className="text-xs font-semibold font-mono tabular-nums text-neutral-400">{cert.year}</span>
              </div>
              <h5 className="text-xs sm:text-sm font-bold text-neutral-900 dark:text-white mb-1 leading-snug">
                {cert.title}
              </h5>
              <p className="text-xs text-neutral-500 dark:text-neutral-400 font-medium leading-relaxed">
                {cert.desc}
              </p>
            </GlassCard>
          ))}
        </div>
      </div>

      {/* Active Specialization Tracks */}
      <div>
        <div className="text-center mb-6 sm:mb-8">
          <h3 
            className="text-xl sm:text-2xl font-bold text-neutral-900 dark:text-white mb-1.5 tracking-tight"
            style={{ textWrap: 'balance' }}
          >
            Active Engineering Specializations
          </h3>
          <p className="text-neutral-500 dark:text-neutral-400 text-xs sm:text-sm max-w-2xl mx-auto font-medium">
            Deep-dive areas where I actively experiment, benchmark architectures, and contribute to production tools.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
          {learningTracks.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05, duration: 0.3, ease: "easeOut" }}
            >
              <GlassCard className="h-full flex flex-col p-4 sm:p-5 border-neutral-200 dark:border-white/10 group/learn hover:border-indigo-500/40 rounded-xl">
                <div className="w-10 h-10 rounded-xl bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 flex items-center justify-center mb-3 sm:mb-4 group-hover/learn:bg-indigo-600 group-hover/learn:text-white transition-all duration-300">
                  <item.icon size={18} className="sm:scale-105" />
                </div>
                <h5 className="text-sm sm:text-base font-bold text-neutral-900 dark:text-white mb-1.5 tracking-tight">
                  {item.title}
                </h5>
                <p className="text-xs font-medium text-neutral-500 dark:text-neutral-400 leading-relaxed">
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
