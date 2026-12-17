import { OVERVIEW_STATS } from '../data/portfolioData';
import {
  AnimatedCounter,
  ParallaxAccent,
  ScrollReveal,
  TiltCard,
} from './MotionPrimitives';
import { Stat3DIcon } from './TechIcons';

export function OverviewSection() {
  return (
    <section
      id="overview"
      aria-labelledby="overview-heading"
      className="relative z-10 mx-auto max-w-7xl scroll-mt-20 px-4 py-14 sm:px-6 sm:py-18 lg:px-8"
    >
      {/* Subtle Parallax Background Glow */}
      <ParallaxAccent
        speed={-0.05}
        className="pointer-events-none absolute -top-12 right-8 h-64 w-64 rounded-full blur-[110px]"
      >
        <div
          className="h-full w-full rounded-full"
          style={{
            background:
              'radial-gradient(circle, rgba(139, 92, 246, 0.16) 0%, rgba(59, 130, 246, 0.08) 50%, transparent 75%)',
          }}
        />
      </ParallaxAccent>

      <ScrollReveal>
        <div className="mx-auto max-w-2xl text-center">
          <p className="font-display text-sm font-semibold tracking-wide text-[#A78BFA]">
            Developer Overview
          </p>
          <h2
            id="overview-heading"
            className="font-display mt-3 text-balance text-3xl font-bold tracking-tight text-[#F8FAFC] sm:text-4xl"
          >
            My Development Journey
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#A1A1AA] sm:text-lg">
            A quick look at my workflow, capabilities, and focus areas.
          </p>
        </div>
      </ScrollReveal>

      <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {OVERVIEW_STATS.map((stat, idx) => (
          <ScrollReveal key={stat.id} delayMs={idx * 80} className="h-full">
            <TiltCard className="h-full p-6 sm:p-7">
              <div className="flex h-full flex-col justify-between gap-6">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex h-14 w-14 items-center justify-center rounded-xl border border-white/[0.08] bg-gradient-to-br from-[#8B5CF6]/15 via-[#11111B] to-[#3B82F6]/15 shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]">
                    <Stat3DIcon kind={stat.id} />
                  </div>
                  <span className="font-display text-xs font-medium tracking-wide text-[#A1A1AA]/70 tabular-nums">
                    0{idx + 1}
                  </span>
                </div>

                <div>
                  <div className="font-display text-3xl font-extrabold tracking-tight text-[#F8FAFC] sm:text-4xl">
                    <span className="bg-gradient-to-r from-[#F8FAFC] via-[#E2E8F0] to-[#A78BFA] bg-clip-text text-transparent">
                      <AnimatedCounter
                        value={stat.numericValue}
                        suffix={stat.suffix}
                        placeholder={stat.placeholder}
                      />
                    </span>
                  </div>
                  <h3 className="font-display mt-2 text-base font-semibold text-[#F8FAFC]">
                    {stat.label}
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed text-[#A1A1AA]">
                    {stat.caption}
                  </p>
                </div>
              </div>
            </TiltCard>
          </ScrollReveal>
        ))}
      </div>
    </section>
  );
}
