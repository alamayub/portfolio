import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  X,
  Printer,
  ExternalLink,
  Copy,
  Check,
  Briefcase,
  GraduationCap,
  Code2,
  Award,
  Mail,
  MapPin,
  Globe,
} from 'lucide-react';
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
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.14, ease: 'easeOut' }}
            onClick={onClose}
            className="absolute inset-0 bg-zinc-950/80"
          />

          {/* Modal Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.97, y: 8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.98, y: 6 }}
            transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
            className="relative w-full max-w-4xl max-h-[92vh] bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl sm:rounded-3xl shadow-2xl flex flex-col overflow-hidden z-10 will-change-transform"
          >
            {/* Top Action Bar */}
            <div className="flex items-center justify-between px-5 sm:px-6 py-3.5 border-b border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-950/50 shrink-0">
              <span className="text-xs font-semibold uppercase tracking-[0.14em] text-zinc-500 dark:text-zinc-400">
                Curriculum Vitae · ATS Ready
              </span>
              <div className="flex items-center gap-2">
                <button
                  onClick={handleCopyEmail}
                  className="px-3 py-1.5 rounded-lg border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-800 text-xs font-medium text-zinc-700 dark:text-zinc-200 hover:text-indigo-600 dark:hover:text-white transition-colors flex items-center gap-1.5 cursor-pointer"
                  title="Copy email address"
                >
                  {copied ? (
                    <Check size={14} className="text-emerald-500" />
                  ) : (
                    <Copy size={14} />
                  )}
                  <span className="hidden sm:inline">
                    {copied ? 'Copied' : 'Copy Email'}
                  </span>
                </button>
                <button
                  onClick={handlePrint}
                  className="px-3 py-1.5 rounded-lg border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-800 text-xs font-medium text-zinc-700 dark:text-zinc-200 hover:text-indigo-600 dark:hover:text-white transition-colors flex items-center gap-1.5 cursor-pointer"
                  title="Print or Save as PDF"
                >
                  <Printer size={14} />
                  <span className="hidden sm:inline">Print / PDF</span>
                </button>
                <a
                  href={PERSONAL_INFO.resumeUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="px-3 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold transition-colors flex items-center gap-1.5"
                >
                  <ExternalLink size={14} />
                  <span className="hidden sm:inline">Google Doc</span>
                </a>
                <button
                  onClick={onClose}
                  className="p-1.5 rounded-lg text-zinc-400 hover:text-zinc-900 dark:hover:text-white hover:bg-zinc-200/70 dark:hover:bg-zinc-800 transition-colors ml-1 cursor-pointer"
                  aria-label="Close resume modal"
                >
                  <X size={18} />
                </button>
              </div>
            </div>

            {/* Resume Document Body */}
            <div className="flex-1 overflow-y-auto p-5 sm:p-8 space-y-6 print:p-0">
              {/* Header */}
              <div className="border-b border-zinc-200 dark:border-zinc-800 pb-5">
                <h1 className="font-display text-2xl sm:text-3xl font-bold text-zinc-900 dark:text-white tracking-tight">
                  {PERSONAL_INFO.name}
                </h1>
                <p className="text-base sm:text-lg font-semibold text-indigo-600 dark:text-indigo-400 mt-1">
                  {PERSONAL_INFO.role}
                </p>
                <div className="flex flex-wrap items-center gap-y-2 gap-x-4 mt-3 text-xs text-zinc-600 dark:text-zinc-400 font-medium">
                  <span className="flex items-center gap-1.5">
                    <MapPin size={13} className="text-indigo-600 dark:text-indigo-400" />
                    {PERSONAL_INFO.location}
                  </span>
                  <span aria-hidden="true">·</span>
                  <a
                    href={`mailto:${PERSONAL_INFO.email}`}
                    className="flex items-center gap-1.5 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors"
                  >
                    <Mail size={13} className="text-indigo-600 dark:text-indigo-400" />
                    {PERSONAL_INFO.email}
                  </a>
                  <span aria-hidden="true">·</span>
                  <a
                    href="https://github.com/alamayub/"
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-1.5 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors"
                  >
                    <Globe size={13} className="text-indigo-600 dark:text-indigo-400" />
                    github.com/alamayub
                  </a>
                  <span aria-hidden="true">·</span>
                  <a
                    href="https://linkedin.com/in/alamayub/"
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-1.5 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors"
                  >
                    <Globe size={13} className="text-indigo-600 dark:text-indigo-400" />
                    linkedin.com/in/alamayub
                  </a>
                  <span aria-hidden="true">·</span>
                  <a
                    href="https://ayub.pages.dev/"
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-1.5 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors"
                  >
                    <Globe size={13} className="text-indigo-600 dark:text-indigo-400" />
                    ayub.pages.dev
                  </a>
                  <span aria-hidden="true">·</span>
                  <a
                    href="https://ayubalam.com.np/"
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-1.5 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors"
                  >
                    <Globe size={13} className="text-indigo-600 dark:text-indigo-400" />
                    ayubalam.com.np
                  </a>
                  <span aria-hidden="true">·</span>
                  <a
                    href="https://x.com/alamayub85"
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-1.5 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors"
                  >
                    <Globe size={13} className="text-indigo-600 dark:text-indigo-400" />
                    x.com/alamayub85
                  </a>
                </div>
              </div>

              {/* Summary */}
              <div>
                <h2 className="text-xs font-semibold uppercase tracking-[0.14em] text-zinc-500 dark:text-zinc-400 mb-2.5 flex items-center gap-2">
                  <Code2 size={14} className="text-indigo-600 dark:text-indigo-400" />
                  Executive Summary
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

              {/* Core Competencies */}
              <div>
                <h2 className="text-xs font-semibold uppercase tracking-[0.14em] text-zinc-500 dark:text-zinc-400 mb-3 flex items-center gap-2">
                  <Award size={14} className="text-indigo-600 dark:text-indigo-400" />
                  Core Competencies & Skills
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                  {TECH_STACK.map((group) => (
                    <div
                      key={group.category}
                      className="p-3.5 bg-zinc-50 dark:bg-zinc-800/40 rounded-xl border border-zinc-200/70 dark:border-zinc-800"
                    >
                      <span className="font-semibold text-zinc-900 dark:text-white block mb-1">
                        {group.category}
                      </span>
                      <span className="text-zinc-600 dark:text-zinc-400 leading-relaxed">
                        {group.skills.map((s) => s.name).join(', ')}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Professional Experience */}
              <div>
                <h2 className="text-xs font-semibold uppercase tracking-[0.14em] text-zinc-500 dark:text-zinc-400 mb-4 flex items-center gap-2">
                  <Briefcase size={14} className="text-indigo-600 dark:text-indigo-400" />
                  Work Experience
                </h2>
                <div className="space-y-5">
                  {EXPERIENCE.map((exp, idx) => (
                    <div
                      key={idx}
                      className="pb-5 border-b border-zinc-100 dark:border-zinc-800/80 last:border-0 last:pb-0"
                    >
                      <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 mb-1">
                        <h3 className="font-display text-base font-bold text-zinc-900 dark:text-white">
                          {exp.role}{' '}
                          <span className="text-indigo-600 dark:text-indigo-400 font-medium">
                            · {exp.company}
                          </span>
                        </h3>
                        <span className="text-xs font-mono text-zinc-400 tabular-nums">
                          {exp.period}
                        </span>
                      </div>
                      <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 mb-2.5">
                        {exp.desc}
                      </p>
                      <ul className="list-disc list-outside ml-4 space-y-1 text-xs text-zinc-700 dark:text-zinc-300">
                        {exp.highlights.map((h, hIdx) => (
                          <li key={hIdx}>{h}</li>
                        ))}
                      </ul>
                      {exp.tech && (
                        <div className="flex flex-wrap gap-1.5 mt-3">
                          {exp.tech.map((t, tIdx) => (
                            <span
                              key={tIdx}
                              className="px-2 py-0.5 rounded text-[11px] font-medium bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-300"
                            >
                              {t}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              {/* Education & Honors */}
              <div>
                <h2 className="text-xs font-semibold uppercase tracking-[0.14em] text-zinc-500 dark:text-zinc-400 mb-3 flex items-center gap-2">
                  <GraduationCap
                    size={14}
                    className="text-indigo-600 dark:text-indigo-400"
                  />
                  Education & Honors
                </h2>
                <div className="p-4 bg-zinc-50 dark:bg-zinc-800/40 rounded-xl border border-zinc-200/70 dark:border-zinc-800 text-xs">
                  <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-1 mb-1">
                    <span className="font-semibold text-zinc-900 dark:text-white">
                      {EDUCATION_DATA.degree.title} in{' '}
                      {EDUCATION_DATA.degree.major}
                    </span>
                    <span className="font-mono text-zinc-400 tabular-nums">
                      {EDUCATION_DATA.degree.period}
                    </span>
                  </div>
                  <p className="text-zinc-600 dark:text-zinc-400 mb-2">
                    {EDUCATION_DATA.degree.institution} ·{' '}
                    <span className="text-indigo-600 dark:text-indigo-400 font-medium">
                      {EDUCATION_DATA.degree.badge}
                    </span>
                  </p>
                  <p className="text-zinc-500 dark:text-zinc-400">
                    Coursework: {EDUCATION_DATA.degree.coursework.join(' · ')}
                  </p>
                </div>
              </div>

              {/* Certifications */}
              <div>
                <h2 className="text-xs font-semibold uppercase tracking-[0.14em] text-zinc-500 dark:text-zinc-400 mb-3 flex items-center gap-2">
                  <Award size={14} className="text-indigo-600 dark:text-indigo-400" />
                  Certifications & Industry Credentials
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                  {EDUCATION_DATA.certifications.map((cert, idx) => (
                    <div
                      key={idx}
                      className="p-3.5 bg-zinc-50 dark:bg-zinc-800/40 rounded-xl border border-zinc-200/70 dark:border-zinc-800"
                    >
                      <div className="flex justify-between items-start gap-2 mb-0.5">
                        <span className="font-semibold text-zinc-900 dark:text-white">
                          {cert.title}
                        </span>
                        <span className="text-[11px] font-mono text-zinc-400 tabular-nums shrink-0">
                          {cert.year}
                        </span>
                      </div>
                      <span className="text-[11px] font-medium text-indigo-600 dark:text-indigo-400 block mb-1">
                        {cert.issuer}
                      </span>
                      <p className="text-zinc-500 dark:text-zinc-400 text-[11px] leading-relaxed">
                        {cert.desc}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Bottom Footer Action */}
            <div className="px-6 py-3.5 border-t border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-950/50 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-zinc-500 dark:text-zinc-400">
              <span>Ready for strategic leadership & high-impact engineering</span>
              <a
                href={`mailto:${PERSONAL_INFO.email}?subject=Interview%20Inquiry%20-%20Senior%20Software%20Engineer`}
                className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl font-semibold transition-colors"
              >
                Schedule Interview
              </a>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
