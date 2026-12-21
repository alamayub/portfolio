import { Section, SectionHeader } from './ui';
import { TESTIMONIALS, TestimonialItem } from '../constants/portfolio';

export function Testimonials() {
  return (
    <Section id="testimonials" className="border-t border-zinc-200 dark:border-zinc-800">
      <SectionHeader
        kicker="Endorsements"
        title="What collaborators say"
        subtitle="Feedback from engineering directors, founders, and product leads."
      />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-10 border-t border-zinc-200 dark:border-zinc-800 pt-8">
        {TESTIMONIALS.map((t: TestimonialItem, idx: number) => (
          <figure key={idx} className="flex flex-col justify-between gap-5">
            <blockquote className="text-sm text-zinc-700 dark:text-zinc-300 leading-relaxed">
              "{t.quote}"
            </blockquote>
            <figcaption className="pt-3 border-t border-zinc-100 dark:border-zinc-900">
              <p className="font-display text-sm font-semibold text-zinc-900 dark:text-zinc-100">
                {t.author}
              </p>
              <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-0.5">
                {t.role || 'Engineering Partner'}
              </p>
            </figcaption>
          </figure>
        ))}
      </div>
    </Section>
  );
}
