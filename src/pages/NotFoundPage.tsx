import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { Home, ArrowLeft } from 'lucide-react';
import { Section, GlassCard, Badge } from '../components/ui';
import { SEO } from '../components/SEO';

export function NotFoundPage() {
  return (
    <Section className="min-h-[70vh] flex items-center justify-center py-20">
      <SEO
        title="Page Not Found"
        description="The page you requested could not be found."
        noIndex={true}
      />
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.25, ease: 'easeOut' }}
        className="w-full max-w-xl mx-auto text-center"
      >
        <GlassCard className="p-10 sm:p-12" hover={false}>
          <Badge variant="indigo" className="mb-5">
            Error 404
          </Badge>
          <h1 className="text-7xl sm:text-8xl font-mono font-bold tabular-nums text-indigo-600 dark:text-indigo-400 mb-3 tracking-tighter">
            404
          </h1>
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-zinc-900 dark:text-white mb-3 tracking-tight">
            Page Not Found
          </h2>
          <p className="text-zinc-500 dark:text-zinc-400 text-sm sm:text-base mb-8">
            The page you are looking for doesn't exist, has been moved, or is
            temporarily unavailable.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <Link
              to="/"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl font-semibold text-sm transition-colors"
            >
              <Home size={16} />
              Return Home
            </Link>
            <button
              onClick={() => window.history.back()}
              className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-zinc-900 dark:text-white rounded-xl font-semibold text-sm hover:bg-zinc-50 dark:hover:bg-zinc-800 transition-colors cursor-pointer"
            >
              <ArrowLeft size={16} />
              Go Back
            </button>
          </div>
        </GlassCard>
      </motion.div>
    </Section>
  );
}
