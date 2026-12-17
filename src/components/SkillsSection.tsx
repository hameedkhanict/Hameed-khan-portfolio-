import { useState } from 'react';
import {
  SKILL_CATEGORIES,
  type SkillCategory,
  type SkillCategoryId,
} from '../data/portfolioData';
import { ParallaxAccent, ScrollReveal, TiltCard } from './MotionPrimitives';
import { TechLogoIcon } from './TechIcons';

const ACCENT_STYLES: Record<
  SkillCategory['accent'],
  {
    indexColor: string;
    glow: string;
    iconSurface: string;
  }
> = {
  purple: {
    indexColor: 'text-[#A78BFA]',
    glow: 'from-[#8B5CF6]/20 via-[#8B5CF6]/5 to-transparent',
    iconSurface: 'border-[#8B5CF6]/25 bg-[#8B5CF6]/10',
  },
  blue: {
    indexColor: 'text-[#60A5FA]',
    glow: 'from-[#3B82F6]/20 via-[#3B82F6]/5 to-transparent',
    iconSurface: 'border-[#3B82F6]/25 bg-[#3B82F6]/10',
  },
  violet: {
    indexColor: 'text-[#C4B5FD]',
    glow: 'from-[#A78BFA]/20 via-[#3B82F6]/8 to-transparent',
    iconSurface: 'border-[#A78BFA]/25 bg-[#A78BFA]/10',
  },
  indigo: {
    indexColor: 'text-[#818CF8]',
    glow: 'from-[#6366F1]/20 via-[#8B5CF6]/8 to-transparent',
    iconSurface: 'border-[#6366F1]/25 bg-[#6366F1]/10',
  },
};

export function SkillsSection() {
  const [selectedCategory, setSelectedCategory] = useState<
    'all' | SkillCategoryId
  >('all');

  const visibleCategories =
    selectedCategory === 'all'
      ? SKILL_CATEGORIES
      : SKILL_CATEGORIES.filter((cat) => cat.id === selectedCategory);

  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="relative z-10 mx-auto max-w-7xl scroll-mt-20 px-4 py-14 sm:px-6 sm:py-18 lg:px-8"
    >
      {/* Subtle Parallax Blue/Purple Accent */}
      <ParallaxAccent
        speed={0.05}
        className="pointer-events-none absolute top-24 left-0 h-72 w-72 rounded-full blur-[120px]"
      >
        <div
          className="h-full w-full rounded-full"
          style={{
            background:
              'radial-gradient(circle, rgba(59, 130, 246, 0.14) 0%, rgba(139, 92, 246, 0.08) 50%, transparent 75%)',
          }}
        />
      </ParallaxAccent>

      <ScrollReveal>
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="font-display text-sm font-semibold tracking-wide text-[#A78BFA]">
              Skills &amp; Workflow
            </p>
            <h2
              id="skills-heading"
              className="font-display mt-3 text-balance text-3xl font-bold tracking-tight text-[#F8FAFC] sm:text-4xl"
            >
              Skills &amp; Development Workflow
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#A1A1AA] sm:text-lg">
              The tools, platforms, and AI-assisted workflow I use to design,
              build, and deploy modern websites.
            </p>
          </div>

          {/* Interactive Category Filter Control */}
          <div
            role="tablist"
            aria-label="Filter technical skills by category"
            className="flex flex-wrap items-center gap-1.5 rounded-xl border border-white/[0.08] bg-[#11111B]/80 p-1.5 backdrop-blur-md"
          >
            <button
              type="button"
              role="tab"
              aria-selected={selectedCategory === 'all'}
              onClick={() => setSelectedCategory('all')}
              className={`min-h-[40px] rounded-lg px-3.5 py-1.5 text-xs sm:text-sm font-medium whitespace-nowrap shrink-0 transition-all duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#8B5CF6] ${
                selectedCategory === 'all'
                  ? 'bg-gradient-to-r from-[#8B5CF6] to-[#3B82F6] text-[#F8FAFC] shadow-[0_4px_16px_rgba(139,92,246,0.3)]'
                  : 'text-[#A1A1AA] hover:text-[#F8FAFC]'
              }`}
            >
              All Categories
            </button>
            {SKILL_CATEGORIES.map((category) => {
              const active = selectedCategory === category.id;
              return (
                <button
                  key={category.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedCategory(category.id)}
                  className={`min-h-[40px] rounded-lg px-3.5 py-1.5 text-xs sm:text-sm font-medium whitespace-nowrap shrink-0 transition-all duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#8B5CF6] ${
                    active
                      ? 'bg-gradient-to-r from-[#8B5CF6] to-[#3B82F6] text-[#F8FAFC] shadow-[0_4px_16px_rgba(139,92,246,0.3)]'
                      : 'text-[#A1A1AA] hover:text-[#F8FAFC]'
                  }`}
                >
                  {category.title}
                </button>
              );
            })}
          </div>
        </div>
      </ScrollReveal>

      {/* Four Visually Distinct Skill Categories */}
      <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-2">
        {visibleCategories.map((category, catIdx) => {
          const style = ACCENT_STYLES[category.accent];
          return (
            <ScrollReveal
              key={category.id}
              delayMs={catIdx * 90}
              className={
                selectedCategory !== 'all' ? 'lg:col-span-2' : 'h-full'
              }
            >
              <div className="relative h-full overflow-hidden rounded-2xl border border-white/[0.08] bg-[#11111B]/60 p-6 backdrop-blur-md sm:p-8">
                {/* Subtle category ambient header gradient */}
                <div
                  aria-hidden="true"
                  className={`pointer-events-none absolute inset-x-0 top-0 h-32 bg-gradient-to-b ${style.glow}`}
                />

                <div className="relative z-10">
                  <div className="flex items-baseline justify-between gap-4 border-b border-white/[0.07] pb-5">
                    <div>
                      <div className="flex items-center gap-2.5">
                        <span
                          className={`font-display text-sm font-bold tabular-nums ${style.indexColor}`}
                        >
                          {category.index}.
                        </span>
                        <h3 className="font-display text-xl font-bold tracking-tight text-[#F8FAFC]">
                          {category.title}
                        </h3>
                      </div>
                      <p className="mt-1.5 text-sm leading-relaxed text-[#A1A1AA]">
                        {category.subtitle}
                      </p>
                    </div>
                  </div>

                  {/* Technology Cards Grid */}
                  <div
                    className={`mt-6 grid grid-cols-1 gap-3.5 sm:grid-cols-2 ${
                      selectedCategory !== 'all' ? 'lg:grid-cols-3' : ''
                    }`}
                  >
                    {category.skills.map((skill) => (
                      <TiltCard
                        key={skill.id}
                        maxTiltDeg={5}
                        className="group p-4"
                      >
                        <div className="flex items-center gap-3.5">
                          <div
                            className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border ${style.iconSurface} transition-transform duration-200 group-hover:scale-105`}
                          >
                            <TechLogoIcon icon={skill.icon} />
                          </div>
                          <div className="min-w-0">
                            <p className="font-display truncate text-sm font-semibold text-[#F8FAFC] sm:text-base">
                              {skill.name}
                            </p>
                            {skill.note && (
                              <p className="truncate text-xs text-[#A1A1AA]">
                                {skill.note}
                              </p>
                            )}
                          </div>
                        </div>
                      </TiltCard>
                    ))}
                  </div>
                </div>
              </div>
            </ScrollReveal>
          );
        })}
      </div>
    </section>
  );
}
