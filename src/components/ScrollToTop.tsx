import { useEffect, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { ArrowUp } from 'lucide-react';

export function ScrollToTop() {
  const { pathname, hash } = useLocation();
  const [showScrollTop, setShowScrollTop] = useState(false);
  const isFirstMount = useRef(true);

  useEffect(() => {
    if (hash) {
      const targetId = hash.replace('#', '');
      const element = document.getElementById(targetId);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
        isFirstMount.current = false;
        return;
      }
    }

    if (isFirstMount.current) {
      isFirstMount.current = false;
      return;
    }

    window.scrollTo({
      top: 0,
      left: 0,
      behavior: 'auto',
    });
  }, [pathname, hash]);

  useEffect(() => {
    const handleScroll = () => {
      const shouldShow = window.scrollY > 400;
      setShowScrollTop((prev) => (prev !== shouldShow ? shouldShow : prev));
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: 'smooth',
    });
  };

  if (!showScrollTop) return null;

  return (
    <button
      onClick={scrollToTop}
      className="fixed bottom-8 left-8 z-[35] p-3.5 rounded-2xl bg-white/95 dark:bg-zinc-900/95 border border-zinc-200 dark:border-zinc-800 text-zinc-700 dark:text-zinc-200 shadow-lg hover:text-indigo-600 dark:hover:text-indigo-400 hover:border-indigo-500/40 hover:-translate-y-0.5 active:translate-y-0 transition-all cursor-pointer group"
      aria-label="Scroll back to top"
      title="Scroll to top"
    >
      <ArrowUp size={20} aria-hidden="true" className="group-hover:-translate-y-0.5 transition-transform" />
    </button>
  );
}
