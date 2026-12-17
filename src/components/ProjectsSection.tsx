import { useEffect, useState } from 'react';
import { ArrowRight, ExternalLink, Eye, FolderKanban, Layers, X } from 'lucide-react';
import { PROJECT_SLOTS, type ProjectSlot } from '../data/portfolioData';
import type { SectionId } from '../types/navigation';
import { ParallaxAccent, ScrollReveal, TiltCard } from './MotionPrimitives';

interface ProjectsSectionProps {
  onDemoPlaceholderClick: (projectTitle: string) => void;
  onNavigate: (section: SectionId) => void;
}

export function ProjectsSection({
  onDemoPlaceholderClick,
  onNavigate,
}: ProjectsSectionProps) {
  const [selectedProject, setSelectedProject] = useState<ProjectSlot | null>(
    null
  );
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  // Keep empty project slots hidden from public view until real projects are published
  const publishedProjects = PROJECT_SLOTS.filter(
    (project) => project.published && project.title.trim().length > 0
  );

  useEffect(() => {
    if (!selectedProject) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedProject(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedProject]);

  const markImageFailed = (id: string) => {
    setFailedImages((prev) => ({ ...prev, [id]: true }));
  };

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="relative z-10 mx-auto max-w-7xl scroll-mt-20 px-4 py-14 sm:px-6 sm:py-18 lg:px-8"
    >
      {/* Subtle Parallax Blue/Purple Glow */}
      <ParallaxAccent
        speed={0.05}
        className="pointer-events-none absolute top-16 left-6 h-72 w-72 rounded-full blur-[125px]"
      >
        <div
          className="h-full w-full rounded-full"
          style={{
            background:
              'radial-gradient(circle, rgba(59, 130, 246, 0.14) 0%, rgba(139, 92, 246, 0.08) 50%, transparent 80%)',
          }}
        />
      </ParallaxAccent>

      <ScrollReveal>
        <div className="mx-auto max-w-2xl text-center">
          <p className="font-display text-sm font-semibold tracking-wide text-[#A78BFA]">
            Project Showcase
          </p>
          <h2
            id="projects-heading"
            className="font-display mt-3 text-balance text-3xl font-bold tracking-tight text-[#F8FAFC] sm:text-4xl"
          >
            Selected Projects
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#A1A1AA] sm:text-lg">
            A showcase of digital experiences and solutions.
          </p>
        </div>
      </ScrollReveal>

      {publishedProjects.length > 0 ? (
        <div className="mt-10 grid grid-cols-1 gap-7 md:grid-cols-2">
          {publishedProjects.map((project, idx) => {
            const isImgBroken = failedImages[project.id];
            return (
              <ScrollReveal
                key={project.id}
                delayMs={(idx % 2) * 90}
                className="h-full"
              >
                <TiltCard maxTiltDeg={3.5} className="group h-full p-4 sm:p-5">
                  <article className="flex h-full flex-col justify-between gap-5">
                    <div>
                      <div className="relative aspect-[16/9] w-full overflow-hidden rounded-xl border border-white/[0.08] bg-[#0B0B14]">
                        {!isImgBroken ? (
                          <img
                            src={project.thumbnailUrl}
                            alt={project.thumbnailAlt}
                            loading="lazy"
                            referrerPolicy="no-referrer"
                            onError={() => markImageFailed(project.id)}
                            className="h-full w-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                          />
                        ) : (
                          <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#11111B] via-[#1B1633] to-[#08080D] p-6 text-center">
                            <Layers
                              className="h-9 w-9 text-[#A78BFA]"
                              aria-hidden="true"
                            />
                            <p className="font-display mt-3 text-base font-semibold text-[#F8FAFC]">
                              {project.title}
                            </p>
                          </div>
                        )}

                        <div
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#08080D]/80 via-[#08080D]/25 to-transparent"
                        />
                      </div>

                      <div className="mt-5 flex flex-wrap items-center gap-2 text-xs font-medium text-[#A1A1AA]">
                        <span>{project.category}</span>
                      </div>

                      <h3 className="font-display mt-1.5 text-xl font-bold tracking-tight text-[#F8FAFC] sm:text-2xl">
                        {project.title}
                      </h3>
                      <p className="mt-2.5 text-sm leading-relaxed text-[#A1A1AA] sm:text-base">
                        {project.description}
                      </p>
                    </div>

                    <div className="flex flex-col gap-4 border-t border-white/[0.08] pt-4">
                      <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-medium text-[#E2E8F0]/80">
                        {project.techStack.map((tech, techIdx) => (
                          <span key={tech} className="inline-flex items-center gap-2">
                            <span>{tech}</span>
                            {techIdx < project.techStack.length - 1 && (
                              <span
                                aria-hidden="true"
                                className="text-[#8B5CF6]/70"
                              >
                                ·
                              </span>
                            )}
                          </span>
                        ))}
                      </div>

                      <div className="flex flex-wrap items-center gap-3">
                        {project.demoUrl ? (
                          <a
                            href={project.demoUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex min-h-[42px] items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#8B5CF6] to-[#3B82F6] px-4 py-2 text-xs sm:text-sm font-semibold text-[#F8FAFC] whitespace-nowrap shrink-0 shadow-[0_6px_22px_rgba(139,92,246,0.28)] transition-all duration-150 hover:brightness-110 focus-visible:outline-2 focus-visible:outline-[#8B5CF6]"
                          >
                            <span>Live Demo</span>
                            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                          </a>
                        ) : (
                          <button
                            type="button"
                            onClick={() => onDemoPlaceholderClick(project.title)}
                            className="inline-flex min-h-[42px] items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#8B5CF6] to-[#3B82F6] px-4 py-2 text-xs sm:text-sm font-semibold text-[#F8FAFC] whitespace-nowrap shrink-0 shadow-[0_6px_22px_rgba(139,92,246,0.28)] transition-all duration-150 hover:brightness-110 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-[#8B5CF6] cursor-pointer"
                          >
                            <span>Live Demo</span>
                            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                          </button>
                        )}

                        <button
                          type="button"
                          onClick={() => setSelectedProject(project)}
                          className="inline-flex min-h-[42px] items-center justify-center gap-2 rounded-xl border border-white/[0.12] bg-[#08080D]/60 px-4 py-2 text-xs sm:text-sm font-semibold text-[#F8FAFC] whitespace-nowrap shrink-0 transition-all duration-150 hover:border-[#8B5CF6]/50 hover:bg-[#161624] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-[#3B82F6] cursor-pointer"
                        >
                          <Eye className="h-3.5 w-3.5 text-[#A78BFA]" aria-hidden="true" />
                          <span>Project Details</span>
                        </button>
                      </div>
                    </div>
                  </article>
                </TiltCard>
              </ScrollReveal>
            );
          })}
        </div>
      ) : (
        <ScrollReveal delayMs={70}>
          <div className="mx-auto mt-10 max-w-3xl rounded-2xl border border-white/[0.08] bg-[#11111B]/65 p-8 text-center backdrop-blur-md sm:p-10">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl border border-[#8B5CF6]/25 bg-[#8B5CF6]/10">
              <FolderKanban
                className="h-6 w-6 text-[#A78BFA]"
                aria-hidden="true"
              />
            </div>
            <h3 className="font-display mt-5 text-lg font-semibold text-[#F8FAFC]">
              Project Showcase Ready for Live Demos
            </h3>
            <p className="mx-auto mt-2 max-w-xl text-sm leading-relaxed text-[#A1A1AA] sm:text-base">
              Six editable showcase slots are prepared in the portfolio system
              and stay hidden until real websites and demo links are published.
            </p>
            <div className="mt-6 flex justify-center">
              <button
                type="button"
                onClick={() => onNavigate('contact')}
                className="group inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-white/[0.12] bg-[#08080D]/70 px-5 py-2.5 text-sm font-semibold text-[#F8FAFC] transition-all duration-150 hover:border-[#8B5CF6]/55 hover:bg-[#161624] focus-visible:outline-2 focus-visible:outline-[#8B5CF6] cursor-pointer"
              >
                <span>Discuss Your Website Idea</span>
                <ArrowRight
                  className="h-4 w-4 text-[#A78BFA] transition-transform duration-150 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </button>
            </div>
          </div>
        </ScrollReveal>
      )}

      {/* Accessible Project Details Modal */}
      {selectedProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-project-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#08080D]/80 p-4 backdrop-blur-md"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-white/[0.12] bg-[#11111B] p-6 shadow-[0_24px_80px_rgba(0,0,0,0.7)] sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-medium text-[#A78BFA]">
                  {selectedProject.category}
                </p>
                <h3
                  id="modal-project-title"
                  className="font-display mt-1.5 text-2xl font-bold text-[#F8FAFC]"
                >
                  {selectedProject.title}
                </h3>
              </div>
              <button
                type="button"
                aria-label="Close project details"
                onClick={() => setSelectedProject(null)}
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/[0.1] bg-white/[0.04] text-[#A1A1AA] transition-colors hover:border-[#8B5CF6]/50 hover:text-[#F8FAFC] focus-visible:outline-2 focus-visible:outline-[#8B5CF6] cursor-pointer"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <div className="mt-5 aspect-[16/9] w-full overflow-hidden rounded-xl border border-white/[0.08] bg-[#08080D]">
              {!failedImages[selectedProject.id] ? (
                <img
                  src={selectedProject.thumbnailUrl}
                  alt={selectedProject.thumbnailAlt}
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[#11111B] to-[#08080D]">
                  <Layers className="h-10 w-10 text-[#A78BFA]" aria-hidden="true" />
                </div>
              )}
            </div>

            <p className="mt-6 text-base leading-relaxed text-[#F8FAFC]/90">
              {selectedProject.detailsSummary}
            </p>

            <div className="mt-6 border-t border-white/[0.08] pt-5">
              <h4 className="font-display text-sm font-semibold text-[#F8FAFC]">
                Key Highlights
              </h4>
              <ul className="mt-3 space-y-2 text-sm text-[#A1A1AA]">
                {selectedProject.highlights.map((point) => (
                  <li key={point} className="flex items-start gap-2.5">
                    <span
                      aria-hidden="true"
                      className="mt-2 h-1.5 w-1.5 shrink-0 rotate-45 bg-gradient-to-r from-[#8B5CF6] to-[#3B82F6]"
                    />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-white/[0.08] pt-5">
              <div className="text-xs font-medium text-[#A1A1AA]">
                Stack:{' '}
                <span className="text-[#F8FAFC]">
                  {selectedProject.techStack.join(' · ')}
                </span>
              </div>

              {selectedProject.demoUrl && (
                <a
                  href={selectedProject.demoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[42px] items-center gap-2 rounded-xl bg-gradient-to-r from-[#8B5CF6] to-[#3B82F6] px-5 py-2 text-sm font-semibold text-[#F8FAFC] hover:brightness-110"
                >
                  <span>Visit Live Demo</span>
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                </a>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
