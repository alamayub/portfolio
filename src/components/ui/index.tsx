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
        'py-14 sm:py-20 px-4 sm:px-6 md:px-10 lg:px-12 overflow-hidden relative',
        className
      )}
    >
      <div className="max-w-7xl mx-auto">{children}</div>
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
  align = 'center',
  as = 'h2',
  className,
}: SectionHeaderProps) {
  const HeadingTag = as;
  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
      className={cn(
        'mb-10 sm:mb-12',
        align === 'center' ? 'text-center' : 'text-left',
        className
      )}
    >
      {kicker && (
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-indigo-600 dark:text-indigo-400 mb-2.5">
          {kicker}
        </p>
      )}
      <HeadingTag
        className="font-display text-3xl sm:text-4xl lg:text-[42px] font-bold tracking-[-0.02em] text-zinc-900 dark:text-white leading-[1.12] mb-3.5"
        style={{ textWrap: 'balance' }}
      >
        {title}
      </HeadingTag>
      {subtitle && (
        <p
          className={cn(
            'text-sm sm:text-base md:text-lg max-w-2xl font-normal text-zinc-600 dark:text-zinc-400 leading-relaxed',
            align === 'center' ? 'mx-auto' : 'ml-0'
          )}
          style={{ textWrap: 'pretty' }}
        >
          {subtitle}
        </p>
      )}
      <div
        className={cn(
          'w-10 h-[2px] bg-indigo-600 dark:bg-indigo-500 mt-5',
          align === 'center' ? 'mx-auto' : 'ml-0'
        )}
      />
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
      'bg-zinc-100 dark:bg-zinc-800/80 text-zinc-700 dark:text-zinc-300 border-zinc-200/80 dark:border-zinc-700/80',
    outline:
      'bg-transparent border-zinc-300 dark:border-zinc-700 text-zinc-600 dark:text-zinc-400',
    indigo:
      'bg-indigo-50 dark:bg-indigo-500/10 text-indigo-700 dark:text-indigo-300 border-indigo-200/80 dark:border-indigo-500/25',
  };

  return (
    <span
      className={cn(
        'inline-flex items-center px-2.5 py-0.5 rounded-md text-xs font-medium border transition-colors',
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
        'glass-card transition-[transform,border-color,box-shadow] duration-150 ease-out',
        !hasCustomPadding && 'p-5 sm:p-6',
        hover &&
          'hover:-translate-y-0.5 hover:border-zinc-300 dark:hover:border-zinc-700 hover:shadow-[0_8px_24px_-8px_rgba(9,9,11,0.08)] dark:hover:shadow-[0_8px_24px_-8px_rgba(0,0,0,0.45)]',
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
          <span className="text-[11px] text-zinc-500 mt-0.5">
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
