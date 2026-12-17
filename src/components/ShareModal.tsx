import { useEffect, useState } from 'react';
import { Check, Copy, Share2, Smartphone, X } from 'lucide-react';
import { SITE_CONFIG } from '../config/siteConfig';
import { SocialPlatformIcon, WhatsAppIcon } from './SocialIcons';

interface ShareModalProps {
  open: boolean;
  onClose: () => void;
}

export function ShareModal({ open, onClose }: ShareModalProps) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!open) return;
    setCopied(false);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  const currentUrl =
    typeof window !== 'undefined' ? window.location.href : '';
  const shareTitle = `${SITE_CONFIG.developerName} — ${SITE_CONFIG.roleTitle}`;
  const shareText = `Check out ${SITE_CONFIG.developerName}'s Full-Stack Developer portfolio:`;

  const encodedUrl = encodeURIComponent(currentUrl);
  const encodedText = encodeURIComponent(`${shareText} ${currentUrl}`);
  const encodedTitle = encodeURIComponent(shareTitle);

  const canNativeShare =
    typeof navigator !== 'undefined' && typeof navigator.share === 'function';

  const handleCopy = async () => {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(currentUrl);
      } else {
        const area = document.createElement('textarea');
        area.value = currentUrl;
        area.style.position = 'fixed';
        area.style.opacity = '0';
        document.body.appendChild(area);
        area.select();
        document.execCommand('copy');
        document.body.removeChild(area);
      }
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2600);
    } catch {
      setCopied(false);
    }
  };

  const handleNativeShare = async () => {
    if (!canNativeShare) return;
    try {
      await navigator.share({
        title: shareTitle,
        text: shareText,
        url: currentUrl,
      });
    } catch {
      // User cancelled native share sheet; panel stays gracefully available
    }
  };

  const shareTargets = [
    {
      id: 'whatsapp',
      label: 'WhatsApp Share',
      href: `https://wa.me/?text=${encodedText}`,
      icon: <WhatsAppIcon className="h-5 w-5 text-[#25D366]" />,
    },
    {
      id: 'linkedin',
      label: 'LinkedIn Share',
      href: `https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}`,
      icon: <SocialPlatformIcon platform="linkedin" className="h-5 w-5 text-[#60A5FA]" />,
    },
    {
      id: 'facebook',
      label: 'Facebook Share',
      href: `https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`,
      icon: <SocialPlatformIcon platform="facebook" className="h-5 w-5 text-[#60A5FA]" />,
    },
    {
      id: 'x',
      label: 'X Share',
      href: `https://twitter.com/intent/tweet?url=${encodedUrl}&text=${encodedTitle}`,
      icon: <SocialPlatformIcon platform="x" className="h-5 w-5 text-[#F8FAFC]" />,
    },
  ];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="share-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#08080D]/80 p-4 backdrop-blur-md"
      onClick={onClose}
    >
      <div
        className="animated-gradient-border relative w-full max-w-md rounded-2xl bg-[#11111B]/95 p-6 shadow-[0_24px_80px_rgba(0,0,0,0.75)] backdrop-blur-xl sm:p-7"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#8B5CF6]/30 bg-[#8B5CF6]/15 text-[#A78BFA]">
              <Share2 className="h-5 w-5" aria-hidden="true" />
            </div>
            <div>
              <h3
                id="share-modal-title"
                className="font-display text-lg font-bold text-[#F8FAFC]"
              >
                Share Portfolio
              </h3>
              <p className="text-xs text-[#A1A1AA]">
                Share this website directly across platforms
              </p>
            </div>
          </div>

          <button
            type="button"
            aria-label="Close share panel"
            onClick={onClose}
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-white/[0.1] bg-white/[0.04] text-[#A1A1AA] transition-colors hover:border-[#8B5CF6]/50 hover:text-[#F8FAFC] focus-visible:outline-2 focus-visible:outline-[#8B5CF6] cursor-pointer"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        {/* Share Platform Links */}
        <div className="mt-6 grid grid-cols-2 gap-3">
          {shareTargets.map((target) => (
            <a
              key={target.id}
              href={target.href}
              target="_blank"
              rel="noopener noreferrer"
              className="flex min-h-[46px] items-center gap-3 rounded-xl border border-white/[0.09] bg-[#08080D]/65 px-3.5 py-2.5 text-sm font-medium text-[#F8FAFC] transition-all duration-150 hover:border-[#8B5CF6]/50 hover:bg-[#161626] focus-visible:outline-2 focus-visible:outline-[#8B5CF6]"
            >
              {target.icon}
              <span className="truncate">{target.label}</span>
            </a>
          ))}
        </div>

        {/* Copy Website Link */}
        <div className="mt-5 border-t border-white/[0.08] pt-5">
          <div className="flex items-center gap-2 rounded-xl border border-white/[0.1] bg-[#08080D]/80 p-1.5">
            <input
              type="text"
              readOnly
              value={currentUrl}
              aria-label="Website URL"
              className="min-w-0 flex-1 bg-transparent px-2.5 py-1.5 text-xs text-[#A1A1AA] outline-none"
            />
            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg bg-gradient-to-r from-[#8B5CF6] to-[#3B82F6] px-3.5 py-1.5 text-xs font-semibold text-[#F8FAFC] whitespace-nowrap shrink-0 transition-all hover:brightness-110 focus-visible:outline-2 focus-visible:outline-[#8B5CF6] cursor-pointer"
            >
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Link Copied</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Copy Link</span>
                </>
              )}
            </button>
          </div>

          {copied && (
            <p
              role="status"
              aria-live="polite"
              className="mt-2.5 text-xs font-medium text-[#A78BFA]"
            >
              Website link copied to clipboard.
            </p>
          )}

          {canNativeShare && (
            <button
              type="button"
              onClick={handleNativeShare}
              className="mt-3 flex min-h-[42px] w-full items-center justify-center gap-2 rounded-xl border border-white/[0.12] bg-white/[0.04] px-4 py-2 text-xs font-semibold text-[#F8FAFC] transition-colors hover:border-[#8B5CF6]/50 hover:bg-white/[0.07] focus-visible:outline-2 focus-visible:outline-[#8B5CF6] cursor-pointer"
            >
              <Smartphone className="h-4 w-4 text-[#60A5FA]" aria-hidden="true" />
              <span>Use Device Native Share</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
