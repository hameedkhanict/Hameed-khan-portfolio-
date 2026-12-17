import { ArrowUpRight } from 'lucide-react';
import { SERVICES_LIST } from '../data/portfolioData';
import type { SectionId } from '../types/navigation';
import { ParallaxAccent, ScrollReveal, TiltCard } from './MotionPrimitives';
import { Service3DIcon } from './TechIcons';

interface ServicesSectionProps {
  onNavigate: (section: SectionId) => void;
}

export function ServicesSection({ onNavigate }: ServicesSectionProps) {
  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="relative z-10 mx-auto max-w-7xl scroll-mt-20 px-4 py-14 sm:px-6 sm:py-18 lg:px-8"
    >
      {/* Subtle Parallax Glow */}
      <ParallaxAccent
        speed={-0.04}
        className="pointer-events-none absolute top-10 right-4 h-72 w-72 rounded-full blur-[120px]"
      >
        <div
          className="h-full w-full rounded-full"
          style={{
            background:
              'radial-gradient(circle, rgba(139, 92, 246, 0.15) 0%, rgba(59, 130, 246, 0.08) 55%, transparent 80%)',
          }}
        />
      </ParallaxAccent>

      <ScrollReveal>
        <div className="mx-auto max-w-2xl text-center">
          <p className="font-display text-sm font-semibold tracking-wide text-[#A78BFA]">
            Services
          </p>
          <h2
            id="services-heading"
            className="font-display mt-3 text-balance text-3xl font-bold tracking-tight text-[#F8FAFC] sm:text-4xl"
          >
            What I Can Do For You
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#A1A1AA] sm:text-lg">
            Modern digital solutions designed to help businesses grow.
          </p>
        </div>
      </ScrollReveal>

      <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {SERVICES_LIST.map((service, idx) => (
          <ScrollReveal
            key={service.id}
            delayMs={idx * 75}
            className="h-full"
          >
            <TiltCard maxTiltDeg={5} className="group h-full p-6 sm:p-7">
              {/* Subtle animated ambient glow on hover */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-14 -right-14 h-40 w-40 rounded-full bg-gradient-to-br from-[#8B5CF6]/25 to-[#3B82F6]/20 opacity-0 blur-2xl transition-opacity duration-300 group-hover:opacity-100"
              />

              <div className="relative z-10 flex h-full flex-col justify-between gap-6">
                <div>
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex h-14 w-14 items-center justify-center rounded-xl border border-white/[0.08] bg-gradient-to-br from-[#8B5CF6]/15 via-[#11111B] to-[#3B82F6]/15 shadow-[inset_0_1px_0_rgba(255,255,255,0.08)] transition-transform duration-200 group-hover:scale-105">
                      <Service3DIcon kind={service.id} />
                    </div>
                    <span className="font-display text-xs font-semibold tracking-wide text-[#A1A1AA]/70 tabular-nums">
                      {service.index}
                    </span>
                  </div>

                  <h3 className="font-display mt-6 text-xl font-bold tracking-tight text-[#F8FAFC]">
                    {service.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#A1A1AA] sm:text-base">
                    {service.description}
                  </p>
                </div>

                <div className="flex items-center justify-between gap-3 border-t border-white/[0.07] pt-4">
                  <span className="text-xs font-medium text-[#A1A1AA]">
                    {service.focusLabel}
                  </span>
                  <button
                    type="button"
                    aria-label={`Inquire about ${service.title}`}
                    onClick={() => onNavigate('contact')}
                    className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-white/[0.1] bg-white/[0.03] text-[#F8FAFC] transition-all duration-150 hover:border-[#8B5CF6]/60 hover:bg-[#8B5CF6]/15 hover:text-white focus-visible:outline-2 focus-visible:outline-[#8B5CF6] cursor-pointer"
                  >
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </TiltCard>
          </ScrollReveal>
        ))}
      </div>
    </section>
  );
}
