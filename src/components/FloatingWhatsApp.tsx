import { useEffect, useRef, useState } from 'react';
import { ArrowRight, X } from 'lucide-react';
import { getWhatsAppHref, SITE_CONFIG } from '../config/siteConfig';
import type { SectionId } from '../types/navigation';
import { WhatsAppIcon } from './SocialIcons';

interface FloatingWhatsAppProps {
  onNavigate: (section: SectionId) => void;
}

export function FloatingWhatsApp({ onNavigate }: FloatingWhatsAppProps) {
  const [popoverOpen, setPopoverOpen] = useState(false);
  const wrapperRef = useRef<HTMLDivElement | null>(null);

  const whatsappHref = getWhatsAppHref(
    SITE_CONFIG.whatsappNumber,
    SITE_CONFIG.whatsappGreeting
  );

  useEffect(() => {
    if (!popoverOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setPopoverOpen(false);
    };
    const onClickOutside = (e: MouseEvent) => {
      if (
        wrapperRef.current &&
        !wrapperRef.current.contains(e.target as Node)
      ) {
        setPopoverOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    document.addEventListener('mousedown', onClickOutside);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('mousedown', onClickOutside);
    };
  }, [popoverOpen]);

  return (
    <div
      ref={wrapperRef}
      className="fixed right-4 bottom-4 z-40 flex flex-col items-end gap-3 sm:right-7 sm:bottom-7"
    >
      {/* Placeholder Popover when WhatsApp number is not yet configured */}
      {popoverOpen && !whatsappHref && (
        <div
          role="dialog"
          aria-label="WhatsApp contact configuration"
          className="w-72 rounded-2xl border border-white/[0.12] bg-[#11111B]/95 p-4 text-sm shadow-[0_16px_48px_rgba(0,0,0,0.65)] backdrop-blur-xl sm:w-80"
        >
          <div className="flex items-start justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_0_16px_rgba(37,211,102,0.4)]">
                <WhatsAppIcon className="h-5 w-5" />
              </span>
              <p className="font-display text-sm font-bold text-[#F8FAFC]">
                WhatsApp Chat
              </p>
            </div>
            <button
              type="button"
              aria-label="Close WhatsApp notice"
              onClick={() => setPopoverOpen(false)}
              className="inline-flex h-7 w-7 items-center justify-center rounded-lg text-[#A1A1AA] hover:bg-white/[0.08] hover:text-[#F8FAFC] cursor-pointer"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          <p className="mt-3 text-xs leading-relaxed text-[#A1A1AA]">
            Add your real WhatsApp number in{' '}
            <span className="font-medium text-[#F8FAFC]">siteConfig</span> to
            open WhatsApp directly with this greeting:
          </p>
          <p className="mt-2 rounded-lg border border-white/[0.07] bg-[#08080D]/80 p-2.5 text-xs italic text-[#E2E8F0]/85">
            &ldquo;{SITE_CONFIG.whatsappGreeting}&rdquo;
          </p>

          <button
            type="button"
            onClick={() => {
              setPopoverOpen(false);
              onNavigate('contact');
            }}
            className="mt-3 inline-flex min-h-[38px] w-full items-center justify-center gap-1.5 rounded-xl bg-gradient-to-r from-[#8B5CF6] to-[#3B82F6] px-3 py-2 text-xs font-semibold text-[#F8FAFC] hover:brightness-110 cursor-pointer"
          >
            <span>Go to Contact Section</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      )}

      {/* Official Green Circular WhatsApp Button + Tooltip */}
      <div className="group relative flex items-center">
        <span
          role="tooltip"
          className="pointer-events-none mr-3 hidden rounded-lg border border-white/[0.12] bg-[#11111B]/95 px-3 py-1.5 text-xs font-semibold whitespace-nowrap text-[#F8FAFC] opacity-0 shadow-lg transition-all duration-200 group-hover:opacity-100 group-focus-within:opacity-100 sm:block"
        >
          Chat on WhatsApp
        </span>

        {whatsappHref ? (
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Chat on WhatsApp"
            className="whatsapp-float-btn flex h-12 w-12 items-center justify-center rounded-full border border-[#4ADE80]/45 bg-[#25D366] text-white shadow-[0_10px_34px_rgba(37,211,102,0.46)] transition-transform duration-200 hover:scale-105 hover:bg-[#22C35E] hover:shadow-[0_14px_42px_rgba(37,211,102,0.62)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#25D366] sm:h-14 sm:w-14"
          >
            <WhatsAppIcon className="h-7 w-7 sm:h-8 sm:w-8" />
          </a>
        ) : (
          <button
            type="button"
            aria-label="Chat on WhatsApp"
            aria-expanded={popoverOpen}
            onClick={() => setPopoverOpen((prev) => !prev)}
            className="whatsapp-float-btn flex h-12 w-12 items-center justify-center rounded-full border border-[#4ADE80]/45 bg-[#25D366] text-white shadow-[0_10px_34px_rgba(37,211,102,0.46)] transition-transform duration-200 hover:scale-105 hover:bg-[#22C35E] hover:shadow-[0_14px_42px_rgba(37,211,102,0.62)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#25D366] sm:h-14 sm:w-14 cursor-pointer"
          >
            <WhatsAppIcon className="h-7 w-7 sm:h-8 sm:w-8" />
          </button>
        )}
      </div>
    </div>
  );
}
