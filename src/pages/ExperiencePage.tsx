import { Experience } from '../components/Experience';
import { SEO } from '../components/SEO';

export function ExperiencePage() {
  return (
    <div className="py-8">
      <SEO 
        title="Professional Experience & Leadership"
        description="5+ years of engineering leadership across Collective Artists Network, Kidvento Education, and Agram Infotech delivering high-concurrency systems."
        keywords={[
          "Ayub Alam Experience",
          "Senior Mobile App Developer",
          "Collective Artists Network",
          "Kidvento Education",
          "Engineering Leadership",
          "Full-Stack Career History"
        ]}
        structuredData={{
          "@context": "https://schema.org",
          "@type": "ItemList",
          "name": "Ayub Alam - Professional Experience & Engineering Roles",
          "itemListElement": [
            {
              "@type": "ListItem",
              "position": 1,
              "item": {
                "@type": "Role",
                "roleName": "Senior Mobile App Developer",
                "startDate": "2026",
                "worksFor": { "@type": "Organization", "name": "Collective Artists Network India" },
                "description": "Architecting low-latency live streaming video pipelines and sub-150ms real-time chat sync with 99.2%+ crash-free stability."
              }
            },
            {
              "@type": "ListItem",
              "position": 2,
              "item": {
                "@type": "Role",
                "roleName": "Senior Software Engineer",
                "startDate": "2024",
                "endDate": "2025",
                "worksFor": { "@type": "Organization", "name": "Kidvento Education" },
                "description": "Led squad of 5 engineers across 10+ software products; reduced release cycles by 80% with GitHub Actions & Fastlane."
              }
            },
            {
              "@type": "ListItem",
              "position": 3,
              "item": {
                "@type": "Role",
                "roleName": "Mobile Developer (Flutter)",
                "startDate": "2022",
                "endDate": "2024",
                "worksFor": { "@type": "Organization", "name": "Kidvento Education" },
                "description": "Engineered Ulipsu learning app for 10,000+ active students with BLoC clean architecture and offline caching."
              }
            }
          ]
        }}
      />
      <Experience />
    </div>
  );
}
