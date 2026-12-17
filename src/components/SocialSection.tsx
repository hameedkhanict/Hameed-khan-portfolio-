import { ArrowUpRight, Share2 } from 'lucide-react';
import { SITE_CONFIG } from '../config/siteConfig';
import { ScrollReveal, TiltCard } from './MotionPrimitives';
import { SocialPlatformIcon } from './SocialIcons';

interface SocialSectionProps {
  onOpenShare: () => void;
}

export function SocialSection({ onOpenShare }: SocialSectionProps) {
  // Hide accounts without configured real URLs
  const activeAccounts = SITE_CONFIG.socialLinks.filter(
    (item) => Boolean(item.url && item.url.trim().length > 0)
  );

  return (
    <section
      id="social"
      aria-labelledby="social-heading"
      className="relative z-10 mx-auto max-w-7xl scroll-mt-20 px-4 py-14 sm:px-6 sm:py-18 lg:px-8"
    >
      <ScrollReveal>
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <p className="font-display text-sm font-semibold tracking-wide text-[#A78BFA]">
              Social Media &amp; Professional Connections
            </p>
            <h2
              id="social-heading"
              className="font-display mt-2.5 text-balance text-3xl font-bold tracking-tight text-[#F8FAFC] sm:text-4xl"
            >
              Connect With Me
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#A1A1AA] sm:text-lg">
              Find me across the digital world and explore my professional work.
            </p>
          </div>

          <button
            type="button"
            onClick={onOpenShare}
            className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-white/[0.12] bg-[#11111B]/85 px-4 py-2.5 text-sm font-semibold text-[#F8FAFC] whitespace-nowrap shrink-0 transition-all duration-150 hover:border-[#8B5CF6]/55 hover:bg-[#161626] hover:shadow-[0_6px_22px_rgba(139,92,246,0.22)] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-[#8B5CF6] cursor-pointer"
          >
            <Share2 className="h-4 w-4 text-[#A78BFA]" aria-hidden="true" />
            <span>Share Portfolio</span>
          </button>
        </div>
      </ScrollReveal>

      {activeAccounts.length > 0 ? (
        <div
          className={`mt-10 grid grid-cols-2 gap-3.5 sm:gap-4 ${
            activeAccounts.length === 4 ? 'lg:grid-cols-2' : 'lg:grid-cols-3'
          }`}
        >
          {activeAccounts.map((platform, idx) => (
            <ScrollReveal key={platform.id} delayMs={idx * 45}>
              <TiltCard maxTiltDeg={4} className="group p-3.5 sm:p-4">
                <a
                  href={platform.url!}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Visit Hameed Khan on ${platform.name}`}
                  className="flex items-center justify-between gap-3 rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#8B5CF6]"
                >
                  <div className="flex min-w-0 items-center gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/[0.08] bg-gradient-to-br from-[#8B5CF6]/18 via-[#11111B] to-[#3B82F6]/18 text-[#F8FAFC] transition-all duration-200 group-hover:scale-105 group-hover:border-[#8B5CF6]/45 group-hover:text-white group-hover:shadow-[0_0_20px_rgba(139,92,246,0.28)]">
                      <SocialPlatformIcon
                        platform={platform.id}
                        className="h-4.5 w-4.5 sm:h-5 sm:w-5"
                      />
                    </div>
                    <div className="min-w-0">
                      <p className="font-display truncate text-sm font-semibold text-[#F8FAFC] sm:text-base">
                        {platform.name}
                      </p>
                      <p className="truncate text-xs text-[#A1A1AA] transition-colors group-hover:text-[#A78BFA]">
                        Open Profile
                      </p>
                    </div>
                  </div>

                  <ArrowUpRight
                    className="h-4 w-4 shrink-0 text-[#A1A1AA] transition-all duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#60A5FA]"
                    aria-hidden="true"
                  />
                </a>
              </TiltCard>
            </ScrollReveal>
          ))}
        </div>
      ) : (
        <ScrollReveal delayMs={60}>
          <div className="mt-8 rounded-2xl border border-white/[0.08] bg-[#11111B]/65 px-6 py-7 backdrop-blur-md sm:px-8">
            <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
              <div className="space-y-1">
                <p className="font-display text-base font-semibold text-[#F8FAFC]">
                  Social Profiles Ready to Connect
                </p>
                <p className="text-sm leading-relaxed text-[#A1A1AA]">
                  All nine platform cards (LinkedIn, GitHub, Instagram,
                  Linktree, Facebook, X, Behance, Dribbble, YouTube) remain
                  hidden until real URLs are added in the centralized social
                  configuration.
                </p>
              </div>
              <span
                aria-hidden="true"
                className="hidden h-2.5 w-2.5 shrink-0 rotate-45 bg-gradient-to-tr from-[#8B5CF6] to-[#3B82F6] sm:block"
              />
            </div>
          </div>
        </ScrollReveal>
      )}
    </section>
  );
}
