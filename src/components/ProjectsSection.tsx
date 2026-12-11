import React, { useEffect, useState } from 'react';
import { ArrowUpRight, ImagePlus, Maximize2 } from 'lucide-react';
import { PROJECTS, ProjectItem } from '../data/portfolioData';
import { Reveal } from './Reveal';
import { GitHubIcon } from './TechIcon';

interface ProjectsSectionProps {
  onMissingProjectAsset: (project: ProjectItem, target: 'github' | 'demo') => void;
  onExpandScreenshot: (project: ProjectItem, imageUrl: string) => void;
}

export function ProjectsSection({
  onMissingProjectAsset,
  onExpandScreenshot,
}: ProjectsSectionProps) {
  const [localPreviews, setLocalPreviews] = useState<Record<string, string>>({});

  useEffect(() => {
    return () => {
      Object.values(localPreviews).forEach((url) => URL.revokeObjectURL(url));
    };
  }, [localPreviews]);

  const handleLocalScreenshot = (
    projectId: string,
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = event.target.files?.[0];
    if (!file) return;
    setLocalPreviews((prev) => {
      if (prev[projectId]) {
        URL.revokeObjectURL(prev[projectId]);
      }
      return {
        ...prev,
        [projectId]: URL.createObjectURL(file),
      };
    });
  };

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="border-b border-slate-200/80 bg-white py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-widest text-blue-900">
            Featured Projects
          </p>
          <h2
            id="projects-heading"
            className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-950 [text-wrap:balance] sm:text-4xl"
          >
            Projects I&apos;ve Built
          </h2>
          <p className="mt-3 text-base leading-relaxed text-slate-600">
            Selected frontend applications focused on intuitive navigation,
            structured interfaces, and clean user journeys.
          </p>
        </div>

        <div className="mt-12 space-y-10">
          {PROJECTS.map((project, index) => {
            const activeScreenshot =
              project.screenshotUrl ?? localPreviews[project.id] ?? null;

            return (
              <Reveal
                key={project.id}
                as="article"
                className="group grid grid-cols-1 overflow-hidden rounded-xl border border-slate-200 bg-slate-50/40 transition-colors duration-200 hover:border-slate-300 lg:grid-cols-12"
              >
                {/* Project Visual Preview (Consistent 16:10 Container) */}
                <div className="border-b border-slate-200 bg-slate-100 lg:col-span-7 lg:border-b-0 lg:border-r">
                  <div className="relative aspect-[16/10] w-full overflow-hidden">
                    {activeScreenshot ? (
                      <>
                        <img
                          src={activeScreenshot}
                          alt={`${project.title} — ${project.category} screenshot`}
                          referrerPolicy="no-referrer"
                          className="h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.02]"
                        />
                        <button
                          type="button"
                          onClick={() => onExpandScreenshot(project, activeScreenshot)}
                          aria-label={`Expand ${project.title} screenshot`}
                          className="absolute right-3 bottom-3 inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white/95 px-3 py-1.5 text-xs font-semibold text-slate-800 shadow-sm transition-colors hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-900"
                        >
                          <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Expand</span>
                        </button>
                      </>
                    ) : (
                      <div className="flex h-full w-full flex-col items-center justify-center bg-slate-100 px-6 py-8 text-center">
                        <span className="font-mono text-xs font-medium text-slate-500">
                          0{index + 1} · {project.category}
                        </span>
                        <p className="mt-2 font-display text-lg font-semibold text-slate-900">
                          {project.title} Screenshot Needed
                        </p>
                        <p className="mt-1.5 max-w-md text-xs leading-relaxed text-slate-600">
                          Add an actual screenshot at{' '}
                          <code className="rounded border border-slate-200 bg-white px-1.5 py-0.5 font-mono text-[11px] text-slate-800">
                            {project.expectedScreenshotPath}
                          </code>{' '}
                          to showcase the real interface here.
                        </p>
                        <label className="mt-4 inline-flex cursor-pointer items-center gap-2 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-slate-800 transition-colors hover:bg-slate-50 focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-blue-900">
                          <ImagePlus className="h-3.5 w-3.5 text-blue-900" aria-hidden="true" />
                          <span>Preview Screenshot Locally</span>
                          <input
                            type="file"
                            accept="image/*"
                            onChange={(e) => handleLocalScreenshot(project.id, e)}
                            className="sr-only"
                          />
                        </label>
                      </div>
                    )}
                  </div>
                </div>

                {/* Project Content Column */}
                <div className="flex flex-col justify-between bg-white p-6 sm:p-8 lg:col-span-5">
                  <div>
                    <div className="flex items-center gap-2 text-xs font-medium text-slate-500">
                      <span className="font-mono tabular-nums text-blue-900">
                        0{index + 1}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{project.category}</span>
                    </div>

                    <h3 className="mt-2 font-display text-2xl font-bold tracking-tight text-slate-950">
                      {project.title}
                    </h3>

                    <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
                      {project.description}
                    </p>

                    {/* Unboxed Technology Metadata */}
                    <div className="mt-5 border-t border-slate-100 pt-4">
                      <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                        Technologies
                      </p>
                      {project.technologies && project.technologies.length > 0 ? (
                        <p className="mt-1.5 text-sm font-medium text-slate-800">
                          {project.technologies.join(' · ')}
                        </p>
                      ) : (
                        <p className="mt-1.5 text-xs text-slate-500">
                          Requires input in{' '}
                          <code className="font-mono text-slate-700">
                            src/data/portfolioData.ts
                          </code>{' '}
                          based on actual implementation.
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Project Actions */}
                  <div className="mt-7 flex flex-wrap items-center gap-3 pt-2">
                    {project.githubUrl ? (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[40px] items-center justify-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-800 transition-colors hover:border-slate-400 hover:bg-slate-50 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-900"
                      >
                        <GitHubIcon className="h-4 w-4" />
                        <span>GitHub</span>
                      </a>
                    ) : (
                      <button
                        type="button"
                        onClick={() => onMissingProjectAsset(project, 'github')}
                        aria-label={`GitHub repository URL needed for ${project.title}`}
                        className="inline-flex min-h-[40px] items-center justify-center gap-2 rounded-lg border border-dashed border-slate-300 bg-slate-50 px-4 py-2 text-sm font-medium text-slate-700 transition-colors hover:border-blue-900/40 hover:bg-white hover:text-blue-900 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-900"
                      >
                        <GitHubIcon className="h-4 w-4 text-slate-500" />
                        <span>GitHub · URL Needed</span>
                      </button>
                    )}

                    {project.liveDemoUrl ? (
                      <a
                        href={project.liveDemoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[40px] items-center justify-center gap-1.5 rounded-lg bg-blue-900 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-blue-800 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-900"
                      >
                        <span>Live Demo</span>
                        <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                      </a>
                    ) : (
                      <button
                        type="button"
                        onClick={() => onMissingProjectAsset(project, 'demo')}
                        aria-label={`Live demo URL needed for ${project.title}`}
                        className="inline-flex min-h-[40px] items-center justify-center gap-1.5 rounded-lg border border-dashed border-blue-900/30 bg-blue-50/50 px-4 py-2 text-sm font-medium text-blue-900 transition-colors hover:bg-blue-50 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-900"
                      >
                        <span>Live Demo · URL Needed</span>
                        <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                      </button>
                    )}
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
