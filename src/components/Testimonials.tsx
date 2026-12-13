import { motion } from 'motion/react';
import { Section, SectionHeader, GlassCard } from './ui';
import { TESTIMONIALS, TestimonialItem } from '../constants/portfolio';
import { Quote } from 'lucide-react';

export function Testimonials() {
  return (
    <Section
      id="testimonials"
      className="bg-zinc-100/70 dark:bg-zinc-900/35 border-y border-zinc-200/70 dark:border-zinc-800/70"
    >
      <SectionHeader
        kicker="Endorsements & Honors"
        title="Engineering Impact & Trust"
        subtitle="Recognized by engineering directors, CTOs, and product leaders for architectural rigor and delivery speed."
      />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {TESTIMONIALS.map((t: TestimonialItem, idx: number) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: idx * 0.04, duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
          >
            <GlassCard className="h-full flex flex-col justify-between p-5 sm:p-6">
              <div>
                <Quote
                  size={20}
                  className="text-indigo-600/40 dark:text-indigo-400/40 mb-3"
                />
                <p className="text-sm text-zinc-700 dark:text-zinc-300 leading-relaxed mb-6">
                  "{t.quote}"
                </p>
              </div>

              <div className="pt-4 border-t border-zinc-100 dark:border-zinc-800 flex items-center justify-between gap-2">
                <div>
                  <p className="font-display text-sm font-bold text-zinc-900 dark:text-white leading-tight">
                    {t.author}
                  </p>
                  <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-0.5">
                    {t.role || 'Engineering Partner'}
                  </p>
                </div>
              </div>
            </GlassCard>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}
