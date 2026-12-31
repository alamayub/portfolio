import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { TECH_STACK } from '../constants/portfolio';
import type { Skill } from '../types/portfolio';

interface MarqueeItemConfig {
  name: string;
  iconClass?: string;
  hoverClass?: string;
}

const ROW_ONE_CONFIG: MarqueeItemConfig[] = [
  { name: 'Dart', hoverClass: 'hover:bg-[#0175C2]/[0.06] dark:hover:bg-[#29B6F6]/[0.10]' },
  { name: 'TypeScript', hoverClass: 'hover:bg-[#3178C6]/[0.06] dark:hover:bg-[#60A5FA]/[0.11]' },
  { name: 'JavaScript (ES6+)', hoverClass: 'hover:bg-[#EAB308]/[0.07] dark:hover:bg-[#FACC15]/[0.10]' },
  { name: 'Python', hoverClass: 'hover:bg-[#2563EB]/[0.05] dark:hover:bg-[#60A5FA]/[0.10]' },
  { name: 'PHP', iconClass: 'text-[#4F46E5] dark:text-[#818CF8]', hoverClass: 'hover:bg-[#6366F1]/[0.06] dark:hover:bg-[#818CF8]/[0.10]' },
  { name: 'SQL', hoverClass: 'hover:bg-[#0284C7]/[0.06] dark:hover:bg-[#38BDF8]/[0.10]' },
  { name: 'HTML5', iconClass: 'text-[#E34F26] dark:text-[#FF7852]', hoverClass: 'hover:bg-[#E34F26]/[0.05] dark:hover:bg-[#E34F26]/[0.10]' },
  { name: 'CSS3', iconClass: 'text-[#1D4ED8] dark:text-[#60A5FA]', hoverClass: 'hover:bg-[#2563EB]/[0.05] dark:hover:bg-[#60A5FA]/[0.10]' },
  { name: 'Flutter', hoverClass: 'hover:bg-[#0EA5E9]/[0.06] dark:hover:bg-[#38BDF8]/[0.10]' },
  { name: 'React Native', hoverClass: 'hover:bg-[#0EA5E9]/[0.06] dark:hover:bg-[#67E8F9]/[0.10]' },
  { name: 'Tauri 2.0', hoverClass: 'hover:bg-[#24C8DB]/[0.07] dark:hover:bg-[#24C8DB]/[0.11]' },
  { name: 'Riverpod', iconClass: 'text-[#4F46E5] dark:text-[#818CF8]', hoverClass: 'hover:bg-[#6366F1]/[0.06] dark:hover:bg-[#818CF8]/[0.10]' },
  { name: 'React 19', hoverClass: 'hover:bg-[#0EA5E9]/[0.06] dark:hover:bg-[#38BDF8]/[0.10]' },
  { name: 'Vue.js (2 & 3)', hoverClass: 'hover:bg-[#16A34A]/[0.06] dark:hover:bg-[#4ADE80]/[0.10]' },
  { name: 'Tailwind CSS', hoverClass: 'hover:bg-[#06B6D4]/[0.06] dark:hover:bg-[#22D3EE]/[0.10]' },
  { name: 'Redux Toolkit', iconClass: 'text-[#6D28D9] dark:text-[#A78BFA]', hoverClass: 'hover:bg-[#7C3AED]/[0.06] dark:hover:bg-[#A78BFA]/[0.10]' },
  { name: 'Framer Motion', iconClass: 'text-[#E11D48] dark:text-[#FB7185]', hoverClass: 'hover:bg-[#E11D48]/[0.05] dark:hover:bg-[#FB7185]/[0.10]' },
  { name: 'Vite', iconClass: 'text-[#4F46E5] dark:text-[#818CF8]', hoverClass: 'hover:bg-[#646CFF]/[0.06] dark:hover:bg-[#818CF8]/[0.10]' },
];

const ROW_TWO_CONFIG: MarqueeItemConfig[] = [
  { name: 'Node.js', hoverClass: 'hover:bg-[#22C55E]/[0.06] dark:hover:bg-[#4ADE80]/[0.10]' },
  { name: 'Express.js', iconClass: 'text-zinc-800 dark:text-zinc-200', hoverClass: 'hover:bg-zinc-900/[0.04] dark:hover:bg-white/[0.07]' },
  { name: 'WebSockets / Socket.IO', iconClass: 'text-[#0891B2] dark:text-[#22D3EE]', hoverClass: 'hover:bg-[#06B6D4]/[0.06] dark:hover:bg-[#22D3EE]/[0.10]' },
  { name: 'REST APIs', iconClass: 'text-[#4F46E5] dark:text-[#818CF8]', hoverClass: 'hover:bg-[#6366F1]/[0.06] dark:hover:bg-[#818CF8]/[0.10]' },
  { name: 'Redis Caching', hoverClass: 'hover:bg-[#DC2626]/[0.06] dark:hover:bg-[#F87171]/[0.10]' },
  { name: 'PostgreSQL', hoverClass: 'hover:bg-[#2563EB]/[0.06] dark:hover:bg-[#60A5FA]/[0.10]' },
  { name: 'SQLite', hoverClass: 'hover:bg-[#0284C7]/[0.06] dark:hover:bg-[#38BDF8]/[0.10]' },
  { name: 'MongoDB', iconClass: 'text-[#15803D] dark:text-[#4ADE80]', hoverClass: 'hover:bg-[#16A34A]/[0.06] dark:hover:bg-[#4ADE80]/[0.10]' },
  { name: 'Firebase Firestore', hoverClass: 'hover:bg-[#F59E0B]/[0.07] dark:hover:bg-[#FBBF24]/[0.10]' },
  { name: 'Docker', hoverClass: 'hover:bg-[#2496ED]/[0.06] dark:hover:bg-[#38BDF8]/[0.10]' },
  { name: 'AWS & GCP', iconClass: 'text-zinc-900 dark:text-zinc-100', hoverClass: 'hover:bg-[#F59E0B]/[0.06] dark:hover:bg-[#FBBF24]/[0.10]' },
  { name: 'Jest', iconClass: 'text-[#99424F] dark:text-[#F472B6]', hoverClass: 'hover:bg-[#99424F]/[0.06] dark:hover:bg-[#F472B6]/[0.10]' },
  { name: 'GitHub Actions CI/CD', iconClass: 'text-[#1D4ED8] dark:text-[#60A5FA]', hoverClass: 'hover:bg-[#2088FF]/[0.06] dark:hover:bg-[#60A5FA]/[0.10]' },
  { name: 'Fastlane', iconClass: 'text-[#0E7490] dark:text-[#22D3EE]', hoverClass: 'hover:bg-[#06B6D4]/[0.06] dark:hover:bg-[#22D3EE]/[0.10]' },
  { name: 'Cloudflare Pages', iconClass: 'text-[#EA580C] dark:text-[#FB923C]', hoverClass: 'hover:bg-[#F38020]/[0.06] dark:hover:bg-[#FB923C]/[0.10]' },
  { name: 'Cursor AI', iconClass: 'text-zinc-900 dark:text-zinc-100', hoverClass: 'hover:bg-[#06B6D4]/[0.06] dark:hover:bg-[#22D3EE]/[0.10]' },
  { name: 'Claude 3.7', hoverClass: 'hover:bg-[#D97706]/[0.06] dark:hover:bg-[#F59E0B]/[0.10]' },
  { name: 'Google AI Studio', hoverClass: 'hover:bg-[#6366F1]/[0.06] dark:hover:bg-[#818CF8]/[0.10]' },
  { name: 'GitHub Copilot', iconClass: 'text-zinc-900 dark:text-zinc-100', hoverClass: 'hover:bg-[#6366F1]/[0.06] dark:hover:bg-[#818CF8]/[0.10]' },
];

interface ResolvedItem {
  skill: Skill;
  iconClass: string;
  hoverClass: string;
}

const ALL_SKILLS = TECH_STACK.flatMap((cat) => cat.skills);
const SKILL_BY_NAME = new Map<string, Skill>(ALL_SKILLS.map((skill) => [skill.name, skill]));

function resolveItems(configs: MarqueeItemConfig[]): ResolvedItem[] {
  return configs.flatMap((cfg) => {
    const skill = SKILL_BY_NAME.get(cfg.name);
    if (!skill) return [];
    return [
      {
        skill,
        iconClass: cfg.iconClass ?? 'text-zinc-900 dark:text-zinc-100',
        hoverClass: cfg.hoverClass ?? 'hover:bg-zinc-50 dark:hover:bg-zinc-900',
      },
    ];
  });
}

const ROW_ONE_ITEMS = resolveItems(ROW_ONE_CONFIG);
const ROW_TWO_ITEMS = resolveItems(ROW_TWO_CONFIG);

function TechTile({
  item,
  ariaHidden,
}: {
  item: ResolvedItem;
  ariaHidden?: boolean;
}) {
  const IconComponent = item.skill.icon;

  return (
    <div
      aria-hidden={ariaHidden}
      className={`mr-3.5 flex shrink-0 items-center gap-3 rounded-lg border border-zinc-200/90 bg-white px-4 py-3 transition-colors duration-150 dark:border-zinc-800 dark:bg-zinc-950 ${item.hoverClass}`}
    >
      <span
        className={`flex h-6 w-6 shrink-0 items-center justify-center ${item.iconClass}`}
      >
        <IconComponent size={20} className="h-5 w-5" />
      </span>
      <span className="font-display text-sm font-medium tracking-[-0.01em] text-zinc-900 dark:text-zinc-100 whitespace-nowrap">
        {item.skill.name}
      </span>
    </div>
  );
}

export function TechMarquee() {
  return (
    <section
      id="tech-preview"
      className="border-t border-zinc-200 dark:border-zinc-800 py-14 sm:py-20"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-5">
          <div className="max-w-2xl">
            <p className="text-xs font-medium text-zinc-600 dark:text-zinc-400 mb-2">
              Technologies I Use
            </p>
            <h2
              className="font-display text-2xl sm:text-3xl font-semibold tracking-[-0.025em] text-zinc-900 dark:text-zinc-50"
              style={{ textWrap: 'balance' }}
            >
              Modern tools chosen for speed and reliability.
            </h2>
            <p className="mt-2.5 text-sm sm:text-base text-zinc-600 dark:text-zinc-400 leading-relaxed">
              From web interfaces and cross-platform mobile apps to desktop systems,
              APIs, and scalable databases.
            </p>
          </div>

          <Link
            to="/skills"
            className="group inline-flex min-h-[36px] items-center gap-1.5 text-sm font-medium text-zinc-900 dark:text-zinc-100 underline decoration-zinc-300 dark:decoration-zinc-700 underline-offset-[6px] transition-colors hover:text-indigo-600 hover:decoration-indigo-600 dark:hover:text-indigo-400 dark:hover:decoration-indigo-400 whitespace-nowrap shrink-0 self-start sm:self-auto"
          >
            <span>View full stack ({ALL_SKILLS.length})</span>
            <ArrowRight
              size={14}
              aria-hidden="true"
              className="group-hover:translate-x-0.5 transition-transform"
            />
          </Link>
        </div>
      </div>

      <div
        className="mt-10 space-y-3.5 overflow-x-clip"
        aria-label="Technologies used in production"
      >
        <div className="tech-marquee-viewport mx-auto max-w-[1440px]">
          <div className="tech-marquee-track">
            {[...ROW_ONE_ITEMS, ...ROW_ONE_ITEMS].map((item, idx) => (
              <TechTile
                key={`r1-${item.skill.name}-${idx}`}
                item={item}
                ariaHidden={idx >= ROW_ONE_ITEMS.length}
              />
            ))}
          </div>
        </div>

        <div className="tech-marquee-viewport mx-auto max-w-[1440px]">
          <div className="tech-marquee-track-reverse">
            {[...ROW_TWO_ITEMS, ...ROW_TWO_ITEMS].map((item, idx) => (
              <TechTile
                key={`r2-${item.skill.name}-${idx}`}
                item={item}
                ariaHidden={idx >= ROW_TWO_ITEMS.length}
              />
            ))}
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-5 sm:px-8 mt-7">
        <p className="text-xs leading-relaxed text-zinc-600 dark:text-zinc-400">
          Also used in production: Firebase Cloud Functions, Firebase RTDB, Firebase
          Hosting, Render, DigitalOcean, Play Store &amp; App Store releases,
          TestFlight, Flutter Test, BLoC, Provider, Vuetify, Vuex, Gemini API &amp;
          automated CI/CD pipelines.
        </p>
      </div>
    </section>
  );
}
