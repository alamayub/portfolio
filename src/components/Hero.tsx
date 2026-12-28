import { useState, useEffect, lazy, Suspense } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, FileText } from 'lucide-react';
import { PERSONAL_INFO, SocialLink, PROJECTS } from '../constants/portfolio';

const ResumeModal = lazy(() =>
  import('./ResumeModal').then((m) => ({ default: m.ResumeModal }))
);

const FOCUS_AREAS = [
  'Flutter & BLoC Mobile Architecture',
  'React 19 & TypeScript Web Platforms',
  'Offline-First Desktop (Tauri & SQLite)',
  'High-Concurrency Distributed Backends',
  'Real-Time WebSockets & Live Media',
];

export function Hero() {
  const [isResumeOpen, setIsResumeOpen] = useState(false);
  const [focusIndex, setFocusIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setFocusIndex((prev) => (prev + 1) % FOCUS_AREAS.length);
    }, 3400);
    return () => clearInterval(timer);
  }, []);

  return (
    <section id="hero" className="pt-12 sm:pt-20 pb-14 sm:pb-20 px-5 sm:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start lg:items-center">
          {/* Editorial Intro (No mount animation for instant LCP & zero CLS) */}
          <div className="lg:col-span-8">
            <p className="text-xs sm:text-[13px] font-medium text-zinc-600 dark:text-zinc-400 mb-5 flex flex-wrap items-center gap-x-2 gap-y-1">
              <span className="text-zinc-900 dark:text-zinc-100 font-semibold">
                {PERSONAL_INFO.name}
              </span>
              <span aria-hidden="true" className="text-zinc-300 dark:text-zinc-700">
                ·
              </span>
              <span>Senior Full-Stack Software Engineer</span>
              <span aria-hidden="true" className="text-zinc-300 dark:text-zinc-700">
                ·
              </span>
              <span>{PERSONAL_INFO.location}</span>
            </p>

            <h1
              className="font-display text-4xl sm:text-5xl lg:text-[54px] font-semibold tracking-[-0.03em] text-zinc-900 dark:text-zinc-50 leading-[1.08] mb-5"
              style={{ textWrap: 'balance' }}
            >
              Engineering resilient software across{' '}
              <span className="text-indigo-600 dark:text-indigo-400">
                mobile, desktop, and web
              </span>
              .
            </h1>

            <p
              className="text-base sm:text-[17px] text-zinc-600 dark:text-zinc-300 max-w-2xl leading-relaxed mb-6"
              style={{ textWrap: 'pretty' }}
            >
              {PERSONAL_INFO.shortIntro} Currently working as an independent
              freelancer and mentor, shipping production web, mobile, and desktop
              platforms.
            </p>

            <p className="text-xs sm:text-[13px] font-mono text-zinc-600 dark:text-zinc-400 mb-8 min-h-[2.5rem] sm:min-h-[1.5rem]">
              Focus:{' '}
              <span className="text-zinc-900 dark:text-zinc-100">
                {FOCUS_AREAS[focusIndex]}
              </span>
            </p>

            <div className="flex flex-wrap items-center gap-3 mb-9">
              <Link
                to="/projects"
                className="group inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-zinc-900 dark:bg-zinc-50 hover:bg-indigo-600 dark:hover:bg-indigo-500 text-white dark:text-zinc-950 dark:hover:text-white rounded-md font-medium text-sm transition-colors"
              >
                <span>View Selected Work ({PROJECTS.length})</span>
                <ArrowRight
                  size={15}
                  aria-hidden="true"
                  className="group-hover:translate-x-0.5 transition-transform"
                />
              </Link>

              <button
                onClick={() => setIsResumeOpen(true)}
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-transparent border border-zinc-300 dark:border-zinc-700 text-zinc-900 dark:text-zinc-100 rounded-md font-medium text-sm hover:border-zinc-500 dark:hover:border-zinc-500 transition-colors cursor-pointer"
              >
                <FileText
                  size={15}
                  aria-hidden="true"
                  className="text-zinc-600 dark:text-zinc-400"
                />
                <span>Resume / CV</span>
              </button>
            </div>

            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-zinc-600 dark:text-zinc-400">
              {PERSONAL_INFO.socials.map((social: SocialLink, idx: number) => (
                <a
                  key={idx}
                  href={social.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`${social.label} profile`}
                  className="inline-flex items-center gap-1.5 hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors"
                >
                  <social.icon size={14} strokeWidth={1.75} aria-hidden="true" />
                  <span>{social.label}</span>
                </a>
              ))}
            </div>
          </div>

          {/* Clean Unboxed Portrait (Explicit dimensions for zero CLS) */}
          <div className="lg:col-span-4 max-w-xs lg:max-w-none w-full">
            <div className="aspect-[4/4.2] rounded-xl overflow-hidden bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800">
              <img
                src={PERSONAL_INFO.avatar}
                alt={`${PERSONAL_INFO.name} — ${PERSONAL_INFO.role}`}
                width={768}
                height={1024}
                fetchPriority="high"
                decoding="sync"
                className="w-full h-full object-cover object-top"
              />
            </div>
            <div className="mt-3 flex items-baseline justify-between gap-2 text-xs">
              <p className="font-medium text-zinc-900 dark:text-zinc-100">
                Freelancer &amp; Technical Mentor
              </p>
              <span className="font-mono tabular-nums text-zinc-600 dark:text-zinc-400 shrink-0">
                5+ yrs
              </span>
            </div>
          </div>
        </div>
      </div>

      {isResumeOpen && (
        <Suspense fallback={null}>
          <ResumeModal isOpen={isResumeOpen} onClose={() => setIsResumeOpen(false)} />
        </Suspense>
      )}
    </section>
  );
}
