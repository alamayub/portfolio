import { About } from '../components/About';
import { GithubStats } from '../components/GithubStats';
import { Section } from '../components/ui';
import { SEO } from '../components/SEO';

export function AboutPage() {
  return (
    <div>
      <SEO 
        title="About Me & Engineering Principles"
        description="Learn about Ayub Alam's engineering principles, 5+ years building distributed systems, team leadership impact, and open-source GitHub work."
        keywords={[
          "Ayub Alam About",
          "Software Engineering Principles",
          "Clean Architecture",
          "Distributed Systems Design",
          "Engineering Leadership",
          "GitHub Activity Ayub Alam"
        ]}
        structuredData={{
          '@context': 'https://schema.org',
          '@graph': [
            {
              '@type': 'AboutPage',
              '@id': 'https://ayubalam.com.np/about#webpage',
              name: 'About Ayub Alam — Engineering Philosophy & Leadership',
              url: 'https://ayubalam.com.np/about',
              dateModified: '2026-12-31',
              inLanguage: 'en',
              isPartOf: { '@id': 'https://ayubalam.com.np/#website' },
              primaryImageOfPage: {
                '@type': 'ImageObject',
                url: 'https://ayubalam.com.np/og-image.png',
                width: 1200,
                height: 630,
              },
              mainEntity: { '@id': 'https://ayubalam.com.np/#person' },
            },
            {
              '@type': 'Person',
              '@id': 'https://ayubalam.com.np/#person',
              name: 'Ayub Alam',
              alternateName: 'alamayub',
              jobTitle: 'Senior Full-Stack Software Engineer',
              url: 'https://ayubalam.com.np/',
              knowsLanguage: ['English', 'Hindi', 'Nepali'],
              sameAs: [
                'https://ayubalam.com.np/',
                'https://ayub.pages.dev/',
                'https://github.com/alamayub/',
                'https://linkedin.com/in/alamayub/',
                'https://x.com/alamayub85',
                'https://instagram.com/imayubalam',
              ],
              knowsAbout: [
                'Clean & Domain-Driven Architecture',
                'Offline-First Distributed Sync',
                'Cross-Platform Systems (Flutter & Tauri)',
                'High-Concurrency Real-Time WebSockets',
                'Performance Profiling & Latency Optimization',
              ],
            },
          ],
        }}
      />
      <About />
      <Section id="github" className="pt-0">
        <GithubStats />
      </Section>
    </div>
  );
}
