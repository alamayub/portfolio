import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Link, NavLink } from 'react-router-dom';
import { Menu, X, Sun, Moon, ArrowUpRight } from 'lucide-react';
import { PERSONAL_INFO } from '../constants/portfolio';
import { cn } from '../lib/utils';
import { ResumeModal } from './ResumeModal';

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isResumeOpen, setIsResumeOpen] = useState(false);
  const [isDark, setIsDark] = useState(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('theme');
      if (saved) return saved === 'dark';
      return false;
    }
    return false;
  });

  useEffect(() => {
    const handleScroll = () => {
      const scrolled = window.scrollY > 12;
      setIsScrolled((prev) => (prev !== scrolled ? scrolled : prev));
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const root = window.document.documentElement;
    if (isDark) {
      root.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      root.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [isDark]);

  const toggleTheme = () => setIsDark(!isDark);

  const navLinks = [
    { label: 'Projects', path: '/projects' },
    { label: 'Experience', path: '/experience' },
    { label: 'About', path: '/about' },
    { label: 'Skills', path: '/skills' },
    { label: 'Education', path: '/education' },
  ];

  return (
    <>
      <header
        className={cn(
          'fixed top-0 left-0 right-0 z-50 transition-colors duration-200 px-5 sm:px-8 border-b',
          isScrolled
            ? 'bg-white/95 dark:bg-[#09090B]/95 backdrop-blur-sm border-zinc-200 dark:border-zinc-800 h-14'
            : 'bg-white/80 dark:bg-[#09090B]/80 backdrop-blur-sm border-transparent h-16'
        )}
      >
        <div className="max-w-6xl mx-auto h-full flex items-center justify-between gap-4">
          {/* Wordmark */}
          <Link
            to="/"
            className="font-display text-lg font-bold tracking-tight text-zinc-900 dark:text-zinc-50 shrink-0"
          >
            AYUB<span className="text-indigo-600 dark:text-indigo-400">.</span>
          </Link>

          {/* Primary Links */}
          <nav
            aria-label="Primary Navigation"
            className="hidden md:flex items-center gap-6 lg:gap-7"
          >
            {navLinks.map((link) => (
              <NavLink
                key={link.label}
                to={link.path}
                className={({ isActive }) =>
                  cn(
                    'text-[13px] whitespace-nowrap shrink-0 relative py-1 transition-colors',
                    isActive
                      ? 'text-zinc-900 dark:text-zinc-50 font-semibold'
                      : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100 font-medium'
                  )
                }
              >
                {({ isActive }) => (
                  <>
                    {link.label}
                    {isActive && (
                      <span
                        aria-hidden="true"
                        className="absolute -bottom-[1px] left-0 right-0 h-[1.5px] bg-indigo-600 dark:bg-indigo-400"
                      />
                    )}
                  </>
                )}
              </NavLink>
            ))}

            <button
              onClick={() => setIsResumeOpen(true)}
              className="text-[13px] font-medium whitespace-nowrap shrink-0 text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors py-1 cursor-pointer"
            >
              Resume
            </button>
          </nav>

          {/* Action Cluster */}
          <div className="hidden md:flex items-center gap-2 shrink-0">
            <button
              onClick={toggleTheme}
              className="p-2 rounded-md text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100 hover:bg-zinc-100 dark:hover:bg-zinc-900 transition-colors cursor-pointer"
              aria-label="Toggle color theme"
            >
              {isDark ? <Sun size={16} strokeWidth={1.75} /> : <Moon size={16} strokeWidth={1.75} />}
            </button>

            <Link
              to="/contact"
              className="inline-flex items-center gap-1 px-3.5 py-1.5 bg-zinc-900 dark:bg-zinc-50 text-white dark:text-zinc-950 rounded-md text-[13px] font-medium whitespace-nowrap hover:bg-indigo-600 dark:hover:bg-indigo-500 dark:hover:text-white transition-colors shrink-0"
            >
              <span>Contact</span>
              <ArrowUpRight size={13} />
            </Link>
          </div>

          {/* Mobile Controls */}
          <div className="flex items-center gap-1 md:hidden">
            <button
              onClick={toggleTheme}
              className="p-2 rounded-md text-zinc-600 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-900 transition-colors"
              aria-label="Toggle color theme"
            >
              {isDark ? <Sun size={18} /> : <Moon size={18} />}
            </button>
            <button
              className="p-2 rounded-md text-zinc-900 dark:text-zinc-100 hover:bg-zinc-100 dark:hover:bg-zinc-900 transition-colors"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.14, ease: 'easeOut' }}
              className="md:hidden fixed left-0 right-0 top-14 bg-white dark:bg-[#09090B] border-b border-zinc-200 dark:border-zinc-800 px-5 py-4"
            >
              <div className="flex flex-col space-y-1">
                {navLinks.map((link) => (
                  <NavLink
                    key={link.label}
                    to={link.path}
                    onClick={() => setMobileMenuOpen(false)}
                    className={({ isActive }) =>
                      cn(
                        'py-2.5 text-sm border-b border-zinc-100 dark:border-zinc-900 transition-colors',
                        isActive
                          ? 'text-indigo-600 dark:text-indigo-400 font-semibold'
                          : 'text-zinc-700 dark:text-zinc-300 font-medium'
                      )
                    }
                  >
                    {link.label}
                  </NavLink>
                ))}
                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    setIsResumeOpen(true);
                  }}
                  className="text-left py-2.5 text-sm font-medium text-zinc-700 dark:text-zinc-300 border-b border-zinc-100 dark:border-zinc-900"
                >
                  Resume
                </button>
                <div className="pt-3 flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    {PERSONAL_INFO.socials.map((social, idx) => (
                      <a
                        key={idx}
                        href={social.href}
                        className="p-1.5 text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white transition-colors"
                        target="_blank"
                        rel="noreferrer"
                        aria-label={`${social.label} profile`}
                      >
                        <social.icon size={17} aria-hidden="true" />
                      </a>
                    ))}
                  </div>
                  <Link
                    to="/contact"
                    onClick={() => setMobileMenuOpen(false)}
                    className="px-4 py-2 bg-zinc-900 dark:bg-zinc-50 text-white dark:text-zinc-950 rounded-md text-xs font-medium"
                  >
                    Contact
                  </Link>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      <ResumeModal isOpen={isResumeOpen} onClose={() => setIsResumeOpen(false)} />
    </>
  );
}
