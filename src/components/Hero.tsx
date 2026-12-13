import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { ArrowRight, FileText, MapPin, Layers } from 'lucide-react';
import { PERSONAL_INFO, SocialLink, PROJECTS } from '../constants/portfolio';
import { ResumeModal } from './ResumeModal';

const SPECIALIZATIONS = [
  'Senior Full-Stack Software Engineer',
  'Mobile Systems Architect (Flutter & BLoC)',
  'Offline-First Desktop Systems (Tauri & SQLite)',
  'High-Concurrency Distributed Backends',
  'Real-Time WebSockets & Live Media Systems',
];

export function Hero() {
  const [isResumeOpen, setIsResumeOpen] = useState(false);
  const [roleIndex, setRoleIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % SPECIALIZATIONS.length);
    }, 3200);
    return () => clearInterval(timer);
  }, []);

  return (
    <section
      id="hero"
      className="relative pt-10 sm:pt-14 pb-12 sm:pb-16 px-4 sm:px-6 md:px-10 lg:px-12 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Editorial Left Column */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7"
          >
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-semibold uppercase tracking-[0.16em] text-indigo-600 dark:text-indigo-400 mb-4">
              <span>{PERSONAL_INFO.name}</span>
              <span aria-hidden="true" className="text-zinc-300 dark:text-zinc-700">
                /
              </span>
              <span className="text-zinc-500 dark:text-zinc-400">
                Available for Senior Engineering & Advisory
              </span>
            </div>

            <h1
              className="font-display text-4xl sm:text-5xl lg:text-[56px] xl:text-[62px] font-bold tracking-[-0.028em] text-zinc-900 dark:text-white leading-[1.06] mb-5"
              style={{ textWrap: 'balance' }}
            >
              Engineering resilient systems across{' '}
              <span className="text-indigo-600 dark:text-indigo-400">
                mobile, desktop, and web
              </span>
              .
            </h1>

            <div className="flex items-center gap-2.5 mb-5 min-h-[1.75rem]">
              <span className="text-xs font-mono uppercase tracking-wider text-zinc-400 dark:text-zinc-500 shrink-0">
                Focus
              </span>
              <span className="text-zinc-300 dark:text-zinc-700" aria-hidden="true">
                —
              </span>
              <span className="text-sm sm:text-base font-medium text-zinc-800 dark:text-zinc-200 transition-opacity duration-200">
                {SPECIALIZATIONS[roleIndex]}
              </span>
            </div>

            <p
              className="text-base sm:text-lg text-zinc-600 dark:text-zinc-400 max-w-2xl leading-relaxed mb-8"
              style={{ textWrap: 'pretty' }}
            >
              {PERSONAL_INFO.shortIntro} Currently architecting high-concurrency live
              streaming and real-time distributed platforms at Collective Artists Network.
            </p>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 mb-8">
              <Link
                to="/projects"
                className="group inline-flex items-center justify-center gap-2 px-6 py-3 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl font-semibold text-sm transition-colors glow-indigo"
              >
                <span>Explore Projects ({PROJECTS.length})</span>
                <ArrowRight
                  size={16}
                  className="group-hover:translate-x-0.5 transition-transform"
                />
              </Link>

              <button
                onClick={() => setIsResumeOpen(true)}
                className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-zinc-900 dark:text-white rounded-xl font-semibold text-sm hover:border-zinc-300 dark:hover:border-zinc-700 hover:bg-zinc-50 dark:hover:bg-zinc-800/70 transition-colors cursor-pointer"
              >
                <FileText size={16} className="text-zinc-500 dark:text-zinc-400" />
                <span>View Resume & CV</span>
              </button>
            </div>

            <div className="flex flex-wrap items-center gap-5 pt-2 border-t border-zinc-200/70 dark:border-zinc-800/80">
              <div className="flex items-center gap-1">
                {PERSONAL_INFO.socials.map((social: SocialLink, idx: number) => (
                  <a
                    key={idx}
                    href={social.href}
                    className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium text-zinc-600 dark:text-zinc-400 hover:text-indigo-600 dark:hover:text-indigo-400 hover:bg-zinc-100 dark:hover:bg-zinc-800/60 transition-colors"
                    target="_blank"
                    rel="noreferrer"
                    aria-label={social.label}
                  >
                    <social.icon size={15} strokeWidth={1.8} />
                    <span className="hidden sm:inline">{social.label}</span>
                  </a>
                ))}
              </div>
              <span className="hidden sm:inline text-zinc-300 dark:text-zinc-700" aria-hidden="true">
                ·
              </span>
              <span className="inline-flex items-center gap-1.5 text-xs font-medium text-zinc-500 dark:text-zinc-400">
                <MapPin size={14} className="text-indigo-600 dark:text-indigo-400" />
                {PERSONAL_INFO.location}
              </span>
            </div>
          </motion.div>

          {/* Architectural Engineer Profile Card */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.34, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5"
          >
            <div className="bg-white dark:bg-zinc-900 border border-zinc-200/90 dark:border-zinc-800 rounded-2xl p-3 sm:p-4 shadow-sm">
              <div className="relative aspect-[4/3] sm:aspect-[16/11] lg:aspect-[4/3.6] rounded-xl overflow-hidden bg-zinc-100 dark:bg-zinc-800">
                <img
                  src={PERSONAL_INFO.avatar}
                  alt={`${PERSONAL_INFO.name} — ${PERSONAL_INFO.role}`}
                  fetchPriority="high"
                  decoding="async"
                  className="w-full h-full object-cover object-top"
                />
              </div>

              <div className="pt-4 px-1 pb-1 space-y-3">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-indigo-600 dark:text-indigo-400">
                      Current Role
                    </p>
                    <h2 className="font-display text-base sm:text-lg font-bold text-zinc-900 dark:text-white leading-snug">
                      Senior Mobile App Developer
                    </h2>
                    <p className="text-xs sm:text-sm text-zinc-500 dark:text-zinc-400">
                      Collective Artists Network India
                    </p>
                  </div>
                  <span className="font-mono text-xs font-semibold tabular-nums px-2.5 py-1 rounded-md bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 border border-zinc-200/80 dark:border-zinc-700 shrink-0">
                    5+ YRS
                  </span>
                </div>

                <div className="pt-3 border-t border-zinc-100 dark:border-zinc-800 flex items-center justify-between gap-2 text-xs text-zinc-600 dark:text-zinc-400">
                  <span className="inline-flex items-center gap-1.5 font-medium truncate">
                    <Layers size={14} className="text-indigo-600 dark:text-indigo-400 shrink-0" />
                    Flutter · React 19 · TypeScript · Tauri · Node.js
                  </span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      <ResumeModal isOpen={isResumeOpen} onClose={() => setIsResumeOpen(false)} />
    </section>
  );
}
