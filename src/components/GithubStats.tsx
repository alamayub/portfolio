import { GitHubCalendar } from 'react-github-calendar';
import { Github } from 'lucide-react';

export function GithubStats() {
  const username = 'alamayub';

  const theme = {
    light: ['#f4f4f5', '#c7d2fe', '#818cf8', '#6366f1', '#4338ca'],
    dark: ['#18181b', '#312e81', '#4338ca', '#6366f1', '#818cf8'],
  };

  return (
    <div
      id="github-activity"
      className="py-10 sm:py-12 border-t border-zinc-200 dark:border-zinc-800"
    >
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-3 mb-8">
        <div>
          <p className="text-xs font-medium text-zinc-600 dark:text-zinc-400 mb-1.5 inline-flex items-center gap-1.5">
            <Github size={13} aria-hidden="true" />
            <span>Open source activity</span>
          </p>
          <h2 className="font-display text-xl sm:text-2xl font-semibold text-zinc-900 dark:text-zinc-50 tracking-tight">
            GitHub contributions
          </h2>
        </div>

        <p className="text-xs font-mono tabular-nums text-zinc-600 dark:text-zinc-400">
          700+ contributions · Daily committer
        </p>
      </div>

      <div className="overflow-x-auto pb-2">
        <div className="min-w-[740px] flex justify-start sm:justify-center">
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

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8 pt-6 border-t border-zinc-100 dark:border-zinc-900 text-sm">
        <div>
          <p className="text-xs text-zinc-600 dark:text-zinc-400 mb-0.5">
            Consistency
          </p>
          <p className="font-medium text-zinc-900 dark:text-zinc-100">
            Multiple open-source ecosystems maintained
          </p>
        </div>
        <div>
          <p className="text-xs text-zinc-600 dark:text-zinc-400 mb-0.5">
            Focus
          </p>
          <p className="font-medium text-zinc-900 dark:text-zinc-100">
            Scaling distributed & offline-first systems
          </p>
        </div>
        <div>
          <p className="text-xs text-zinc-600 dark:text-zinc-400 mb-0.5">
            Domains
          </p>
          <p className="font-medium text-zinc-900 dark:text-zinc-100">
            Cross-platform mobile, web & media SDKs
          </p>
        </div>
      </div>
    </div>
  );
}
