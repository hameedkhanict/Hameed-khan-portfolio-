import { ArrowRight, MessageSquare } from 'lucide-react';
import { SITE_CONFIG } from '../config/siteConfig';
import type { SectionId } from '../types/navigation';
import { HeroOrbScene } from './HeroOrbScene';

interface HeroSectionProps {
  onNavigate: (section: SectionId) => void;
}

export function HeroSection({ onNavigate }: HeroSectionProps) {
  return (
    <section
      id="home"
      aria-labelledby="hero-heading"
      className="relative z-10 mx-auto flex min-h-[calc(100vh-4rem)] max-w-7xl items-center px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20"
    >
      <div className="grid w-full grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
        {/* Left Column: Editorial Introduction, Headline & Actions */}
        <div className="flex flex-col items-start lg:col-span-6 xl:col-span-6">
          {/* Professional availability indicator (unboxed, no pulsing dot) */}
          <div className="mb-6 flex items-center gap-2.5 text-sm font-medium text-[#A1A1AA]">
            <span
              aria-hidden="true"
              className="inline-block h-2 w-2 rotate-45 bg-gradient-to-tr from-[#8B5CF6] to-[#3B82F6]"
            />
            <span>Available for new web development projects</span>
            <span aria-hidden="true" className="text-white/25">
              ·
            </span>
            <span className="text-[#F8FAFC]/80">
              {SITE_CONFIG.location ?? SITE_CONFIG.locationPlaceholder}
            </span>
          </div>

          {/* Small introduction */}
          <p className="font-display mb-4 text-sm sm:text-base font-semibold uppercase tracking-wider text-[#A78BFA]">
            HELLO, I&apos;M {SITE_CONFIG.developerName}
          </p>

          {/* Main headline */}
          <h1
            id="hero-heading"
            className="font-display max-w-2xl text-balance text-4xl font-extrabold leading-[1.08] tracking-tight text-[#F8FAFC] sm:text-5xl lg:text-[3.25rem] xl:text-[3.65rem]"
          >
            Building{' '}
            <span className="bg-gradient-to-r from-[#A78BFA] via-[#8B5CF6] to-[#3B82F6] bg-clip-text text-transparent">
              Digital Experiences
            </span>{' '}
            That Make Businesses{' '}
            <span className="bg-gradient-to-r from-[#8B5CF6] to-[#3B82F6] bg-clip-text text-transparent">
              Stand Out.
            </span>
          </h1>

          {/* Professional description */}
          <p className="mt-6 max-w-xl text-base leading-relaxed text-[#A1A1AA] sm:text-lg sm:leading-relaxed">
            I&apos;m a {SITE_CONFIG.roleTitle} based in{' '}
            {SITE_CONFIG.location ?? SITE_CONFIG.locationPlaceholder}, focused
            on building modern, responsive, high-performance websites and digital
            experiences for businesses.
          </p>

          {/* Primary & Secondary Call-to-Action Buttons */}
          <div className="mt-9 flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={() => onNavigate('projects')}
              className="group inline-flex min-h-[48px] items-center justify-center gap-2.5 rounded-xl bg-gradient-to-r from-[#8B5CF6] to-[#3B82F6] px-6 py-3 text-sm sm:text-base font-semibold text-[#F8FAFC] whitespace-nowrap shrink-0 shadow-[0_8px_30px_rgba(139,92,246,0.32)] transition-all duration-150 hover:brightness-110 hover:shadow-[0_10px_36px_rgba(139,92,246,0.48)] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8B5CF6] cursor-pointer"
            >
              <span>Explore My Work</span>
              <ArrowRight
                className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </button>

            <button
              type="button"
              onClick={() => onNavigate('contact')}
              className="inline-flex min-h-[48px] items-center justify-center gap-2.5 rounded-xl border border-white/[0.12] bg-[#11111B]/85 px-6 py-3 text-sm sm:text-base font-semibold text-[#F8FAFC] whitespace-nowrap shrink-0 transition-all duration-150 hover:border-[#8B5CF6]/50 hover:bg-[#161624] hover:shadow-[0_4px_24px_rgba(59,130,246,0.16)] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3B82F6] cursor-pointer"
            >
              <MessageSquare
                className="h-4 w-4 text-[#A78BFA]"
                aria-hidden="true"
              />
              <span>Let&apos;s Talk</span>
            </button>
          </div>
        </div>

        {/* Right Column: Interactive 3D Visual Experience */}
        <div className="relative flex items-center justify-center lg:col-span-6 xl:col-span-6">
          {/* Soft atmospheric glow seated behind the WebGL canvas */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-6 rounded-full opacity-75 blur-[88px]"
            style={{
              background:
                'radial-gradient(circle at 45% 45%, rgba(139, 92, 246, 0.28) 0%, rgba(59, 130, 246, 0.16) 45%, rgba(8, 8, 13, 0) 75%)',
            }}
          />

          {/* Subtle glass framing accent ring behind the 3D sphere */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute h-[76%] w-[76%] max-h-[440px] max-w-[440px] rounded-full border border-white/[0.05] bg-gradient-to-b from-white/[0.02] to-transparent"
          />

          <div className="relative z-10 h-[360px] w-full sm:h-[440px] lg:h-[540px] xl:h-[580px]">
            <HeroOrbScene />
          </div>
        </div>
      </div>
    </section>
  );
}
