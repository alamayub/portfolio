interface IconProps {
  size?: number;
  className?: string;
}

// -------------------------------------------------------------
// AI Developer Tools & Modern Engineering Tooling
// -------------------------------------------------------------

/** Cursor AI - Iconic 3D Isometric AI Code Editor */
export function CursorIcon({ size = 18, className = '' }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <path
        d="M12 2L3 7V17L12 22L21 17V7L12 2Z"
        fill="currentColor"
        fillOpacity="0.15"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinejoin="round"
      />
      <path
        d="M12 22V12"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
      />
      <path
        d="M21 7L12 12L3 7"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="12" cy="12" r="2.2" fill="#06b6d4" />
    </svg>
  );
}

/** Anthropic Claude - Terracotta Sunburst / Star Emblem */
export function ClaudeIcon({ size = 18, className = '' }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <path
        d="M12 2L13.8 8.2L20 10L13.8 11.8L12 18L10.2 11.8L4 10L10.2 8.2L12 2Z"
        fill="#D97706"
      />
      <path
        d="M17.5 16.5L18.4 19.6L21.5 20.5L18.4 21.4L17.5 24.5L16.6 21.4L13.5 20.5L16.6 19.6L17.5 16.5Z"
        fill="#EA580C"
        transform="scale(0.6) translate(6, 6)"
      />
      <circle cx="12" cy="10" r="1.5" fill="#FEF3C7" />
    </svg>
  );
}

/** Google AI Studio & Gemini - Radiant Multimodal Sparkle */
export function GoogleAiStudioIcon({ size = 18, className = '' }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <defs>
        <linearGradient id="aiStudioGrad" x1="2" y1="2" x2="22" y2="22" gradientUnits="userSpaceOnUse">
          <stop stopColor="#38BDF8" />
          <stop offset="0.5" stopColor="#818CF8" />
          <stop offset="1" stopColor="#C084FC" />
        </linearGradient>
      </defs>
      <path
        d="M12 2C12 7.52 7.52 12 2 12C7.52 12 12 16.48 12 22C12 16.48 16.48 12 22 12C16.48 12 12 7.52 12 2Z"
        fill="url(#aiStudioGrad)"
      />
      <circle cx="12" cy="12" r="2.5" fill="#FFFFFF" fillOpacity="0.8" />
    </svg>
  );
}

/** GitHub Copilot - AI Pair Programmer Aviator Emblem */
export function CopilotIcon({ size = 18, className = '' }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <rect x="3" y="6" width="18" height="13" rx="6.5" stroke="currentColor" strokeWidth="1.8" />
      <path d="M7 11C7 9.895 7.895 9 9 9C10.105 9 11 9.895 11 11" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M13 11C13 9.895 13.895 9 15 9C16.105 9 17 9.895 17 11" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M9.5 15.5C10.2 16 11.1 16.2 12 16.2C12.9 16.2 13.8 16 14.5 15.5" stroke="#6366F1" strokeWidth="1.8" strokeLinecap="round" />
      <circle cx="9" cy="11" r="1.2" fill="#6366F1" />
      <circle cx="15" cy="11" r="1.2" fill="#6366F1" />
    </svg>
  );
}

/** Google Antigravity - Deep Autonomous Agent & Spatial Flow */
export function AntigravityIcon({ size = 18, className = '' }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <circle cx="12" cy="12" r="9" stroke="#6366F1" strokeWidth="1.6" strokeDasharray="3 2" />
      <ellipse cx="12" cy="12" rx="10" ry="4" stroke="#06B6D4" strokeWidth="1.5" transform="rotate(-30 12 12)" />
      <circle cx="12" cy="12" r="3.2" fill="#818CF8" />
      <circle cx="12" cy="12" r="1.5" fill="#FFFFFF" />
    </svg>
  );
}

/** Bolt.new - High-Speed Full-Stack In-Browser Generator */
export function BoltIcon({ size = 18, className = '' }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <path
        d="M13 2L4 13.5H11.5L10 22L20 9.5H13L14.5 2H13Z"
        fill="#F59E0B"
        stroke="#D97706"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
    </svg>
  );
}


// -------------------------------------------------------------
// Core Programming Languages
// -------------------------------------------------------------

/** Dart Language */
export function DartIcon({ size = 18, className = '' }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <path d="M4 4H14L20 10V20L10 20L4 14V4Z" fill="#0175C2" fillOpacity="0.15" />
      <path d="M4.5 4.5L14 4.5L20 10.5L12 18.5L4.5 11V4.5Z" fill="#0175C2" />
      <path d="M12 18.5L20 10.5L20 19.5L13.5 19.5L12 18.5Z" fill="#02569B" />
      <path d="M4.5 11L12 18.5L5.5 18.5L4.5 17.5V11Z" fill="#29B6F6" />
    </svg>
  );
}

/** TypeScript */
export function TypeScriptIcon({ size = 18, className = '' }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <rect width="24" height="24" rx="4" fill="#3178C6" />
      <path d="M6 9H12M9 9V17" stroke="white" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M14 15.5C14.5 16.5 15.6 17 16.8 17C18.2 17 19 16.2 19 15.2C19 14.1 18.1 13.6 16.6 13.1C15 12.6 14.2 12.1 14.2 11C14.2 9.9 15.1 9 16.5 9C17.6 9 18.4 9.5 18.9 10.3" stroke="white" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

/** JavaScript (ES6+) */
export function JavaScriptIcon({ size = 18, className = '' }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <rect width="24" height="24" rx="4" fill="#F7DF1E" />
      <path d="M7 13.5V15.8C7 16.6 7.6 17.2 8.4 17.2C9.2 17.2 9.8 16.6 9.8 15.8V11" stroke="#1F2937" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M14 15.5C14.5 16.5 15.6 17 16.8 17C18.2 17 19 16.2 19 15.2C19 14.1 18.1 13.6 16.6 13.1C15 12.6 14.2 12.1 14.2 11C14.2 9.9 15.1 9 16.5 9C17.6 9 18.4 9.5 18.9 10.3" stroke="#1F2937" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

/** Python */
export function PythonIcon({ size = 18, className = '' }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <path
        d="M11.9 2C8.3 2 8.5 3.5 8.5 3.5V5.8H12V6.6H5.2C2.4 6.6 2 9.5 2 9.5C2 12.4 3.7 12.3 3.7 12.3H5.3V10.7C5.3 8.8 6.9 8.7 6.9 8.7H10.3C11.9 8.7 12.2 7.5 12.2 7.5V3.8C12.2 2.2 11.9 2 11.9 2Z"
        fill="#3776AB"
      />
      <circle cx="7" cy="4.5" r="0.8" fill="white" />
      <path
        d="M12.1 22C15.7 22 15.5 20.5 15.5 20.5V18.2H12V17.4H18.8C21.6 17.4 22 14.5 22 14.5C22 11.6 20.3 11.7 20.3 11.7H18.7V13.3C18.7 15.2 17.1 15.3 17.1 15.3H13.7C12.1 15.3 11.8 16.5 11.8 16.5V20.2C11.8 21.8 12.1 22 12.1 22Z"
        fill="#FFD43B"
      />
      <circle cx="17" cy="19.5" r="0.8" fill="#1F2937" />
    </svg>
  );
}


/** SQL & Relational Databases */
export function SqlIcon({ size = 18, className = '' }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <ellipse cx="12" cy="6" rx="8" ry="3" stroke="#38BDF8" strokeWidth="1.7" />
      <path d="M4 6V12C4 13.66 7.58 15 12 15C16.42 15 20 13.66 20 12V6" stroke="#38BDF8" strokeWidth="1.7" />
      <path d="M4 12V18C4 19.66 7.58 21 12 21C16.42 21 20 19.66 20 18V12" stroke="#38BDF8" strokeWidth="1.7" />
    </svg>
  );
}

// -------------------------------------------------------------
// Frameworks, Platforms & Mobile/Desktop
// -------------------------------------------------------------

/** Flutter */
export function FlutterIcon({ size = 18, className = '' }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <path d="M14.5 2L3 13.5L6.5 17L19.5 4H14.5Z" fill="#54C5F8" />
      <path d="M14.5 11L9.5 16L14.5 21H19.5L14.5 16L19.5 11H14.5Z" fill="#02569B" />
      <path d="M12 13.5L9.5 16L12 18.5L14.5 16L12 13.5Z" fill="#0175C2" />
    </svg>
  );
}

/** Tauri */
export function TauriIcon({ size = 18, className = '' }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <circle cx="8" cy="12" r="5" stroke="#24C8DB" strokeWidth="2" />
      <circle cx="16" cy="12" r="5" stroke="#FFC131" strokeWidth="2" />
    </svg>
  );
}

/** React 19 */
export function ReactIcon({ size = 18, className = '' }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <ellipse cx="12" cy="12" rx="9" ry="3.8" stroke="#61DAFB" strokeWidth="1.5" />
      <ellipse cx="12" cy="12" rx="9" ry="3.8" stroke="#61DAFB" strokeWidth="1.5" transform="rotate(60 12 12)" />
      <ellipse cx="12" cy="12" rx="9" ry="3.8" stroke="#61DAFB" strokeWidth="1.5" transform="rotate(120 12 12)" />
      <circle cx="12" cy="12" r="1.8" fill="#61DAFB" />
    </svg>
  );
}

/** Vue.js */
export function VueIcon({ size = 18, className = '' }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <path d="M2 3H6.5L12 12.5L17.5 3H22L12 20.5L2 3Z" fill="#42B883" />
      <path d="M6.5 3H10L12 6.5L14 3H17.5L12 12.5L6.5 3Z" fill="#35495E" />
    </svg>
  );
}

/** Tailwind CSS */
export function TailwindIcon({ size = 18, className = '' }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <path
        d="M6.5 8C7.5 5 10 4 12 5C14 6 14.5 7.5 15.5 8C16.5 8.5 17.5 8 18.5 7C17.5 10 15 11 13 10C11 9 10.5 7.5 9.5 7C8.5 6.5 7.5 7 6.5 8ZM3 15C4 12 6.5 11 8.5 12C10.5 13 11 14.5 12 15C13 15.5 14 15 15 14C14 17 11.5 18 9.5 17C7.5 16 7 14.5 6 14C5 13.5 4 14 3 15Z"
        fill="#38BDF8"
      />
    </svg>
  );
}

/** Node.js */
export function NodeIcon({ size = 18, className = '' }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <path
        d="M12 2L20.5 7V17L12 22L3.5 17V7L12 2Z"
        fill="#339933"
        fillOpacity="0.2"
        stroke="#5FA04E"
        strokeWidth="1.6"
      />
      <path d="M12 7V17M12 12L17 9M12 12L7 9" stroke="#5FA04E" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}

/** PostgreSQL */
export function PostgreSqlIcon({ size = 18, className = '' }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <path
        d="M12 3C8 3 5 5.5 5 8.5C5 11 7 12.8 9.5 13.5V17L12 19V14C14.5 14 17 12.5 17 9.5C17 6 14.5 3 12 3Z"
        fill="#336791"
        fillOpacity="0.2"
        stroke="#4169E1"
        strokeWidth="1.6"
      />
      <circle cx="9.5" cy="8.5" r="1.2" fill="#4169E1" />
    </svg>
  );
}

/** Docker */
export function DockerIcon({ size = 18, className = '' }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <rect x="3" y="10" width="3" height="3" rx="0.5" fill="#2496ED" />
      <rect x="7" y="10" width="3" height="3" rx="0.5" fill="#2496ED" />
      <rect x="11" y="10" width="3" height="3" rx="0.5" fill="#2496ED" />
      <rect x="7" y="6" width="3" height="3" rx="0.5" fill="#2496ED" />
      <rect x="11" y="6" width="3" height="3" rx="0.5" fill="#2496ED" />
      <path
        d="M2 13C2 13 3 17 8 17C13 17 17 15 20 13C21.5 12 22 10.5 22 10.5C21 10.5 19.5 11 18.5 11C18.5 9 17 8 17 8"
        stroke="#2496ED"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
    </svg>
  );
}

/** Firebase */
export function FirebaseIcon({ size = 18, className = '' }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <path d="M4.5 17.5L8.5 3L11.5 9L4.5 17.5Z" fill="#FFA000" />
      <path d="M4.5 17.5L14 3L16 7L4.5 17.5Z" fill="#F57C00" opacity="0.8" />
      <path d="M4.5 17.5L12 21.5L19.5 17.5L16 7L4.5 17.5Z" fill="#FFCA28" />
    </svg>
  );
}

/** SQLite / Local-First Database */
export function SqliteIcon({ size = 18, className = '' }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <path d="M4 6C4 4 8 2.5 12 2.5C16 2.5 20 4 20 6V18C20 20 16 21.5 12 21.5C8 21.5 4 20 4 18V6Z" stroke="#0284C7" strokeWidth="1.6" fill="#0284C7" fillOpacity="0.14" />
      <path d="M4 11C7 12.5 17 12.5 20 11M4 16C7 17.5 17 17.5 20 16" stroke="#0284C7" strokeWidth="1.5" />
    </svg>
  );
}

/** Redis */
export function RedisIcon({ size = 18, className = '' }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <path d="M12 3L20 7L12 11L4 7L12 3Z" fill="#DC382D" />
      <path d="M4 11L12 15L20 11V14L12 18L4 14V11Z" fill="#B91C1C" />
      <path d="M4 16L12 20L20 16V17.5L12 21.5L4 17.5V16Z" fill="#991B1B" />
    </svg>
  );
}

/** AWS & Cloud Infrastructure */
export function AwsIcon({ size = 18, className = '' }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <path d="M6 8L7.5 13H8.8L10.3 8M12.5 13V8H14M16 13L17.5 8H18.8L20.3 13" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M5 16C9 19 15 19 19 16" stroke="#FF9900" strokeWidth="2" strokeLinecap="round" />
      <path d="M17.5 15.5L19.2 16.2L18.8 17.8" stroke="#FF9900" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

// -------------------------------------------------------------
// Additional Authentic Brand SVGs (Web, Backend, Testing & Cloud)
// -------------------------------------------------------------

/** HTML5 Shield */
export function Html5Icon({ size = 18, className = '' }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
      <path d="M4 3L5.4 18.6L12 21L18.6 18.6L20 3H4Z" fill="#E34F26" />
      <path d="M12 4.3V19.6L17.3 17.7L18.5 4.3H12Z" fill="#EF652A" />
      <path d="M12 8.2H8.4L8.6 10.6H12V12.9H6.5L5.9 6H12V8.2ZM12 15.4L9.3 14.7L9.1 12.9H6.8L7.1 16.5L12 17.9V15.4Z" fill="#EBEBEB" />
      <path d="M12 8.2H15.6L15.8 6H12V8.2ZM12 12.9H14.9L14.6 14.7L12 15.4V17.9L16.9 16.5L17.4 10.6H12V12.9Z" fill="#FFFFFF" />
    </svg>
  );
}

/** CSS3 Shield */
export function Css3Icon({ size = 18, className = '' }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
      <path d="M4 3L5.4 18.6L12 21L18.6 18.6L20 3H4Z" fill="#1572B6" />
      <path d="M12 4.3V19.6L17.3 17.7L18.5 4.3H12Z" fill="#33A9DC" />
      <path d="M12 8.2H6.4L6.6 10.6H12V8.2ZM12 12.8H7.1L7.3 15.2L12 16.5V14.2L9.4 13.5L9.3 12.8H12Z" fill="#EBEBEB" />
      <path d="M12 8.2H17.6L16.8 16.5L12 17.9V15.4L14.7 14.7L15 10.6H12V8.2Z" fill="#FFFFFF" />
    </svg>
  );
}

/** PHP Oval Badge */
export function PhpIcon({ size = 18, className = '' }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
      <ellipse cx="12" cy="12" rx="11" ry="6.5" fill="#777BB4" />
      <ellipse cx="12" cy="12" rx="9.8" ry="5.4" stroke="#C7D2FE" strokeOpacity="0.45" strokeWidth="0.7" />
      <path
        d="M5.7 14.4L6.7 9.6H8.9C9.8 9.6 10.2 10.1 10.1 11C9.9 12 9.2 12.5 8.2 12.5H7.1L6.7 14.4H5.7ZM7.3 11.6H8.1C8.6 11.6 8.9 11.4 9 10.9C9.1 10.5 8.9 10.4 8.4 10.4H7.6L7.3 11.6Z"
        fill="#FFFFFF"
      />
      <path
        d="M10.4 13.4L11.4 8.4H12.4L12.1 9.9H13.2C14 9.9 14.4 10.3 14.2 11.2L13.7 13.4H12.7L13.1 11.4C13.2 10.9 13.1 10.7 12.6 10.7H11.9L11.4 13.4H10.4Z"
        fill="#FFFFFF"
      />
      <path
        d="M14.2 14.4L15.2 9.6H17.4C18.3 9.6 18.7 10.1 18.6 11C18.4 12 17.7 12.5 16.7 12.5H15.6L15.2 14.4H14.2ZM15.8 11.6H16.6C17.1 11.6 17.4 11.4 17.5 10.9C17.6 10.5 17.4 10.4 16.9 10.4H16.1L15.8 11.6Z"
        fill="#FFFFFF"
      />
    </svg>
  );
}

/** Express.js Monogram */
export function ExpressIcon({ size = 18, className = '' }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
      <path
        d="M3.5 12H10.5C10.5 9.5 9 7.6 7 7.6C4.9 7.6 3.5 9.6 3.5 12C3.5 14.5 5 16.4 7.3 16.4C8.6 16.4 9.6 15.9 10.2 15"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M13.2 8.2L19.8 16.2M19.8 8.2L13.2 16.2"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinecap="round"
      />
    </svg>
  );
}

/** MongoDB Leaf */
export function MongoDbIcon({ size = 18, className = '' }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
      <path d="M12 2.2C12 2.2 6.8 6.8 6.8 12.6C6.8 16.5 9.1 19 11.4 20.1V21.8H12.6V20.1C14.9 19 17.2 16.5 17.2 12.6C17.2 6.8 12 2.2 12 2.2Z" fill="#47A248" />
      <path d="M12 2.2V20.1C14.6 19 17.2 16.5 17.2 12.6C17.2 6.8 12 2.2 12 2.2Z" fill="#3F9142" />
      <path d="M12 6.5V20" stroke="#E8F5E9" strokeWidth="1" strokeLinecap="round" strokeOpacity="0.85" />
    </svg>
  );
}

/** Socket.IO Bidirectional Bolt Emblem */
export function SocketIoIcon({ size = 18, className = '' }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
      <circle cx="12" cy="12" r="9.5" stroke="currentColor" strokeWidth="2.1" />
      <path d="M9.6 11.8L14.4 6.2L12.6 11.8H9.6Z" fill="currentColor" />
      <path d="M14.4 12.2L9.6 17.8L11.4 12.2H14.4Z" fill="#06B6D4" />
    </svg>
  );
}

/** REST APIs Endpoint Nodes */
export function RestApiIcon({ size = 18, className = '' }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
      <path d="M7.5 6.5C6.4 6.5 5.8 7.2 5.8 8.3V10.1C5.8 11.1 5.1 11.8 4 12C5.1 12.2 5.8 12.9 5.8 13.9V15.7C5.8 16.8 6.4 17.5 7.5 17.5" stroke="#6366F1" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M16.5 6.5C17.6 6.5 18.2 7.2 18.2 8.3V10.1C18.2 11.1 18.9 11.8 20 12C18.9 12.2 18.2 12.9 18.2 13.9V15.7C18.2 16.8 17.6 17.5 16.5 17.5" stroke="#6366F1" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="9.6" cy="12" r="1.4" fill="#38BDF8" />
      <circle cx="14.4" cy="12" r="1.4" fill="#6366F1" />
      <path d="M11 12H13" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

/** Vite Lightning Triangle */
export function ViteIcon({ size = 18, className = '' }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
      <defs>
        <linearGradient id="viteConeGrad" x1="2" y1="3" x2="22" y2="21" gradientUnits="userSpaceOnUse">
          <stop stopColor="#41D1FF" />
          <stop offset="1" stopColor="#BD34FE" />
        </linearGradient>
      </defs>
      <path d="M21.4 4.8L12.6 20.6C12.3 21.1 11.7 21.1 11.4 20.6L2.6 4.8C2.3 4.3 2.7 3.7 3.3 3.8L12 5.4L20.7 3.8C21.3 3.7 21.7 4.3 21.4 4.8Z" fill="url(#viteConeGrad)" />
      <path d="M15.8 3.2L9.8 4.4C9.5 4.5 9.3 4.7 9.3 5L8.9 10.6C8.9 10.9 9.2 11.2 9.5 11.1L11.2 10.7C11.5 10.6 11.8 10.9 11.7 11.2L11.2 13.7C11.1 14 11.4 14.3 11.7 14.2L12.8 13.8C13.1 13.7 13.4 14 13.3 14.3L12.5 18.2C12.5 18.5 12.9 18.6 13 18.4L17.4 9.7C17.5 9.4 17.3 9.1 16.9 9.2L14.8 9.6C14.5 9.7 14.2 9.4 14.3 9.1L16.3 3.8C16.4 3.4 16.1 3.1 15.8 3.2Z" fill="#FFD62E" />
    </svg>
  );
}

/** Redux Orbit Emblem */
export function ReduxIcon({ size = 18, className = '' }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
      <circle cx="12" cy="12" r="2" fill="#764ABC" />
      <path d="M15.7 17.2C14.1 18 11.7 18.2 9.4 17.4C6.4 16.3 4.7 13.8 5.4 11.4" stroke="#764ABC" strokeWidth="1.6" strokeLinecap="round" />
      <path d="M10.4 5.5C12.8 4.9 15.6 5.9 17.2 8.2C18.9 10.6 18.8 13.5 17 15.5" stroke="#764ABC" strokeWidth="1.6" strokeLinecap="round" />
      <path d="M15.5 11.4C14.6 13.9 12.4 15.6 9.8 15.6C7.5 15.6 5.6 14.3 4.8 12.4" stroke="#764ABC" strokeWidth="1.6" strokeLinecap="round" strokeOpacity="0.85" />
      <circle cx="15.8" cy="17.1" r="1.6" fill="#764ABC" />
      <circle cx="8.9" cy="5.8" r="1.6" fill="#764ABC" />
      <circle cx="15.5" cy="10.2" r="1.6" fill="#764ABC" />
    </svg>
  );
}

/** Framer Motion Geometric Mark */
export function FramerMotionIcon({ size = 18, className = '' }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
      <path d="M4.5 5H19.5L14.5 10.5H4.5V5Z" fill="#0055FF" />
      <path d="M4.5 10.5H12L17 16H4.5V10.5Z" fill="#A855F7" />
      <path d="M4.5 16H12V21L4.5 16Z" fill="#E11D48" />
    </svg>
  );
}

/** Jest Testing Emblem */
export function JestIcon({ size = 18, className = '' }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
      <circle cx="6" cy="7.5" r="2.2" fill="#99425B" />
      <circle cx="18" cy="7.5" r="2.2" fill="#99425B" />
      <circle cx="12" cy="5.5" r="2.2" fill="#C21325" />
      <path d="M5.5 10.5C6.8 16.5 9.2 19.5 12 19.5C14.8 19.5 17.2 16.5 18.5 10.5L15 12.2L12 8.5L9 12.2L5.5 10.5Z" fill="#99425B" />
      <circle cx="9.6" cy="14.2" r="1" fill="#FDE68A" />
      <circle cx="14.4" cy="14.2" r="1" fill="#FDE68A" />
    </svg>
  );
}

/** GitHub Actions CI/CD Play Rings */
export function GitHubActionsIcon({ size = 18, className = '' }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
      <circle cx="8" cy="8" r="4.5" stroke="#2088FF" strokeWidth="1.9" />
      <path d="M6.9 6.3L9.8 8L6.9 9.7V6.3Z" fill="#2088FF" />
      <circle cx="16.5" cy="15.5" r="4" stroke="#79B8FF" strokeWidth="1.8" />
      <path d="M12.2 10.3L14.1 12.2" stroke="#2088FF" strokeWidth="1.8" strokeLinecap="round" />
      <circle cx="16.5" cy="15.5" r="1.4" fill="#2088FF" />
    </svg>
  );
}

/** Cloudflare Cloud */
export function CloudflareIcon({ size = 18, className = '' }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
      <path d="M16.9 16.5H6.2C4.4 16.5 3 15.1 3 13.4C3 11.9 4 10.6 5.4 10.3C5.8 7.9 7.9 6 10.4 6C12.8 6 14.8 7.7 15.3 10C15.6 9.9 15.9 9.9 16.2 9.9C17.8 9.9 19.2 11.2 19.2 12.9C19.2 14.9 18.2 16.5 16.9 16.5Z" fill="#F38020" />
      <path d="M18.6 16.5H16.2C17.6 16.5 18.6 14.9 18.6 13.2C18.6 11.8 17.8 10.6 16.7 10.2C17.2 9.9 17.8 9.7 18.4 9.7C20.2 9.7 21.6 11.2 21.6 13C21.6 14.9 20.3 16.5 18.6 16.5Z" fill="#FAAE40" />
    </svg>
  );
}

/** Fastlane Automation Wing */
export function FastlaneIcon({ size = 18, className = '' }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
      <path d="M4 16.5L13.5 5H20L10.5 16.5H4Z" fill="#06B6D4" />
      <path d="M7.5 19.5L14 11.5H19L12.5 19.5H7.5Z" fill="#0284C7" fillOpacity="0.85" />
    </svg>
  );
}

/** Riverpod Wave Chevron */
export function RiverpodIcon({ size = 18, className = '' }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
      <path d="M5 14.5C7 10.5 9.5 10.5 12 13C14.5 15.5 17 15.5 19 11.5" stroke="#0EA5E9" strokeWidth="2.2" strokeLinecap="round" />
      <path d="M5 10C7 6 9.5 6 12 8.5C14.5 11 17 11 19 7" stroke="#6366F1" strokeWidth="2.2" strokeLinecap="round" />
    </svg>
  );
}

/** DigitalOcean Mark */
export function DigitalOceanIcon({ size = 18, className = '' }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
      <path d="M12 4C16.4 4 20 7.6 20 12C20 16.4 16.4 20 12 20V16.8C14.6 16.8 16.8 14.6 16.8 12C16.8 9.4 14.6 7.2 12 7.2C9.4 7.2 7.2 9.4 7.2 12H4C4 7.6 7.6 4 12 4Z" fill="#0080FF" />
      <rect x="8.6" y="13.6" width="3.4" height="3.4" fill="#0080FF" />
      <rect x="6" y="16.2" width="2.6" height="2.6" fill="#0080FF" />
    </svg>
  );
}

/** Render Cloud Mark */
export function RenderIcon({ size = 18, className = '' }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
      <path d="M5 5H13.5C16.5 5 19 7.5 19 10.5C19 13.5 16.5 16 13.5 16H11V19.5H5V5Z" fill="currentColor" />
      <circle cx="13.5" cy="10.5" r="2.2" fill="#46E3B7" />
    </svg>
  );
}

/** X (formerly Twitter) Brand Logo */
export function XIcon({ size = 16, className = '' }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg" className={className}>
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );
}

