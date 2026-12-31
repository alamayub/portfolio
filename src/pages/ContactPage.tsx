import { Contact, RoadmapSocial } from '../components/ContactSection';
import { SEO } from '../components/SEO';

export function ContactPage() {
  return (
    <div>
      <SEO 
        title="Contact & Software Consulting — Nepal & India"
        description="Hire Ayub Alam for custom software, website development, Flutter apps, SEO, and IT consulting across Birgunj, Parsa, Nepal, and Bengaluru, India."
        keywords={[
          "Contact Ayub Alam",
          "Hire Software Developer Nepal",
          "Hire Web Developer Birgunj",
          "Custom Software Development Nepal",
          "Flutter Consultant Bengaluru",
          "SEO Services Birgunj",
          "Freelance Full-Stack Developer India"
        ]}
        structuredData={{
          '@context': 'https://schema.org',
          '@graph': [
            {
              '@type': 'ContactPage',
              '@id': 'https://ayubalam.com.np/contact#webpage',
              name: 'Contact Ayub Alam — Software Engineering & IT Consulting',
              url: 'https://ayubalam.com.np/contact',
              dateModified: '2026-12-31',
              inLanguage: 'en',
              isPartOf: { '@id': 'https://ayubalam.com.np/#website' },
              mainEntity: { '@id': 'https://ayubalam.com.np/#person' },
            },
            {
              '@type': 'Person',
              '@id': 'https://ayubalam.com.np/#person',
              name: 'Ayub Alam',
              jobTitle: 'Senior Full-Stack Software Engineer',
              url: 'https://ayubalam.com.np/',
              email: 'mailto:alamayub85@gmail.com',
              telephone: '+91-7483334286',
              address: {
                '@type': 'PostalAddress',
                addressLocality: 'Bengaluru',
                addressRegion: 'Karnataka',
                addressCountry: 'IN',
              },
              contactPoint: {
                '@type': 'ContactPoint',
                contactType: 'engineering consulting',
                email: 'alamayub85@gmail.com',
                telephone: '+91-7483334286',
                availableLanguage: ['English', 'Hindi', 'Nepali'],
                areaServed: ['NP', 'IN'],
              },
            },
          ],
        }}
      />
      <Contact />
      <RoadmapSocial />
    </div>
  );
}
