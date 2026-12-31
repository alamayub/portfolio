import { TechStack } from '../components/TechStack';
import { SEO } from '../components/SEO';
import { TECH_STACK } from '../constants/portfolio';

export function SkillsPage() {
  return (
    <div>
      <SEO
        title="Skills & Tech Stack — Flutter, React & Node"
        description="Explore Ayub Alam's engineering stack across Flutter, React 19, Tauri, Node.js, TypeScript, SQLite, PostgreSQL, Docker, and AI developer workflows."
        keywords={[
          'Flutter Developer Skills',
          'React 19 Engineer',
          'Tauri Architecture',
          'Node.js Backend',
          'TypeScript',
          'WebSockets',
          'SQLite Drift',
          'PostgreSQL',
          'Cloudflare Pages',
          'AI Developer Tools',
          'Cursor AI IDE',
          'Google AI Studio',
          'GitHub Copilot',
        ]}
        structuredData={{
          '@context': 'https://schema.org',
          '@graph': [
            {
              '@type': 'CollectionPage',
              '@id': 'https://ayubalam.com.np/skills#webpage',
              url: 'https://ayubalam.com.np/skills',
              name: 'Skills & Tech Stack — Flutter, React & Node | Ayub Alam',
              dateModified: '2026-12-31',
              inLanguage: 'en',
              isPartOf: { '@id': 'https://ayubalam.com.np/#website' },
              mainEntity: { '@id': 'https://ayubalam.com.np/skills#list' },
            },
            {
              '@type': 'ItemList',
              '@id': 'https://ayubalam.com.np/skills#list',
              name: 'Ayub Alam — Technical Stack & Engineering Competencies',
              numberOfItems: TECH_STACK.length,
              itemListElement: TECH_STACK.map((cat, idx) => ({
                '@type': 'ListItem',
                position: idx + 1,
                name: `${cat.category} (${cat.skills.map((s) => s.name).join(', ')})`,
              })),
            },
          ],
        }}
      />
      <TechStack />
    </div>
  );
}
