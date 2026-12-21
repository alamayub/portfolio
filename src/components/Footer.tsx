import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { Section, SectionHeader } from './ui';
import {
  ROADMAP,
  SERVICES,
  PERSONAL_INFO,
  RoadmapItem,
  ServiceItem,
  SocialLink,
} from '../constants/portfolio';
import {
  Send,
  Loader2,
  CheckCircle,
  Shield,
  ChevronDown,
  ArrowUpRight,
} from 'lucide-react';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import {
  db,
  isFirebaseConfigured,
  OperationType,
  handleFirestoreError,
} from '../lib/firebase';

export function RoadmapSocial() {
  return (
    <Section id="roadmap" className="border-t border-zinc-200 dark:border-zinc-800">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14">
        {/* Roadmap */}
        <div className="lg:col-span-6">
          <SectionHeader
            kicker="Strategic outlook"
            title="Roadmap"
            align="left"
            subtitle="Active research areas and upcoming technical milestones."
            className="mb-8"
          />
          <div className="border-t border-zinc-200 dark:border-zinc-800 divide-y divide-zinc-200 dark:divide-zinc-800">
            {ROADMAP.map((item: RoadmapItem, i: number) => (
              <div key={i} className="py-4 sm:py-5">
                <div className="flex items-baseline justify-between gap-3 mb-1">
                  <div className="flex items-baseline gap-2.5">
                    <span className="font-mono text-xs text-zinc-400 dark:text-zinc-500 shrink-0">
                      0{i + 1}
                    </span>
                    <span className="font-display text-sm sm:text-base font-semibold text-zinc-900 dark:text-zinc-100 leading-snug">
                      {item.goal}
                    </span>
                  </div>
                  <span
                    className={
                      item.status === 'Active Focus' || item.status === 'In Progress'
                        ? 'text-xs font-medium text-indigo-600 dark:text-indigo-400 shrink-0'
                        : 'text-xs text-zinc-500 dark:text-zinc-400 shrink-0'
                    }
                  >
                    {item.status}
                  </span>
                </div>
                {item.desc && (
                  <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 pl-6 leading-relaxed">
                    {item.desc}
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Services */}
        <div className="lg:col-span-6">
          <SectionHeader
            kicker="Advisory & delivery"
            title="Services"
            align="left"
            subtitle="Turning complex architectural challenges into production-ready systems."
            className="mb-8"
          />
          <div className="border-t border-zinc-200 dark:border-zinc-800 pt-6 grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-7">
            {SERVICES.map((service: ServiceItem, i: number) => (
              <div key={i} className="space-y-1.5">
                <div className="flex items-center gap-2 text-zinc-900 dark:text-zinc-100">
                  <service.icon
                    size={15}
                    className="text-indigo-600 dark:text-indigo-400 shrink-0"
                  />
                  <h3 className="font-display text-sm sm:text-base font-semibold tracking-tight">
                    {service.title}
                  </h3>
                </div>
                <p className="text-zinc-600 dark:text-zinc-400 text-xs sm:text-sm leading-relaxed">
                  {service.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Section>
  );
}

export function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    projectType: 'Mobile App Development',
    message: '',
  });
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>(
    'idle'
  );

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (status === 'loading') return;

    setStatus('loading');
    const path = 'contacts';

    try {
      if (!isFirebaseConfigured) {
        const existing = JSON.parse(
          localStorage.getItem('portfolio_contacts') || '[]'
        );
        existing.unshift({
          id: 'local_' + Date.now(),
          ...formData,
          createdAt: { toDate: () => new Date() },
        });
        localStorage.setItem('portfolio_contacts', JSON.stringify(existing));
        setStatus('success');
        setFormData({
          name: '',
          email: '',
          projectType: 'Mobile App Development',
          message: '',
        });
        setTimeout(() => setStatus('idle'), 5000);
        return;
      }

      await addDoc(collection(db, path), {
        name: formData.name.trim().slice(0, 100),
        email: formData.email.trim().slice(0, 100),
        projectType: formData.projectType,
        message: formData.message.trim().slice(0, 2000),
        createdAt: serverTimestamp(),
      });
      setStatus('success');
      setFormData({
        name: '',
        email: '',
        projectType: 'Mobile App Development',
        message: '',
      });
      setTimeout(() => setStatus('idle'), 5000);
    } catch (error) {
      setStatus('error');
      handleFirestoreError(error, OperationType.CREATE, path);
    }
  };

  return (
    <Section id="contact">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
        <div className="lg:col-span-5">
          <SectionHeader
            kicker="Direct inquiries"
            title="Contact"
            align="left"
            as="h1"
            subtitle="Open to senior engineering leadership, distributed systems consulting, and full-cycle product builds."
            className="mb-8"
          />

          <div className="border-t border-zinc-200 dark:border-zinc-800 divide-y divide-zinc-200 dark:divide-zinc-800">
            <div className="py-4">
              <p className="text-xs text-zinc-500 dark:text-zinc-400 mb-0.5">
                Email
              </p>
              <a
                href={`mailto:${PERSONAL_INFO.email}`}
                className="font-display text-base font-semibold text-zinc-900 dark:text-zinc-100 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors break-all sm:break-normal"
              >
                {PERSONAL_INFO.email}
              </a>
            </div>

            <div className="py-4">
              <p className="text-xs text-zinc-500 dark:text-zinc-400 mb-0.5">
                Location
              </p>
              <p className="font-display text-base font-semibold text-zinc-900 dark:text-zinc-100">
                {PERSONAL_INFO.location}
              </p>
            </div>

            <div className="py-4">
              <p className="text-xs text-zinc-500 dark:text-zinc-400 mb-0.5">
                Profiles
              </p>
              <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 mt-1 text-sm text-zinc-700 dark:text-zinc-300">
                {PERSONAL_INFO.socials.map((social: SocialLink, idx: number) => (
                  <a
                    key={idx}
                    href={social.href}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors"
                  >
                    <span>{social.label}</span>
                    <ArrowUpRight size={12} />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7 border border-zinc-200 dark:border-zinc-800 rounded-xl p-6 sm:p-8 bg-white dark:bg-zinc-950">
          {status === 'success' ? (
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex flex-col items-center justify-center text-center space-y-4 py-12"
            >
              <CheckCircle
                size={32}
                strokeWidth={1.75}
                className="text-emerald-600 dark:text-emerald-400"
              />
              <div>
                <h2 className="font-display text-xl font-semibold text-zinc-900 dark:text-zinc-50 mb-1">
                  Message received
                </h2>
                <p className="text-sm text-zinc-500 dark:text-zinc-400 max-w-sm">
                  Thanks for reaching out. I'll reply within 24 hours.
                </p>
              </div>
              <button
                onClick={() => setStatus('idle')}
                className="text-indigo-600 dark:text-indigo-400 font-medium hover:underline text-xs pt-1 cursor-pointer"
              >
                Send another message
              </button>
            </motion.div>
          ) : (
            <form className="space-y-4" onSubmit={handleSubmit}>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-medium text-zinc-600 dark:text-zinc-400 block">
                    Name
                  </label>
                  <input
                    required
                    maxLength={100}
                    type="text"
                    value={formData.name}
                    onChange={(e) =>
                      setFormData({ ...formData, name: e.target.value })
                    }
                    className="w-full bg-transparent border border-zinc-200 dark:border-zinc-800 focus:border-zinc-500 dark:focus:border-zinc-500 rounded-md px-3.5 py-2 text-sm text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-400 focus:outline-none transition-colors"
                    placeholder="Your name"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-medium text-zinc-600 dark:text-zinc-400 block">
                    Email
                  </label>
                  <input
                    required
                    maxLength={100}
                    type="email"
                    value={formData.email}
                    onChange={(e) =>
                      setFormData({ ...formData, email: e.target.value })
                    }
                    className="w-full bg-transparent border border-zinc-200 dark:border-zinc-800 focus:border-zinc-500 dark:focus:border-zinc-500 rounded-md px-3.5 py-2 text-sm text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-400 focus:outline-none transition-colors"
                    placeholder="you@company.com"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-medium text-zinc-600 dark:text-zinc-400 block">
                  Topic
                </label>
                <div className="relative">
                  <select
                    value={formData.projectType}
                    onChange={(e) =>
                      setFormData({ ...formData, projectType: e.target.value })
                    }
                    className="w-full bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 focus:border-zinc-500 dark:focus:border-zinc-500 rounded-md px-3.5 py-2 text-sm text-zinc-900 dark:text-zinc-100 focus:outline-none transition-colors appearance-none cursor-pointer"
                  >
                    <option value="Mobile App Development">
                      Mobile App Development
                    </option>
                    <option value="Full-Stack Web App">
                      Full-Stack Web App
                    </option>
                    <option value="AI Integration">AI Integration</option>
                    <option value="Consultation">
                      Architecture Consultation
                    </option>
                  </select>
                  <ChevronDown
                    size={15}
                    className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-zinc-400"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-medium text-zinc-600 dark:text-zinc-400 block">
                  Message
                </label>
                <textarea
                  required
                  maxLength={2000}
                  rows={4}
                  value={formData.message}
                  onChange={(e) =>
                    setFormData({ ...formData, message: e.target.value })
                  }
                  className="w-full bg-transparent border border-zinc-200 dark:border-zinc-800 focus:border-zinc-500 dark:focus:border-zinc-500 rounded-md px-3.5 py-2 text-sm text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-400 focus:outline-none transition-colors resize-none"
                  placeholder="Share context on your project, role, or timeline..."
                />
              </div>

              <button
                type="submit"
                disabled={status === 'loading'}
                className="w-full py-2.5 bg-zinc-900 dark:bg-zinc-50 hover:bg-indigo-600 dark:hover:bg-indigo-500 text-white dark:text-zinc-950 dark:hover:text-white font-medium text-sm rounded-md transition-colors flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
              >
                {status === 'loading' ? (
                  <>
                    <Loader2 size={15} className="animate-spin" />
                    <span>Sending...</span>
                  </>
                ) : (
                  <>
                    <span>Send message</span>
                    <Send size={14} />
                  </>
                )}
              </button>

              {status === 'error' && (
                <p className="text-rose-500 text-xs text-center font-medium">
                  Unable to send message. Please email directly at{' '}
                  {PERSONAL_INFO.email}.
                </p>
              )}
            </form>
          )}
        </div>
      </div>
    </Section>
  );
}

export function Footer() {
  return (
    <footer className="py-10 sm:py-12 px-5 sm:px-8 border-t border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#09090B] transition-colors duration-200">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-8">
          <div>
            <Link
              to="/"
              className="font-display text-lg font-bold tracking-tight text-zinc-900 dark:text-zinc-50 inline-block"
            >
              AYUB<span className="text-indigo-600 dark:text-indigo-400">.</span>
            </Link>
            <p className="text-zinc-500 dark:text-zinc-400 text-xs mt-1">
              Senior Full-Stack Software Engineer · {PERSONAL_INFO.location}
            </p>
          </div>

          <div className="flex flex-wrap gap-x-6 gap-y-2 text-zinc-500 dark:text-zinc-400 text-[13px] font-medium">
            {['Projects', 'Experience', 'About', 'Skills', 'Education', 'Contact'].map(
              (link) => (
                <Link
                  key={link}
                  to={`/${link.toLowerCase()}`}
                  className="hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors"
                >
                  {link}
                </Link>
              )
            )}
            <a
              href={PERSONAL_INFO.resumeUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-0.5 hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors"
            >
              <span>Resume</span>
              <ArrowUpRight size={12} />
            </a>
          </div>
        </div>

        <div className="pt-6 border-t border-zinc-100 dark:border-zinc-900 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 text-xs text-zinc-500 dark:text-zinc-400">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
            <span>
              &copy; {new Date().getFullYear()} {PERSONAL_INFO.name}
            </span>
            <span aria-hidden="true" className="text-zinc-300 dark:text-zinc-700">
              ·
            </span>
            <div className="flex items-center gap-3">
              {PERSONAL_INFO.socials.map((social: SocialLink, idx: number) => (
                <a
                  key={idx}
                  href={social.href}
                  className="hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors"
                  target="_blank"
                  rel="noreferrer"
                  aria-label={social.label}
                >
                  <social.icon size={14} />
                </a>
              ))}
            </div>
          </div>

          <Link
            to="/admin"
            className="inline-flex items-center gap-1.5 text-zinc-400 hover:text-zinc-700 dark:hover:text-zinc-200 transition-colors"
            title="Admin Portal"
          >
            <Shield size={12} />
            <span>Admin</span>
          </Link>
        </div>
      </div>
    </footer>
  );
}
