import type { StatIconKey, TechIconKey } from '../data/portfolioData';

export function Stat3DIcon({ kind }: { kind: StatIconKey }) {
  switch (kind) {
    case 'projects':
      return (
        <svg
          viewBox="0 0 48 48"
          fill="none"
          aria-hidden="true"
          className="h-11 w-11"
        >
          <defs>
            <linearGradient id="stat-proj-a" x1="8" y1="6" x2="40" y2="42" gradientUnits="userSpaceOnUse">
              <stop stopColor="#A78BFA" />
              <stop offset="1" stopColor="#3B82F6" />
            </linearGradient>
            <linearGradient id="stat-proj-b" x1="24" y1="22" x2="40" y2="42" gradientUnits="userSpaceOnUse">
              <stop stopColor="#8B5CF6" stopOpacity="0.45" />
              <stop offset="1" stopColor="#1D4ED8" stopOpacity="0.2" />
            </linearGradient>
          </defs>
          {/* 3D Isometric Cube */}
          <path d="M24 7L40 16V32L24 41L8 32V16L24 7Z" fill="url(#stat-proj-b)" stroke="url(#stat-proj-a)" strokeWidth="1.75" strokeLinejoin="round" />
          <path d="M8 16L24 25L40 16" stroke="url(#stat-proj-a)" strokeWidth="1.75" strokeLinejoin="round" />
          <path d="M24 25V41" stroke="url(#stat-proj-a)" strokeWidth="1.75" strokeLinecap="round" />
          <path d="M24 7L32 11.5L16 20.5" stroke="#F8FAFC" strokeOpacity="0.35" strokeWidth="1.2" strokeLinecap="round" />
        </svg>
      );
    case 'skills':
      return (
        <svg
          viewBox="0 0 48 48"
          fill="none"
          aria-hidden="true"
          className="h-11 w-11"
        >
          <defs>
            <linearGradient id="stat-skill-a" x1="6" y1="8" x2="42" y2="40" gradientUnits="userSpaceOnUse">
              <stop stopColor="#8B5CF6" />
              <stop offset="1" stopColor="#60A5FA" />
            </linearGradient>
          </defs>
          {/* Stacked 3D Layer Planes */}
          <path d="M24 9L40 17L24 25L8 17L24 9Z" fill="#8B5CF6" fillOpacity="0.25" stroke="url(#stat-skill-a)" strokeWidth="1.75" strokeLinejoin="round" />
          <path d="M8 24L24 32L40 24" stroke="url(#stat-skill-a)" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M8 31L24 39L40 31" stroke="#3B82F6" strokeOpacity="0.75" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'services':
      return (
        <svg
          viewBox="0 0 48 48"
          fill="none"
          aria-hidden="true"
          className="h-11 w-11"
        >
          <defs>
            <linearGradient id="stat-serv-a" x1="8" y1="8" x2="40" y2="40" gradientUnits="userSpaceOnUse">
              <stop stopColor="#C4B5FD" />
              <stop offset="1" stopColor="#3B82F6" />
            </linearGradient>
          </defs>
          {/* 3D Orbital Prism */}
          <ellipse cx="24" cy="24" rx="16" ry="7" transform="rotate(-24 24 24)" stroke="url(#stat-serv-a)" strokeWidth="1.6" />
          <ellipse cx="24" cy="24" rx="16" ry="7" transform="rotate(24 24 24)" stroke="#3B82F6" strokeOpacity="0.7" strokeWidth="1.6" />
          <circle cx="24" cy="24" r="6" fill="#8B5CF6" fillOpacity="0.32" stroke="#F8FAFC" strokeOpacity="0.7" strokeWidth="1.5" />
        </svg>
      );
    case 'experience':
      return (
        <svg
          viewBox="0 0 48 48"
          fill="none"
          aria-hidden="true"
          className="h-11 w-11"
        >
          <defs>
            <linearGradient id="stat-exp-a" x1="10" y1="8" x2="38" y2="40" gradientUnits="userSpaceOnUse">
              <stop stopColor="#A78BFA" />
              <stop offset="1" stopColor="#3B82F6" />
            </linearGradient>
          </defs>
          {/* Architectural Ascending Facets */}
          <rect x="9" y="26" width="8" height="13" rx="2" fill="#8B5CF6" fillOpacity="0.22" stroke="url(#stat-exp-a)" strokeWidth="1.6" />
          <rect x="20" y="18" width="8" height="21" rx="2" fill="#6366F1" fillOpacity="0.28" stroke="url(#stat-exp-a)" strokeWidth="1.6" />
          <rect x="31" y="10" width="8" height="29" rx="2" fill="#3B82F6" fillOpacity="0.3" stroke="url(#stat-exp-a)" strokeWidth="1.6" />
        </svg>
      );
  }
}

export function TechLogoIcon({ icon }: { icon: TechIconKey }) {
  switch (icon) {
    case 'react':
      return (
        <svg viewBox="0 0 32 32" fill="none" aria-hidden="true" className="h-7 w-7">
          <circle cx="16" cy="16" r="2.6" fill="#60A5FA" />
          <ellipse cx="16" cy="16" rx="12" ry="4.8" stroke="#60A5FA" strokeWidth="1.6" />
          <ellipse cx="16" cy="16" rx="12" ry="4.8" transform="rotate(60 16 16)" stroke="#A78BFA" strokeWidth="1.6" />
          <ellipse cx="16" cy="16" rx="12" ry="4.8" transform="rotate(120 16 16)" stroke="#3B82F6" strokeWidth="1.6" />
        </svg>
      );
    case 'typescript':
      return (
        <svg viewBox="0 0 32 32" fill="none" aria-hidden="true" className="h-7 w-7">
          <rect x="4" y="4" width="24" height="24" rx="5" fill="#3B82F6" fillOpacity="0.22" stroke="#60A5FA" strokeWidth="1.6" />
          <path d="M9.5 14H15.5M12.5 14V22.5" stroke="#F8FAFC" strokeWidth="1.8" strokeLinecap="round" />
          <path d="M22.5 15.2C21.8 14.3 20.6 14 19.6 14.2C18.3 14.5 17.7 15.8 18.5 16.9C19.3 17.9 22 18.1 22.6 19.6C23.1 21 22 22.5 20.2 22.5C19 22.5 18 22 17.4 21.2" stroke="#93C5FD" strokeWidth="1.7" strokeLinecap="round" />
        </svg>
      );
    case 'nextjs':
      return (
        <svg viewBox="0 0 32 32" fill="none" aria-hidden="true" className="h-7 w-7">
          <circle cx="16" cy="16" r="11.5" fill="#11111B" stroke="#F8FAFC" strokeOpacity="0.7" strokeWidth="1.6" />
          <path d="M11.5 21V11L22.5 24" stroke="#F8FAFC" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M20.5 11V16.5" stroke="#A78BFA" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );
    case 'tailwind':
      return (
        <svg viewBox="0 0 32 32" fill="none" aria-hidden="true" className="h-7 w-7">
          <path d="M9.5 13.5C10.5 9.8 13.2 8.5 16.2 9.2C18.2 9.7 19.3 11.4 20.8 12.2C22.4 13 24.2 12.7 25.5 11.2C24.5 14.9 21.8 16.2 18.8 15.5C16.8 15 15.7 13.3 14.2 12.5C12.6 11.7 10.8 12 9.5 13.5Z" fill="#38BDF8" fillOpacity="0.3" stroke="#38BDF8" strokeWidth="1.5" strokeLinejoin="round" />
          <path d="M6.5 20.5C7.5 16.8 10.2 15.5 13.2 16.2C15.2 16.7 16.3 18.4 17.8 19.2C19.4 20 21.2 19.7 22.5 18.2C21.5 21.9 18.8 23.2 15.8 22.5C13.8 22 12.7 20.3 11.2 19.5C9.6 18.7 7.8 19 6.5 20.5Z" fill="#8B5CF6" fillOpacity="0.3" stroke="#A78BFA" strokeWidth="1.5" strokeLinejoin="round" />
        </svg>
      );
    case 'javascript':
      return (
        <svg viewBox="0 0 32 32" fill="none" aria-hidden="true" className="h-7 w-7">
          <rect x="4" y="4" width="24" height="24" rx="5" fill="#FACC15" fillOpacity="0.16" stroke="#FDE047" strokeOpacity="0.8" strokeWidth="1.6" />
          <path d="M13.5 13.5V19.8C13.5 21.3 12.5 22.2 11.2 22.2C10.3 22.2 9.7 21.8 9.2 21.2" stroke="#FEF08A" strokeWidth="1.8" strokeLinecap="round" />
          <path d="M22.2 14.8C21.6 13.9 20.4 13.6 19.4 13.8C18.1 14.1 17.5 15.4 18.3 16.5C19.1 17.5 21.8 17.7 22.4 19.2C22.9 20.6 21.8 22.1 20 22.1C18.8 22.1 17.8 21.6 17.2 20.8" stroke="#FEF08A" strokeWidth="1.7" strokeLinecap="round" />
        </svg>
      );
    case 'htmlcss':
      return (
        <svg viewBox="0 0 32 32" fill="none" aria-hidden="true" className="h-7 w-7">
          <path d="M6 6H26L24.2 23.5L16 26L7.8 23.5L6 6Z" fill="#8B5CF6" fillOpacity="0.2" stroke="#A78BFA" strokeWidth="1.6" strokeLinejoin="round" />
          <path d="M11 11.5H21L20.5 16H12L12.4 19.5L16 20.6L19.6 19.5L19.8 17.5" stroke="#F8FAFC" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'nodejs':
      return (
        <svg viewBox="0 0 32 32" fill="none" aria-hidden="true" className="h-7 w-7">
          <path d="M16 4.5L26 10.2V21.8L16 27.5L6 21.8V10.2L16 4.5Z" fill="#22C55E" fillOpacity="0.16" stroke="#4ADE80" strokeOpacity="0.85" strokeWidth="1.6" strokeLinejoin="round" />
          <path d="M12.5 19.5V12.5L19.5 19.5V12.5" stroke="#BBF7D0" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'express':
      return (
        <svg viewBox="0 0 32 32" fill="none" aria-hidden="true" className="h-7 w-7">
          <rect x="4" y="6" width="24" height="20" rx="5" fill="#1E1E2E" stroke="#94A3B8" strokeOpacity="0.7" strokeWidth="1.5" />
          <path d="M9 12.5H14.5M9 16H13.5M9 19.5H14.5" stroke="#F8FAFC" strokeWidth="1.6" strokeLinecap="round" />
          <path d="M17.5 13L23 19M23 13L17.5 19" stroke="#60A5FA" strokeWidth="1.7" strokeLinecap="round" />
        </svg>
      );
    case 'restapi':
      return (
        <svg viewBox="0 0 32 32" fill="none" aria-hidden="true" className="h-7 w-7">
          <circle cx="8" cy="16" r="3" fill="#8B5CF6" fillOpacity="0.35" stroke="#A78BFA" strokeWidth="1.6" />
          <circle cx="24" cy="9" r="3" fill="#3B82F6" fillOpacity="0.35" stroke="#60A5FA" strokeWidth="1.6" />
          <circle cx="24" cy="23" r="3" fill="#3B82F6" fillOpacity="0.35" stroke="#60A5FA" strokeWidth="1.6" />
          <path d="M10.8 14.8L21.2 10.2M10.8 17.2L21.2 21.8" stroke="#E2E8F0" strokeOpacity="0.75" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );
    case 'auth':
      return (
        <svg viewBox="0 0 32 32" fill="none" aria-hidden="true" className="h-7 w-7">
          <path d="M16 4.5L25 8.2V15.5C25 21.2 21.2 25.6 16 27.5C10.8 25.6 7 21.2 7 15.5V8.2L16 4.5Z" fill="#8B5CF6" fillOpacity="0.2" stroke="#A78BFA" strokeWidth="1.6" strokeLinejoin="round" />
          <rect x="12.5" y="14.5" width="7" height="5.5" rx="1.4" stroke="#F8FAFC" strokeWidth="1.5" />
          <path d="M14 14.5V12.8C14 11.7 14.9 10.8 16 10.8C17.1 10.8 18 11.7 18 12.8V14.5" stroke="#60A5FA" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );
    case 'python':
      return (
        <svg viewBox="0 0 32 32" fill="none" aria-hidden="true" className="h-7 w-7">
          <path d="M15.8 5.5C12.2 5.5 11.5 7.2 11.5 9.2V11.5H16.5V12.8H9.5C7.2 12.8 5.8 14.5 5.8 17.2C5.8 19.9 7.2 21.5 9.5 21.5H11.5V18.8C11.5 16.5 13.2 15 15.8 15H20.2C21.8 15 22.8 14 22.8 12.2V9.2C22.8 7.2 21.2 5.5 15.8 5.5Z" fill="#3B82F6" fillOpacity="0.25" stroke="#60A5FA" strokeWidth="1.5" strokeLinejoin="round" />
          <path d="M16.2 26.5C19.8 26.5 20.5 24.8 20.5 22.8V20.5H15.5V19.2H22.5C24.8 19.2 26.2 17.5 26.2 14.8C26.2 12.1 24.8 10.5 22.5 10.5H20.5V13.2C20.5 15.5 18.8 17 16.2 17H11.8C10.2 17 9.2 18 9.2 19.8V22.8C9.2 24.8 10.8 26.5 16.2 26.5Z" fill="#8B5CF6" fillOpacity="0.22" stroke="#A78BFA" strokeWidth="1.5" strokeLinejoin="round" />
        </svg>
      );
    case 'postgresql':
      return (
        <svg viewBox="0 0 32 32" fill="none" aria-hidden="true" className="h-7 w-7">
          <ellipse cx="16" cy="9" rx="9" ry="3.8" fill="#3B82F6" fillOpacity="0.25" stroke="#60A5FA" strokeWidth="1.6" />
          <path d="M7 9V22.5C7 24.6 11 26.2 16 26.2C21 26.2 25 24.6 25 22.5V9" stroke="#60A5FA" strokeWidth="1.6" />
          <path d="M7 15.8C7 17.9 11 19.5 16 19.5C21 19.5 25 17.9 25 15.8" stroke="#A78BFA" strokeWidth="1.5" />
        </svg>
      );
    case 'mongodb':
      return (
        <svg viewBox="0 0 32 32" fill="none" aria-hidden="true" className="h-7 w-7">
          <path d="M16 4.5C19.5 9.2 21.8 13.5 21.8 18C21.8 22 19.2 24.8 16 26.5C12.8 24.8 10.2 22 10.2 18C10.2 13.5 12.5 9.2 16 4.5Z" fill="#22C55E" fillOpacity="0.2" stroke="#4ADE80" strokeOpacity="0.85" strokeWidth="1.6" strokeLinejoin="round" />
          <path d="M16 10V27.5" stroke="#BBF7D0" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );
    case 'firebase':
      return (
        <svg viewBox="0 0 32 32" fill="none" aria-hidden="true" className="h-7 w-7">
          <path d="M8.5 23L11.2 6.8L16 15.5L21.5 9.5L23.5 23L16 27L8.5 23Z" fill="#F59E0B" fillOpacity="0.2" stroke="#FBBF24" strokeOpacity="0.9" strokeWidth="1.6" strokeLinejoin="round" />
          <path d="M8.5 23L16 15.5L23.5 23" stroke="#FDE68A" strokeOpacity="0.65" strokeWidth="1.4" strokeLinejoin="round" />
        </svg>
      );
    case 'cloud':
      return (
        <svg viewBox="0 0 32 32" fill="none" aria-hidden="true" className="h-7 w-7">
          <path d="M9.5 23.5H22.2C24.8 23.5 26.8 21.5 26.8 19C26.8 16.7 25.1 14.8 22.8 14.5C22 10.8 18.8 8.2 15 8.2C10.8 8.2 7.4 11.4 7.2 15.5C5.6 16.2 4.5 17.8 4.5 19.6C4.5 21.8 6.7 23.5 9.5 23.5Z" fill="#8B5CF6" fillOpacity="0.22" stroke="#A78BFA" strokeWidth="1.6" strokeLinejoin="round" />
        </svg>
      );
    case 'docker':
      return (
        <svg viewBox="0 0 32 32" fill="none" aria-hidden="true" className="h-7 w-7">
          <rect x="8" y="13" width="3.5" height="3.2" rx="0.6" stroke="#60A5FA" strokeWidth="1.4" />
          <rect x="12.8" y="13" width="3.5" height="3.2" rx="0.6" stroke="#60A5FA" strokeWidth="1.4" />
          <rect x="17.6" y="13" width="3.5" height="3.2" rx="0.6" stroke="#60A5FA" strokeWidth="1.4" />
          <rect x="12.8" y="8.8" width="3.5" height="3.2" rx="0.6" stroke="#A78BFA" strokeWidth="1.4" />
          <path d="M5.5 18H25.5C24.8 22.5 20.5 25 15 25C9.5 25 6.2 22.2 5.5 18Z" fill="#3B82F6" fillOpacity="0.2" stroke="#60A5FA" strokeWidth="1.6" strokeLinejoin="round" />
        </svg>
      );
    case 'git':
      return (
        <svg viewBox="0 0 32 32" fill="none" aria-hidden="true" className="h-7 w-7">
          <circle cx="10.5" cy="9" r="2.6" stroke="#A78BFA" strokeWidth="1.6" />
          <circle cx="10.5" cy="23" r="2.6" stroke="#A78BFA" strokeWidth="1.6" />
          <circle cx="21.5" cy="14" r="2.6" stroke="#60A5FA" strokeWidth="1.6" />
          <path d="M10.5 11.6V20.4M10.5 16C13.5 16 15 14 18.9 14" stroke="#E2E8F0" strokeOpacity="0.8" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );
    case 'vite':
      return (
        <svg viewBox="0 0 32 32" fill="none" aria-hidden="true" className="h-7 w-7">
          <path d="M26 7.5L16.5 25.5L7 7.5L16.5 11.2L26 7.5Z" fill="#8B5CF6" fillOpacity="0.22" stroke="#A78BFA" strokeWidth="1.6" strokeLinejoin="round" />
          <path d="M17.5 6.5L13.5 15.5H17.2L15.2 22.5" stroke="#60A5FA" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'figma':
      return (
        <svg viewBox="0 0 32 32" fill="none" aria-hidden="true" className="h-7 w-7">
          <rect x="9.5" y="5" width="6.5" height="6.5" rx="3.25" stroke="#A78BFA" strokeWidth="1.5" />
          <rect x="16" y="5" width="6.5" height="6.5" rx="3.25" stroke="#60A5FA" strokeWidth="1.5" />
          <rect x="9.5" y="11.5" width="6.5" height="6.5" rx="3.25" stroke="#8B5CF6" strokeWidth="1.5" />
          <circle cx="19.25" cy="14.75" r="3.25" stroke="#38BDF8" strokeWidth="1.5" />
          <path d="M9.5 21.25C9.5 19.45 10.95 18 12.75 18H16V21.25C16 23.05 14.55 24.5 12.75 24.5C10.95 24.5 9.5 23.05 9.5 21.25Z" stroke="#C4B5FD" strokeWidth="1.5" />
        </svg>
      );
    case 'vscode':
      return (
        <svg viewBox="0 0 32 32" fill="none" aria-hidden="true" className="h-7 w-7">
          <path d="M22.5 5.5L26.5 7.5V24.5L22.5 26.5L10.5 16L22.5 5.5Z" fill="#3B82F6" fillOpacity="0.22" stroke="#60A5FA" strokeWidth="1.6" strokeLinejoin="round" />
          <path d="M6.5 11.5L10.5 16L6.5 20.5L14 14.5" stroke="#A78BFA" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'vercel':
      return (
        <svg viewBox="0 0 32 32" fill="none" aria-hidden="true" className="h-7 w-7">
          <path d="M16 6.5L27 24.5H5L16 6.5Z" fill="#F8FAFC" fillOpacity="0.16" stroke="#F8FAFC" strokeOpacity="0.85" strokeWidth="1.6" strokeLinejoin="round" />
        </svg>
      );
    case 'webdev':
      return (
        <svg viewBox="0 0 32 32" fill="none" aria-hidden="true" className="h-7 w-7">
          <rect x="4.5" y="6.5" width="23" height="19" rx="4" fill="#8B5CF6" fillOpacity="0.18" stroke="#A78BFA" strokeWidth="1.6" />
          <path d="M4.5 11.5H27.5" stroke="#60A5FA" strokeWidth="1.5" />
          <path d="M12.5 16L9.5 18.8L12.5 21.5M19.5 16L22.5 18.8L19.5 21.5M17.2 15.2L14.8 22.2" stroke="#F8FAFC" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'responsive':
      return (
        <svg viewBox="0 0 32 32" fill="none" aria-hidden="true" className="h-7 w-7">
          <rect x="4.5" y="7" width="17" height="14" rx="2.8" fill="#3B82F6" fillOpacity="0.18" stroke="#60A5FA" strokeWidth="1.6" />
          <path d="M9.5 24.5H16.5" stroke="#A78BFA" strokeWidth="1.6" strokeLinecap="round" />
          <rect x="19" y="12.5" width="8.5" height="13.5" rx="2.2" fill="#0B0B14" stroke="#A78BFA" strokeWidth="1.6" />
        </svg>
      );
    case 'redesign':
      return (
        <svg viewBox="0 0 32 32" fill="none" aria-hidden="true" className="h-7 w-7">
          <rect x="5" y="9" width="14" height="15" rx="3" stroke="#8B5CF6" strokeOpacity="0.55" strokeWidth="1.4" strokeDasharray="2.5 2" />
          <rect x="12" y="6.5" width="15" height="16.5" rx="3" fill="#3B82F6" fillOpacity="0.2" stroke="#60A5FA" strokeWidth="1.6" />
          <path d="M16 12H23.5M16 16H21" stroke="#F8FAFC" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );
    case 'ai-dev':
      return (
        <svg viewBox="0 0 32 32" fill="none" aria-hidden="true" className="h-7 w-7">
          <path d="M16 5.5L18.6 13.4L26.5 16L18.6 18.6L16 26.5L13.4 18.6L5.5 16L13.4 13.4L16 5.5Z" fill="#8B5CF6" fillOpacity="0.24" stroke="#A78BFA" strokeWidth="1.6" strokeLinejoin="round" />
          <circle cx="16" cy="16" r="2.2" fill="#60A5FA" />
        </svg>
      );
    case 'google-ai-studio':
      return (
        <svg viewBox="0 0 32 32" fill="none" aria-hidden="true" className="h-7 w-7">
          <rect x="5" y="5" width="22" height="22" rx="6" fill="#3B82F6" fillOpacity="0.18" stroke="#60A5FA" strokeWidth="1.6" />
          <path d="M16 9.5L17.9 14.1L22.5 16L17.9 17.9L16 22.5L14.1 17.9L9.5 16L14.1 14.1L16 9.5Z" fill="#A78BFA" stroke="#F8FAFC" strokeOpacity="0.7" strokeWidth="1.2" strokeLinejoin="round" />
        </svg>
      );
    case 'netlify':
      return (
        <svg viewBox="0 0 32 32" fill="none" aria-hidden="true" className="h-7 w-7">
          <path d="M16 4.5L27.5 16L16 27.5L4.5 16L16 4.5Z" fill="#14B8A6" fillOpacity="0.18" stroke="#2DD4BF" strokeWidth="1.6" strokeLinejoin="round" />
          <path d="M11.5 16H20.5M16 11.5V20.5" stroke="#99F6E4" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );
    case 'github':
      return (
        <svg viewBox="0 0 32 32" fill="none" aria-hidden="true" className="h-7 w-7">
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M16 5C9.92 5 5 9.95 5 16.05C5 20.94 8.15 25.08 12.52 26.54C13.07 26.64 13.27 26.3 13.27 26.01C13.27 25.75 13.26 24.88 13.26 23.95C10.2 24.62 9.56 22.64 9.56 22.64C9.06 21.37 8.33 21.03 8.33 21.03C7.33 20.34 8.41 20.36 8.41 20.36C9.52 20.44 10.1 21.5 10.1 21.5C11.08 23.19 12.68 22.7 13.31 22.42C13.41 21.71 13.69 21.22 14.01 20.94C11.57 20.66 9 19.72 9 15.49C9 14.29 9.43 13.3 10.13 12.53C10.02 12.25 9.64 11.12 10.24 9.6C10.24 9.6 11.16 9.3 13.27 10.73C14.15 10.49 15.09 10.36 16.03 10.36C16.97 10.36 17.91 10.49 18.79 10.73C20.9 9.3 21.82 9.6 21.82 9.6C22.42 11.12 22.04 12.25 21.93 12.53C22.63 13.3 23.06 14.29 23.06 15.49C23.06 19.73 20.48 20.66 18.03 20.93C18.43 21.27 18.78 21.95 18.78 22.99C18.78 24.48 18.77 25.68 18.77 26.01C18.77 26.3 18.97 26.65 19.53 26.54C23.87 25.07 27 20.94 27 16.05C27 9.95 22.08 5 16 5Z"
            fill="#F8FAFC"
            fillOpacity="0.9"
          />
        </svg>
      );
    case 'globe':
      return (
        <svg viewBox="0 0 32 32" fill="none" aria-hidden="true" className="h-7 w-7">
          <circle cx="16" cy="16" r="10.5" fill="#3B82F6" fillOpacity="0.14" stroke="#60A5FA" strokeWidth="1.6" />
          <ellipse cx="16" cy="16" rx="4.5" ry="10.5" stroke="#A78BFA" strokeWidth="1.4" />
          <path d="M6 16H26M7.5 11.5H24.5M7.5 20.5H24.5" stroke="#E2E8F0" strokeOpacity="0.65" strokeWidth="1.3" />
        </svg>
      );
    case 'qa':
      return (
        <svg viewBox="0 0 32 32" fill="none" aria-hidden="true" className="h-7 w-7">
          <path d="M16 5L25.5 9V16C25.5 21.5 21.5 25.6 16 27.2C10.5 25.6 6.5 21.5 6.5 16V9L16 5Z" fill="#8B5CF6" fillOpacity="0.18" stroke="#A78BFA" strokeWidth="1.6" strokeLinejoin="round" />
          <path d="M12 16.5L14.8 19.3L20.5 13.5" stroke="#60A5FA" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
  }
}

export function Service3DIcon({ kind }: { kind: import('../data/portfolioData').ServiceIconKey }) {
  switch (kind) {
    case 'website-dev':
      return (
        <svg viewBox="0 0 48 48" fill="none" aria-hidden="true" className="h-11 w-11">
          <defs>
            <linearGradient id="srv-web" x1="6" y1="8" x2="42" y2="40" gradientUnits="userSpaceOnUse">
              <stop stopColor="#A78BFA" />
              <stop offset="1" stopColor="#3B82F6" />
            </linearGradient>
          </defs>
          <rect x="7" y="10" width="34" height="26" rx="4" fill="#8B5CF6" fillOpacity="0.16" stroke="url(#srv-web)" strokeWidth="1.7" />
          <path d="M7 17H41" stroke="url(#srv-web)" strokeWidth="1.5" />
          <path d="M19 23L15 26.5L19 30M29 23L33 26.5L29 30M25.5 22L22.5 31" stroke="#F8FAFC" strokeOpacity="0.85" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'website-redesign':
      return (
        <svg viewBox="0 0 48 48" fill="none" aria-hidden="true" className="h-11 w-11">
          <defs>
            <linearGradient id="srv-redesign" x1="8" y1="8" x2="40" y2="40" gradientUnits="userSpaceOnUse">
              <stop stopColor="#C4B5FD" />
              <stop offset="1" stopColor="#3B82F6" />
            </linearGradient>
          </defs>
          <rect x="8" y="14" width="22" height="22" rx="4" fill="#1E1B4B" fillOpacity="0.5" stroke="#8B5CF6" strokeOpacity="0.6" strokeWidth="1.5" strokeDasharray="3 2" />
          <rect x="18" y="10" width="22" height="24" rx="4" fill="#3B82F6" fillOpacity="0.2" stroke="url(#srv-redesign)" strokeWidth="1.7" />
          <path d="M23 18H35M23 23H31" stroke="#F8FAFC" strokeOpacity="0.85" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );
    case 'frontend-dev':
      return (
        <svg viewBox="0 0 48 48" fill="none" aria-hidden="true" className="h-11 w-11">
          <defs>
            <linearGradient id="srv-fe" x1="8" y1="6" x2="40" y2="42" gradientUnits="userSpaceOnUse">
              <stop stopColor="#A78BFA" />
              <stop offset="1" stopColor="#60A5FA" />
            </linearGradient>
          </defs>
          <path d="M24 8L39 16.5V31.5L24 40L9 31.5V16.5L24 8Z" fill="#8B5CF6" fillOpacity="0.18" stroke="url(#srv-fe)" strokeWidth="1.7" strokeLinejoin="round" />
          <circle cx="24" cy="24" r="6" fill="#3B82F6" fillOpacity="0.3" stroke="#F8FAFC" strokeOpacity="0.8" strokeWidth="1.5" />
          <path d="M24 8V18M39 16.5L29.5 21.5M9 16.5L18.5 21.5" stroke="url(#srv-fe)" strokeOpacity="0.65" strokeWidth="1.4" />
        </svg>
      );
    case 'backend-dev':
      return (
        <svg viewBox="0 0 48 48" fill="none" aria-hidden="true" className="h-11 w-11">
          <defs>
            <linearGradient id="srv-be" x1="8" y1="8" x2="40" y2="40" gradientUnits="userSpaceOnUse">
              <stop stopColor="#60A5FA" />
              <stop offset="1" stopColor="#8B5CF6" />
            </linearGradient>
          </defs>
          <rect x="9" y="10" width="30" height="9" rx="2.5" fill="#3B82F6" fillOpacity="0.2" stroke="url(#srv-be)" strokeWidth="1.6" />
          <rect x="9" y="21" width="30" height="9" rx="2.5" fill="#8B5CF6" fillOpacity="0.2" stroke="url(#srv-be)" strokeWidth="1.6" />
          <rect x="9" y="32" width="30" height="7" rx="2.5" fill="#1E1B4B" fillOpacity="0.45" stroke="#60A5FA" strokeOpacity="0.7" strokeWidth="1.5" />
          <circle cx="14.5" cy="14.5" r="1.4" fill="#A78BFA" />
          <circle cx="14.5" cy="25.5" r="1.4" fill="#60A5FA" />
        </svg>
      );
    case 'responsive-design':
      return (
        <svg viewBox="0 0 48 48" fill="none" aria-hidden="true" className="h-11 w-11">
          <defs>
            <linearGradient id="srv-resp" x1="6" y1="10" x2="42" y2="38" gradientUnits="userSpaceOnUse">
              <stop stopColor="#A78BFA" />
              <stop offset="1" stopColor="#3B82F6" />
            </linearGradient>
          </defs>
          <rect x="7" y="11" width="26" height="20" rx="3.5" fill="#8B5CF6" fillOpacity="0.16" stroke="url(#srv-resp)" strokeWidth="1.7" />
          <path d="M14 36H26" stroke="#A78BFA" strokeWidth="1.7" strokeLinecap="round" />
          <rect x="28" y="18" width="13" height="20" rx="3" fill="#0B0B14" stroke="#60A5FA" strokeWidth="1.7" />
          <path d="M33 34.5H36" stroke="#F8FAFC" strokeOpacity="0.75" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );
    case 'business-solutions':
      return (
        <svg viewBox="0 0 48 48" fill="none" aria-hidden="true" className="h-11 w-11">
          <defs>
            <linearGradient id="srv-biz" x1="8" y1="8" x2="40" y2="40" gradientUnits="userSpaceOnUse">
              <stop stopColor="#C4B5FD" />
              <stop offset="1" stopColor="#3B82F6" />
            </linearGradient>
          </defs>
          <path d="M10 35L18 25L25 29L37 14" stroke="url(#srv-biz)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M31 14H37V20" stroke="#60A5FA" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          <rect x="8" y="9" width="32" height="30" rx="4" fill="#8B5CF6" fillOpacity="0.08" stroke="url(#srv-biz)" strokeOpacity="0.55" strokeWidth="1.5" />
        </svg>
      );
  }
}

export function Process3DIcon({ kind }: { kind: 'discover' | 'design' | 'develop' | 'deliver' }) {
  switch (kind) {
    case 'discover':
      return (
        <svg viewBox="0 0 36 36" fill="none" aria-hidden="true" className="h-8 w-8">
          <circle cx="16.5" cy="16.5" r="8.5" fill="#8B5CF6" fillOpacity="0.18" stroke="#A78BFA" strokeWidth="1.7" />
          <path d="M23 23L29 29" stroke="#60A5FA" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
    case 'design':
      return (
        <svg viewBox="0 0 36 36" fill="none" aria-hidden="true" className="h-8 w-8">
          <rect x="6" y="7" width="24" height="22" rx="3.5" fill="#3B82F6" fillOpacity="0.16" stroke="#60A5FA" strokeWidth="1.7" />
          <path d="M6 13.5H30M14 13.5V29" stroke="#A78BFA" strokeWidth="1.6" />
        </svg>
      );
    case 'develop':
      return (
        <svg viewBox="0 0 36 36" fill="none" aria-hidden="true" className="h-8 w-8">
          <path d="M13 12L7 18L13 24M23 12L29 18L23 24M20 10L16 26" stroke="#A78BFA" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'deliver':
      return (
        <svg viewBox="0 0 36 36" fill="none" aria-hidden="true" className="h-8 w-8">
          <path d="M18 5L29 11.2V24.8L18 31L7 24.8V11.2L18 5Z" fill="#3B82F6" fillOpacity="0.18" stroke="#60A5FA" strokeWidth="1.7" strokeLinejoin="round" />
          <path d="M13 18.5L16.5 22L23.5 14.5" stroke="#F8FAFC" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
  }
}
