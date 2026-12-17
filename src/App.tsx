/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { X } from 'lucide-react';
import { AmbientBackground } from './components/AmbientBackground';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { MarqueeStrip } from './components/MarqueeStrip';
import { OverviewSection } from './components/OverviewSection';
import { AboutSection } from './components/AboutSection';
import { SkillsSection } from './components/SkillsSection';
import { ServicesSection } from './components/ServicesSection';
import { ProjectsSection } from './components/ProjectsSection';
import { ExperienceSection } from './components/ExperienceSection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { SocialSection } from './components/SocialSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { HameedAssistant } from './components/HameedAssistant';
import { ShareModal } from './components/ShareModal';
import { SectionDivider } from './components/MotionPrimitives';
import type { SectionId } from './types/navigation';

interface NoticeState {
  title: string;
  body: string;
}

export default function App() {
  const [activeSection, setActiveSection] = useState<SectionId>('home');
  const [notice, setNotice] = useState<NoticeState | null>(null);
  const [shareOpen, setShareOpen] = useState(false);

  useEffect(() => {
    if (!notice) return;
    const timer = window.setTimeout(() => {
      setNotice(null);
    }, 3800);
    return () => window.clearTimeout(timer);
  }, [notice]);

  // Keep Navbar active indicator synced across all primary portfolio sections
  useEffect(() => {
    const trackedIds: SectionId[] = [
      'home',
      'about',
      'skills',
      'services',
      'projects',
      'contact',
    ];
    const elements = trackedIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const id = entry.target.id as SectionId;
            setActiveSection(id);
          }
        }
      },
      {
        rootMargin: '-35% 0px -45% 0px',
        threshold: 0.05,
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const handleNavigate = (section: SectionId) => {
    if (section === 'home') {
      setActiveSection('home');
      setNotice(null);
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    const target = document.getElementById(section);
    if (target) {
      setActiveSection(section);
      setNotice(null);
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleDemoPlaceholderClick = (projectTitle: string) => {
    setNotice({
      title: projectTitle,
      body: 'is an editable slot — add your live website URL in portfolio data when ready.',
    });
  };

  return (
    <div className="page-enter-fade relative min-h-screen overflow-x-clip bg-[#08080D] text-[#F8FAFC]">
      <AmbientBackground />

      <div className="relative z-10 flex min-h-screen flex-col">
        <Navbar activeSection={activeSection} onNavigate={handleNavigate} />

        <main className="flex-1">
          <HeroSection onNavigate={handleNavigate} />

          <MarqueeStrip />

          <OverviewSection />

          <SectionDivider />
          <AboutSection onNavigate={handleNavigate} />

          <SectionDivider />
          <SkillsSection />

          <SectionDivider />
          <ServicesSection onNavigate={handleNavigate} />

          <SectionDivider />
          <ProjectsSection
            onDemoPlaceholderClick={handleDemoPlaceholderClick}
            onNavigate={handleNavigate}
          />

          <MarqueeStrip className="my-2" />
          <ExperienceSection />

          <SectionDivider />
          <TestimonialsSection onNavigate={handleNavigate} />

          <SectionDivider />
          <ContactSection onOpenShare={() => setShareOpen(true)} />

          <SectionDivider />
          <SocialSection onOpenShare={() => setShareOpen(true)} />
        </main>

        <Footer
          onNavigate={handleNavigate}
          onOpenShare={() => setShareOpen(true)}
        />
      </div>

      {/* Multilingual AI Assistant Widget (bottom-left) */}
      <HameedAssistant />

      {/* Persistent Official Green WhatsApp Contact Button (bottom-right) */}
      <FloatingWhatsApp onNavigate={handleNavigate} />

      {/* Social Share Panel */}
      <ShareModal open={shareOpen} onClose={() => setShareOpen(false)} />

      {/* Non-intrusive accessible notice positioned clear of the WhatsApp button */}
      {notice && (
        <div
          role="status"
          aria-live="polite"
          className="fixed right-4 bottom-24 z-50 flex max-w-sm items-center justify-between gap-4 rounded-xl border border-white/[0.12] bg-[#11111B]/95 px-4 py-3 text-sm text-[#F8FAFC] shadow-[0_12px_40px_rgba(0,0,0,0.55)] backdrop-blur-md sm:right-7"
        >
          <p className="leading-snug text-[#A1A1AA]">
            <span className="font-semibold text-[#F8FAFC]">{notice.title}</span>{' '}
            {notice.body}
          </p>
          <button
            type="button"
            aria-label="Dismiss notification"
            onClick={() => setNotice(null)}
            className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg text-[#A1A1AA] transition-colors hover:bg-white/[0.08] hover:text-[#F8FAFC] focus-visible:outline-2 focus-visible:outline-[#8B5CF6] cursor-pointer"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      )}
    </div>
  );
}
