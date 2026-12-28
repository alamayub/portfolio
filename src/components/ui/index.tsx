import React from 'react';
import { motion } from 'motion/react';
import { Code2 } from 'lucide-react';
import { cn } from '../../lib/utils';

interface SectionProps {
  id?: string;
  children: React.ReactNode;
  className?: string;
}

export function Section({ id, children, className }: SectionProps) {
  return (
    <section
      id={id}
      className={cn(
        'py-14 sm:py-20 px-5 sm:px-8 relative',
        className
      )}
    >
      <div className="max-w-6xl mx-auto">{children}</div>
    </section>
  );
}

interface SectionHeaderProps {
  title: string;
  subtitle?: string;
  kicker?: string;
  align?: 'left' | 'center';
  as?: 'h1' | 'h2';
  className?: string;
}

export function SectionHeader({
  title,
  subtitle,
  kicker,
  align = 'left',
  as = 'h2',
  className,
}: SectionHeaderProps) {
  const HeadingTag = as;
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
      className={cn(
        'mb-10 sm:mb-12',
        align === 'center' ? 'text-center' : 'text-left',
        className
      )}
    >
      {kicker && (
        <p className="text-xs font-medium text-zinc-600 dark:text-zinc-400 mb-2">
          {kicker}
        </p>
      )}
      <HeadingTag
        className="font-display text-3xl sm:text-4xl font-semibold tracking-[-0.025em] text-zinc-900 dark:text-zinc-50 leading-[1.12] mb-3"
        style={{ textWrap: 'balance' }}
      >
        {title}
      </HeadingTag>
      {subtitle && (
        <p
          className={cn(
            'text-sm sm:text-base max-w-2xl font-normal text-zinc-600 dark:text-zinc-400 leading-relaxed',
            align === 'center' ? 'mx-auto' : 'ml-0'
          )}
          style={{ textWrap: 'pretty' }}
        >
          {subtitle}
        </p>
      )}
    </motion.div>
  );
}

export function Badge({
  children,
  className,
  variant = 'default',
  ...props
}: {
  children: React.ReactNode;
  className?: string;
  variant?: 'default' | 'outline' | 'indigo';
} & React.HTMLAttributes<HTMLSpanElement>) {
  const variants = {
    default:
      'bg-zinc-100 dark:bg-zinc-900 text-zinc-700 dark:text-zinc-300 border-zinc-200 dark:border-zinc-800',
    outline:
      'bg-transparent border-zinc-300 dark:border-zinc-700 text-zinc-600 dark:text-zinc-400',
    indigo:
      'bg-indigo-50/80 dark:bg-indigo-500/10 text-indigo-700 dark:text-indigo-300 border-indigo-200/70 dark:border-indigo-500/20',
  };

  return (
    <span
      className={cn(
        'inline-flex items-center px-2 py-0.5 rounded text-xs font-medium border transition-colors',
        variants[variant],
        className
      )}
      {...props}
    >
      {children}
    </span>
  );
}

interface GlassCardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  className?: string;
  hover?: boolean;
}

export function GlassCard({
  children,
  className,
  hover = true,
  ...props
}: GlassCardProps) {
  const hasCustomPadding = /\b(?:[a-z0-9-]+:)?p(?:[xytrblse])?-/.test(
    className || ''
  );

  return (
    <div
      {...props}
      className={cn(
        'bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-xl transition-colors duration-150',
        !hasCustomPadding && 'p-5 sm:p-6',
        hover && 'hover:border-zinc-300 dark:hover:border-zinc-700',
        className
      )}
    >
      {children}
    </div>
  );
}

export function Skeleton({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        'animate-pulse bg-zinc-200 dark:bg-zinc-800 rounded-md',
        className
      )}
    />
  );
}

export function Image({
  src,
  alt,
  className,
  imgClassName,
  ...props
}: React.ImgHTMLAttributes<HTMLImageElement> & { imgClassName?: string }) {
  const [isLoaded, setIsLoaded] = React.useState(false);
  const [isError, setIsError] = React.useState(false);

  return (
    <div
      className={cn(
        'relative overflow-hidden bg-zinc-100 dark:bg-zinc-900 group',
        className
      )}
    >
      {!isLoaded && !isError && (
        <Skeleton className="absolute inset-0 z-10 w-full h-full rounded-none" />
      )}
      {isError ? (
        <div className="absolute inset-0 flex flex-col items-center justify-center bg-zinc-900 p-6 text-center select-none">
          <div className="w-11 h-11 rounded-xl bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 flex items-center justify-center mb-2.5">
            <Code2 size={22} />
          </div>
          <span className="text-xs font-semibold text-zinc-200 tracking-tight line-clamp-1">
            {alt || 'Engineering Architecture'}
          </span>
          <span className="text-[11px] text-zinc-400 mt-0.5">
            Production System
          </span>
        </div>
      ) : (
        <img
          src={src}
          alt={alt}
          loading="lazy"
          referrerPolicy="no-referrer"
          className={cn(
            'w-full h-full object-cover transition-opacity duration-300',
            imgClassName,
            isLoaded ? 'opacity-100' : 'opacity-0'
          )}
          onLoad={() => setIsLoaded(true)}
          onError={() => setIsError(true)}
          {...props}
        />
      )}
    </div>
  );
}
