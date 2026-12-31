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
          '@type': 'ItemList',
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
              description: project.description,
              author: {
                '@id': 'https://ayubalam.com.np/#person',
              },
            },
          })),
        }}
      />
      <Projects />
    </div>
  );
}
