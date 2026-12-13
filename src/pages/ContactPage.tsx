import { Contact, RoadmapSocial } from '../components/Footer';
import { SEO } from '../components/SEO';

export function ContactPage() {
  const origin =
    typeof window !== 'undefined' && window.location.origin
      ? window.location.origin
      : 'https://ayub.pages.dev';

  return (
    <div className="py-8 space-y-12">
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
          "url": `${origin}/contact`,
          "mainEntity": {
            "@type": "Person",
            "name": "Ayub Alam",
            "email": "mailto:alamayub85@gmail.com",
            "telephone": "",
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
