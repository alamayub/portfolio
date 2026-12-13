import { useEffect } from 'react';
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
  Globe 
} from 'lucide-react';
import { useState } from 'react';
import { PERSONAL_INFO, EXPERIENCE, EDUCATION_DATA, TECH_STACK } from '../constants/portfolio';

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
            onClick={onClose}
            className="absolute inset-0 bg-neutral-950/85 backdrop-blur-md"
          />

          {/* Modal Container */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            transition={{ duration: 0.22, ease: "easeOut" }}
            className="relative w-full max-w-4xl max-h-[92vh] bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 rounded-3xl shadow-2xl flex flex-col overflow-hidden z-10"
          >
            {/* Top Action Bar */}
            <div className="flex items-center justify-between px-6 py-4 border-b border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-950/50 shrink-0">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-emerald-500" />
                <span className="text-xs font-bold uppercase tracking-wider text-neutral-600 dark:text-neutral-400">
                  Curriculum Vitae · ATS Optimized
                </span>
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={handleCopyEmail}
                  className="px-3 py-1.5 rounded-lg border border-neutral-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-xs font-semibold text-neutral-700 dark:text-neutral-300 hover:text-indigo-600 dark:hover:text-white transition-colors flex items-center gap-1.5"
                  title="Copy email address"
                >
                  {copied ? <Check size={14} className="text-emerald-500" /> : <Copy size={14} />}
                  <span className="hidden sm:inline">{copied ? 'Copied' : 'Copy Email'}</span>
                </button>
                <button
                  onClick={handlePrint}
                  className="px-3 py-1.5 rounded-lg border border-neutral-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-xs font-semibold text-neutral-700 dark:text-neutral-300 hover:text-indigo-600 dark:hover:text-white transition-colors flex items-center gap-1.5"
                  title="Print or Save as PDF"
                >
                  <Printer size={14} />
                  <span className="hidden sm:inline">Print / PDF</span>
                </button>
                <a
                  href={PERSONAL_INFO.resumeUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="px-3 py-1.5 rounded-lg bg-indigo-600 text-white text-xs font-semibold hover:bg-indigo-700 transition-colors flex items-center gap-1.5"
                >
                  <ExternalLink size={14} />
                  <span className="hidden sm:inline">Google Doc</span>
                </a>
                <button
                  onClick={onClose}
                  className="p-1.5 rounded-lg text-neutral-400 hover:text-neutral-900 dark:hover:text-white hover:bg-neutral-200 dark:hover:bg-neutral-800 transition-colors ml-1"
                  aria-label="Close resume modal"
                >
                  <X size={18} />
                </button>
              </div>
            </div>

            {/* Resume Document Body */}
            <div className="flex-1 overflow-y-auto p-4 sm:p-6 md:p-8 space-y-5 sm:space-y-6 print:p-0">
              {/* Header */}
              <div className="border-b border-neutral-200 dark:border-neutral-800 pb-4 sm:pb-5">
                <h1 className="text-2xl sm:text-3xl font-extrabold text-neutral-900 dark:text-white tracking-tight">
                  {PERSONAL_INFO.name}
                </h1>
                <p className="text-lg font-bold text-indigo-600 dark:text-indigo-400 mt-1">
                  {PERSONAL_INFO.role}
                </p>
                <div className="flex flex-wrap items-center gap-y-2 gap-x-4 mt-3 text-xs text-neutral-600 dark:text-neutral-400 font-medium">
                  <span className="flex items-center gap-1.5">
                    <MapPin size={13} className="text-indigo-500" />
                    {PERSONAL_INFO.location}
                  </span>
                  <span aria-hidden="true">·</span>
                  <a href={`mailto:${PERSONAL_INFO.email}`} className="flex items-center gap-1.5 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">
                    <Mail size={13} className="text-indigo-500" />
                    {PERSONAL_INFO.email}
                  </a>
                  <span aria-hidden="true">·</span>
                  <a href="https://github.com/alamayub/" target="_blank" rel="noreferrer" className="flex items-center gap-1.5 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">
                    <Globe size={13} className="text-indigo-500" />
                    github.com/alamayub
                  </a>
                  <span aria-hidden="true">·</span>
                  <a href="https://linkedin.com/in/alamayub/" target="_blank" rel="noreferrer" className="flex items-center gap-1.5 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">
                    <Globe size={13} className="text-indigo-500" />
                    linkedin.com/in/alamayub
                  </a>
                </div>
              </div>

              {/* Summary */}
              <div>
                <h2 className="text-xs font-bold uppercase tracking-wider text-neutral-500 dark:text-neutral-400 mb-3 flex items-center gap-2">
                  <Code2 size={14} className="text-indigo-500" />
                  Executive Summary
                </h2>
                <p className="text-sm text-neutral-700 dark:text-neutral-300 leading-relaxed font-medium">
                  Senior Full-Stack Engineer with 5+ years of hands-on expertise designing, building, and deploying scalable distributed systems across mobile, desktop, and web. Led engineering squads of 5+ developers, orchestrated CI/CD pipelines that reduced release cycles by 80%, and engineered products serving over 10,000 active students and enterprise users. Specializing in Flutter, React 19, Tauri, embedded SQLite, and high-concurrency event-driven backends.
                </p>
              </div>

              {/* Core Competencies */}
              <div>
                <h2 className="text-xs font-bold uppercase tracking-wider text-neutral-500 dark:text-neutral-400 mb-3 flex items-center gap-2">
                  <Award size={14} className="text-indigo-500" />
                  Core Competencies & Skills
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                  {TECH_STACK.map((group) => (
                    <div key={group.category} className="p-3 bg-neutral-50 dark:bg-neutral-800/50 rounded-xl border border-neutral-100 dark:border-neutral-800">
                      <span className="font-bold text-neutral-900 dark:text-white block mb-1">
                        {group.category}:
                      </span>
                      <span className="text-neutral-600 dark:text-neutral-400 font-medium">
                        {group.skills.map((s) => s.name).join(', ')}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Professional Experience */}
              <div>
                <h2 className="text-xs font-bold uppercase tracking-wider text-neutral-500 dark:text-neutral-400 mb-4 flex items-center gap-2">
                  <Briefcase size={14} className="text-indigo-500" />
                  Work Experience
                </h2>
                <div className="space-y-6">
                  {EXPERIENCE.map((exp, idx) => (
                    <div key={idx} className="border-l-2 border-indigo-500/40 pl-4 py-0.5">
                      <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 mb-1">
                        <h3 className="text-base font-bold text-neutral-900 dark:text-white">
                          {exp.role} <span className="text-indigo-600 dark:text-indigo-400 font-normal">· {exp.company}</span>
                        </h3>
                        <span className="text-xs font-semibold text-neutral-400 tabular-nums">
                          {exp.period}
                        </span>
                      </div>
                      <p className="text-xs text-neutral-600 dark:text-neutral-400 mb-2 font-medium">
                        {exp.desc}
                      </p>
                      <ul className="list-disc list-outside ml-4 space-y-1 text-xs text-neutral-700 dark:text-neutral-300 font-medium">
                        {exp.highlights.map((h, hIdx) => (
                          <li key={hIdx}>{h}</li>
                        ))}
                      </ul>
                      {exp.tech && (
                        <div className="flex flex-wrap gap-1.5 mt-2.5">
                          {exp.tech.map((t, tIdx) => (
                            <span
                              key={tIdx}
                              className="px-2 py-0.5 rounded text-[10px] font-semibold bg-neutral-100 dark:bg-neutral-800 text-neutral-600 dark:text-neutral-400"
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
                <h2 className="text-xs font-bold uppercase tracking-wider text-neutral-500 dark:text-neutral-400 mb-3 flex items-center gap-2">
                  <GraduationCap size={14} className="text-indigo-500" />
                  Education & Honors
                </h2>
                <div className="p-4 bg-neutral-50 dark:bg-neutral-800/50 rounded-xl border border-neutral-100 dark:border-neutral-800 text-xs">
                  <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-1 mb-1">
                    <span className="font-bold text-neutral-900 dark:text-white">
                      {EDUCATION_DATA.degree.title} in {EDUCATION_DATA.degree.major}
                    </span>
                    <span className="text-neutral-400 tabular-nums">{EDUCATION_DATA.degree.period}</span>
                  </div>
                  <p className="text-neutral-600 dark:text-neutral-400 mb-2">
                    {EDUCATION_DATA.degree.institution} · <span className="text-indigo-600 dark:text-indigo-400 font-semibold">{EDUCATION_DATA.degree.badge}</span>
                  </p>
                  <p className="text-neutral-500 dark:text-neutral-400">
                    Coursework: {EDUCATION_DATA.degree.coursework.join(' · ')}
                  </p>
                </div>
              </div>

              {/* Certifications */}
              <div>
                <h2 className="text-xs font-bold uppercase tracking-wider text-neutral-500 dark:text-neutral-400 mb-3 flex items-center gap-2">
                  <Award size={14} className="text-indigo-500" />
                  Certifications & Industry Credentials
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                  {EDUCATION_DATA.certifications.map((cert, idx) => (
                    <div key={idx} className="p-3 bg-neutral-50 dark:bg-neutral-800/50 rounded-xl border border-neutral-100 dark:border-neutral-800">
                      <div className="flex justify-between items-start mb-0.5">
                        <span className="font-bold text-neutral-900 dark:text-white">{cert.title}</span>
                        <span className="text-[10px] text-neutral-400 tabular-nums">{cert.year}</span>
                      </div>
                      <span className="text-[11px] text-indigo-600 dark:text-indigo-400 block mb-1">{cert.issuer}</span>
                      <p className="text-neutral-500 dark:text-neutral-400 text-[11px]">{cert.desc}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Bottom Footer Action */}
            <div className="px-6 py-4 border-t border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-950/50 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-neutral-500">
              <span>Ready for strategic leadership & high-impact engineering</span>
              <div className="flex items-center gap-3">
                <a
                  href={`mailto:${PERSONAL_INFO.email}?subject=Interview%20Inquiry%20-%20Senior%20Software%20Engineer`}
                  className="px-4 py-2 bg-indigo-600 text-white rounded-xl font-bold hover:bg-indigo-700 transition-colors"
                >
                  Schedule Interview
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
