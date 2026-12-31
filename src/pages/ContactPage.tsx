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
          "@context": "https://schema.org",
          "@type": "ContactPage",
          "name": "Contact Ayub Alam - Software Engineering & IT Consulting",
          "url": "https://ayubalam.com.np/contact",
          "mainEntity": {
            "@type": "Person",
            "@id": "https://ayubalam.com.np/#person",
            "name": "Ayub Alam",
            "email": "mailto:alamayub85@gmail.com",
            "telephone": "+91-7483334286",
            "contactPoint": {
              "@type": "ContactPoint",
              "contactType": "engineering consulting",
              "email": "alamayub85@gmail.com",
              "telephone": "+91-7483334286",
              "availableLanguage": ["English", "Hindi", "Nepali"],
              "areaServed": ["NP", "IN"]
            }
          }
        }}
      />
      <Contact />
      <RoadmapSocial />
    </div>
  );
}
