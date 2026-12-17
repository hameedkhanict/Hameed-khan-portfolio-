export type SocialPlatformId =
  | 'linkedin'
  | 'github'
  | 'linktree'
  | 'instagram'
  | 'facebook'
  | 'x'
  | 'behance'
  | 'dribbble'
  | 'youtube';

export interface SocialPlatformConfig {
  id: SocialPlatformId;
  name: string;
  /** Add your real profile URL here (e.g., 'https://github.com/username'). Leave null until ready. */
  url: string | null;
}

export interface SiteConfig {
  brandMark: string;
  developerName: string;
  roleTitle: string;
  tagline: string;
  /** Set your real contact email when ready (e.g., 'hello@yourdomain.com'). */
  email: string | null;
  emailPlaceholder: string;
  /** Set digits only with country code (e.g., '923001234567'). Leave null until ready. */
  whatsappNumber: string | null;
  whatsappPlaceholder: string;
  whatsappGreeting: string;
  /** Set your city/country or remote status when ready. */
  location: string | null;
  locationPlaceholder: string;
  /** Set a real backend endpoint URL (e.g., '/api/contact') to enable live form submission. */
  contactEndpoint: string | null;
  socialLinks: SocialPlatformConfig[];
}

export const SITE_CONFIG: SiteConfig = {
  brandMark: 'HAMEED KHAN',
  developerName: 'Hameed Khan',
  roleTitle: 'Full-Stack Web Developer',
  tagline:
    'Building modern, responsive, and user-focused web experiences through thoughtful design and AI-assisted development.',
  email: 'hameedkhan.ict@gmail.com',
  emailPlaceholder: 'Email address placeholder (configure in siteConfig)',
  whatsappNumber: '+923478203622',
  whatsappPlaceholder: 'WhatsApp number placeholder (configure in siteConfig)',
  whatsappGreeting:
    'Hello Hameed, I visited your portfolio and would like to discuss a web development project.',
  location: 'Pakistan',
  locationPlaceholder: 'Remote · Available Worldwide',
  contactEndpoint: null,
  socialLinks: [
    {
      id: 'linkedin',
      name: 'LinkedIn',
      url: 'https://www.linkedin.com/in/hameed-khan1',
    },
    {
      id: 'github',
      name: 'GitHub',
      url: 'https://github.com/hameedkhanict',
    },
    {
      id: 'instagram',
      name: 'Instagram',
      url: 'https://www.instagram.com/i.hameedkhan_/',
    },
    {
      id: 'linktree',
      name: 'Linktree',
      url: 'https://linktr.ee/hameedkhan.ict',
    },
    { id: 'facebook', name: 'Facebook', url: null },
    { id: 'x', name: 'X (Twitter)', url: null },
    { id: 'behance', name: 'Behance', url: null },
    { id: 'dribbble', name: 'Dribbble', url: null },
    { id: 'youtube', name: 'YouTube', url: null },
  ],
};

export function getWhatsAppHref(
  number: string | null,
  greeting: string
): string | null {
  if (!number) return null;
  const digits = number.replace(/\D/g, '');
  if (!digits) return null;
  return `https://wa.me/${digits}?text=${encodeURIComponent(greeting)}`;
}
