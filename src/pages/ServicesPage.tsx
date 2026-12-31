import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { Section, SectionHeader } from '../components/ui';
import { SEO } from '../components/SEO';
import { ServiceIcon } from '../components/ServiceIcon';
import { SERVICE_OFFERINGS, DELIVERY_LIFECYCLE } from '../constants/services';
import { PERSONAL_INFO } from '../constants/portfolio';

export function ServicesPage() {
  return (
    <div>
      <SEO
        title="Software, Apps, CRM, Hosting & Support"
        description="End-to-end full-stack services from requirements to support: custom software, CRM/ERP, on-demand apps, websites, cloud hosting, SEO, and maintenance."
        keywords={[
          'Software Development Services',
          'Custom Software Development Nepal',
          'On-Demand App Development',
          'CRM and ERP Development',
          'Website Development Birgunj',
          'Mobile App Developer Nepal',
          'Cloud Hosting and Deployment',
          'Website and App Maintenance Support',
          'Full Stack Developer Bengaluru',
          'Technical SEO Services Birgunj',
          'IT Services Madhesh Pradesh',
          'Business Automation Nepal',
        ]}
        structuredData={{
          '@context': 'https://schema.org',
          '@graph': [
            {
              '@type': 'CollectionPage',
              '@id': 'https://ayubalam.com.np/services#webpage',
              url: 'https://ayubalam.com.np/services',
              name: 'Software, Apps, CRM, Hosting & Support | Ayub Alam',
              dateModified: '2026-12-31',
              inLanguage: 'en',
              isPartOf: { '@id': 'https://ayubalam.com.np/#website' },
              mainEntity: { '@id': 'https://ayubalam.com.np/#service' },
            },
            {
              '@type': 'ProfessionalService',
              '@id': 'https://ayubalam.com.np/#service',
              name: 'Ayub Alam — Software Engineering & IT Services',
              url: 'https://ayubalam.com.np/services',
              description:
                'End-to-end full-stack software development from requirement discovery and UI/UX through development, QA testing, cloud hosting, deployment, and ongoing support — serving clients across Nepal and India.',
              provider: { '@id': 'https://ayubalam.com.np/#person' },
              email: `mailto:${PERSONAL_INFO.email}`,
              availableLanguage: ['English', 'Hindi', 'Nepali'],
              areaServed: [
                { '@type': 'City', name: 'Birgunj' },
                { '@type': 'AdministrativeArea', name: 'Parsa' },
                { '@type': 'AdministrativeArea', name: 'Madhesh Pradesh' },
                { '@type': 'AdministrativeArea', name: 'Bara' },
                { '@type': 'City', name: 'Janakpur' },
                { '@type': 'City', name: 'Kathmandu' },
                { '@type': 'City', name: 'Pokhara' },
                { '@type': 'Country', name: 'Nepal' },
                { '@type': 'City', name: 'Bengaluru' },
                { '@type': 'AdministrativeArea', name: 'Karnataka' },
                { '@type': 'Country', name: 'India' },
              ],
              hasOfferCatalog: {
                '@type': 'OfferCatalog',
                name: 'Full-Stack Software & IT Services',
                itemListElement: SERVICE_OFFERINGS.map((s) => ({
                  '@type': 'Offer',
                  itemOffered: {
                    '@type': 'Service',
                    name: s.name,
                    serviceType: s.serviceType,
                    url: `https://ayubalam.com.np/services/${s.slug}`,
                    description: s.summary,
                  },
                })),
              },
            },
          ],
        }}
      />

      <Section id="services">
        <SectionHeader
          kicker={`Full-Stack Lifecycle · ${SERVICE_OFFERINGS.length} services`}
          title="Software engineering & IT solutions"
          subtitle="From requirements and UI/UX through full-stack development, QA testing, cloud hosting, app store deployment, and ongoing maintenance and support."
          align="left"
          as="h1"
          className="mb-12"
        />

        {/* End-to-End Delivery Lifecycle */}
        <div className="mb-14 border-t border-b border-zinc-200 dark:border-zinc-800 py-8 sm:py-10">
          <p className="text-xs font-medium text-zinc-600 dark:text-zinc-400 mb-6">
            How every project ships — Requirement to Support
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-7">
            {DELIVERY_LIFECYCLE.map((stage) => (
              <div key={stage.step} className="space-y-1.5">
                <p className="font-mono text-xs text-indigo-600 dark:text-indigo-400">
                  {stage.step}
                </p>
                <h2 className="font-display text-base font-semibold text-zinc-900 dark:text-zinc-50 tracking-tight">
                  {stage.title}
                </h2>
                <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
                  {stage.desc}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="divide-y divide-zinc-200 dark:divide-zinc-800 border-t border-b border-zinc-200 dark:border-zinc-800">
          {SERVICE_OFFERINGS.map((service, idx) => (
            <article
              key={service.slug}
              className="py-8 sm:py-10 grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-8 items-start"
            >
              <div className="lg:col-span-4">
                <p className="inline-flex items-center gap-2 font-mono text-xs text-zinc-600 dark:text-zinc-400 mb-1.5">
                  <ServiceIcon
                    slug={service.slug}
                    size={15}
                    className="text-indigo-600 dark:text-indigo-400 shrink-0"
                  />
                  <span>{String(idx + 1).padStart(2, '0')} · {service.kicker}</span>
                </p>
                <h2 className="font-display text-xl sm:text-2xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-50">
                  <Link
                    to={`/services/${service.slug}`}
                    className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors"
                  >
                    {service.name}
                  </Link>
                </h2>
              </div>

              <div className="lg:col-span-8 space-y-4">
                <p className="text-sm sm:text-[15px] text-zinc-600 dark:text-zinc-400 leading-relaxed">
                  {service.summary}
                </p>
                <p className="text-xs font-mono text-zinc-600 dark:text-zinc-400">
                  {service.techStack.slice(0, 6).join(' · ')}
                </p>
                <div className="flex flex-wrap items-center gap-4 pt-1">
                  <Link
                    to={`/services/${service.slug}`}
                    className="group inline-flex items-center gap-1.5 text-sm font-medium text-indigo-600 dark:text-indigo-400 hover:text-indigo-700 dark:hover:text-indigo-300 transition-colors"
                  >
                    <span>Explore service details</span>
                    <ArrowRight
                      size={14}
                      aria-hidden="true"
                      className="group-hover:translate-x-0.5 transition-transform"
                    />
                  </Link>
                  <Link
                    to="/contact"
                    className="text-sm font-medium text-zinc-700 dark:text-zinc-300 hover:text-zinc-900 dark:hover:text-zinc-50 transition-colors"
                  >
                    Request a quote
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </Section>

      {/* Closing CTA */}
      <Section id="services-cta" className="border-t border-zinc-200 dark:border-zinc-800">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="max-w-xl">
            <h2 className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-50 mb-2">
              Have a project in mind?
            </h2>
            <p className="text-sm text-zinc-600 dark:text-zinc-400">
              Share your goals, timeline, and budget for a clear technical recommendation — available in English, Hindi, and Nepali.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <Link
              to="/contact"
              className="px-5 py-2.5 bg-zinc-900 dark:bg-zinc-50 hover:bg-indigo-600 dark:hover:bg-indigo-500 text-white dark:text-zinc-950 dark:hover:text-white rounded-md font-medium text-sm transition-colors"
            >
              Discuss your project
            </Link>
            <Link
              to="/projects"
              className="px-5 py-2.5 border border-zinc-200 dark:border-zinc-800 text-zinc-800 dark:text-zinc-200 hover:border-zinc-400 dark:hover:border-zinc-600 rounded-md font-medium text-sm transition-colors"
            >
              View portfolio
            </Link>
          </div>
        </div>
      </Section>
    </div>
  );
}
