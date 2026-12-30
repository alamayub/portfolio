import { Link } from 'react-router-dom';
import { ArrowRight, MapPin } from 'lucide-react';
import { Section, SectionHeader } from '../components/ui';
import { FAQSection } from '../components/FAQSection';
import { SEO } from '../components/SEO';
import { SERVICE_OFFERINGS, SERVICE_AREAS, GLOBAL_FAQS } from '../constants/services';
import { PERSONAL_INFO } from '../constants/portfolio';

export function ServicesPage() {
  return (
    <div>
      <SEO
        title="Software, Web, Mobile & SEO Services"
        description="Custom software, SaaS, ERP, business websites, Flutter mobile apps, technical SEO, and IT consulting by Ayub Alam for Nepal and India."
        keywords={[
          'Software Development Services',
          'Custom Software Development Nepal',
          'Website Development Birgunj',
          'Mobile App Developer Nepal',
          'Full Stack Developer Bengaluru',
          'Technical SEO Services Birgunj',
          'IT Services Madhesh Pradesh',
          'Business Automation Nepal',
          'Freelance Software Engineer India',
        ]}
        structuredData={{
          '@context': 'https://schema.org',
          '@graph': [
            {
              '@type': 'ProfessionalService',
              '@id': 'https://ayubalam.com.np/#service',
              name: 'Ayub Alam — Software Engineering & IT Services',
              url: 'https://ayubalam.com.np/services',
              description:
                'Independent full-stack software development, custom SaaS/ERP, business website development, Flutter mobile apps, technical SEO, and IT consulting serving clients across Nepal and India.',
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
                name: 'Software & IT Services',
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
            {
              '@type': 'FAQPage',
              mainEntity: GLOBAL_FAQS.map((faq) => ({
                '@type': 'Question',
                name: faq.question,
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: faq.answer,
                },
              })),
            },
          ],
        }}
      />

      <Section id="services">
        <SectionHeader
          kicker="Services & Capabilities"
          title="Software engineering & IT solutions"
          subtitle="End-to-end custom software, fast business websites, cross-platform mobile apps, technical SEO, and practical IT consulting — built directly by a senior engineer."
          align="left"
          as="h1"
          className="mb-12"
        />

        <div className="divide-y divide-zinc-200 dark:divide-zinc-800 border-t border-b border-zinc-200 dark:border-zinc-800">
          {SERVICE_OFFERINGS.map((service, idx) => (
            <article
              key={service.slug}
              className="py-8 sm:py-10 grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-8 items-start"
            >
              <div className="lg:col-span-4">
                <p className="font-mono text-xs text-zinc-600 dark:text-zinc-400 mb-1.5">
                  0{idx + 1} · {service.kicker}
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

      {/* Honest Service Areas */}
      <Section id="service-areas" className="border-t border-zinc-200 dark:border-zinc-800">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
          <div className="lg:col-span-5">
            <SectionHeader
              kicker="Where I Work"
              title="Service areas across Nepal & India"
              subtitle={SERVICE_AREAS.summary}
              align="left"
              className="mb-0"
            />
          </div>
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-8 border-t lg:border-t-0 pt-6 lg:pt-0 border-zinc-200 dark:border-zinc-800">
            <div>
              <p className="inline-flex items-center gap-1.5 text-xs font-medium text-zinc-900 dark:text-zinc-100 mb-3">
                <MapPin size={14} aria-hidden="true" className="text-indigo-600 dark:text-indigo-400" />
                <span>Nepal (Roots &amp; Remote Delivery)</span>
              </p>
              <ul className="space-y-1.5 text-sm text-zinc-600 dark:text-zinc-400">
                {SERVICE_AREAS.nepal.map((place) => (
                  <li key={place}>{place}</li>
                ))}
              </ul>
              <p className="text-xs text-zinc-600 dark:text-zinc-400 mt-3 leading-relaxed">
                Academic roots in Birgunj &amp; Bhisawa, Parsa. Supports English/Nepali bilingual UX, NPR (रु) invoicing, and eSewa, Khalti, and Fonepay integrations.
              </p>
            </div>
            <div>
              <p className="inline-flex items-center gap-1.5 text-xs font-medium text-zinc-900 dark:text-zinc-100 mb-3">
                <MapPin size={14} aria-hidden="true" className="text-indigo-600 dark:text-indigo-400" />
                <span>India (Current Base &amp; Remote)</span>
              </p>
              <ul className="space-y-1.5 text-sm text-zinc-600 dark:text-zinc-400">
                {SERVICE_AREAS.india.map((place) => (
                  <li key={place}>{place}</li>
                ))}
              </ul>
              <p className="text-xs text-zinc-600 dark:text-zinc-400 mt-3 leading-relaxed">
                Based in Bengaluru, Karnataka. Collaborating directly with startups, agencies, and product teams across India and global time zones.
              </p>
            </div>
          </div>
        </div>
      </Section>

      {/* Complete AEO FAQ */}
      <Section id="faq-section" className="border-t border-zinc-200 dark:border-zinc-800">
        <FAQSection
          faqs={GLOBAL_FAQS}
          kicker="Questions & Answers"
          title="Frequently asked questions"
          subtitle="Clear, factual answers about services, availability, tech stack, and working together across Nepal and India."
        />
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
