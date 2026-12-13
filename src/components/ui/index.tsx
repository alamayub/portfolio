import React from 'react';
import { motion, type HTMLMotionProps } from 'motion/react';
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
      className={cn("py-12 sm:py-16 md:py-20 px-4 sm:px-6 md:px-10 lg:px-14 overflow-hidden relative", className)}
    >
      <div className="max-w-7xl mx-auto">
        {children}
      </div>
    </section>
  );
}

export function SectionHeader({ title, subtitle, align = 'center' }: { title: string; subtitle?: string; align?: 'left' | 'center' }) {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, ease: [0.23, 1, 0.32, 1] }}
      className={cn(
        "mb-8 sm:mb-10 md:mb-12",
        align === 'center' ? "text-center" : "text-left"
      )}
    >
      <h2 
        className="text-2xl sm:text-4xl md:text-5xl font-bold tracking-tight mb-3 sm:mb-4 text-neutral-900 dark:text-white leading-[1.15]"
        style={{ textWrap: 'balance' }}
      >
        {title}
      </h2>
      {subtitle && (
        <p className={cn(
          "text-sm sm:text-base md:text-lg max-w-3xl font-medium",
          align === 'center' ? "mx-auto" : "ml-0",
          "text-neutral-500 dark:text-neutral-400 leading-relaxed"
        )}
        style={{ textWrap: 'pretty' }}
        >
          {subtitle}
        </p>
      )}
      <motion.div 
        initial={{ width: 0 }}
        whileInView={{ width: 64 }}
        viewport={{ once: true }}
        transition={{ delay: 0.3, duration: 0.6 }}
        className={cn(
          "h-1 bg-indigo-500 mt-4 sm:mt-5 rounded-full shadow-[0_0_12px_rgba(99,102,241,0.5)]",
          align === 'center' ? "mx-auto" : "ml-0"
        )} 
      />
    </motion.div>
  );
}

export function Badge({ children, className, variant = 'default', ...props }: { children: React.ReactNode; className?: string; variant?: 'default' | 'outline' | 'indigo' } & React.HTMLAttributes<HTMLSpanElement>) {
  const variants = {
    default: "bg-neutral-200/50 dark:bg-white/10 text-neutral-600 dark:text-neutral-400 border-neutral-300 dark:border-white/10",
    outline: "bg-transparent border-neutral-300 dark:border-white/10 text-neutral-600 dark:text-neutral-400",
    indigo: "bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 border-indigo-500/20"
  };

  return (
    <span 
      className={cn(
        "inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold border transition-colors",
        variants[variant],
        className
      )}
      {...props}
    >
      {children}
    </span>
  );
}

interface GlassCardProps extends HTMLMotionProps<'div'> {
  children: React.ReactNode;
  className?: string;
  hover?: boolean;
}

export function GlassCard({ children, className, hover = true, ...props }: GlassCardProps) {
  const hasCustomPadding = /\b(?:[a-z0-9-]+:)?p(?:[xytrblse])?-/.test(className || '');

  return (
    <motion.div
      {...props}
      whileHover={hover ? { y: -3 } : {}}
      transition={{ duration: 0.2, ease: "easeOut" }}
      className={cn(
        "glass-card transition-colors duration-200",
        !hasCustomPadding && "p-4 sm:p-5 md:p-6",
        hover && "hover:border-indigo-500/40 hover:bg-neutral-100/50 dark:hover:bg-white/10",
        className
      )}
    >
      {children}
    </motion.div>
  );
}

export function Skeleton({ className }: { className?: string }) {
  return (
    <div className={cn("animate-pulse bg-neutral-200 dark:bg-neutral-800 rounded-md", className)} />
  );
}

export function Image({ src, alt, className, imgClassName, ...props }: React.ImgHTMLAttributes<HTMLImageElement> & { imgClassName?: string }) {
  const [isLoaded, setIsLoaded] = React.useState(false);
  const [isError, setIsError] = React.useState(false);

  return (
    <div className={cn("relative overflow-hidden bg-neutral-100 dark:bg-neutral-900/50 group", className)}>
      {!isLoaded && !isError && (
        <Skeleton className="absolute inset-0 z-10 w-full h-full rounded-none" />
      )}
      {isError ? (
        <div className="absolute inset-0 flex flex-col items-center justify-center bg-gradient-to-br from-neutral-900 via-neutral-950 to-indigo-950/60 p-6 text-center select-none border border-white/5">
          <div className="w-12 h-12 rounded-2xl bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 flex items-center justify-center mb-3 shadow-inner">
            <Code2 size={24} />
          </div>
          <span className="text-xs font-bold text-neutral-300 tracking-tight line-clamp-1">{alt || 'Engineering Architecture'}</span>
          <span className="text-[10px] font-semibold text-neutral-500 uppercase tracking-widest mt-1">Production System</span>
        </div>
      ) : (
        <img
          src={src}
          alt={alt}
          loading="lazy"
          referrerPolicy="no-referrer"
          className={cn(
            "w-full h-full object-cover transition-opacity duration-300",
            imgClassName,
            isLoaded ? "opacity-100" : "opacity-0"
          )}
          onLoad={() => setIsLoaded(true)}
          onError={() => setIsError(true)}
          {...props}
        />
      )}
    </div>
  );
}
