import { ChevronDown } from 'lucide-react';
import { SectionHeader } from './ui';
import type { ServiceFAQ } from '../constants/services';

interface FAQSectionProps {
  faqs: ServiceFAQ[];
  kicker?: string;
  title?: string;
  subtitle?: string;
  id?: string;
  className?: string;
}

export function FAQSection({
  faqs,
  kicker = 'Answers',
  title = 'Frequently asked questions',
  subtitle,
  id = 'faq',
  className = '',
}: FAQSectionProps) {
  return (
    <div id={id} className={className}>
      <SectionHeader
        kicker={kicker}
        title={title}
        subtitle={subtitle}
        align="left"
        className="mb-8"
      />
      <div className="divide-y divide-zinc-200 dark:divide-zinc-800 border-t border-b border-zinc-200 dark:border-zinc-800">
        {faqs.map((faq, idx) => (
          <details key={idx} className="group py-4 sm:py-5">
            <summary className="flex items-start justify-between gap-4 list-none cursor-pointer text-left font-display text-sm sm:text-base font-semibold text-zinc-900 dark:text-zinc-50 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors [&::-webkit-details-marker]:hidden">
              <span>{faq.question}</span>
              <ChevronDown
                size={16}
                aria-hidden="true"
                className="shrink-0 mt-1 text-zinc-500 dark:text-zinc-400 transition-transform duration-200 group-open:rotate-180"
              />
            </summary>
            <p className="mt-3 text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed max-w-3xl">
              {faq.answer}
            </p>
          </details>
        ))}
      </div>
    </div>
  );
}
