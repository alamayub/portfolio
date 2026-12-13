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
  SocialLink 
} from '../constants/portfolio';
import { Send, MapPin, Mail, Sparkles, Loader2, CheckCircle, Shield } from 'lucide-react';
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

function handleFirestoreError(error: unknown, operationType: OperationType, path: string | null) {
  const errInfo: FirestoreErrorInfo = {
    error: error instanceof Error ? error.message : String(error),
    operationType,
    path
  };
  console.error('Firestore Error: ', JSON.stringify(errInfo));
  throw new Error(JSON.stringify(errInfo));
}

export function RoadmapSocial() {
  return (
    <Section id="roadmap">
      <span className="text-xs font-bold uppercase tracking-[0.25em] text-indigo-600 dark:text-indigo-400 mb-2 block text-center">
        Strategic Outlook & Services
      </span>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-14">
        {/* Roadmap */}
        <div>
          <SectionHeader title="The Roadmap" align="left" subtitle="A strategic outlook on my engineering evolution and upcoming technical goals." />
          <div className="grid grid-cols-1 gap-3 sm:gap-3.5">
            {ROADMAP.map((item: RoadmapItem, i: number) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -15 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
              >
                <GlassCard className="flex flex-col py-3 px-3.5 sm:py-3.5 sm:px-5 border-transparent hover:border-indigo-500/20 group rounded-xl sm:rounded-2xl" hover={false}>
                  <div className="flex items-start sm:items-center justify-between gap-2.5 sm:gap-3 mb-1.5 flex-wrap">
                    <div className="flex items-center gap-2.5">
                      <div className="w-6 h-6 sm:w-7 sm:h-7 rounded-lg bg-indigo-500/10 flex items-center justify-center text-indigo-600 dark:text-indigo-400 font-mono font-bold text-xs transition-colors shrink-0">
                        0{i + 1}
                      </div>
                      <span className="text-neutral-800 dark:text-neutral-200 font-bold text-xs sm:text-sm leading-snug">{item.goal}</span>
                    </div>
                    <Badge variant={item.status === 'Active Focus' || item.status === 'In Progress' ? 'indigo' : 'default'} className="px-2 py-0.5 text-[9px] sm:text-[10px] shrink-0">
                      {item.status}
                    </Badge>
                  </div>
                  {item.desc && (
                    <p className="text-xs text-neutral-500 dark:text-neutral-400 font-medium pl-8.5 sm:pl-9.5 leading-relaxed">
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
          <SectionHeader title="Expert Services" align="left" subtitle="Turning complex architectural challenges into elegant, production-ready software solutions." />
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 sm:gap-4">
            {SERVICES.map((service: ServiceItem, i: number) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
              >
                <GlassCard className="p-4 sm:p-5 h-full flex flex-col gap-3 sm:gap-4 group border-transparent hover:border-indigo-500/20 rounded-xl sm:rounded-2xl">
                  <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 flex items-center justify-center group-hover:bg-indigo-600 group-hover:text-white transition-all duration-300 shadow-xs rotate-2 group-hover:rotate-0 shrink-0">
                    <service.icon size={20} className="sm:scale-105" />
                  </div>
                  <div>
                    <h4 className="text-neutral-900 dark:text-white font-bold text-sm sm:text-base mb-1 tracking-tight">{service.title}</h4>
                    <p className="text-neutral-500 dark:text-neutral-400 text-xs leading-relaxed font-medium">{service.desc}</p>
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
    message: ''
  });
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (status === 'loading') return;

    setStatus('loading');
    const path = 'contacts';

    try {
      if (!isFirebaseConfigured) {
        // Fallback for development/demo mode when Firebase is not configured
        const existing = JSON.parse(localStorage.getItem('portfolio_contacts') || '[]');
        existing.unshift({
          id: 'local_' + Date.now(),
          ...formData,
          createdAt: { toDate: () => new Date() },
        });
        localStorage.setItem('portfolio_contacts', JSON.stringify(existing));
        setStatus('success');
        setFormData({ name: '', email: '', projectType: 'Mobile App Development', message: '' });
        setTimeout(() => setStatus('idle'), 5000);
        return;
      }

      await addDoc(collection(db, path), {
        ...formData,
        createdAt: serverTimestamp(),
      });
      setStatus('success');
      setFormData({ name: '', email: '', projectType: 'Mobile App Development', message: '' });
      setTimeout(() => setStatus('idle'), 5000);
    } catch (error) {
      setStatus('error');
      handleFirestoreError(error, OperationType.WRITE, path);
    }
  };

  return (
    <Section id="contact" className="bg-neutral-100/50 dark:bg-neutral-900/30">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
        <div>
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-indigo-600 dark:text-indigo-400 mb-2 block">
            Direct Inquiries
          </span>
          <SectionHeader 
            title="Let's Build Something Great" 
            align="left"
            subtitle="Ready to discuss your next breakthrough project? My inbox is always open for bold ideas and technical challenges."
          />
          
          <div className="space-y-4 sm:space-y-6 mt-4 sm:mt-6">
            <div className="flex items-center gap-3 sm:gap-4 group">
              <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-xl sm:rounded-2xl bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 flex items-center justify-center transition-colors group-hover:bg-indigo-600 group-hover:text-white shadow-sm shrink-0">
                <Mail size={22} strokeWidth={1.5} />
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-[11px] text-neutral-500 uppercase font-semibold tracking-wider mb-0.5">Direct Email</p>
                <a href={`mailto:${PERSONAL_INFO.email}`} className="text-sm sm:text-lg md:text-xl text-neutral-900 dark:text-white font-bold hover:text-indigo-500 transition-colors break-all sm:break-normal block">{PERSONAL_INFO.email}</a>
              </div>
            </div>

            <div className="flex items-center gap-3 sm:gap-4 group">
              <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-xl sm:rounded-2xl bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 flex items-center justify-center transition-colors group-hover:bg-indigo-600 group-hover:text-white shadow-sm shrink-0">
                <MapPin size={22} strokeWidth={1.5} />
              </div>
              <div>
                <p className="text-[11px] text-neutral-500 uppercase font-semibold tracking-wider mb-0.5">Office Location</p>
                <p className="text-sm sm:text-lg md:text-xl text-neutral-900 dark:text-white font-bold">{PERSONAL_INFO.location}</p>
              </div>
            </div>

            <motion.div 
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="p-4 sm:p-5 md:p-6 glass-card border-indigo-500/30 bg-indigo-500/5 relative overflow-hidden rounded-xl sm:rounded-2xl"
            >
              <div className="absolute top-0 right-0 w-28 h-28 bg-indigo-500/20 rounded-full blur-2xl -mr-12 -mt-12" />
              <div className="flex items-center gap-2.5 text-indigo-600 dark:text-indigo-400 mb-2 sm:mb-2.5">
                <Sparkles size={18} className="animate-pulse" />
                <span className="font-semibold uppercase tracking-wider text-xs">Open for Work</span>
              </div>
              <p className="text-xs sm:text-sm md:text-base text-neutral-700 dark:text-neutral-300 font-medium leading-relaxed">
                I am currently open to high-impact freelance opportunities and strategic full-time engineering roles.
              </p>
            </motion.div>
          </div>
        </div>

        <GlassCard className="p-4 sm:p-6 md:p-8 border-transparent shadow-xl rounded-2xl sm:rounded-3xl" hover={false}>
          {status === 'success' ? (
            <motion.div 
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              className="h-full flex flex-col items-center justify-center text-center space-y-4 py-8"
            >
              <div className="w-16 h-16 rounded-full bg-emerald-500/10 text-emerald-500 flex items-center justify-center shadow-md shadow-emerald-500/20">
                <CheckCircle size={36} strokeWidth={2.5} />
              </div>
              <div>
                <h3 className="text-xl sm:text-2xl font-bold text-neutral-900 dark:text-white mb-1.5 tracking-tight">Message Received!</h3>
                <p className="text-xs sm:text-sm text-neutral-500 dark:text-neutral-400 max-w-sm font-medium">
                  Thanks for reaching out! I've received your request and will get back to you within 24 hours.
                </p>
              </div>
              <button 
                onClick={() => setStatus('idle')}
                className="text-indigo-500 font-bold hover:text-indigo-600 transition-colors uppercase tracking-wider text-xs pt-1"
              >
                Send another one
              </button>
            </motion.div>
          ) : (
            <form className="space-y-3.5 sm:space-y-4" onSubmit={handleSubmit}>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-neutral-500 dark:text-neutral-400 uppercase tracking-wider ml-1">Full Name</label>
                  <input 
                    required
                    type="text" 
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full bg-neutral-100/80 dark:bg-white/5 border-2 border-transparent focus:border-indigo-500/50 rounded-xl px-3.5 py-2.5 sm:px-4 sm:py-3 text-xs sm:text-sm text-neutral-900 dark:text-white focus:outline-none transition-all font-semibold"
                    placeholder="John Doe"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-neutral-500 dark:text-neutral-400 uppercase tracking-wider ml-1">Email Address</label>
                  <input 
                    required
                    type="email" 
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full bg-neutral-100/80 dark:bg-white/5 border-2 border-transparent focus:border-indigo-500/50 rounded-xl px-3.5 py-2.5 sm:px-4 sm:py-3 text-xs sm:text-sm text-neutral-900 dark:text-white focus:outline-none transition-all font-semibold"
                    placeholder="john@example.com"
                  />
                </div>
              </div>
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-neutral-500 dark:text-neutral-400 uppercase tracking-wider ml-1">Project Category</label>
                <div className="relative">
                  <select 
                    value={formData.projectType}
                    onChange={(e) => setFormData({ ...formData, projectType: e.target.value })}
                    className="w-full bg-neutral-100/80 dark:bg-white/5 border-2 border-transparent focus:border-indigo-500/50 rounded-xl px-3.5 py-2.5 sm:px-4 sm:py-3 text-xs sm:text-sm text-neutral-900 dark:text-white focus:outline-none transition-all appearance-none cursor-pointer font-semibold"
                  >
                    <option value="Mobile App Development" className="bg-white dark:bg-neutral-900">Mobile App Development</option>
                    <option value="Full-Stack Web App" className="bg-white dark:bg-neutral-900">Full-Stack Web App</option>
                    <option value="AI Integration" className="bg-white dark:bg-neutral-900">AI Integration</option>
                    <option value="Consultation" className="bg-white dark:bg-neutral-900">Consultation</option>
                  </select>
                  <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none opacity-50">
                    <Sparkles size={16} />
                  </div>
                </div>
              </div>
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-neutral-500 dark:text-neutral-400 uppercase tracking-wider ml-1">Detailed Message</label>
                <textarea 
                  required
                  rows={4}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full bg-neutral-100/80 dark:bg-white/5 border-2 border-transparent focus:border-indigo-500/50 rounded-xl px-3.5 py-2.5 sm:px-4 sm:py-3 text-xs sm:text-sm text-neutral-900 dark:text-white focus:outline-none transition-all resize-none font-semibold"
                  placeholder="Tell me about your project, goals, and timeline..."
                />
              </div>
              <motion.button 
                type="submit"
                whileHover={{ y: -2 }}
                whileTap={{ y: 0 }}
                disabled={status === 'loading'}
                className="w-full py-3 sm:py-3.5 bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs sm:text-sm rounded-xl transition-all duration-300 flex items-center justify-center gap-2.5 group shadow-lg shadow-indigo-600/30 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {status === 'loading' ? (
                  <>
                    <Loader2 size={18} className="animate-spin" />
                    Sending message...
                  </>
                ) : (
                  <>
                    Send Message
                    <Send size={18} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                  </>
                )}
              </motion.button>
              {status === 'error' && (
                <p className="text-rose-500 text-xs sm:text-sm text-center font-bold">
                  Unable to send message. Please reach out directly to {PERSONAL_INFO.email}.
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
    <footer className="py-12 sm:py-16 px-4 sm:px-6 border-t border-neutral-200 dark:border-white/5 bg-neutral-50 dark:bg-neutral-950 transition-colors duration-300">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-center gap-8 sm:gap-10 mb-10 sm:mb-12">
          <div className="text-center md:text-left">
            <Link to="/" className="text-2xl sm:text-3xl font-extrabold tracking-tighter text-neutral-900 dark:text-white mb-2 sm:mb-3 block">
              AYUB<span className="text-indigo-500">.</span>
            </Link>
            <p className="text-neutral-500 dark:text-neutral-400 text-xs sm:text-sm font-medium max-w-sm leading-relaxed mx-auto md:mx-0">
              Designing and shipping scalable systems across mobile, desktop, and web.
            </p>
          </div>
          
          <div className="flex flex-wrap justify-center gap-4 sm:gap-6 text-neutral-600 dark:text-neutral-400 text-xs font-semibold uppercase tracking-wider">
            {['About', 'Projects', 'Experience', 'Skills', 'Education', 'Contact'].map(link => (
              <Link key={link} to={`/${link.toLowerCase()}`} className="hover:text-indigo-600 dark:hover:text-white transition-all hover:-translate-y-0.5">
                {link}
              </Link>
            ))}
            <a 
              href={PERSONAL_INFO.resumeUrl} 
              target="_blank" 
              rel="noreferrer" 
              className="hover:text-indigo-600 dark:hover:text-white transition-all hover:-translate-y-0.5"
            >
              Resume
            </a>
          </div>

          <div className="flex gap-2.5 sm:gap-3">
            {PERSONAL_INFO.socials.map((social: SocialLink, idx: number) => (
              <a 
                key={idx} 
                href={social.href} 
                className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-white dark:bg-white/5 border border-neutral-200 dark:border-white/10 flex items-center justify-center text-neutral-500 hover:text-indigo-600 dark:hover:text-white transition-all duration-200 hover:-translate-y-0.5"
                target="_blank"
                rel="noreferrer"
                aria-label={social.label}
              >
                <social.icon size={18} />
              </a>
            ))}
          </div>
        </div>

        <div className="pt-6 border-t border-neutral-200 dark:border-white/5 flex flex-col md:flex-row justify-between items-center gap-3 text-xs font-semibold text-neutral-500">
          <p>
            &copy; {new Date().getFullYear()} {PERSONAL_INFO.name}. All rights reserved. · Bengaluru, India
          </p>
          <div className="flex items-center gap-4">
            <Link 
              to="/admin" 
              className="flex items-center gap-1.5 text-neutral-400 hover:text-neutral-700 dark:hover:text-neutral-200 transition-colors"
              title="Admin Portal"
            >
              <Shield size={13} className="text-neutral-400" />
              <span>Admin Portal</span>
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
