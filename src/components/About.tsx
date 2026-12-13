import { motion } from 'motion/react';
import { Section, SectionHeader, Image, GlassCard } from './ui';
import { ABOUT_ME, PERSONAL_INFO } from '../constants/portfolio';
import { CheckCircle2, Award, Coffee, Code2, Users, Cpu, ShieldCheck } from 'lucide-react';

export function About() {
  const highlights = [
    { icon: Award, label: "5+ Years Experience", color: "text-amber-500" },
    { icon: Code2, label: "Clean Architecture", color: "text-indigo-500" },
    { icon: Users, label: "Team Leadership", color: "text-cyan-500" },
    { icon: Cpu, label: "Systems Design", color: "text-purple-500" },
    { icon: ShieldCheck, label: "Offline-First", color: "text-emerald-500" },
    { icon: Coffee, label: "Continuous Builder", color: "text-rose-500" },
  ];

  return (
    <Section id="about">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-14 items-center mb-10 sm:mb-14">
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4, ease: "easeOut" }}
          className="relative max-w-sm mx-auto lg:ml-0 w-full"
        >
          <div className="aspect-[4/5] rounded-2xl sm:rounded-3xl overflow-hidden glass-card p-2.5 transition-colors duration-500">
            <Image 
              src={PERSONAL_INFO.avatar} 
              alt={PERSONAL_INFO.name}
              referrerPolicy="no-referrer"
              className="w-full h-full rounded-xl sm:rounded-2xl grayscale hover:grayscale-0 transition-all duration-500"
            />
          </div>
          <motion.div 
            initial={{ x: 15, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="absolute -bottom-4 -right-2 sm:-bottom-6 sm:-right-3 md:-bottom-8 md:-right-4 glass-card p-3 sm:p-4 md:p-5 border-indigo-500/30 shadow-xl skew-y-1 hover:skew-y-0 transition-transform rounded-xl sm:rounded-2xl"
          >
            <p className="text-2xl sm:text-3xl md:text-4xl font-extrabold font-mono tabular-nums text-indigo-600 dark:text-indigo-400">5+</p>
            <p className="text-neutral-500 dark:text-neutral-400 font-semibold uppercase tracking-wider text-[9px] sm:text-[10px] mt-0.5">Years Building at Scale</p>
          </motion.div>
          
          {/* Decorative shapes */}
          <div className="absolute -top-10 -left-10 w-24 h-24 bg-indigo-500/10 rounded-full blur-2xl" />
          <div className="absolute top-1/2 -right-20 w-32 h-32 bg-purple-500/10 rounded-full blur-3xl opacity-50" />
        </motion.div>

        <div>
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-indigo-600 dark:text-indigo-400 mb-2 block">
            Who I Am
          </span>
          <SectionHeader 
            title={ABOUT_ME.title} 
            align="left"
            subtitle="Bridging the gap between high-level distributed systems architecture and fluid, delight-driven client applications."
          />
          
          <div className="space-y-4 text-neutral-600 dark:text-neutral-400 text-sm sm:text-base leading-relaxed mb-6 sm:mb-8">
            {ABOUT_ME.content.split('\n\n').map((para, i) => (
              <p key={i} className="opacity-90">{para}</p>
            ))}
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 sm:gap-3 mb-6 sm:mb-8">
            {highlights.map((h, i) => (
              <motion.div 
                key={i} 
                whileHover={{ y: -3 }}
                className="flex items-center gap-2.5 p-2.5 sm:p-3 bg-neutral-50 dark:bg-white/5 border border-neutral-200 dark:border-white/10 rounded-xl group/highlight shadow-xs"
              >
                <div className="w-8 h-8 rounded-lg bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-white/10 flex items-center justify-center shrink-0 transition-colors">
                  <h.icon className={h.color} size={16} />
                </div>
                <span className="text-[11px] font-bold text-neutral-700 dark:text-neutral-300 tracking-tight">{h.label}</span>
              </motion.div>
            ))}
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-2 gap-x-4">
            {ABOUT_ME.focus.map((item: string, i: number) => (
              <motion.div 
                key={i} 
                initial={{ opacity: 0, x: 15 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.04 }}
                className="flex items-center gap-2 group"
              >
                <div className="w-5 h-5 rounded-md bg-indigo-500/10 flex items-center justify-center text-indigo-600 dark:text-indigo-400 group-hover:bg-indigo-600 group-hover:text-white transition-colors shrink-0">
                  <CheckCircle2 size={13} />
                </div>
                <span className="font-semibold text-xs sm:text-sm text-neutral-800 dark:text-neutral-200">{item}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Production Impact Stats Bar */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 mb-10 sm:mb-14">
        {PERSONAL_INFO.stats.map((stat, idx) => (
          <GlassCard key={idx} className="p-3.5 sm:p-5 text-center border-indigo-500/10 hover:border-indigo-500/30 rounded-xl sm:rounded-2xl">
            <p className="text-2xl sm:text-3xl md:text-4xl font-extrabold font-mono tabular-nums text-indigo-600 dark:text-indigo-400 mb-1">{stat.value}</p>
            <p className="text-[10px] sm:text-[11px] font-semibold uppercase tracking-wider text-neutral-500 dark:text-neutral-400">{stat.label}</p>
          </GlassCard>
        ))}
      </div>

      {/* Core Engineering Principles */}
      <div>
        <SectionHeader 
          title="Core Engineering Principles" 
          subtitle="The mental models and architectural guidelines that direct every line of code and technical design document."
        />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-4">
          {ABOUT_ME.principles.map((p, idx) => (
            <GlassCard key={idx} className="p-4 sm:p-5 border-indigo-500/10 hover:border-indigo-500/30 flex flex-col justify-between rounded-xl sm:rounded-2xl">
              <div>
                <div className="w-8 h-8 rounded-lg bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 flex items-center justify-center font-mono font-bold text-xs mb-3 sm:mb-4">
                  0{idx + 1}
                </div>
                <h4 className="text-base sm:text-lg font-bold text-neutral-900 dark:text-white mb-1.5 tracking-tight">{p.title}</h4>
                <p className="text-neutral-500 dark:text-neutral-400 text-xs leading-relaxed font-medium">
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
