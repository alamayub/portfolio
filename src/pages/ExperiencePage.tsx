import { Experience } from '../components/Experience';
import { SEO } from '../components/SEO';
import { EXPERIENCE } from '../constants/portfolio';

export function ExperiencePage() {
  return (
    <div>
      <SEO
        title="Professional Experience & Leadership"
        description="5+ years of full-stack software engineering, freelancing, and mentorship across Collective Artists Network, Kidvento Education, and Agram Infotech."
        keywords={[
          'Ayub Alam Experience',
          'Freelance Software Engineer',
          'Technical Mentor',
          'Senior Mobile App Developer',
          'Collective Artists Network',
          'Kidvento Education',
          'Agram Infotech',
          'Engineering Leadership',
          'Full-Stack Career History',
        ]}
        structuredData={{
          '@context': 'https://schema.org',
          '@type': 'ItemList',
          name: 'Ayub Alam — Professional Experience & Engineering Roles',
          numberOfItems: EXPERIENCE.length,
          itemListElement: EXPERIENCE.map((exp, idx) => ({
            '@type': 'ListItem',
            position: idx + 1,
            item: {
              '@type': 'EmployeeRole',
              roleName: exp.role,
              description: exp.desc,
              memberOf: {
                '@type': 'Organization',
                name: exp.company,
              },
            },
          })),
        }}
      />
      <Experience />
    </div>
  );
}
