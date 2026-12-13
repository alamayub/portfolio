import { About } from '../components/About';
import { GithubStats } from '../components/GithubStats';
import { Section } from '../components/ui';
import { SEO } from '../components/SEO';

export function AboutPage() {
  const origin =
    typeof window !== 'undefined' && window.location.origin
      ? window.location.origin
      : 'https://ayub.pages.dev';

  return (
    <div className="py-8 space-y-16">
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
          "@context": "https://schema.org",
          "@type": "AboutPage",
          "name": "About Ayub Alam - Engineering Philosophy & Leadership",
          "url": `${origin}/about`,
          "mainEntity": {
            "@type": "Person",
            "name": "Ayub Alam",
            "jobTitle": "Senior Full-Stack Software Engineer",
            "knowsAbout": [
              "Clean & Domain-Driven Architecture",
              "Offline-First Distributed Sync",
              "Cross-Platform Systems (Flutter & Tauri)",
              "High-Concurrency Real-Time WebSockets",
              "Performance Profiling & Latency Optimization"
            ]
          }
        }}
      />
      <About />
      <Section id="github" className="pt-0">
        <GithubStats />
      </Section>
    </div>
  );
}
