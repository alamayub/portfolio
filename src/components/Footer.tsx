import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { Section, SectionHeader, GlassCard, Badge } from './ui';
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
  MapPin,
  Mail,
  Loader2,
  CheckCircle,
  Shield,
  ChevronDown,
  ArrowUpRight,
} from 'lucide-react';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { db, isFirebaseConfigured } from '../lib/firebase';

enum OperationType {
  CREATE = 'create',
  UPDATE = 'update',
  DELETE = 'delete',
  LIST = 'list',
  GET = 'get',
  WRITE = 'write',
}

interface FirestoreErrorInfo {
  error: string;
  operationType: OperationType;
  path: string | null;
}

function handleFirestoreError(
  error: unknown,
  operationType: OperationType,
  path: string | null
) {
  const errInfo: FirestoreErrorInfo = {
    error: error instanceof Error ? error.message : String(error),
    operationType,
    path,
  };
  console.error('Firestore Error: ', JSON.stringify(errInfo));
  throw new Error(JSON.stringify(errInfo));
}

export function RoadmapSocial() {
  return (
    <Section id="roadmap">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-14">
        {/* Roadmap */}
        <div>
          <SectionHeader
            kicker="Strategic Outlook"
            title="The Roadmap"
            align="left"
            subtitle="Engineering evolution, active research areas, and upcoming technical milestones."
            className="mb-8"
          />
          <div className="space-y-3">
            {ROADMAP.map((item: RoadmapItem, i: number) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.04, duration: 0.25 }}
              >
                <GlassCard className="p-4 sm:p-5" hover={false}>
                  <div className="flex items-start justify-between gap-3 mb-1.5">
                    <div className="flex items-baseline gap-2.5">
                      <span className="font-mono text-xs font-semibold text-indigo-600 dark:text-indigo-400 shrink-0">
                        0{i + 1}
                      </span>
                      <span className="font-display text-zinc-900 dark:text-white font-bold text-sm sm:text-base leading-snug">
                        {item.goal}
                      </span>
                    </div>
                    <Badge
                      variant={
                        item.status === 'Active Focus' ||
                        item.status === 'In Progress'
                          ? 'indigo'
                          : 'default'
                      }
                      className="text-[11px] shrink-0"
                    >
                      {item.status}
                    </Badge>
                  </div>
                  {item.desc && (
                    <p className="text-xs sm:text-sm text-zinc-500 dark:text-zinc-400 pl-6 leading-relaxed">
                      {item.desc}
                    </p>
                  )}
                </GlassCard>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Services */}
        <div>
          <SectionHeader
            kicker="Advisory & Delivery"
            title="Expert Services"
            align="left"
            subtitle="Turning complex architectural challenges into elegant, production-ready software systems."
            className="mb-8"
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {SERVICES.map((service: ServiceItem, i: number) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.04, duration: 0.25 }}
              >
                <GlassCard className="p-5 h-full flex flex-col gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-indigo-50 dark:bg-indigo-500/10 border border-indigo-100 dark:border-indigo-500/20 text-indigo-600 dark:text-indigo-400 flex items-center justify-center shrink-0">
                    <service.icon size={18} />
                  </div>
                  <div>
                    <h4 className="font-display text-zinc-900 dark:text-white font-bold text-sm sm:text-base mb-1 tracking-tight">
                      {service.title}
                    </h4>
                    <p className="text-zinc-500 dark:text-zinc-400 text-xs sm:text-sm leading-relaxed">
                      {service.desc}
                    </p>
                  </div>
                </GlassCard>
              </motion.div>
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
        ...formData,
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
      handleFirestoreError(error, OperationType.WRITE, path);
    }
  };

  return (
    <Section
      id="contact"
      className="bg-zinc-100/70 dark:bg-zinc-900/35 border-y border-zinc-200/70 dark:border-zinc-800/70"
    >
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-14 items-start">
        <div>
          <SectionHeader
            kicker="Direct Inquiries"
            title="Let's Build Something Great"
            align="left"
            as="h1"
            subtitle="Ready to discuss your next breakthrough project? Reach out directly for engineering leadership, advisory, or product builds."
            className="mb-8"
          />

          <div className="space-y-5">
            <div className="flex items-center gap-4">
              <div className="w-11 h-11 rounded-xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-indigo-600 dark:text-indigo-400 flex items-center justify-center shrink-0">
                <Mail size={19} strokeWidth={1.7} />
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-xs text-zinc-500 dark:text-zinc-400 font-medium mb-0.5">
                  Direct Email
                </p>
                <a
                  href={`mailto:${PERSONAL_INFO.email}`}
                  className="font-display text-base sm:text-lg text-zinc-900 dark:text-white font-bold hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors break-all sm:break-normal block"
                >
                  {PERSONAL_INFO.email}
                </a>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <div className="w-11 h-11 rounded-xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-indigo-600 dark:text-indigo-400 flex items-center justify-center shrink-0">
                <MapPin size={19} strokeWidth={1.7} />
              </div>
              <div>
                <p className="text-xs text-zinc-500 dark:text-zinc-400 font-medium mb-0.5">
                  Location
                </p>
                <p className="font-display text-base sm:text-lg text-zinc-900 dark:text-white font-bold">
                  {PERSONAL_INFO.location}
                </p>
              </div>
            </div>

            <GlassCard className="p-5 mt-2" hover={false}>
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-indigo-600 dark:text-indigo-400 mb-1.5">
                Availability
              </p>
              <p className="text-sm text-zinc-700 dark:text-zinc-300 leading-relaxed">
                Currently open to high-impact consulting engagements, distributed
                systems architecture reviews, and strategic engineering leadership
                roles.
              </p>
            </GlassCard>
          </div>
        </div>

        <GlassCard className="p-5 sm:p-8" hover={false}>
          {status === 'success' ? (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex flex-col items-center justify-center text-center space-y-4 py-10"
            >
              <div className="w-14 h-14 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 flex items-center justify-center">
                <CheckCircle size={30} strokeWidth={2} />
              </div>
              <div>
                <h3 className="font-display text-xl sm:text-2xl font-bold text-zinc-900 dark:text-white mb-1.5 tracking-tight">
                  Message Received
                </h3>
                <p className="text-sm text-zinc-500 dark:text-zinc-400 max-w-sm">
                  Thanks for reaching out. I've received your message and will
                  reply within 24 hours.
                </p>
              </div>
              <button
                onClick={() => setStatus('idle')}
                className="text-indigo-600 dark:text-indigo-400 font-semibold hover:underline text-xs pt-1 cursor-pointer"
              >
                Send another message
              </button>
            </motion.div>
          ) : (
            <form className="space-y-4" onSubmit={handleSubmit}>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-medium text-zinc-600 dark:text-zinc-400 block">
                    Full Name
                  </label>
                  <input
                    required
                    type="text"
                    value={formData.name}
                    onChange={(e) =>
                      setFormData({ ...formData, name: e.target.value })
                    }
                    className="w-full bg-zinc-50 dark:bg-zinc-950/60 border border-zinc-200 dark:border-zinc-800 focus:border-indigo-500 rounded-xl px-3.5 py-2.5 text-sm text-zinc-900 dark:text-white placeholder:text-zinc-400 focus:outline-none transition-colors"
                    placeholder="John Doe"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-medium text-zinc-600 dark:text-zinc-400 block">
                    Email Address
                  </label>
                  <input
                    required
                    type="email"
                    value={formData.email}
                    onChange={(e) =>
                      setFormData({ ...formData, email: e.target.value })
                    }
                    className="w-full bg-zinc-50 dark:bg-zinc-950/60 border border-zinc-200 dark:border-zinc-800 focus:border-indigo-500 rounded-xl px-3.5 py-2.5 text-sm text-zinc-900 dark:text-white placeholder:text-zinc-400 focus:outline-none transition-colors"
                    placeholder="john@example.com"
                  />
                </div>
              </div>
              <div className="space-y-1.5">
                <label className="text-xs font-medium text-zinc-600 dark:text-zinc-400 block">
                  Project Category
                </label>
                <div className="relative">
                  <select
                    value={formData.projectType}
                    onChange={(e) =>
                      setFormData({ ...formData, projectType: e.target.value })
                    }
                    className="w-full bg-zinc-50 dark:bg-zinc-950/60 border border-zinc-200 dark:border-zinc-800 focus:border-indigo-500 rounded-xl px-3.5 py-2.5 text-sm text-zinc-900 dark:text-white focus:outline-none transition-colors appearance-none cursor-pointer"
                  >
                    <option
                      value="Mobile App Development"
                      className="bg-white dark:bg-zinc-900"
                    >
                      Mobile App Development
                    </option>
                    <option
                      value="Full-Stack Web App"
                      className="bg-white dark:bg-zinc-900"
                    >
                      Full-Stack Web App
                    </option>
                    <option
                      value="AI Integration"
                      className="bg-white dark:bg-zinc-900"
                    >
                      AI Integration
                    </option>
                    <option
                      value="Consultation"
                      className="bg-white dark:bg-zinc-900"
                    >
                      Architecture Consultation
                    </option>
                  </select>
                  <ChevronDown
                    size={16}
                    className="absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none text-zinc-400"
                  />
                </div>
              </div>
              <div className="space-y-1.5">
                <label className="text-xs font-medium text-zinc-600 dark:text-zinc-400 block">
                  Detailed Message
                </label>
                <textarea
                  required
                  rows={4}
                  value={formData.message}
                  onChange={(e) =>
                    setFormData({ ...formData, message: e.target.value })
                  }
                  className="w-full bg-zinc-50 dark:bg-zinc-950/60 border border-zinc-200 dark:border-zinc-800 focus:border-indigo-500 rounded-xl px-3.5 py-2.5 text-sm text-zinc-900 dark:text-white placeholder:text-zinc-400 focus:outline-none transition-colors resize-none"
                  placeholder="Tell me about your project, goals, and timeline..."
                />
              </div>
              <button
                type="submit"
                disabled={status === 'loading'}
                className="w-full py-3 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-sm rounded-xl transition-colors flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
              >
                {status === 'loading' ? (
                  <>
                    <Loader2 size={16} className="animate-spin" />
                    <span>Sending message...</span>
                  </>
                ) : (
                  <>
                    <span>Send Message</span>
                    <Send size={15} />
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
        </GlassCard>
      </div>
    </Section>
  );
}

export function Footer() {
  return (
    <footer className="py-12 sm:py-14 px-4 sm:px-6 lg:px-12 border-t border-zinc-200/80 dark:border-zinc-800/80 bg-[#FAFAFA] dark:bg-[#09090B] transition-colors duration-200">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-center gap-8 mb-10">
          <div className="text-center md:text-left">
            <Link
              to="/"
              className="font-display text-2xl font-extrabold tracking-tight text-zinc-900 dark:text-white mb-2 inline-block"
            >
              AYUB<span className="text-indigo-600 dark:text-indigo-400">.</span>
            </Link>
            <p className="text-zinc-500 dark:text-zinc-400 text-xs sm:text-sm max-w-sm leading-relaxed mx-auto md:mx-0">
              Designing and shipping scalable systems across mobile, desktop,
              and web.
            </p>
          </div>

          <div className="flex flex-wrap justify-center gap-5 sm:gap-7 text-zinc-600 dark:text-zinc-400 text-sm font-medium">
            {['About', 'Projects', 'Experience', 'Skills', 'Education', 'Contact'].map(
              (link) => (
                <Link
                  key={link}
                  to={`/${link.toLowerCase()}`}
                  className="hover:text-zinc-900 dark:hover:text-white transition-colors"
                >
                  {link}
                </Link>
              )
            )}
            <a
              href={PERSONAL_INFO.resumeUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 hover:text-zinc-900 dark:hover:text-white transition-colors"
            >
              <span>Resume</span>
              <ArrowUpRight size={13} />
            </a>
          </div>

          <div className="flex gap-2">
            {PERSONAL_INFO.socials.map((social: SocialLink, idx: number) => (
              <a
                key={idx}
                href={social.href}
                className="w-9 h-9 rounded-lg bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 flex items-center justify-center text-zinc-500 hover:text-indigo-600 dark:hover:text-white hover:border-zinc-300 dark:hover:border-zinc-700 transition-colors"
                target="_blank"
                rel="noreferrer"
                aria-label={social.label}
              >
                <social.icon size={16} />
              </a>
            ))}
          </div>
        </div>

        <div className="pt-6 border-t border-zinc-200/70 dark:border-zinc-800/70 flex flex-col sm:flex-row justify-between items-center gap-3 text-xs text-zinc-500 dark:text-zinc-400">
          <p>
            &copy; {new Date().getFullYear()} {PERSONAL_INFO.name}. All rights
            reserved. · {PERSONAL_INFO.location}
          </p>
          <Link
            to="/admin"
            className="inline-flex items-center gap-1.5 text-zinc-400 hover:text-zinc-700 dark:hover:text-zinc-200 transition-colors"
            title="Admin Portal"
          >
            <Shield size={13} />
            <span>Admin Portal</span>
          </Link>
        </div>
      </div>
    </footer>
  );
}
