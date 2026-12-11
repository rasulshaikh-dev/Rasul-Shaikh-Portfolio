import React, { useEffect } from 'react';
import { Printer, X } from 'lucide-react';
import {
  CERTIFICATION,
  EDUCATION,
  PROFILE,
  PROJECTS,
  ProjectItem,
  SKILL_GROUPS,
} from '../data/portfolioData';

interface ResumeModalProps {
  open: boolean;
  onClose: () => void;
}

export function ResumeModal({ open, onClose }: ResumeModalProps) {
  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="resume-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="flex max-h-[90vh] w-full max-w-3xl flex-col overflow-hidden rounded-xl border border-slate-200 bg-white shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-slate-200 px-6 py-4">
          <div>
            <h2
              id="resume-modal-title"
              className="font-display text-lg font-bold text-slate-950"
            >
              Resume Preview — {PROFILE.name}
            </h2>
            <p className="text-xs text-slate-500">
              <code className="font-mono text-slate-700">
                {PROFILE.expectedResumePath}
              </code>
              .
            </p>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-2 rounded-lg bg-blue-900 px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-blue-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-900"
            >
              <Printer className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Print / Save PDF</span>
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close resume preview"
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 text-slate-600 transition-colors hover:bg-slate-100 hover:text-slate-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-900"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        <div className="overflow-y-auto bg-slate-50 p-6">
          <div
            id="resume-print-sheet"
            className="mx-auto max-w-2xl rounded-lg border border-slate-200 bg-white p-8 text-slate-900"
          >
            <header className="border-b border-slate-200 pb-4">
              <h3 className="font-display text-2xl font-bold text-slate-950">
                {PROFILE.name}
              </h3>
              <p className="mt-1 text-sm font-semibold text-blue-900">
                {PROFILE.title}
              </p>
              <p className="mt-2 text-xs text-slate-600">
                {PROFILE.location} · {PROFILE.email} · {PROFILE.phone}
              </p>
              <p className="mt-1 text-xs text-slate-600">
                LinkedIn: {PROFILE.linkedin} · GitHub: {PROFILE.github}
              </p>
            </header>

            <section className="mt-5">
              <h4 className="text-xs font-bold uppercase tracking-wider text-blue-900">
                Summary
              </h4>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-700">
                {PROFILE.intro}
              </p>
            </section>

            <section className="mt-5">
              <h4 className="text-xs font-bold uppercase tracking-wider text-blue-900">
                Technical Skills
              </h4>
              <div className="mt-2 space-y-1.5 text-sm text-slate-700">
                {SKILL_GROUPS.map((group) => (
                  <p key={group.id}>
                    <span className="font-semibold text-slate-900">
                      {group.category}:
                    </span>{' '}
                    {group.items.map((item) => item.name).join(', ')}
                  </p>
                ))}
              </div>
            </section>

            <section className="mt-5">
              <h4 className="text-xs font-bold uppercase tracking-wider text-blue-900">
                Projects
              </h4>
              <div className="mt-2 space-y-3">
                {PROJECTS.map((project) => (
                  <div key={project.id}>
                    <p className="text-sm font-semibold text-slate-900">
                      {project.title} —{' '}
                      <span className="font-normal text-slate-600">
                        {project.category}
                      </span>
                    </p>
                    <p className="mt-0.5 text-xs leading-relaxed text-slate-600">
                      {project.description}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            <section className="mt-5">
              <h4 className="text-xs font-bold uppercase tracking-wider text-blue-900">
                Education
              </h4>
              <div className="mt-2 space-y-2 text-sm">
                {EDUCATION.map((edu) => (
                  <div
                    key={edu.id}
                    className="flex flex-wrap items-baseline justify-between gap-2"
                  >
                    <div>
                      <span className="font-semibold text-slate-900">
                        {edu.degree}
                      </span>{' '}
                      <span className="text-slate-600">· {edu.institution}</span>
                    </div>
                    <span className="font-mono text-xs tabular-nums text-slate-700">
                      {edu.period} · {edu.metricLabel}: {edu.metricValue}
                    </span>
                  </div>
                ))}
              </div>
            </section>

            <section className="mt-5">
              <h4 className="text-xs font-bold uppercase tracking-wider text-blue-900">
                Certification
              </h4>
              <p className="mt-1.5 text-sm text-slate-800">
                <span className="font-semibold">{CERTIFICATION.title}</span> —{' '}
                {CERTIFICATION.institute} ({CERTIFICATION.year})
              </p>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}

interface MissingAssetModalProps {
  request: { project: ProjectItem; target: 'github' | 'demo' } | null;
  onClose: () => void;
}

export function MissingAssetModal({
  request,
  onClose,
}: MissingAssetModalProps) {
  useEffect(() => {
    if (!request) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [request, onClose]);

  if (!request) return null;

  const { project, target } = request;
  const fieldName = target === 'github' ? 'githubUrl' : 'liveDemoUrl';
  const label = target === 'github' ? 'GitHub Repository URL' : 'Live Demo URL';

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="missing-asset-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md rounded-xl border border-slate-200 bg-white p-6 shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-blue-900">
              Input Required
            </p>
            <h2
              id="missing-asset-title"
              className="mt-1 font-display text-lg font-bold text-slate-950"
            >
              {project.title} — {label}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close dialog"
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 text-slate-600 transition-colors hover:bg-slate-100 hover:text-slate-900"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <p className="mt-3 text-sm leading-relaxed text-slate-600">
          To avoid invented links, this button stays unlinked until you add your
          genuine {label.toLowerCase()}. Update{' '}
          <code className="rounded border border-slate-200 bg-slate-50 px-1.5 py-0.5 font-mono text-xs text-slate-800">
            {project.id}.{fieldName}
          </code>{' '}
          and its verified{' '}
          <code className="rounded border border-slate-200 bg-slate-50 px-1.5 py-0.5 font-mono text-xs text-slate-800">
            technologies
          </code>{' '}
          array inside{' '}
          <code className="rounded border border-slate-200 bg-slate-50 px-1.5 py-0.5 font-mono text-xs text-slate-800">
            src/data/portfolioData.ts
          </code>
          .
        </p>

        <div className="mt-5 flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg bg-blue-900 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-blue-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-900"
          >
            Got it
          </button>
        </div>
      </div>
    </div>
  );
}

interface ScreenshotLightboxProps {
  preview: { project: ProjectItem; imageUrl: string } | null;
  onClose: () => void;
}

export function ScreenshotLightboxModal({
  preview,
  onClose,
}: ScreenshotLightboxProps) {
  useEffect(() => {
    if (!preview) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [preview, onClose]);

  if (!preview) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="lightbox-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 p-4 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="w-full max-w-5xl overflow-hidden rounded-xl border border-slate-700 bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-slate-200 px-5 py-3.5">
          <div>
            <h2
              id="lightbox-title"
              className="font-display text-base font-bold text-slate-950"
            >
              {preview.project.title}
            </h2>
            <p className="text-xs text-slate-500">{preview.project.category}</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close screenshot preview"
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 text-slate-700 transition-colors hover:bg-slate-100"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
        <div className="max-h-[80vh] overflow-auto bg-slate-100 p-4">
          <img
            src={preview.imageUrl}
            alt={`${preview.project.title} full interface screenshot`}
            referrerPolicy="no-referrer"
            className="mx-auto max-h-[72vh] w-auto rounded-lg border border-slate-200 object-contain"
          />
        </div>
      </div>
    </div>
  );
}
