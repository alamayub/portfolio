import { Education } from '../components/Education';
import { SEO } from '../components/SEO';

export function EducationPage() {
  return (
    <div className="py-8">
      <SEO 
        title="Education, Degrees & Certifications"
        description="Academic foundation in Computer Science & Engineering (B.Tech Honors from LPU), Google Cloud certification, and generative AI specializations."
        keywords={[
          "Ayub Alam Education",
          "Lovely Professional University",
          "B.Tech Computer Science",
          "Google Cloud Certified",
          "Flutter Certification",
          "Generative AI Specialization"
        ]}
        structuredData={{
          "@context": "https://schema.org",
          "@type": "EducationalOccupationalCredential",
          "name": "Bachelor of Technology in Computer Science & Engineering",
          "credentialCategory": "degree",
          "recognizedBy": {
            "@type": "EducationalOrganization",
            "name": "Lovely Professional University"
          },
          "about": [
            "Data Structures & Algorithms",
            "Distributed Systems",
            "DBMS",
            "Computer Networks",
            "Operating Systems & Concurrency"
          ]
        }}
      />
      <Education />
    </div>
  );
}
