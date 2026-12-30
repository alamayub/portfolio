import { Link } from 'react-router-dom';
import { PERSONAL_INFO, SocialLink } from '../constants/portfolio';
import { SERVICE_OFFERINGS } from '../constants/services';
import { Shield, ArrowUpRight } from 'lucide-react';

export function Footer() {
  return (
    <footer className="py-10 sm:py-12 px-5 sm:px-8 border-t border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#09090B] transition-colors duration-200">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-6">
          <div>
            <Link
              to="/"
              className="font-display text-lg font-bold tracking-tight text-zinc-900 dark:text-zinc-50 inline-block"
            >
              AYUB<span className="text-indigo-600 dark:text-indigo-400">.</span>
            </Link>
            <p className="text-zinc-600 dark:text-zinc-400 text-xs mt-1">
              Senior Full-Stack Software Engineer · {PERSONAL_INFO.location} · Serving Nepal &amp; India
            </p>
          </div>

          <div className="flex flex-wrap gap-x-6 gap-y-2 text-zinc-600 dark:text-zinc-400 text-[13px] font-medium">
            {['Services', 'Projects', 'Experience', 'About', 'Skills', 'Education', 'Contact'].map(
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
              <ArrowUpRight size={12} aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-zinc-600 dark:text-zinc-400 pb-6">
          {SERVICE_OFFERINGS.map((service) => (
            <Link
              key={service.slug}
              to={`/services/${service.slug}`}
              className="hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors"
            >
              {service.shortTitle}
            </Link>
          ))}
        </div>

        <div className="pt-6 border-t border-zinc-100 dark:border-zinc-900 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 text-xs text-zinc-600 dark:text-zinc-400">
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
                  aria-label={`${social.label} profile`}
                >
                  <social.icon size={14} aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>

          <Link
            to="/admin"
            className="inline-flex items-center gap-1.5 text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors"
            title="Admin Portal"
          >
            <Shield size={12} aria-hidden="true" />
            <span>Admin</span>
          </Link>
        </div>
      </div>
    </footer>
  );
}
