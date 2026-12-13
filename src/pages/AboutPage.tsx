import { About } from '../components/About';
import { GithubStats } from '../components/GithubStats';
import { Section } from '../components/ui';
import { SEO } from '../components/SEO';

export function AboutPage() {
  return (
    <div className="py-8 space-y-16">
      <SEO 
        title="About Me & Engineering Principles"
        description="Discover Ayub Alam's engineering philosophy, 5+ years designing distributed systems, team leadership impact, and open-source GitHub activity."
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
          "url": "https://ayub.pages.dev/about",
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
