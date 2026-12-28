import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Printer, ExternalLink, Copy, Check } from 'lucide-react';
import {
  PERSONAL_INFO,
  EXPERIENCE,
  EDUCATION_DATA,
  TECH_STACK,
} from '../constants/portfolio';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function ResumeModal({ isOpen, onClose }: ResumeModalProps) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(PERSONAL_INFO.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-3 sm:p-6 overflow-hidden">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.14, ease: 'easeOut' }}
            onClick={onClose}
            className="absolute inset-0 bg-zinc-950/75"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.98, y: 8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.98, y: 6 }}
            transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
            className="relative w-full max-w-4xl max-h-[92vh] bg-white dark:bg-[#09090B] border border-zinc-200 dark:border-zinc-800 rounded-xl shadow-2xl flex flex-col overflow-hidden z-10 will-change-transform"
          >
            {/* Action Bar */}
            <div className="flex items-center justify-between px-5 sm:px-6 py-3 border-b border-zinc-200 dark:border-zinc-800 shrink-0">
              <span className="text-xs font-medium text-zinc-600 dark:text-zinc-400">
                Curriculum Vitae · ATS ready
              </span>
              <div className="flex items-center gap-2">
                <button
                  onClick={handleCopyEmail}
                  className="px-2.5 py-1.5 rounded-md border border-zinc-200 dark:border-zinc-800 text-xs font-medium text-zinc-700 dark:text-zinc-300 hover:border-zinc-400 dark:hover:border-zinc-600 transition-colors flex items-center gap-1.5 cursor-pointer"
                  title="Copy email address"
                >
                  {copied ? (
                    <Check size={13} className="text-emerald-500" />
                  ) : (
                    <Copy size={13} />
                  )}
                  <span className="hidden sm:inline">
                    {copied ? 'Copied' : 'Copy email'}
                  </span>
                </button>
                <button
                  onClick={handlePrint}
                  className="px-2.5 py-1.5 rounded-md border border-zinc-200 dark:border-zinc-800 text-xs font-medium text-zinc-700 dark:text-zinc-300 hover:border-zinc-400 dark:hover:border-zinc-600 transition-colors flex items-center gap-1.5 cursor-pointer"
                  title="Print or Save as PDF"
                >
                  <Printer size={13} />
                  <span className="hidden sm:inline">Print / PDF</span>
                </button>
                <a
                  href={PERSONAL_INFO.resumeUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="px-3 py-1.5 rounded-md bg-zinc-900 dark:bg-zinc-50 hover:bg-indigo-600 dark:hover:bg-indigo-500 text-white dark:text-zinc-950 dark:hover:text-white text-xs font-medium transition-colors flex items-center gap-1.5"
                >
                  <ExternalLink size={13} />
                  <span className="hidden sm:inline">Google Doc</span>
                </a>
                <button
                  onClick={onClose}
                  className="p-1.5 rounded-md text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors ml-0.5 cursor-pointer"
                  aria-label="Close resume modal"
                >
                  <X size={17} />
                </button>
              </div>
            </div>

            {/* Resume Body */}
            <div className="flex-1 overflow-y-auto p-6 sm:p-10 space-y-8 print:p-0">
              {/* Header */}
              <div className="border-b border-zinc-200 dark:border-zinc-800 pb-6">
                <h1 className="font-display text-2xl sm:text-3xl font-semibold text-zinc-900 dark:text-zinc-50 tracking-tight">
                  {PERSONAL_INFO.name}
                </h1>
                <p className="text-sm sm:text-base font-medium text-indigo-600 dark:text-indigo-400 mt-0.5">
                  {PERSONAL_INFO.role}
                </p>
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 mt-3 text-xs text-zinc-600 dark:text-zinc-400">
                  <span>{PERSONAL_INFO.location}</span>
                  <span aria-hidden="true">·</span>
                  <a
                    href={`mailto:${PERSONAL_INFO.email}`}
                    className="hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors"
                  >
                    {PERSONAL_INFO.email}
                  </a>
                  <span aria-hidden="true">·</span>
                  <a
                    href="https://github.com/alamayub/"
                    target="_blank"
                    rel="noreferrer"
                    className="hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors"
                  >
                    github.com/alamayub
                  </a>
                  <span aria-hidden="true">·</span>
                  <a
                    href="https://linkedin.com/in/alamayub/"
                    target="_blank"
                    rel="noreferrer"
                    className="hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors"
                  >
                    linkedin.com/in/alamayub
                  </a>
                  <span aria-hidden="true">·</span>
                  <a
                    href="https://ayub.pages.dev/"
                    target="_blank"
                    rel="noreferrer"
                    className="hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors"
                  >
                    ayub.pages.dev
                  </a>
                  <span aria-hidden="true">·</span>
                  <a
                    href="https://ayubalam.com.np/"
                    target="_blank"
                    rel="noreferrer"
                    className="hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors"
                  >
                    ayubalam.com.np
                  </a>
                  <span aria-hidden="true">·</span>
                  <a
                    href="https://x.com/alamayub85"
                    target="_blank"
                    rel="noreferrer"
                    className="hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors"
                  >
                    x.com/alamayub85
                  </a>
                </div>
              </div>

              {/* Summary */}
              <div>
                <h2 className="text-xs font-medium text-zinc-600 dark:text-zinc-400 mb-2">
                  Summary
                </h2>
                <p className="text-sm text-zinc-700 dark:text-zinc-300 leading-relaxed">
                  Senior Full-Stack Engineer with 5+ years of hands-on expertise
                  designing, building, and deploying scalable distributed systems
                  across mobile, desktop, and web. Led engineering squads of 5+
                  developers, orchestrated CI/CD pipelines that reduced release
                  cycles by 80%, and engineered products serving over 10,000
                  active students and enterprise users. Specializing in Flutter,
                  React 19, Tauri, embedded SQLite, and high-concurrency
                  event-driven backends.
                </p>
              </div>

              {/* Experience */}
              <div>
                <h2 className="text-xs font-medium text-zinc-600 dark:text-zinc-400 mb-3">
                  Work experience
                </h2>
                <div className="divide-y divide-zinc-200 dark:divide-zinc-800 border-t border-zinc-200 dark:border-zinc-800">
                  {EXPERIENCE.map((exp, idx) => (
                    <div key={idx} className="py-4">
                      <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 mb-1">
                        <h3 className="font-display text-sm sm:text-base font-semibold text-zinc-900 dark:text-zinc-50">
                          {exp.role}{' '}
                          <span className="text-zinc-600 dark:text-zinc-400 font-normal">
                            · {exp.company}
                          </span>
                        </h3>
                        <span className="text-xs font-mono text-zinc-600 dark:text-zinc-400 tabular-nums shrink-0">
                          {exp.period}
                        </span>
                      </div>
                      <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 mb-2">
                        {exp.desc}
                      </p>
                      <ul className="space-y-1 text-xs text-zinc-700 dark:text-zinc-300">
                        {exp.highlights.map((h, hIdx) => (
                          <li key={hIdx} className="flex items-start gap-2">
                            <span aria-hidden="true" className="text-zinc-400 select-none">—</span>
                            <span>{h}</span>
                          </li>
                        ))}
                      </ul>
                      {exp.tech && (
                        <p className="text-[11px] font-mono text-zinc-600 dark:text-zinc-400 mt-2.5">
                          {exp.tech.join(' · ')}
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              {/* Technical Skills */}
              <div>
                <h2 className="text-xs font-medium text-zinc-600 dark:text-zinc-400 mb-3">
                  Technical skills
                </h2>
                <div className="divide-y divide-zinc-200 dark:divide-zinc-800 border-t border-zinc-200 dark:border-zinc-800 text-xs">
                  {TECH_STACK.map((group) => (
                    <div
                      key={group.category}
                      className="py-2.5 grid grid-cols-1 sm:grid-cols-12 gap-1 sm:gap-4"
                    >
                      <span className="sm:col-span-4 font-semibold text-zinc-900 dark:text-zinc-100">
                        {group.category}
                      </span>
                      <span className="sm:col-span-8 text-zinc-600 dark:text-zinc-400 leading-relaxed">
                        {group.skills.map((s) => s.name).join(', ')}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Education */}
              <div>
                <h2 className="text-xs font-medium text-zinc-600 dark:text-zinc-400 mb-3">
                  Education
                </h2>
                <div className="border-t border-zinc-200 dark:border-zinc-800 divide-y divide-zinc-200 dark:divide-zinc-800 text-xs">
                  <div className="py-3">
                    <div className="flex flex-col sm:flex-row justify-between sm:items-baseline gap-1 mb-0.5">
                      <span className="font-semibold text-zinc-900 dark:text-zinc-100 text-sm">
                        {EDUCATION_DATA.degree.title} in {EDUCATION_DATA.degree.major}
                      </span>
                      <span className="font-mono text-zinc-600 dark:text-zinc-400 tabular-nums">
                        {EDUCATION_DATA.degree.period}
                      </span>
                    </div>
                    <p className="text-zinc-600 dark:text-zinc-400 mb-1.5">
                      {EDUCATION_DATA.degree.institution} · {EDUCATION_DATA.degree.badge}
                    </p>
                    <p className="text-zinc-600 dark:text-zinc-400">
                      Coursework: {EDUCATION_DATA.degree.coursework.join(' · ')}
                    </p>
                  </div>
                  {EDUCATION_DATA.previousEducation?.map((edu, idx) => (
                    <div key={idx} className="py-3">
                      <div className="flex flex-col sm:flex-row justify-between sm:items-baseline gap-1 mb-0.5">
                        <span className="font-semibold text-zinc-900 dark:text-zinc-100">
                          {edu.title} in {edu.major}
                        </span>
                        <span className="font-mono text-zinc-600 dark:text-zinc-400 tabular-nums">
                          {edu.period}
                        </span>
                      </div>
                      <p className="text-zinc-600 dark:text-zinc-400">
                        {edu.institution}
                        {edu.badge ? ` · ${edu.badge}` : ''}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Certifications */}
              <div>
                <h2 className="text-xs font-medium text-zinc-600 dark:text-zinc-400 mb-3">
                  Certifications
                </h2>
                <div className="divide-y divide-zinc-200 dark:divide-zinc-800 border-t border-zinc-200 dark:border-zinc-800 text-xs">
                  {EDUCATION_DATA.certifications.map((cert, idx) => (
                    <div
                      key={idx}
                      className="py-2.5 flex flex-col sm:flex-row sm:items-baseline justify-between gap-1"
                    >
                      <div>
                        <span className="font-semibold text-zinc-900 dark:text-zinc-100">
                          {cert.title}
                        </span>
                        <span className="text-zinc-600 dark:text-zinc-400">
                          {' '}
                          · {cert.issuer}
                        </span>
                      </div>
                      <span className="font-mono text-zinc-600 dark:text-zinc-400 tabular-nums shrink-0">
                        {cert.year}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Footer */}
            <div className="px-6 py-3 border-t border-zinc-200 dark:border-zinc-800 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-zinc-600 dark:text-zinc-400">
              <span>Available for senior engineering & architecture roles</span>
              <a
                href={`mailto:${PERSONAL_INFO.email}?subject=Interview%20Inquiry%20-%20Senior%20Software%20Engineer`}
                className="px-3.5 py-1.5 bg-zinc-900 dark:bg-zinc-50 hover:bg-indigo-600 dark:hover:bg-indigo-500 text-white dark:text-zinc-950 dark:hover:text-white rounded-md font-medium transition-colors"
              >
                Schedule interview
              </a>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
