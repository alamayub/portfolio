import { GitHubCalendar } from 'react-github-calendar';
import { motion } from 'motion/react';
import { Github, Trophy, Activity, GitCommit } from 'lucide-react';

export function GithubStats() {
  const username = 'alamayub';

  const theme = {
    light: ['#ebedf0', '#c7d2fe', '#818cf8', '#6366f1', '#4338ca'],
    dark: ['#18181b', '#312e81', '#4338ca', '#6366f1', '#818cf8'],
  };

  return (
    <div id="github-activity" className="py-4">
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="bg-white dark:bg-zinc-900 border border-zinc-200/85 dark:border-zinc-800 rounded-2xl p-5 sm:p-7 shadow-xs"
      >
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4 mb-6 sm:mb-8">
          <div>
            <div className="flex items-center gap-2.5 mb-1">
              <div className="p-1.5 bg-indigo-50 dark:bg-indigo-500/10 rounded-lg border border-indigo-100 dark:border-indigo-500/20">
                <Github size={18} className="text-indigo-600 dark:text-indigo-400" />
              </div>
              <h2 className="font-display text-lg sm:text-xl font-bold text-zinc-900 dark:text-white tracking-tight">
                Open Source Activity
              </h2>
            </div>
            <p className="text-xs sm:text-sm text-zinc-500 dark:text-zinc-400">
              Real-time contribution calendar from my GitHub profile.
            </p>
          </div>

          <div className="flex flex-wrap gap-2.5">
            <div className="flex items-center gap-2 px-3 py-1.5 bg-zinc-50 dark:bg-zinc-800/60 rounded-lg border border-zinc-200/80 dark:border-zinc-700/70">
              <Trophy size={14} className="text-indigo-600 dark:text-indigo-400" />
              <span className="text-xs font-semibold font-mono tabular-nums text-zinc-700 dark:text-zinc-300">
                700+ Contribs
              </span>
            </div>
            <div className="flex items-center gap-2 px-3 py-1.5 bg-zinc-50 dark:bg-zinc-800/60 rounded-lg border border-zinc-200/80 dark:border-zinc-700/70">
              <Activity size={14} className="text-indigo-600 dark:text-indigo-400" />
              <span className="text-xs font-medium text-zinc-700 dark:text-zinc-300">
                Daily Committer
              </span>
            </div>
          </div>
        </div>

        <div className="overflow-x-auto pb-2">
          <div className="min-w-[760px] flex justify-center">
            <GitHubCalendar
              username={username}
              blockSize={11}
              blockMargin={3.5}
              fontSize={11}
              theme={theme}
              showWeekdayLabels
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6 mt-6 sm:mt-8 border-t border-zinc-100 dark:border-zinc-800 pt-6">
          <div className="flex items-start gap-3">
            <div className="p-2 bg-indigo-50 dark:bg-indigo-500/10 rounded-xl shrink-0">
              <GitCommit size={18} className="text-indigo-600 dark:text-indigo-400" />
            </div>
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-wider text-zinc-500 mb-0.5">
                Consistency
              </p>
              <h4 className="font-display text-xs sm:text-sm font-semibold text-zinc-900 dark:text-white leading-snug">
                Built multiple open-source ecosystems
              </h4>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <div className="p-2 bg-indigo-50 dark:bg-indigo-500/10 rounded-xl shrink-0">
              <Activity size={18} className="text-indigo-600 dark:text-indigo-400" />
            </div>
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-wider text-zinc-500 mb-0.5">
                Impact
              </p>
              <h4 className="font-display text-xs sm:text-sm font-semibold text-zinc-900 dark:text-white leading-snug">
                Scaling distributed architectures
              </h4>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <div className="p-2 bg-indigo-50 dark:bg-indigo-500/10 rounded-xl shrink-0">
              <Trophy size={18} className="text-indigo-600 dark:text-indigo-400" />
            </div>
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-wider text-zinc-500 mb-0.5">
                Recognition
              </p>
              <h4 className="font-display text-xs sm:text-sm font-semibold text-zinc-900 dark:text-white leading-snug">
                Top contributor across media SDKs
              </h4>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
