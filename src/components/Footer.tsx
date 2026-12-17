import { ArrowUp, Mail, MapPin, Share2 } from 'lucide-react';
import { getWhatsAppHref, SITE_CONFIG } from '../config/siteConfig';
import type { SectionId } from '../types/navigation';
import { SocialPlatformIcon, WhatsAppIcon } from './SocialIcons';

interface FooterProps {
  onNavigate: (section: SectionId) => void;
  onOpenShare: () => void;
}

const FOOTER_LINKS: Array<{ id: SectionId | 'experience'; label: string }> = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'services', label: 'Services' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'contact', label: 'Contact' },
];

export function Footer({ onNavigate, onOpenShare }: FooterProps) {
  const currentYear = new Date().getFullYear();

  // Hide unavailable social links from public navigation until real URLs are added
  const configuredSocials = SITE_CONFIG.socialLinks.filter(
    (item) => Boolean(item.url && item.url.trim())
  );

  const whatsappHref = getWhatsAppHref(
    SITE_CONFIG.whatsappNumber,
    SITE_CONFIG.whatsappGreeting
  );

  const handleQuickNav = (id: SectionId | 'experience') => {
    if (id === 'experience') {
      const el = document.getElementById('experience');
      el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      return;
    }
    onNavigate(id);
  };

  const handleBackToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative z-10 border-t border-white/[0.08] bg-[#08080D]/90 backdrop-blur-md">
      {/* Subtle top purple-blue gradient hairline */}
      <div
        aria-hidden="true"
        className="h-px w-full bg-gradient-to-r from-transparent via-[#8B5CF6]/50 to-transparent"
      />

      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          {/* Brand & Description */}
          <div className="md:col-span-5">
            <p className="font-display text-lg font-bold tracking-wide text-[#F8FAFC]">
              {SITE_CONFIG.brandMark}
            </p>
            <p className="mt-1 text-sm font-medium bg-gradient-to-r from-[#A78BFA] to-[#60A5FA] bg-clip-text text-transparent">
              {SITE_CONFIG.roleTitle}
            </p>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#A1A1AA]">
              {SITE_CONFIG.tagline}
            </p>

            {/* Smaller Quick-Access Social Icons (only configured URLs shown) */}
            {configuredSocials.length > 0 && (
              <div className="mt-6 flex flex-wrap items-center gap-2">
                {configuredSocials.map((social) => (
                  <a
                    key={social.id}
                    href={social.url!}
                    target="_blank"
                    rel="noopener noreferrer"
                    title={social.name}
                    aria-label={`Visit ${social.name}`}
                    className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/[0.1] bg-[#11111B] text-[#A1A1AA] transition-all duration-150 hover:-translate-y-0.5 hover:border-[#8B5CF6]/55 hover:text-[#F8FAFC] hover:shadow-[0_4px_16px_rgba(139,92,246,0.28)] focus-visible:outline-2 focus-visible:outline-[#8B5CF6]"
                  >
                    <SocialPlatformIcon platform={social.id} className="h-4 w-4" />
                  </a>
                ))}
              </div>
            )}
          </div>

          {/* Quick Navigation */}
          <div className="md:col-span-3">
            <h3 className="font-display text-sm font-semibold text-[#F8FAFC]">
              Quick Navigation
            </h3>
            <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2.5 sm:grid-cols-1">
              {FOOTER_LINKS.map((link) => (
                <li key={link.id}>
                  <button
                    type="button"
                    onClick={() => handleQuickNav(link.id)}
                    className="text-sm text-[#A1A1AA] transition-colors hover:text-[#F8FAFC] focus-visible:outline-2 focus-visible:outline-[#8B5CF6] rounded-sm cursor-pointer"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Direct Channels & Actions */}
          <div className="md:col-span-4">
            <h3 className="font-display text-sm font-semibold text-[#F8FAFC]">
              Connect &amp; Share
            </h3>
            <div className="mt-4 space-y-3 text-sm">
              <div className="flex items-center gap-3 text-[#A1A1AA]">
                <Mail className="h-4 w-4 shrink-0 text-[#A78BFA]" aria-hidden="true" />
                {SITE_CONFIG.email ? (
                  <a
                    href={`mailto:${SITE_CONFIG.email}`}
                    className="truncate hover:text-[#F8FAFC]"
                  >
                    {SITE_CONFIG.email}
                  </a>
                ) : (
                  <span className="truncate">
                    {SITE_CONFIG.emailPlaceholder}
                  </span>
                )}
              </div>

              <div className="flex items-center gap-3 text-[#A1A1AA]">
                <WhatsAppIcon className="h-4 w-4 shrink-0 text-[#25D366]" />
                {whatsappHref ? (
                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="truncate hover:text-[#F8FAFC]"
                  >
                    WhatsApp · {SITE_CONFIG.whatsappNumber}
                  </a>
                ) : (
                  <button
                    type="button"
                    onClick={() => onNavigate('contact')}
                    className="truncate text-left hover:text-[#F8FAFC] cursor-pointer"
                  >
                    {SITE_CONFIG.whatsappPlaceholder}
                  </button>
                )}
              </div>

              <div className="flex items-center gap-3 text-[#A1A1AA]">
                <MapPin className="h-4 w-4 shrink-0 text-[#60A5FA]" aria-hidden="true" />
                <span className="truncate">
                  {SITE_CONFIG.location ?? SITE_CONFIG.locationPlaceholder}
                </span>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={onOpenShare}
                className="inline-flex min-h-[40px] items-center gap-2 rounded-xl border border-white/[0.12] bg-[#11111B]/85 px-4 py-2 text-xs font-semibold text-[#F8FAFC] transition-colors hover:border-[#8B5CF6]/55 hover:bg-[#161624] focus-visible:outline-2 focus-visible:outline-[#8B5CF6] cursor-pointer"
              >
                <Share2 className="h-3.5 w-3.5 text-[#A78BFA]" aria-hidden="true" />
                <span>Share Website</span>
              </button>

              <button
                type="button"
                onClick={handleBackToTop}
                className="inline-flex min-h-[40px] items-center gap-2 rounded-xl border border-white/[0.12] bg-[#11111B]/85 px-4 py-2 text-xs font-semibold text-[#F8FAFC] transition-colors hover:border-[#3B82F6]/55 hover:bg-[#161624] focus-visible:outline-2 focus-visible:outline-[#3B82F6] cursor-pointer"
              >
                <ArrowUp className="h-3.5 w-3.5 text-[#60A5FA]" aria-hidden="true" />
                <span>Back to Top</span>
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-white/[0.08] pt-7 text-xs text-[#A1A1AA] sm:flex-row sm:items-center">
          <p className="tabular-nums">
            &copy; {currentYear} {SITE_CONFIG.developerName}. All rights reserved.
          </p>
          <p>Crafted with React, TypeScript, Tailwind CSS &amp; Three.js</p>
        </div>
      </div>
    </footer>
  );
}
