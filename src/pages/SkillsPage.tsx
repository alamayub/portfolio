import { TechStack } from '../components/TechStack';
import { SEO } from '../components/SEO';

export function SkillsPage() {
  return (
    <div className="py-8">
      <SEO 
        title="Technical Arsenal & Skills"
        description="Explore Ayub Alam's technical skills across AI developer tools (Cursor, Claude, Google AI Studio, Copilot, Antigravity), Flutter, React 19, Tauri, Node.js, WebSockets, and distributed systems."
        keywords={[
          "AI Developer Tools",
          "Cursor AI IDE",
          "Claude 3.7",
          "Google AI Studio",
          "GitHub Copilot",
          "Antigravity Agent",
          "Bolt.new",
          "Flutter Developer Skills",
          "React 19 Engineer",
          "Tauri Architecture",
          "Node.js Backend",
          "WebSockets",
          "SQLite Drift"
        ]}
        structuredData={{
          "@context": "https://schema.org",
          "@type": "ItemList",
          "name": "Ayub Alam - Technical Stack & Engineering Competencies",
          "itemListElement": [
            { "@type": "ListItem", "position": 1, "name": "AI Developer Tools (Cursor AI, Claude 3.7, Google AI Studio, GitHub Copilot, Antigravity, Bolt.new)" },
            { "@type": "ListItem", "position": 2, "name": "Languages (Dart, TypeScript, JavaScript, Python, SQL)" },
            { "@type": "ListItem", "position": 3, "name": "Mobile & Desktop (Flutter, Tauri 2.0, Riverpod, BLoC, SQLite / Drift)" },
            { "@type": "ListItem", "position": 4, "name": "Frontend (React 19, Vue.js, Tailwind CSS, Vite, Redux Toolkit)" },
            { "@type": "ListItem", "position": 5, "name": "Backend & Real-Time (Node.js, Express, WebSockets, Redis)" },
            { "@type": "ListItem", "position": 6, "name": "Databases & Cloud (PostgreSQL, SQLite, Firestore, Docker, AWS, GCP)" },
            { "@type": "ListItem", "position": 7, "name": "DevOps & CI/CD (GitHub Actions, Fastlane, Cloudflare Pages, Docker)" }
          ]
        }}
      />
      <TechStack />
    </div>
  );
}
