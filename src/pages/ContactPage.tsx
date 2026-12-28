import { Contact, RoadmapSocial } from '../components/ContactSection';
import { SEO } from '../components/SEO';

export function ContactPage() {
  return (
    <div>
      <SEO 
        title="Get In Touch & Consulting Services"
        description="Contact Ayub Alam for full-stack software engineering, Flutter or React architecture consulting, and strategic product development."
        keywords={[
          "Contact Ayub Alam",
          "Hire Senior Software Engineer",
          "Flutter Consultant",
          "React Architecture Consulting",
          "Bengaluru Software Engineer",
          "Freelance Full-Stack Developer"
        ]}
        structuredData={{
          "@context": "https://schema.org",
          "@type": "ContactPage",
          "name": "Contact Ayub Alam - Engineering Consulting & Inquiries",
          "url": "https://ayubalam.com.np/contact",
          "mainEntity": {
            "@type": "Person",
            "@id": "https://ayubalam.com.np/#person",
            "name": "Ayub Alam",
            "email": "mailto:alamayub85@gmail.com",
            "contactPoint": {
              "@type": "ContactPoint",
              "contactType": "engineering consulting",
              "email": "alamayub85@gmail.com",
              "availableLanguage": ["English", "Hindi", "Nepali"]
            }
          }
        }}
      />
      <Contact />
      <RoadmapSocial />
    </div>
  );
}
