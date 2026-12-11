import React, { useCallback, useEffect, useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { CertificationSection } from './components/CertificationSection';
import { ContactSection } from './components/ContactSection';
import { EducationSection } from './components/EducationSection';
import { HeroSection } from './components/HeroSection';
import {
  MissingAssetModal,
  ResumeModal,
  ScreenshotLightboxModal,
} from './components/Modals';
import { Navbar } from './components/Navbar';
import { ProjectsSection } from './components/ProjectsSection';
import { SkillsSection } from './components/SkillsSection';
import { NAV_ITEMS, ProjectItem } from './data/portfolioData';
import { resolveActiveSection } from './utils/scrollSpy';

export default function App() {
  const [activeSection, setActiveSection] = useState<string>('home');
  const [resumeOpen, setResumeOpen] = useState(false);
  const [missingAssetRequest, setMissingAssetRequest] = useState<{
    project: ProjectItem;
    target: 'github' | 'demo';
  } | null>(null);
  const [lightboxPreview, setLightboxPreview] = useState<{
    project: ProjectItem;
    imageUrl: string;
  } | null>(null);

  const handleNavigate = useCallback((sectionId: string) => {
    setActiveSection(sectionId);
    const target = document.getElementById(sectionId);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  useEffect(() => {
    const updateActiveSection = () => {
      const offsets = NAV_ITEMS.map((item) => {
        const el = document.getElementById(item.id);
        return {
          id: item.id,
          top: el ? el.offsetTop : 0,
        };
      });

      const resolved = resolveActiveSection(
        offsets,
        window.scrollY,
        140,
        window.innerHeight,
        document.documentElement.scrollHeight
      );
      setActiveSection(resolved);
    };

    updateActiveSection();
    window.addEventListener('scroll', updateActiveSection, { passive: true });
    window.addEventListener('resize', updateActiveSection, { passive: true });
    return () => {
      window.removeEventListener('scroll', updateActiveSection);
      window.removeEventListener('resize', updateActiveSection);
    };
  }, []);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-blue-900 focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
      >
        Skip to main content
      </a>

      <Navbar activeSection={activeSection} onNavigate={handleNavigate} />

      <main id="main-content">
        <HeroSection
          onViewProjects={() => handleNavigate('projects')}
          onOpenResume={() => setResumeOpen(true)}
        />
        <AboutSection />
        <SkillsSection />
        <ProjectsSection
          onMissingProjectAsset={(project, target) =>
            setMissingAssetRequest({ project, target })
          }
          onExpandScreenshot={(project, imageUrl) =>
            setLightboxPreview({ project, imageUrl })
          }
        />
        <EducationSection />
        <CertificationSection />
        <ContactSection />
      </main>

      <ResumeModal open={resumeOpen} onClose={() => setResumeOpen(false)} />
      <MissingAssetModal
        request={missingAssetRequest}
        onClose={() => setMissingAssetRequest(null)}
      />
      <ScreenshotLightboxModal
        preview={lightboxPreview}
        onClose={() => setLightboxPreview(null)}
      />
    </div>
  );
}
