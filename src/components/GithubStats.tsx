import { GitHubCalendar } from 'react-github-calendar';
import { motion } from 'motion/react';
import { Github, Trophy, Activity, GitCommit } from 'lucide-react';

export function GithubStats() {
  const username = "alamayub";

  const theme = {
    light: ['#ebedf0', '#9be9a8', '#40c463', '#30a14e', '#216e39'],
    dark: ['#161b22', '#0e4429', '#006d32', '#26a641', '#39d353'],
  };

  return (
    <div id="github-activity" className="py-6 sm:py-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 rounded-xl sm:rounded-2xl p-4 sm:p-6 shadow-sm"
      >
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4 mb-6 sm:mb-8">
          <div>
            <div className="flex items-center gap-2.5 mb-1.5">
              <div className="p-1.5 bg-indigo-500/10 rounded-lg">
                <Github size={18} className="text-indigo-500" />
              </div>
              <h2 className="text-lg md:text-xl font-bold text-neutral-900 dark:text-white tracking-tight">
                Open Source Activity
              </h2>
            </div>
            <p className="text-xs sm:text-sm text-neutral-500 dark:text-neutral-400 font-medium">
              Real-time contribution data from my GitHub profile.
            </p>
          </div>

          <div className="flex flex-wrap gap-2.5 sm:gap-3">
            <div className="flex items-center gap-2 px-3 py-1.5 bg-neutral-50 dark:bg-neutral-800/50 rounded-lg border border-neutral-200 dark:border-neutral-700">
              <Trophy size={14} className="text-amber-500" />
              <span className="text-xs font-semibold font-mono tabular-nums text-neutral-700 dark:text-neutral-300">700+ Contribs</span>
            </div>
            <div className="flex items-center gap-2 px-3 py-1.5 bg-neutral-50 dark:bg-neutral-800/50 rounded-lg border border-neutral-200 dark:border-neutral-700">
              <Activity size={14} className="text-emerald-500" />
              <span className="text-xs font-semibold text-neutral-700 dark:text-neutral-300">Daily Committer</span>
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

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6 mt-6 sm:mt-8 border-t border-neutral-100 dark:border-neutral-800 pt-6">
          <div className="flex items-start gap-3">
            <div className="p-2 sm:p-2.5 bg-indigo-500/10 rounded-xl shrink-0">
              <GitCommit size={20} className="text-indigo-500" />
            </div>
            <div>
              <p className="text-[10px] font-bold uppercase tracking-wider text-neutral-500 mb-0.5">Consistency</p>
              <h4 className="text-xs sm:text-sm font-semibold text-neutral-900 dark:text-white leading-snug">Built multiple open-source ecosystems</h4>
            </div>
          </div>
          
          <div className="flex items-start gap-3">
            <div className="p-2 sm:p-2.5 bg-purple-500/10 rounded-xl shrink-0">
              <Activity size={20} className="text-purple-500" />
            </div>
            <div>
              <p className="text-[10px] font-bold uppercase tracking-wider text-neutral-500 mb-0.5">Impact</p>
              <h4 className="text-xs sm:text-sm font-semibold text-neutral-900 dark:text-white leading-snug">Scaling distributed architectures</h4>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <div className="p-2 sm:p-2.5 bg-emerald-500/10 rounded-xl shrink-0">
              <Trophy size={20} className="text-emerald-500" />
            </div>
            <div>
              <p className="text-[10px] font-bold uppercase tracking-wider text-neutral-500 mb-0.5">Recognition</p>
              <h4 className="text-xs sm:text-sm font-semibold text-neutral-900 dark:text-white leading-snug">Top contributor across media SDKs</h4>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
