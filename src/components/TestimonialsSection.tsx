import { MessageSquareQuote, ArrowRight } from 'lucide-react';
import { TESTIMONIALS } from '../data/portfolioData';
import type { SectionId } from '../types/navigation';
import { ScrollReveal, TiltCard } from './MotionPrimitives';

interface TestimonialsSectionProps {
  onNavigate: (section: SectionId) => void;
}

export function TestimonialsSection({ onNavigate }: TestimonialsSectionProps) {
  const publishedTestimonials = TESTIMONIALS.filter(
    (item) =>
      item.published &&
      item.quote.trim().length > 0 &&
      item.clientName.trim().length > 0
  );

  return (
    <section
      id="testimonials"
      aria-labelledby="testimonials-heading"
      className="relative z-10 mx-auto max-w-7xl scroll-mt-20 px-4 py-14 sm:px-6 sm:py-18 lg:px-8"
    >
      <ScrollReveal>
        <div className="mx-auto max-w-2xl text-center">
          <p className="font-display text-sm font-semibold tracking-wide text-[#A78BFA]">
            Client Feedback
          </p>
          <h2
            id="testimonials-heading"
            className="font-display mt-3 text-balance text-3xl font-bold tracking-tight text-[#F8FAFC] sm:text-4xl"
          >
            What People Say
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#A1A1AA] sm:text-lg">
            Verified feedback from collaborations and digital product builds.
          </p>
        </div>
      </ScrollReveal>

      {publishedTestimonials.length > 0 ? (
        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {publishedTestimonials.map((item, idx) => (
            <ScrollReveal key={item.id} delayMs={idx * 85} className="h-full">
              <TiltCard maxTiltDeg={4} className="h-full p-6 sm:p-7">
                <figure className="flex h-full flex-col justify-between gap-6">
                  <div>
                    <MessageSquareQuote
                      className="h-8 w-8 text-[#A78BFA]/80"
                      aria-hidden="true"
                    />
                    <blockquote className="mt-4 text-base leading-relaxed text-[#F8FAFC]/90">
                      &ldquo;{item.quote}&rdquo;
                    </blockquote>
                  </div>

                  <figcaption className="border-t border-white/[0.08] pt-4">
                    <p className="font-display text-sm font-bold text-[#F8FAFC]">
                      {item.clientName}
                    </p>
                    <p className="mt-0.5 text-xs text-[#A1A1AA]">
                      {item.roleOrCompany}
                      {item.projectContext ? ` · ${item.projectContext}` : ''}
                    </p>
                  </figcaption>
                </figure>
              </TiltCard>
            </ScrollReveal>
          ))}
        </div>
      ) : (
        <ScrollReveal delayMs={80}>
          <div className="mx-auto mt-10 max-w-3xl rounded-2xl border border-white/[0.08] bg-[#11111B]/65 p-8 text-center backdrop-blur-md sm:p-10">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl border border-[#8B5CF6]/25 bg-[#8B5CF6]/10">
              <MessageSquareQuote
                className="h-6 w-6 text-[#A78BFA]"
                aria-hidden="true"
              />
            </div>
            <h3 className="font-display mt-5 text-lg font-semibold text-[#F8FAFC]">
              Ready for Verified Client Reviews
            </h3>
            <p className="mx-auto mt-2 max-w-xl text-sm leading-relaxed text-[#A1A1AA] sm:text-base">
              Empty testimonial placeholders stay hidden until genuine client
              feedback is published. Looking to collaborate on your next web
              project?
            </p>
            <div className="mt-6 flex justify-center">
              <button
                type="button"
                onClick={() => onNavigate('contact')}
                className="group inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-white/[0.12] bg-[#08080D]/70 px-5 py-2.5 text-sm font-semibold text-[#F8FAFC] transition-all duration-150 hover:border-[#8B5CF6]/55 hover:bg-[#161624] focus-visible:outline-2 focus-visible:outline-[#8B5CF6] cursor-pointer"
              >
                <span>Start a Project Conversation</span>
                <ArrowRight
                  className="h-4 w-4 text-[#A78BFA] transition-transform duration-150 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </button>
            </div>
          </div>
        </ScrollReveal>
      )}
    </section>
  );
}
