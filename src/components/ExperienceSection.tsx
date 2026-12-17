import {
  EXPERIENCE_TIMELINE,
  WORK_PROCESS_STEPS,
} from '../data/portfolioData';
import { ParallaxAccent, ScrollReveal, TiltCard } from './MotionPrimitives';
import { Process3DIcon } from './TechIcons';

export function ExperienceSection() {
  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="relative z-10 mx-auto max-w-7xl scroll-mt-20 px-4 py-14 sm:px-6 sm:py-18 lg:px-8"
    >
      {/* Subtle Parallax Accent Glow */}
      <ParallaxAccent
        speed={-0.04}
        className="pointer-events-none absolute top-28 right-8 h-72 w-72 rounded-full blur-[125px]"
      >
        <div
          className="h-full w-full rounded-full"
          style={{
            background:
              'radial-gradient(circle, rgba(139, 92, 246, 0.14) 0%, rgba(59, 130, 246, 0.08) 55%, transparent 80%)',
          }}
        />
      </ParallaxAccent>

      <ScrollReveal>
        <div className="max-w-2xl">
          <p className="font-display text-sm font-semibold tracking-wide text-[#A78BFA]">
            Experience &amp; Workflow
          </p>
          <h2
            id="experience-heading"
            className="font-display mt-3 text-balance text-3xl font-bold tracking-tight text-[#F8FAFC] sm:text-4xl"
          >
            My Experience &amp; Approach
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#A1A1AA] sm:text-lg">
            How I grow as an engineer and bring digital products from concept to
            launch.
          </p>
        </div>
      </ScrollReveal>

      {/* Modern Vertical Timeline */}
      <div className="relative mt-12">
        {/* Vertical Spine */}
        <div
          aria-hidden="true"
          className="absolute top-3 bottom-3 left-4 w-px bg-gradient-to-b from-[#8B5CF6]/70 via-[#3B82F6]/50 to-transparent sm:left-6"
        />

        <div className="space-y-8">
          {EXPERIENCE_TIMELINE.map((entry, idx) => (
            <ScrollReveal key={entry.id} delayMs={idx * 85}>
              <div className="relative pl-12 sm:pl-16">
                {/* Static Geometric Timeline Node */}
                <span
                  aria-hidden="true"
                  className="absolute top-7 left-[10px] flex h-3.5 w-3.5 items-center justify-center rotate-45 border border-[#A78BFA] bg-[#08080D] shadow-[0_0_14px_rgba(139,92,246,0.55)] sm:left-[18px]"
                >
                  <span className="h-1.5 w-1.5 bg-gradient-to-tr from-[#8B5CF6] to-[#3B82F6]" />
                </span>

                <TiltCard maxTiltDeg={3} className="p-6 sm:p-8">
                  <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-baseline">
                    <span className="text-xs font-semibold tracking-wide text-[#A78BFA]">
                      {entry.phase}
                    </span>
                    <span className="text-xs text-[#A1A1AA]">
                      {entry.subtitle}
                    </span>
                  </div>

                  <h3 className="font-display mt-2.5 text-xl font-bold tracking-tight text-[#F8FAFC] sm:text-2xl">
                    {entry.title}
                  </h3>
                  <p className="mt-3 max-w-3xl text-sm leading-relaxed text-[#A1A1AA] sm:text-base">
                    {entry.description}
                  </p>

                  <ul className="mt-5 grid grid-cols-1 gap-2.5 border-t border-white/[0.07] pt-4 text-sm text-[#E2E8F0]/85 md:grid-cols-2">
                    {entry.focusPoints.map((point) => (
                      <li key={point} className="flex items-start gap-2.5">
                        <span
                          aria-hidden="true"
                          className="mt-2 h-1.5 w-1.5 shrink-0 rotate-45 bg-gradient-to-r from-[#8B5CF6] to-[#3B82F6]"
                        />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </TiltCard>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>

      {/* Four-Step Work Process */}
      <div className="mt-14">
        <ScrollReveal>
          <div className="flex flex-col justify-between gap-4 border-t border-white/[0.08] pt-12 sm:flex-row sm:items-end">
            <div>
              <p className="font-display text-sm font-semibold tracking-wide text-[#60A5FA]">
                Work Process
              </p>
              <h3 className="font-display mt-2 text-2xl font-bold tracking-tight text-[#F8FAFC] sm:text-3xl">
                From Idea to Final Delivery
              </h3>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-[#A1A1AA]">
              A structured four-phase workflow built for clarity, quality, and
              predictable delivery.
            </p>
          </div>
        </ScrollReveal>

        <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {WORK_PROCESS_STEPS.map((step, idx) => (
            <ScrollReveal
              key={step.number}
              delayMs={idx * 80}
              className="h-full"
            >
              <TiltCard maxTiltDeg={5} className="group h-full p-6">
                <div className="flex h-full flex-col justify-between gap-5">
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-white/[0.08] bg-gradient-to-br from-[#8B5CF6]/15 via-[#11111B] to-[#3B82F6]/15 transition-transform duration-200 group-hover:scale-105">
                      <Process3DIcon kind={step.icon} />
                    </div>
                    <span className="font-display text-lg font-extrabold tracking-tight bg-gradient-to-r from-[#A78BFA] to-[#60A5FA] bg-clip-text text-transparent tabular-nums">
                      {step.number}
                    </span>
                  </div>

                  <div>
                    <h4 className="font-display text-lg font-bold text-[#F8FAFC]">
                      {step.number} — {step.title}
                    </h4>
                    <p className="mt-2 text-sm leading-relaxed text-[#A1A1AA]">
                      {step.description}
                    </p>
                  </div>
                </div>
              </TiltCard>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
