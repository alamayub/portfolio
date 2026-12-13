import { Contact, RoadmapSocial } from '../components/Footer';
import { SEO } from '../components/SEO';

export function ContactPage() {
  return (
    <div className="py-8 space-y-12">
      <SEO 
        title="Get In Touch & Consulting Services"
        description="Get in touch with Ayub Alam for full-stack engineering consulting, high-impact freelance projects, or cross-platform application architecture."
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
          "url": "https://ayub.pages.dev/contact",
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
