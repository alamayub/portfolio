import { motion } from 'motion/react';
import { Section, SectionHeader, GlassCard } from './ui';
import { TESTIMONIALS, TestimonialItem } from '../constants/portfolio';
import { Quote, Star } from 'lucide-react';

export function Testimonials() {
  return (
    <Section id="testimonials" className="bg-neutral-100/50 dark:bg-neutral-900/30">
      <span className="text-xs font-bold uppercase tracking-[0.25em] text-indigo-600 dark:text-indigo-400 mb-2 block text-center">
        Endorsements & Honors
      </span>
      <SectionHeader 
        title="Engineering Impact & Trust" 
        subtitle="Endorsed by engineering leaders, directors, and peers for architectural rigor and delivery speed."
      />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 lg:gap-6">
        {TESTIMONIALS.map((t: TestimonialItem, idx: number) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: idx * 0.06, duration: 0.4, ease: [0.23, 1, 0.32, 1] }}
          >
            <GlassCard className="h-full relative flex flex-col justify-between p-4 sm:p-5 lg:p-6 border-transparent hover:border-indigo-500/20 group/testi rounded-2xl">
              <Quote className="absolute top-4 right-4 sm:top-5 sm:right-5 w-10 h-10 sm:w-12 sm:h-12 text-indigo-500/5 dark:text-white/5 -rotate-12 group-hover/testi:text-indigo-500/10 transition-colors pointer-events-none" />
              
              <div className="relative z-10">
                <div className="flex gap-1 mb-2.5 sm:mb-3">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={13} className="fill-amber-400 text-amber-400" />
                  ))}
                </div>
                <p className="text-xs sm:text-sm text-neutral-800 dark:text-neutral-200 font-medium italic mb-4 sm:mb-5 leading-relaxed">
                  "{t.quote}"
                </p>
              </div>

              <div className="flex items-center gap-3 pt-3 sm:pt-3.5 border-t border-neutral-200/60 dark:border-white/5">
                <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-gradient-to-tr from-indigo-600 to-indigo-500 flex items-center justify-center font-bold text-white text-xs shadow-sm shrink-0">
                  {t.author.split(' ').map((n: string) => n[0]).join('')}
                </div>
                <div>
                  <p className="text-xs sm:text-sm text-neutral-900 dark:text-white font-bold leading-tight mb-0.5">{t.author}</p>
                  <p className="text-[11px] text-neutral-500 dark:text-neutral-400 font-medium">{t.role || 'Verified Partner'}</p>
                </div>
              </div>
            </GlassCard>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}
