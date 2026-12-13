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
      <path d="M4 6C4 4 8 2.5 12 2.5C16 2.5 20 4 20 6V18C20 20 16 21.5 12 21.5C8 21.5 4 20 4 18V6Z" stroke="#003B57" strokeWidth="1.6" fill="#003B57" fillOpacity="0.15" />
      <path d="M4 11C7 12.5 17 12.5 20 11M4 16C7 17.5 17 17.5 20 16" stroke="#003B57" strokeWidth="1.5" />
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
