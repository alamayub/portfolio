import { Projects } from '../components/Projects';
import { SEO } from '../components/SEO';
import { PROJECTS } from '../constants/portfolio';

export function ProjectsPage() {
  return (
    <div>
      <SEO
        title="Featured Projects & Software Architecture"
        description="Explore 17 production systems by Ayub Alam, including Toeato, Pradeshik Khabar, Raut Legal Associates, DSA Infotech, SajhaBook, and StockForge POS."
        keywords={[
          'Toeato',
          'Pradeshik Khabar',
          'Raut Legal Associates',
          'DSA Infotech',
          'SajhaBook',
          'PSC Nepal',
          'Nepal MCQ',
          'StockForge POS',
          'Tauri Desktop App',
          'Ulipsu Learning App',
          'Flutter Case Studies',
          'React 19 Projects',
          'Distributed Systems Portfolio',
        ]}
        structuredData={{
          '@context': 'https://schema.org',
          '@graph': [
            {
              '@type': 'CollectionPage',
              '@id': 'https://ayubalam.com.np/projects#webpage',
              url: 'https://ayubalam.com.np/projects',
              name: 'Featured Projects & Software Architecture | Ayub Alam',
              dateModified: '2026-12-31',
              inLanguage: 'en',
              isPartOf: { '@id': 'https://ayubalam.com.np/#website' },
              mainEntity: { '@id': 'https://ayubalam.com.np/projects#list' },
            },
            {
              '@type': 'ItemList',
              '@id': 'https://ayubalam.com.np/projects#list',
              name: 'Featured Software Engineering Projects by Ayub Alam',
              numberOfItems: PROJECTS.length,
              itemListElement: PROJECTS.map((project, idx) => ({
                '@type': 'ListItem',
                position: idx + 1,
                item: {
                  '@type': 'SoftwareApplication',
                  name: project.title,
                  operatingSystem: 'Web, Android, iOS, Desktop',
                  applicationCategory:
                    project.category === 'Professional'
                      ? 'BusinessApplication'
                      : 'EducationalApplication',
                  ...(project.live && project.live !== '#' ? { url: project.live } : {}),
                  ...(project.image && project.image.startsWith('https://')
                    ? { image: project.image }
                    : {}),
                  keywords: project.tech.join(', '),
                  description: project.description,
                  author: {
                    '@id': 'https://ayubalam.com.np/#person',
                  },
                },
              })),
            },
          ],
        }}
      />
      <Projects />
    </div>
  );
}
