import { Education } from '../components/Education';
import { SEO } from '../components/SEO';
import { EDUCATION_DATA } from '../constants/portfolio';

export function EducationPage() {
  const credentials = [
    {
      '@type': 'EducationalOccupationalCredential',
      name: `${EDUCATION_DATA.degree.title} in ${EDUCATION_DATA.degree.major}`,
      credentialCategory: 'degree',
      recognizedBy: {
        '@type': 'EducationalOrganization',
        name: EDUCATION_DATA.degree.institution,
      },
      about: EDUCATION_DATA.degree.coursework,
    },
    ...(EDUCATION_DATA.previousEducation ?? []).map((edu) => ({
      '@type': 'EducationalOccupationalCredential',
      name: `${edu.title} in ${edu.major}`,
      credentialCategory: 'certificate',
      recognizedBy: {
        '@type': 'EducationalOrganization',
        name: edu.institution,
      },
    })),
    ...EDUCATION_DATA.certifications.map((cert) => ({
      '@type': 'EducationalOccupationalCredential',
      name: cert.title,
      credentialCategory: 'certification',
      dateCreated: cert.year,
      recognizedBy: {
        '@type': 'Organization',
        name: cert.issuer,
      },
    })),
  ];

  return (
    <div>
      <SEO
        title="Education, Degrees & Certifications"
        description="B.Tech CS (LPU), +2 Computer Science (National Infotech), SLC (Nepal), and certifications from Google Cloud, freeCodeCamp, Simplilearn, and The App Brewery."
        keywords={[
          'Ayub Alam Education',
          'Lovely Professional University',
          'National Infotech College Birgunj',
          'Shree Mangal Higher Secondary School Bhisawa',
          'B.Tech Computer Science',
          'Google Cloud Platform Fundamentals',
          'freeCodeCamp Full Stack',
          'Simplilearn ReactJS',
          'The App Brewery Flutter',
        ]}
        structuredData={{
          '@context': 'https://schema.org',
          '@graph': [
            {
              '@type': 'WebPage',
              '@id': 'https://ayubalam.com.np/education#webpage',
              url: 'https://ayubalam.com.np/education',
              name: 'Education, Degrees & Certifications | Ayub Alam',
              dateModified: '2026-12-31',
              inLanguage: 'en',
              isPartOf: { '@id': 'https://ayubalam.com.np/#website' },
              mainEntity: { '@id': 'https://ayubalam.com.np/education#list' },
            },
            {
              '@type': 'ItemList',
              '@id': 'https://ayubalam.com.np/education#list',
              name: 'Ayub Alam — Education & Certifications',
              numberOfItems: credentials.length,
              itemListElement: credentials.map((item, idx) => ({
                '@type': 'ListItem',
                position: idx + 1,
                item,
              })),
            },
          ],
        }}
      />
      <Education />
    </div>
  );
}
