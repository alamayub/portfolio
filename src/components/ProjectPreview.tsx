import { useState } from 'react';
import {
  Car,
  Code2,
  FileCode2,
  GraduationCap,
  HeartPulse,
  Link2,
  Scissors,
  Terminal,
  Tv,
  type LucideIcon,
} from 'lucide-react';
import { cn } from '../lib/utils';

interface PlaceholderMeta {
  icon: LucideIcon;
  tagline: string;
  accent: string;
  surface: string;
  iconBox: string;
}

const PROJECT_PLACEHOLDERS: Record<number, PlaceholderMeta> = {
  1: {
    icon: GraduationCap,
    tagline: 'School ERP & LMS',
    accent: 'text-amber-700 dark:text-amber-300',
    surface: 'bg-amber-50/70 dark:bg-amber-950/25',
    iconBox: 'bg-white dark:bg-zinc-900 border-amber-200/80 dark:border-amber-500/25',
  },
  2: {
    icon: Tv,
    tagline: 'Synchronized Watch Party',
    accent: 'text-violet-700 dark:text-violet-300',
    surface: 'bg-violet-50/70 dark:bg-violet-950/25',
    iconBox: 'bg-white dark:bg-zinc-900 border-violet-200/80 dark:border-violet-500/25',
  },
  4: {
    icon: FileCode2,
    tagline: 'Automated PR & AST Review',
    accent: 'text-sky-700 dark:text-sky-300',
    surface: 'bg-sky-50/70 dark:bg-sky-950/25',
    iconBox: 'bg-white dark:bg-zinc-900 border-sky-200/80 dark:border-sky-500/25',
  },
  5: {
    icon: Car,
    tagline: 'Real-Time Ride Dispatch',
    accent: 'text-emerald-700 dark:text-emerald-300',
    surface: 'bg-emerald-50/70 dark:bg-emerald-950/25',
    iconBox: 'bg-white dark:bg-zinc-900 border-emerald-200/80 dark:border-emerald-500/25',
  },
  6: {
    icon: Link2,
    tagline: 'AI Link Intelligence',
    accent: 'text-indigo-700 dark:text-indigo-300',
    surface: 'bg-indigo-50/70 dark:bg-indigo-950/25',
    iconBox: 'bg-white dark:bg-zinc-900 border-indigo-200/80 dark:border-indigo-500/25',
  },
  7: {
    icon: Scissors,
    tagline: 'Salon Booking & Styling',
    accent: 'text-rose-700 dark:text-rose-300',
    surface: 'bg-rose-50/70 dark:bg-rose-950/25',
    iconBox: 'bg-white dark:bg-zinc-900 border-rose-200/80 dark:border-rose-500/25',
  },
  8: {
    icon: HeartPulse,
    tagline: 'Health Directory & Blood Registry',
    accent: 'text-red-700 dark:text-red-300',
    surface: 'bg-red-50/70 dark:bg-red-950/25',
    iconBox: 'bg-white dark:bg-zinc-900 border-red-200/80 dark:border-red-500/25',
  },
  9: {
    icon: Terminal,
    tagline: 'Client-Side Dev Utilities',
    accent: 'text-teal-700 dark:text-teal-300',
    surface: 'bg-teal-50/70 dark:bg-teal-950/25',
    iconBox: 'bg-white dark:bg-zinc-900 border-teal-200/80 dark:border-teal-500/25',
  },
};

const DEFAULT_PLACEHOLDER: PlaceholderMeta = {
  icon: Code2,
  tagline: 'Production Software',
  accent: 'text-zinc-700 dark:text-zinc-300',
  surface: 'bg-zinc-50 dark:bg-zinc-900/70',
  iconBox: 'bg-white dark:bg-zinc-900 border-zinc-200 dark:border-zinc-800',
};

interface ProjectPreviewProps {
  project: {
    id: number;
    title: string;
    image: string;
    imageContain?: boolean;
    category: string;
    tech: string[];
  };
  large?: boolean;
  imgClassName?: string;
}

export function ProjectPreview({
  project,
  large = false,
  imgClassName,
}: ProjectPreviewProps) {
  const [isLoaded, setIsLoaded] = useState(false);
  const [isError, setIsError] = useState(false);

  const showPlaceholder = !project.image || isError;
  const meta = PROJECT_PLACEHOLDERS[project.id] || DEFAULT_PLACEHOLDER;
  const Icon = meta.icon;

  if (showPlaceholder) {
    return (
      <div
        className={cn(
          'relative w-full h-full flex flex-col items-center justify-center text-center select-none overflow-hidden px-5 py-6',
          meta.surface
        )}
      >
        <div
          aria-hidden="true"
          className="absolute inset-0 opacity-40 dark:opacity-20 bg-[radial-gradient(currentColor_0.75px,transparent_0.75px)] [background-size:18px_18px] text-zinc-400 dark:text-zinc-600"
        />
        <div
          className={cn(
            'relative z-10 flex items-center justify-center rounded-xl border mb-3 transition-transform duration-300 group-hover:scale-105',
            large ? 'w-14 h-14' : 'w-11 h-11',
            meta.iconBox,
            meta.accent
          )}
        >
          <Icon size={large ? 26 : 20} strokeWidth={1.75} aria-hidden="true" />
        </div>
        <p
          className={cn(
            'relative z-10 font-display font-semibold tracking-tight text-zinc-900 dark:text-zinc-50 leading-tight',
            large ? 'text-xl sm:text-2xl' : 'text-base sm:text-lg'
          )}
        >
          {project.title}
        </p>
        <p
          className={cn(
            'relative z-10 font-medium mt-1',
            large ? 'text-xs sm:text-sm' : 'text-xs',
            meta.accent
          )}
        >
          {meta.tagline}
        </p>
        {project.tech.length > 0 && (
          <p className="relative z-10 font-mono text-[11px] text-zinc-600 dark:text-zinc-400 mt-2.5 max-w-xs truncate">
            {project.tech.slice(0, 3).join(' · ')}
          </p>
        )}
      </div>
    );
  }

  return (
    <div
      className={cn(
        'relative w-full h-full overflow-hidden',
        project.imageContain
          ? large
            ? 'bg-white dark:bg-zinc-950 p-6 sm:p-10'
            : 'bg-white dark:bg-zinc-950 p-5 sm:p-6'
          : 'bg-zinc-100 dark:bg-zinc-900'
      )}
    >
      {!isLoaded && (
        <div
          aria-hidden="true"
          className="absolute inset-0 animate-pulse bg-zinc-200 dark:bg-zinc-800"
        />
      )}
      <img
        src={project.image}
        alt={project.title}
        loading="lazy"
        referrerPolicy="no-referrer"
        onLoad={() => setIsLoaded(true)}
        onError={() => setIsError(true)}
        className={cn(
          'w-full h-full transition-opacity duration-300',
          project.imageContain ? 'object-contain' : 'object-cover',
          imgClassName,
          isLoaded ? 'opacity-100' : 'opacity-0'
        )}
      />
    </div>
  );
}
