import type { LucideIcon } from 'lucide-react';
import {
  Atom,
  Smartphone,
  FileCode2,
  Braces,
  Compass,
  AppWindow,
  Wind,
  Server,
  Route,
  Database,
  HardDrive,
  Flame,
  Sparkles,
  Radio,
  MessageSquare,
  Video,
  Component,
  Palette,
  Cpu,
  Container,
  Cloud,
  Layers,
  Zap,
  Terminal,
  Sigma,
  BarChart3,
  Code2,
  GitBranch,
  Github,
} from 'lucide-react';
import { cn } from '../lib/utils';

interface TechConfig {
  icon: LucideIcon;
  bgClass: string;
  textClass: string;
  borderClass: string;
  iconColor?: string;
}

const TECH_CONFIG_MAP: Record<string, TechConfig> = {
  react: {
    icon: Atom,
    bgClass: 'bg-cyan-500/10 dark:bg-cyan-500/15',
    textClass: 'text-cyan-700 dark:text-cyan-300',
    borderClass: 'border-cyan-500/30',
    iconColor: '#06b6d4',
  },
  'react 19': {
    icon: Atom,
    bgClass: 'bg-cyan-500/10 dark:bg-cyan-500/15',
    textClass: 'text-cyan-700 dark:text-cyan-300',
    borderClass: 'border-cyan-500/30',
    iconColor: '#06b6d4',
  },
  flutter: {
    icon: Smartphone,
    bgClass: 'bg-sky-500/10 dark:bg-sky-500/15',
    textClass: 'text-sky-700 dark:text-sky-300',
    borderClass: 'border-sky-500/30',
    iconColor: '#0284c7',
  },
  dart: {
    icon: Compass,
    bgClass: 'bg-blue-500/10 dark:bg-blue-500/15',
    textClass: 'text-blue-700 dark:text-blue-300',
    borderClass: 'border-blue-500/30',
    iconColor: '#2563eb',
  },
  typescript: {
    icon: FileCode2,
    bgClass: 'bg-blue-600/10 dark:bg-blue-500/15',
    textClass: 'text-blue-700 dark:text-blue-300',
    borderClass: 'border-blue-500/30',
    iconColor: '#3178c6',
  },
  javascript: {
    icon: Braces,
    bgClass: 'bg-amber-500/10 dark:bg-amber-500/15',
    textClass: 'text-amber-800 dark:text-amber-300',
    borderClass: 'border-amber-500/30',
    iconColor: '#eab308',
  },
  'javascript (es6+)': {
    icon: Braces,
    bgClass: 'bg-amber-500/10 dark:bg-amber-500/15',
    textClass: 'text-amber-800 dark:text-amber-300',
    borderClass: 'border-amber-500/30',
    iconColor: '#eab308',
  },
  tauri: {
    icon: AppWindow,
    bgClass: 'bg-teal-500/10 dark:bg-teal-500/15',
    textClass: 'text-teal-700 dark:text-teal-300',
    borderClass: 'border-teal-500/30',
    iconColor: '#14b8a6',
  },
  'tailwind css': {
    icon: Wind,
    bgClass: 'bg-sky-500/10 dark:bg-sky-500/15',
    textClass: 'text-sky-700 dark:text-sky-300',
    borderClass: 'border-sky-500/30',
    iconColor: '#38bdf8',
  },
  'node.js': {
    icon: Server,
    bgClass: 'bg-emerald-500/10 dark:bg-emerald-500/15',
    textClass: 'text-emerald-700 dark:text-emerald-300',
    borderClass: 'border-emerald-500/30',
    iconColor: '#16a34a',
  },
  express: {
    icon: Route,
    bgClass: 'bg-slate-500/10 dark:bg-slate-500/15',
    textClass: 'text-slate-700 dark:text-slate-300',
    borderClass: 'border-slate-500/30',
    iconColor: '#64748b',
  },
  sqlite: {
    icon: HardDrive,
    bgClass: 'bg-cyan-500/10 dark:bg-cyan-500/15',
    textClass: 'text-cyan-700 dark:text-cyan-300',
    borderClass: 'border-cyan-500/30',
    iconColor: '#0ea5e9',
  },
  firebase: {
    icon: Flame,
    bgClass: 'bg-amber-500/10 dark:bg-amber-500/15',
    textClass: 'text-amber-800 dark:text-amber-300',
    borderClass: 'border-amber-500/30',
    iconColor: '#f59e0b',
  },
  firestore: {
    icon: Flame,
    bgClass: 'bg-amber-500/10 dark:bg-amber-500/15',
    textClass: 'text-amber-800 dark:text-amber-300',
    borderClass: 'border-amber-500/30',
    iconColor: '#f59e0b',
  },
  'firebase auth': {
    icon: Flame,
    bgClass: 'bg-amber-500/10 dark:bg-amber-500/15',
    textClass: 'text-amber-800 dark:text-amber-300',
    borderClass: 'border-amber-500/30',
    iconColor: '#f59e0b',
  },
  'gemini ai': {
    icon: Sparkles,
    bgClass: 'bg-purple-500/10 dark:bg-purple-500/15',
    textClass: 'text-purple-700 dark:text-purple-300',
    borderClass: 'border-purple-500/30',
    iconColor: '#a855f7',
  },
  'socket.io': {
    icon: Radio,
    bgClass: 'bg-neutral-500/10 dark:bg-neutral-500/20',
    textClass: 'text-neutral-800 dark:text-neutral-200',
    borderClass: 'border-neutral-500/30',
    iconColor: '#06b6d4',
  },
  websockets: {
    icon: MessageSquare,
    bgClass: 'bg-cyan-500/10 dark:bg-cyan-500/15',
    textClass: 'text-cyan-700 dark:text-cyan-300',
    borderClass: 'border-cyan-500/30',
    iconColor: '#06b6d4',
  },
  webrtc: {
    icon: Video,
    bgClass: 'bg-emerald-500/10 dark:bg-emerald-500/15',
    textClass: 'text-emerald-700 dark:text-emerald-300',
    borderClass: 'border-emerald-500/30',
    iconColor: '#10b981',
  },
  vue: {
    icon: Component,
    bgClass: 'bg-emerald-500/10 dark:bg-emerald-500/15',
    textClass: 'text-emerald-700 dark:text-emerald-300',
    borderClass: 'border-emerald-500/30',
    iconColor: '#10b981',
  },
  'vue.js': {
    icon: Component,
    bgClass: 'bg-emerald-500/10 dark:bg-emerald-500/15',
    textClass: 'text-emerald-700 dark:text-emerald-300',
    borderClass: 'border-emerald-500/30',
    iconColor: '#10b981',
  },
  postgresql: {
    icon: Database,
    bgClass: 'bg-blue-600/10 dark:bg-blue-500/15',
    textClass: 'text-blue-700 dark:text-blue-300',
    borderClass: 'border-blue-500/30',
    iconColor: '#3b82f6',
  },
  mysql: {
    icon: Database,
    bgClass: 'bg-sky-600/10 dark:bg-sky-500/15',
    textClass: 'text-sky-700 dark:text-sky-300',
    borderClass: 'border-sky-500/30',
    iconColor: '#0284c7',
  },
  mongodb: {
    icon: Database,
    bgClass: 'bg-green-600/10 dark:bg-green-500/15',
    textClass: 'text-green-700 dark:text-green-300',
    borderClass: 'border-green-500/30',
    iconColor: '#22c55e',
  },
  redis: {
    icon: Cpu,
    bgClass: 'bg-rose-500/10 dark:bg-rose-500/15',
    textClass: 'text-rose-700 dark:text-rose-300',
    borderClass: 'border-rose-500/30',
    iconColor: '#ef4444',
  },
  docker: {
    icon: Container,
    bgClass: 'bg-blue-500/10 dark:bg-blue-500/15',
    textClass: 'text-blue-700 dark:text-blue-300',
    borderClass: 'border-blue-500/30',
    iconColor: '#2563eb',
  },
  aws: {
    icon: Cloud,
    bgClass: 'bg-amber-500/10 dark:bg-amber-500/15',
    textClass: 'text-amber-800 dark:text-amber-300',
    borderClass: 'border-amber-500/30',
    iconColor: '#f59e0b',
  },
  'aws s3': {
    icon: Cloud,
    bgClass: 'bg-amber-500/10 dark:bg-amber-500/15',
    textClass: 'text-amber-800 dark:text-amber-300',
    borderClass: 'border-amber-500/30',
    iconColor: '#f59e0b',
  },
  'cloudflare pages': {
    icon: Cloud,
    bgClass: 'bg-orange-500/10 dark:bg-orange-500/15',
    textClass: 'text-orange-700 dark:text-orange-300',
    borderClass: 'border-orange-500/30',
    iconColor: '#f97316',
  },
  'cloudflare d1': {
    icon: Database,
    bgClass: 'bg-orange-500/10 dark:bg-orange-500/15',
    textClass: 'text-orange-700 dark:text-orange-300',
    borderClass: 'border-orange-500/30',
    iconColor: '#f97316',
  },
  'cloudflare r2': {
    icon: HardDrive,
    bgClass: 'bg-orange-500/10 dark:bg-orange-500/15',
    textClass: 'text-orange-700 dark:text-orange-300',
    borderClass: 'border-orange-500/30',
    iconColor: '#f97316',
  },
  cloudflare: {
    icon: Cloud,
    bgClass: 'bg-orange-500/10 dark:bg-orange-500/15',
    textClass: 'text-orange-700 dark:text-orange-300',
    borderClass: 'border-orange-500/30',
    iconColor: '#f97316',
  },
  'redux toolkit': {
    icon: Layers,
    bgClass: 'bg-purple-500/10 dark:bg-purple-500/15',
    textClass: 'text-purple-700 dark:text-purple-300',
    borderClass: 'border-purple-500/30',
    iconColor: '#8b5cf6',
  },
  'rtk query': {
    icon: Layers,
    bgClass: 'bg-purple-500/10 dark:bg-purple-500/15',
    textClass: 'text-purple-700 dark:text-purple-300',
    borderClass: 'border-purple-500/30',
    iconColor: '#8b5cf6',
  },
  vite: {
    icon: Zap,
    bgClass: 'bg-purple-500/10 dark:bg-purple-500/15',
    textClass: 'text-purple-700 dark:text-purple-300',
    borderClass: 'border-purple-500/30',
    iconColor: '#8b5cf6',
  },
  bloc: {
    icon: Layers,
    bgClass: 'bg-indigo-500/10 dark:bg-indigo-500/15',
    textClass: 'text-indigo-700 dark:text-indigo-300',
    borderClass: 'border-indigo-500/30',
    iconColor: '#6366f1',
  },
  'monaco editor': {
    icon: Terminal,
    bgClass: 'bg-blue-500/10 dark:bg-blue-500/15',
    textClass: 'text-blue-700 dark:text-blue-300',
    borderClass: 'border-blue-500/30',
    iconColor: '#2563eb',
  },
  katex: {
    icon: Sigma,
    bgClass: 'bg-teal-500/10 dark:bg-teal-500/15',
    textClass: 'text-teal-700 dark:text-teal-300',
    borderClass: 'border-teal-500/30',
    iconColor: '#0d9488',
  },
  recharts: {
    icon: BarChart3,
    bgClass: 'bg-sky-500/10 dark:bg-sky-500/15',
    textClass: 'text-sky-700 dark:text-sky-300',
    borderClass: 'border-sky-500/30',
    iconColor: '#0284c7',
  },
  vuetify: {
    icon: Palette,
    bgClass: 'bg-blue-500/10 dark:bg-blue-500/15',
    textClass: 'text-blue-700 dark:text-blue-300',
    borderClass: 'border-blue-500/30',
    iconColor: '#1867c0',
  },
  vuex: {
    icon: Component,
    bgClass: 'bg-emerald-500/10 dark:bg-emerald-500/15',
    textClass: 'text-emerald-700 dark:text-emerald-300',
    borderClass: 'border-emerald-500/30',
    iconColor: '#10b981',
  },
  python: {
    icon: Terminal,
    bgClass: 'bg-amber-500/10 dark:bg-amber-500/15',
    textClass: 'text-amber-800 dark:text-amber-300',
    borderClass: 'border-amber-500/30',
    iconColor: '#f59e0b',
  },
  git: {
    icon: GitBranch,
    bgClass: 'bg-orange-500/10 dark:bg-orange-500/15',
    textClass: 'text-orange-700 dark:text-orange-300',
    borderClass: 'border-orange-500/30',
    iconColor: '#f97316',
  },
  github: {
    icon: Github,
    bgClass: 'bg-neutral-500/10 dark:bg-neutral-500/20',
    textClass: 'text-neutral-800 dark:text-neutral-200',
    borderClass: 'border-neutral-500/30',
    iconColor: '#8b5cf6',
  },
};

function getDefaultConfig(): TechConfig {
  return {
    icon: Code2,
    bgClass: 'bg-indigo-500/10 dark:bg-indigo-500/15',
    textClass: 'text-indigo-700 dark:text-indigo-300',
    borderClass: 'border-indigo-500/30',
    iconColor: '#6366f1',
  };
}

function getTechConfig(tech: string): TechConfig {
  const normalized = tech.trim().toLowerCase();
  if (TECH_CONFIG_MAP[normalized]) {
    return TECH_CONFIG_MAP[normalized];
  }
  // Try partial match
  for (const key of Object.keys(TECH_CONFIG_MAP)) {
    if (normalized.includes(key)) {
      return TECH_CONFIG_MAP[key];
    }
  }
  return getDefaultConfig();
}

interface TechBadgeProps {
  tech: string;
  size?: 'xs' | 'sm' | 'md';
  className?: string;
  showIcon?: boolean;
}

export function TechBadge({
  tech,
  size = 'xs',
  className = '',
  showIcon = true,
}: TechBadgeProps) {
  const config = getTechConfig(tech);
  const IconComponent = config.icon;

  const sizeClasses = {
    xs: 'text-[9px] sm:text-[10px] py-0.5 px-2 gap-1 rounded-md',
    sm: 'text-[10px] sm:text-[11px] py-1 px-2.5 gap-1.5 rounded-lg',
    md: 'text-xs py-1.5 px-3 gap-2 rounded-xl',
  };

  const iconSizes = {
    xs: 11,
    sm: 13,
    md: 15,
  };

  return (
    <span
      className={cn(
        'inline-flex items-center font-bold tracking-wider uppercase border transition-all duration-200 select-none shadow-xs backdrop-blur-md',
        config.bgClass,
        config.textClass,
        config.borderClass,
        sizeClasses[size],
        className
      )}
    >
      {showIcon && (
        <span className="shrink-0 transition-transform group-hover:scale-110">
          <IconComponent size={iconSizes[size]} style={{ color: config.iconColor }} />
        </span>
      )}
      <span className="truncate">{tech}</span>
    </span>
  );
}
