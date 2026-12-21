import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { Section } from '../components/ui';
import { SEO } from '../components/SEO';

export function NotFoundPage() {
  return (
    <Section className="min-h-[70vh] flex items-center justify-center py-24">
      <SEO
        title="Page Not Found"
        description="The page you requested could not be found."
        noIndex={true}
      />
      <div className="max-w-md mx-auto text-center">
        <p className="font-mono text-xs text-zinc-500 dark:text-zinc-400 mb-3">
          404 · Not found
        </p>
        <h1 className="font-display text-3xl sm:text-4xl font-semibold text-zinc-900 dark:text-zinc-50 tracking-tight mb-3">
          Page not found
        </h1>
        <p className="text-sm text-zinc-600 dark:text-zinc-400 mb-8 leading-relaxed">
          The page you requested does not exist, has moved, or is temporarily unavailable.
        </p>
        <div className="flex items-center justify-center gap-3">
          <Link
            to="/"
            className="px-4 py-2 bg-zinc-900 dark:bg-zinc-50 hover:bg-indigo-600 dark:hover:bg-indigo-500 text-white dark:text-zinc-950 dark:hover:text-white rounded-md font-medium text-sm transition-colors"
          >
            Return home
          </Link>
          <button
            onClick={() => window.history.back()}
            className="inline-flex items-center gap-1.5 px-4 py-2 border border-zinc-200 dark:border-zinc-800 text-zinc-700 dark:text-zinc-300 rounded-md font-medium text-sm hover:border-zinc-400 dark:hover:border-zinc-600 transition-colors cursor-pointer"
          >
            <ArrowLeft size={14} />
            Go back
          </button>
        </div>
      </div>
    </Section>
  );
}
