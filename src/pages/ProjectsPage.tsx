import { Projects } from '../components/Projects';
import { SEO } from '../components/SEO';

export function ProjectsPage() {
  return (
    <div className="py-8">
      <SEO 
        title="Featured Projects & Software Architecture"
        description="Explore production case studies by Ayub Alam, including Pradeshik Khabar, PSC Nepal, Nepal MCQ, StockForge POS, Ulipsu EdTech, Toeato, and real-time distributed platforms."
        keywords={[
          "Pradeshik Khabar",
          "PSC Nepal",
          "Nepal MCQ",
          "StockForge POS",
          "Tauri Desktop App",
          "Ulipsu Learning App",
          "Flutter Case Studies",
          "React 19 Projects",
          "Distributed Systems Portfolio"
        ]}
        structuredData={{
          "@context": "https://schema.org",
          "@type": "ItemList",
          "name": "Featured Software Engineering Projects by Ayub Alam",
          "itemListElement": [
            {
              "@type": "SoftwareApplication",
              "position": 1,
              "name": "Pradeshik Khabar",
              "operatingSystem": "Web (Modern Browsers)",
              "applicationCategory": "NewsApplication",
              "url": "https://pradeshikkhabar.com/",
              "description": "Full-stack digital news platform and editorial CMS built with React, TypeScript, Node.js, Express, Cloudflare D1, and Cloudflare R2."
            },
            {
              "@type": "SoftwareApplication",
              "position": 2,
              "name": "PSC Nepal",
              "operatingSystem": "Web (Modern Browsers)",
              "applicationCategory": "EducationalApplication",
              "url": "https://pscnepal.pages.dev/",
              "description": "Public Service Commission exam preparation platform with timed OMR bubble sheet simulator and interactive acts flipbook."
            },
            {
              "@type": "SoftwareApplication",
              "position": 3,
              "name": "Nepal MCQ",
              "operatingSystem": "Web (Modern Browsers)",
              "applicationCategory": "EducationalApplication",
              "url": "https://nepalmcq.pages.dev/",
              "description": "NEB Grade 11 & 12 exam preparation platform with KaTeX formula compilation, timed CBT exams, and national leaderboards."
            },
            {
              "@type": "SoftwareApplication",
              "position": 4,
              "name": "StockForge",
              "operatingSystem": "Linux, macOS, Windows",
              "applicationCategory": "BusinessApplication",
              "url": "https://stockforge.pages.dev/",
              "description": "100% offline-first desktop POS & inventory management system built with Tauri, React, and embedded SQLite with ACID transactions."
            },
            {
              "@type": "SoftwareApplication",
              "position": 5,
              "name": "Ulipsu Learning App",
              "operatingSystem": "Android, iOS",
              "applicationCategory": "EducationalApplication",
              "url": "https://ulipsu.com/",
              "description": "Gamified K-12 EdTech platform scaled to 10,000+ active students with offline video caching and live multiplayer quizzes."
            }
          ]
        }}
      />
      <Projects />
    </div>
  );
}
