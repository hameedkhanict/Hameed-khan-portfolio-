import { useState } from 'react';
import { ArrowRight, Code2, Layers } from 'lucide-react';
import { SITE_CONFIG } from '../config/siteConfig';
import { ABOUT_CONTENT } from '../data/portfolioData';
import type { SectionId } from '../types/navigation';
import { ParallaxAccent, ScrollReveal, TiltCard } from './MotionPrimitives';

interface AboutSectionProps {
  onNavigate: (section: SectionId) => void;
}

export function AboutSection({ onNavigate }: AboutSectionProps) {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="relative z-10 mx-auto max-w-7xl scroll-mt-20 px-4 py-14 sm:px-6 sm:py-18 lg:px-8"
    >
      <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
        {/* Left Column: Premium Developer Profile Visual with Subtle 3D Framing */}
        <div className="relative lg:col-span-5">
          <ParallaxAccent speed={0.04}>
            <ScrollReveal>
              <div className="relative mx-auto max-w-sm lg:max-w-[390px]">
                {/* Ambient purple & blue depth behind visual */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -inset-4 rounded-3xl opacity-60 blur-2xl"
                  style={{
                    background:
                      'radial-gradient(circle at 30% 25%, rgba(139, 92, 246, 0.25), rgba(59, 130, 246, 0.14) 55%, transparent 80%)',
                  }}
                />

                {/* Offset architectural 3D wireframe frame behind card */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-3 -bottom-3 h-full w-full rounded-2xl border border-[#8B5CF6]/20 bg-[#11111B]/30"
                />

                <TiltCard maxTiltDeg={4} className="p-2.5">
                  <div className="relative aspect-[4/4.6] w-full overflow-hidden rounded-xl bg-[#0B0B13]">
                    {!imgFailed ? (
                      <img
                        src={ABOUT_CONTENT.profileVisual.src}
                        alt={ABOUT_CONTENT.profileVisual.alt}
                        loading="lazy"
                        referrerPolicy="no-referrer"
                        onError={() => setImgFailed(true)}
                        className="h-full w-full object-cover object-center transition-transform duration-500 hover:scale-[1.03]"
                      />
                    ) : (
                      <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#11111B] via-[#17132B] to-[#08080D] p-8 text-center">
                        <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-[#8B5CF6]/30 bg-[#8B5CF6]/10">
                          <Code2
                            className="h-8 w-8 text-[#A78BFA]"
                            aria-hidden="true"
                          />
                        </div>
                        <p className="font-display mt-4 text-lg font-semibold text-[#F8FAFC]">
                          {SITE_CONFIG.developerName}
                        </p>
                        <p className="mt-1 text-sm text-[#A1A1AA]">
                          {SITE_CONFIG.roleTitle}
                        </p>
                      </div>
                    )}

                    {/* Measured bottom contrast scrim for clean caption legibility */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#08080D]/95 via-[#08080D]/55 to-transparent"
                    />

                    {/* Unboxed editorial caption overlay */}
                    <div className="absolute inset-x-0 bottom-0 flex items-center justify-between gap-4 px-5 py-4">
                      <div>
                        <p className="font-display text-sm font-semibold text-[#F8FAFC]">
                          {SITE_CONFIG.developerName}
                        </p>
                        <p className="text-xs text-[#A1A1AA]">
                          {SITE_CONFIG.roleTitle}
                          {SITE_CONFIG.location ? ` · ${SITE_CONFIG.location}` : ''}
                        </p>
                      </div>
                      <span
                        aria-hidden="true"
                        className="h-2 w-2 rotate-45 bg-gradient-to-tr from-[#8B5CF6] to-[#3B82F6]"
                      />
                    </div>
                  </div>
                </TiltCard>
              </div>
            </ScrollReveal>
          </ParallaxAccent>
        </div>

        {/* Right Column: Introduction, Approach, Focus Areas & Actions */}
        <div className="lg:col-span-7">
          <ScrollReveal delayMs={80}>
            <p className="font-display text-sm font-semibold tracking-wide text-[#A78BFA]">
              {ABOUT_CONTENT.kicker}
            </p>
            <h2
              id="about-heading"
              className="font-display mt-3 text-balance text-3xl font-bold tracking-tight text-[#F8FAFC] sm:text-4xl"
            >
              {ABOUT_CONTENT.heading}
            </h2>

            <p className="mt-6 text-base leading-relaxed text-[#F8FAFC]/90 sm:text-lg sm:leading-relaxed">
              {ABOUT_CONTENT.introduction}
            </p>

            {/* Development Approach */}
            <div className="mt-8 border-t border-white/[0.08] pt-7">
              <h3 className="font-display text-lg font-semibold text-[#F8FAFC]">
                {ABOUT_CONTENT.approachTitle}
              </h3>
              <p className="mt-2.5 text-base leading-relaxed text-[#A1A1AA]">
                {ABOUT_CONTENT.approachDescription}
              </p>
            </div>

            {/* Focus Pillars (Clean hairline structure, zero nested card clutter) */}
            <div className="mt-8 grid grid-cols-1 gap-6 border-t border-white/[0.08] pt-7 sm:grid-cols-3">
              {ABOUT_CONTENT.principles.map((item) => (
                <div key={item.title}>
                  <h4 className="font-display text-sm font-semibold text-[#F8FAFC]">
                    {item.title}
                  </h4>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#A1A1AA]">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>

            {/* Action Buttons: Updated to LET'S CONNECT scrolling smoothly to Contact */}
            <div className="mt-9 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => onNavigate('contact')}
                className="group inline-flex min-h-[48px] items-center justify-center gap-2.5 rounded-xl bg-gradient-to-r from-[#8B5CF6] to-[#3B82F6] px-6 py-3 text-sm sm:text-base font-semibold tracking-wide text-[#F8FAFC] whitespace-nowrap shrink-0 shadow-[0_8px_30px_rgba(139,92,246,0.34)] transition-all duration-150 hover:brightness-110 hover:shadow-[0_10px_38px_rgba(139,92,246,0.5)] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8B5CF6] cursor-pointer"
              >
                <span>LET&apos;S CONNECT</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </button>

              <button
                type="button"
                onClick={() => onNavigate('projects')}
                className="inline-flex min-h-[48px] items-center justify-center gap-2.5 rounded-xl border border-white/[0.12] bg-[#11111B]/85 px-6 py-3 text-sm sm:text-base font-semibold text-[#F8FAFC] whitespace-nowrap shrink-0 transition-all duration-150 hover:border-[#8B5CF6]/50 hover:bg-[#161624] hover:shadow-[0_4px_24px_rgba(59,130,246,0.16)] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3B82F6] cursor-pointer"
              >
                <Layers className="h-4 w-4 text-[#A78BFA]" aria-hidden="true" />
                <span>Explore Projects</span>
              </button>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
