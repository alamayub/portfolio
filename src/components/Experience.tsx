import { motion } from 'motion/react';
import { Section, SectionHeader, GlassCard, Badge } from './ui';
import { EXPERIENCE } from '../constants/portfolio';
import { Briefcase, Calendar, Sparkles } from 'lucide-react';

export function Experience() {
  return (
    <Section id="experience" className="bg-neutral-100/50 dark:bg-neutral-900/30">
      <span className="text-xs font-bold uppercase tracking-[0.25em] text-indigo-600 dark:text-indigo-400 mb-2 block text-center">
        Career Trajectory
      </span>
      <SectionHeader 
        title="Professional Journey" 
        subtitle="A proven track record of architecting scalable systems and leading high-performance engineering teams."
      />

      <div className="relative max-w-5xl mx-auto px-2 sm:px-4 md:px-0">
        {/* Animated Vertical Line */}
        <div className="absolute left-6 md:left-1/2 top-0 bottom-0 w-1 md:w-1.5 bg-neutral-200 dark:bg-white/5 -translate-x-1/2 rounded-full overflow-hidden">
          <motion.div 
            initial={{ height: 0 }}
            whileInView={{ height: '100%' }}
            viewport={{ once: true }}
            transition={{ duration: 1.5, ease: "easeInOut" }}
            className="w-full bg-gradient-to-b from-indigo-500 via-purple-500 to-indigo-500 shadow-[0_0_15px_rgba(99,102,241,0.5)]"
          />
        </div>

        <div className="space-y-8 md:space-y-12">
          {EXPERIENCE.map((exp, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, ease: [0.23, 1, 0.32, 1] }}
              className={`relative flex flex-col md:flex-row items-center gap-4 md:gap-8 ${
                idx % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
              }`}
            >
              {/* Timeline Center Point */}
              <div className="absolute left-6 md:left-1/2 -translate-x-1/2 w-8 h-8 md:w-10 md:h-10 bg-white dark:bg-neutral-900 rounded-xl md:rounded-2xl border-4 border-indigo-500 z-10 flex items-center justify-center shadow-lg">
                <Briefcase size={idx === 0 ? 18 : 15} className="text-indigo-600 dark:text-indigo-400" />
                {idx === 0 && (
                  <motion.div 
                    animate={{ opacity: [0.25, 0.65, 0.25] }}
                    transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
                    className="absolute inset-0 bg-indigo-500 rounded-xl md:rounded-2xl -z-10 shadow-[0_0_15px_rgba(99,102,241,0.5)]"
                  />
                )}
              </div>

              <div className={`w-full pl-12 sm:pl-14 md:pl-0 md:w-[45%] flex ${idx % 2 === 0 ? 'justify-end' : 'justify-start'}`}>
                <GlassCard className="w-full relative group/card p-4 sm:p-5 md:p-6 border-transparent hover:border-indigo-500/30 overflow-visible rounded-2xl">
                  <div className="absolute -top-3 -right-3 md:-top-4 md:-right-4 w-9 h-9 bg-indigo-500/10 rounded-xl flex items-center justify-center text-indigo-500 opacity-0 group-hover/card:opacity-100 transition-all duration-300 rotate-12 group-hover/card:rotate-0">
                    <Sparkles size={18} />
                  </div>

                  <div className="flex items-center justify-between mb-2.5 sm:mb-3 flex-wrap gap-2">
                    <Badge variant="indigo" className="text-[10px] sm:text-xs py-0.5 px-2 font-mono tabular-nums font-semibold">
                      {exp.period}
                    </Badge>
                    <div className="flex items-center gap-1.5 text-xs font-semibold text-neutral-400 uppercase tracking-wider leading-none">
                      <Calendar size={12} strokeWidth={2.5} />
                      Career Milestones
                    </div>
                  </div>
                  
                  <h3 className="text-base sm:text-lg md:text-xl font-bold text-neutral-900 dark:text-white mb-0.5 leading-tight tracking-tight">{exp.role}</h3>
                  <p className="text-xs sm:text-sm text-indigo-600 dark:text-indigo-400 font-semibold mb-2 sm:mb-3">{exp.company}</p>
                  
                  <p className="text-neutral-500 dark:text-neutral-400 mb-3.5 sm:mb-4 text-xs sm:text-sm font-medium leading-relaxed">
                    {exp.desc}
                  </p>

                    <div className="grid grid-cols-1 gap-2">
                      {exp.highlights.map((h, i) => (
                        <motion.div 
                          key={i} 
                          initial={{ opacity: 0, x: -10 }}
                          whileInView={{ opacity: 1, x: 0 }}
                          viewport={{ once: true }}
                          transition={{ delay: 0.2 + i * 0.08 }}
                          className="flex items-start gap-2.5 p-2 sm:p-2.5 bg-neutral-50 dark:bg-white/5 rounded-xl border border-neutral-100 dark:border-white/5 hover:border-indigo-500/20 transition-all group/item"
                        >
                          <div className="w-1.5 h-1.5 bg-indigo-500 rounded-full mt-1.5 shrink-0 group-hover/item:bg-indigo-400 group-hover/item:shadow-[0_0_8px_rgba(99,102,241,0.8)] transition-all duration-200" />
                          <span className="text-xs sm:text-sm font-semibold text-neutral-700 dark:text-neutral-300">{h}</span>
                        </motion.div>
                      ))}
                    </div>

                    {exp.tech && (
                      <div className="flex flex-wrap gap-1.5 mt-3.5 pt-3 border-t border-neutral-100 dark:border-white/5">
                        {exp.tech.map((t: string, idx: number) => (
                          <span 
                            key={idx} 
                            className="px-2 py-0.5 rounded-md text-[10px] font-bold uppercase tracking-wider bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 border border-indigo-500/20"
                          >
                            {t}
                          </span>
                        ))}
                      </div>
                    )}
                  </GlassCard>
              </div>
              <div className="hidden md:block w-[45%]" />
            </motion.div>
          ))}
        </div>
      </div>
    </Section>
  );
}
