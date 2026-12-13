import { useState, useEffect } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { Link } from 'react-router-dom';
import { ArrowRight, FileText } from 'lucide-react';
import { PERSONAL_INFO, SocialLink, PROJECTS } from '../constants/portfolio';
import { ResumeModal } from './ResumeModal';

const SPECIALIZATIONS = [
  "Senior Full-Stack Software Engineer",
  "Mobile Systems Architect (Flutter & BLoC)",
  "Offline-First Desktop Systems (Tauri & SQLite)",
  "High-Concurrency Distributed Backends",
  "Real-Time WebSockets & Live Media Systems",
];

export function Hero() {
  const { scrollY } = useScroll();
  const [isResumeOpen, setIsResumeOpen] = useState(false);
  
  // Parallax transforms for background elements
  const meshY = useTransform(scrollY, [0, 1000], [0, -150]);
  const blob1Y = useTransform(scrollY, [0, 1000], [0, 100]);
  const blob2Y = useTransform(scrollY, [0, 1000], [0, -200]);
  const gridY = useTransform(scrollY, [0, 1000], [0, -50]);

  // Typewriter effect for rotating specializations
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayText, setDisplayText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentRole = SPECIALIZATIONS[roleIndex];
    let timeout: ReturnType<typeof setTimeout>;

    if (!isDeleting && displayText === currentRole) {
      timeout = setTimeout(() => setIsDeleting(true), 2400);
    } else if (isDeleting && displayText === '') {
      setIsDeleting(false);
      setRoleIndex((prev) => (prev + 1) % SPECIALIZATIONS.length);
    } else {
      const speed = isDeleting ? 30 : 60;
      timeout = setTimeout(() => {
        setDisplayText((prev) =>
          isDeleting
            ? currentRole.substring(0, prev.length - 1)
            : currentRole.substring(0, prev.length + 1)
        );
      }, speed);
    }

    return () => clearTimeout(timeout);
  }, [displayText, isDeleting, roleIndex]);

  return (
    <section id="hero" className="relative min-h-[85vh] flex items-center justify-center pt-20 sm:pt-24 pb-12 sm:pb-16 px-4 sm:px-6 overflow-hidden">
      {/* Dynamic Mesh Background Overlay */}
      <motion.div 
        style={{ y: meshY }}
        className="absolute inset-0 z-0 opacity-10 dark:opacity-20 mesh-gradient pointer-events-none" 
      />
      
      {/* Background Blobs */}
      <motion.div 
        style={{ y: blob1Y }}
        className="absolute top-1/4 -left-20 w-[30rem] h-[30rem] bg-indigo-600/20 rounded-full blur-[120px] pointer-events-none" 
      />
      <motion.div 
        className="absolute bottom-1/4 -right-20 w-[30rem] h-[30rem] bg-purple-600/20 rounded-full blur-[120px] pointer-events-none" 
        style={{ y: blob2Y }} 
      />

      <div className="max-w-6xl mx-auto text-center z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.23, 1, 0.32, 1] }}
        >
          {/* Availability Status */}
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.35, ease: "easeOut" }}
            className="inline-flex items-center gap-2 py-1 px-3.5 rounded-full bg-neutral-100 dark:bg-white/5 border border-neutral-200 dark:border-white/10 text-neutral-700 dark:text-neutral-300 text-xs font-semibold tracking-wide mb-5 sm:mb-6"
          >
            <span className="w-2 h-2 rounded-full bg-emerald-500 shrink-0" />
            <span>Available for Senior Engineering Roles & High-Impact Consulting</span>
          </motion.div>
          
          <h1 
            className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-extrabold tracking-tight text-neutral-900 dark:text-white mb-4 sm:mb-5 leading-[1.05]"
            style={{ textWrap: 'balance' }}
          >
            I'm{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-br from-indigo-600 via-violet-600 to-indigo-700 dark:from-indigo-400 dark:via-cyan-400 dark:to-indigo-300">
              {PERSONAL_INFO.name}
            </span>.
          </h1>

          {/* Rotating Disciplines Subtitle */}
          <div className="h-9 sm:h-11 flex items-center justify-center mb-5 sm:mb-6">
            <span className="text-base sm:text-xl md:text-2xl font-bold text-neutral-700 dark:text-neutral-200 tracking-tight">
              {displayText || '\u00A0'}
              <span className="inline-block w-[2px] sm:w-[3px] h-[0.9em] bg-indigo-500 ml-1.5 align-middle animate-pulse" />
            </span>
          </div>

          <p className="text-base md:text-lg font-medium text-neutral-600 dark:text-neutral-400 max-w-2xl mx-auto mb-7 sm:mb-8 opacity-90 leading-relaxed" style={{ textWrap: 'pretty' }}>
            {PERSONAL_INFO.shortIntro}
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 mb-8 sm:mb-10">
            <motion.div whileHover={{ y: -2 }} whileTap={{ y: 0 }} className="w-full sm:w-auto">
              <Link 
                to="/projects" 
                className="group w-full sm:w-auto px-6 py-3 sm:px-7 sm:py-3.5 bg-indigo-600 text-white rounded-xl sm:rounded-2xl font-bold text-xs sm:text-sm uppercase tracking-wider flex items-center justify-center gap-2 hover:bg-indigo-700 transition-all duration-200 glow-indigo"
              >
                Explore Projects ({PROJECTS.length})
                <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
              </Link>
            </motion.div>
            
            <motion.button 
              onClick={() => setIsResumeOpen(true)}
              whileHover={{ y: -2 }}
              whileTap={{ y: 0 }}
              className="w-full sm:w-auto px-6 py-3 sm:px-7 sm:py-3.5 bg-white dark:bg-white/5 border border-neutral-300 dark:border-white/10 text-neutral-900 dark:text-white rounded-xl sm:rounded-2xl font-bold text-xs sm:text-sm uppercase tracking-wider flex items-center justify-center gap-2 hover:bg-neutral-50 dark:hover:bg-white/10 transition-all duration-200 shadow-sm"
            >
              <FileText size={16} />
              View Resume & CV
            </motion.button>
          </div>

          <div className="flex items-center justify-center gap-6">
            {PERSONAL_INFO.socials.map((social: SocialLink, idx: number) => (
              <motion.a
                key={idx}
                href={social.href}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 + idx * 0.08 }}
                whileHover={{ y: -3, color: '#6366f1' }}
                className="text-neutral-400 dark:text-neutral-500 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors duration-200 p-2"
                target="_blank"
                rel="noreferrer"
                aria-label={social.label}
              >
                <social.icon size={26} strokeWidth={1.8} />
              </motion.a>
            ))}
          </div>
        </motion.div>
      </div>

      <ResumeModal isOpen={isResumeOpen} onClose={() => setIsResumeOpen(false)} />

      {/* Decorative Grid */}
      <motion.div 
        className="absolute inset-0 z-0 opacity-[0.05] dark:opacity-[0.03] pointer-events-none" 
        style={{ y: gridY, backgroundImage: 'radial-gradient(circle at 2px 2px, currentColor 1px, transparent 0)', backgroundSize: '48px 48px' }} 
      />
    </section>
  );
}
