import { Link, useParams, Navigate } from 'react-router-dom';
import { ArrowLeft, ArrowRight, ArrowUpRight, Mail } from 'lucide-react';
import { Section } from '../components/ui';
import { SEO } from '../components/SEO';
import { ServiceIcon } from '../components/ServiceIcon';
import { getServiceBySlug, SERVICE_OFFERINGS } from '../constants/services';
import { PROJECTS, PERSONAL_INFO } from '../constants/portfolio';

export function ServiceDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const service = slug ? getServiceBySlug(slug) : undefined;

  if (!service) {
    return <Navigate to="/services" replace />;
  }

  const relatedProjects = service.relatedProjectIds
    .map((id) => PROJECTS.find((p) => p.id === id))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  const otherServices = SERVICE_OFFERINGS.filter((s) => s.slug !== service.slug);

  return (
    <div>
      <SEO
        title={service.seoTitle}
        description={service.metaDescription}
        keywords={service.keywords}
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'Services', path: '/services' },
          { name: service.shortTitle, path: `/services/${service.slug}` },
        ]}
        structuredData={{
          '@context': 'https://schema.org',
          '@graph': [
            {
              '@type': 'WebPage',
              '@id': `https://ayubalam.com.np/services/${service.slug}#webpage`,
              url: `https://ayubalam.com.np/services/${service.slug}`,
              name: `${service.seoTitle} | Ayub Alam`,
              dateModified: '2026-12-31',
              inLanguage: 'en',
              isPartOf: { '@id': 'https://ayubalam.com.np/#website' },
              mainEntity: { '@id': `https://ayubalam.com.np/services/${service.slug}#service` },
            },
            {
              '@type': 'Service',
              '@id': `https://ayubalam.com.np/services/${service.slug}#service`,
              name: service.name,
              serviceType: service.serviceType,
              category: service.kicker,
              url: `https://ayubalam.com.np/services/${service.slug}`,
              description: service.metaDescription,
              provider: { '@id': 'https://ayubalam.com.np/#person' },
              mainEntityOfPage: { '@id': `https://ayubalam.com.np/services/${service.slug}#webpage` },
              availableChannel: {
                '@type': 'ServiceChannel',
                serviceUrl: 'https://ayubalam.com.np/contact',
                availableLanguage: ['English', 'Hindi', 'Nepali'],
              },
              serviceOutput: service.deliverables.slice(0, 4),
              areaServed: [
                { '@type': 'City', name: 'Birgunj' },
                { '@type': 'AdministrativeArea', name: 'Parsa' },
                { '@type': 'AdministrativeArea', name: 'Madhesh Pradesh' },
                { '@type': 'Country', name: 'Nepal' },
                { '@type': 'City', name: 'Bengaluru' },
                { '@type': 'Country', name: 'India' },
              ],
            },
          ],
        }}
      />

      <Section id="service-detail">
        {/* Breadcrumb */}
        <nav
          aria-label="Breadcrumb"
          className="flex flex-wrap items-center gap-2 text-xs text-zinc-600 dark:text-zinc-400 mb-6"
        >
          <Link to="/" className="hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors">
            Home
          </Link>
          <span aria-hidden="true">/</span>
          <Link
            to="/services"
            className="hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors"
          >
            Services
          </Link>
          <span aria-hidden="true">/</span>
          <span className="text-zinc-900 dark:text-zinc-100 font-medium">
            {service.shortTitle}
          </span>
        </nav>

        <div className="max-w-3xl mb-12">
          <p className="inline-flex items-center gap-2 font-mono text-xs text-indigo-600 dark:text-indigo-400 mb-3">
            <ServiceIcon slug={service.slug} size={15} className="shrink-0" />
            <span>{service.kicker}</span>
          </p>
          <h1
            className="font-display text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-[-0.03em] text-zinc-900 dark:text-zinc-50 leading-[1.1] mb-5"
            style={{ textWrap: 'balance' }}
          >
            {service.name}
          </h1>
          <p className="text-base sm:text-[17px] text-zinc-600 dark:text-zinc-300 leading-relaxed mb-6">
            {service.summary}
          </p>
          <div className="flex flex-wrap items-center gap-3">
            <Link
              to="/contact"
              className="group inline-flex items-center gap-2 px-5 py-2.5 bg-zinc-900 dark:bg-zinc-50 hover:bg-indigo-600 dark:hover:bg-indigo-500 text-white dark:text-zinc-950 dark:hover:text-white rounded-md font-medium text-sm transition-colors"
            >
              <span>Discuss this service</span>
              <ArrowRight
                size={14}
                aria-hidden="true"
                className="group-hover:translate-x-0.5 transition-transform"
              />
            </Link>
            <a
              href={`mailto:${PERSONAL_INFO.email}`}
              className="inline-flex items-center gap-2 px-5 py-2.5 border border-zinc-200 dark:border-zinc-800 text-zinc-800 dark:text-zinc-200 hover:border-zinc-400 dark:hover:border-zinc-600 rounded-md font-medium text-sm transition-colors"
            >
              <Mail size={14} aria-hidden="true" className="text-zinc-500 dark:text-zinc-400 shrink-0" />
              <span>{PERSONAL_INFO.email}</span>
            </a>
          </div>
        </div>

        {/* Overview */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 border-t border-zinc-200 dark:border-zinc-800 pt-10 mb-14">
          <div className="lg:col-span-7 space-y-4 text-sm sm:text-[15px] text-zinc-600 dark:text-zinc-400 leading-relaxed">
            <h2 className="font-display text-xl font-semibold text-zinc-900 dark:text-zinc-50 mb-2">
              Overview &amp; engineering approach
            </h2>
            {service.overview.map((p, idx) => (
              <p key={idx}>{p}</p>
            ))}
          </div>

          <div className="lg:col-span-5 space-y-6">
            <div>
              <h2 className="font-display text-base font-semibold text-zinc-900 dark:text-zinc-50 mb-3">
                Core technology stack
              </h2>
              <p className="text-xs sm:text-sm font-mono text-zinc-600 dark:text-zinc-400 leading-relaxed">
                {service.techStack.join(' · ')}
              </p>
            </div>
            <div>
              <h2 className="font-display text-base font-semibold text-zinc-900 dark:text-zinc-50 mb-3">
                Ideal for
              </h2>
              <ul className="space-y-2 text-sm text-zinc-600 dark:text-zinc-400">
                {service.idealFor.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span aria-hidden="true" className="text-indigo-600 dark:text-indigo-400 font-mono text-xs mt-1">
                      +
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Problems & Deliverables */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 border-t border-zinc-200 dark:border-zinc-800 pt-10 mb-14">
          <div>
            <h2 className="font-display text-xl font-semibold text-zinc-900 dark:text-zinc-50 mb-4">
              Problems solved
            </h2>
            <ul className="space-y-3 text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
              {service.problemsSolved.map((item, idx) => (
                <li key={idx} className="flex items-start gap-3">
                  <span className="font-mono text-xs text-zinc-500 dark:text-zinc-400 mt-1 shrink-0">
                    0{idx + 1}
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="font-display text-xl font-semibold text-zinc-900 dark:text-zinc-50 mb-4">
              Key deliverables
            </h2>
            <ul className="space-y-3 text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
              {service.deliverables.map((item, idx) => (
                <li key={idx} className="flex items-start gap-3">
                  <span className="font-mono text-xs text-indigo-600 dark:text-indigo-400 mt-1 shrink-0">
                    +
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Related Production Projects */}
        {relatedProjects.length > 0 && (
          <div className="border-t border-zinc-200 dark:border-zinc-800 pt-10 mb-14">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
              <div>
                <p className="text-xs font-medium text-zinc-600 dark:text-zinc-400 mb-1">
                  Proof of work
                </p>
                <h2 className="font-display text-xl sm:text-2xl font-semibold text-zinc-900 dark:text-zinc-50">
                  Related production projects
                </h2>
              </div>
              <Link
                to="/projects"
                className="text-sm font-medium text-indigo-600 dark:text-indigo-400 hover:text-indigo-700 dark:hover:text-indigo-300 transition-colors"
              >
                All {PROJECTS.length} projects &rarr;
              </Link>
            </div>
            <div className="divide-y divide-zinc-200 dark:divide-zinc-800 border-t border-b border-zinc-200 dark:border-zinc-800">
              {relatedProjects.map((project) => (
                <div
                  key={project.id}
                  className="py-5 flex flex-col sm:flex-row sm:items-start justify-between gap-4"
                >
                  <div className="max-w-2xl">
                    <h3 className="font-display text-base sm:text-lg font-semibold text-zinc-900 dark:text-zinc-50">
                      <Link
                        to={`/projects?project=${project.id}`}
                        className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors"
                      >
                        {project.title}
                      </Link>
                    </h3>
                    <p className="text-sm text-zinc-600 dark:text-zinc-400 mt-1 leading-relaxed">
                      {project.description}
                    </p>
                  </div>
                  <div className="flex items-center gap-4 shrink-0 text-xs font-medium">
                    <Link
                      to={`/projects?project=${project.id}`}
                      className="text-indigo-600 dark:text-indigo-400 hover:underline"
                    >
                      Case study
                    </Link>
                    {project.live && project.live !== '#' && (
                      <a
                        href={project.live}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-0.5 text-zinc-700 dark:text-zinc-300 hover:text-zinc-900 dark:hover:text-zinc-50"
                      >
                        <span>Live</span>
                        <ArrowUpRight size={12} aria-hidden="true" />
                      </a>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Other Services */}
        <div className="border-t border-zinc-200 dark:border-zinc-800 pt-10">
          <div className="flex items-center justify-between mb-6">
            <h2 className="font-display text-lg font-semibold text-zinc-900 dark:text-zinc-50">
              Explore other services
            </h2>
            <Link
              to="/services"
              className="inline-flex items-center gap-1 text-xs font-medium text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100"
            >
              <ArrowLeft size={12} aria-hidden="true" />
              <span>All services</span>
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-4">
            {otherServices.map((s) => (
              <Link
                key={s.slug}
                to={`/services/${s.slug}`}
                className="group py-2 border-b border-zinc-100 dark:border-zinc-900 hover:border-indigo-400 transition-colors"
              >
                <p className="font-display text-sm font-semibold text-zinc-900 dark:text-zinc-100 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                  {s.shortTitle}
                </p>
                <p className="text-xs text-zinc-600 dark:text-zinc-400 mt-0.5">
                  {s.kicker}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </Section>
    </div>
  );
}
