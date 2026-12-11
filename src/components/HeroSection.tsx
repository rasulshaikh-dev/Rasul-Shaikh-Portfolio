import React, { useEffect, useState } from 'react';
import { ArrowDown, ArrowRight, Download, MapPin,
} from 'lucide-react';

import { PROFILE } from '../data/portfolioData';
import { GitHubIcon, LinkedInIcon } from './TechIcon';
import profilePic from '../assets/projects/profile.jpg';

interface HeroSectionProps {
  onViewProjects: () => void;
  onOpenResume: () => void;
}

export function HeroSection({
  onViewProjects,
  onOpenResume,
}: HeroSectionProps) {
  const [localPortraitPreview, setLocalPortraitPreview] =
    useState<string | null>(null);

  // Clean up temporary uploaded photo URL
  useEffect(() => {
    return () => {
      if (localPortraitPreview) {
        URL.revokeObjectURL(localPortraitPreview);
      }
    };
  }, [localPortraitPreview]);

  // Display uploaded photo or default profile photo
  const activePortraitUrl = localPortraitPreview ?? profilePic;

  // Handle photo upload
  const handlePortraitSelect = (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = event.target.files?.[0];

    if (!file) return;

    if (localPortraitPreview) {
      URL.revokeObjectURL(localPortraitPreview);
    }

    setLocalPortraitPreview(URL.createObjectURL(file));
  };

  return (
    <section
      id="home"
      className="relative border-b border-slate-200/80 bg-slate-50 py-14 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">

        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-14">

          {/* LEFT COLUMN */}
          <div className="lg:col-span-7">

            {/* Availability and Location */}
            <div className="mb-5 flex flex-col items-start gap-1.5 text-sm font-medium text-blue-900 sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-3 sm:gap-y-1">

              <span>{PROFILE.availability}</span>

              <span
                aria-hidden="true"
                className="hidden text-slate-300 sm:inline"
              >
                ·
              </span>

              <span className="inline-flex items-center gap-1.5 text-slate-600 font-normal">
                <MapPin
                  className="h-3.5 w-3.5 text-slate-500"
                  aria-hidden="true"
                />
                {PROFILE.location}
              </span>

            </div>

            {/* Name */}
            <p className="text-base font-semibold tracking-tight text-slate-800 sm:text-lg">
              {PROFILE.name}
            </p>

            {/* Main Heading */}
            <h1 className="mt-2 font-display text-4xl font-bold tracking-tight text-slate-950 [text-wrap:balance] sm:text-5xl lg:text-[3.5rem] lg:leading-[1.08]">
              {PROFILE.title}
            </h1>

            {/* Introduction */}
            <p className="mt-6 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg sm:leading-relaxed">
              {PROFILE.intro}
            </p>

            {/* ACTION BUTTONS */}
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-3.5">

              {/* Projects Button */}
              <a
                href="#projects"
                onClick={(e) => {
                  e.preventDefault();
                  onViewProjects();
                }}
                className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg bg-blue-900 px-5 py-2.5 text-sm font-semibold text-white transition-colors duration-150 hover:bg-blue-800 whitespace-nowrap shrink-0 sm:w-auto focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-900"
              >
                <span>View My Projects</span>
                <ArrowRight
                  className="h-4 w-4"
                  aria-hidden="true"
                />
              </a>

              {/* Resume Button */}
              {PROFILE.resumePdfUrl ? (
                <a
                  href={PROFILE.resumePdfUrl}
                  download="Rasul-Shaikh-Frontend-Developer-Resume.pdf"
                  className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-800 transition-colors duration-150 hover:border-slate-400 hover:bg-slate-100/70 whitespace-nowrap shrink-0 sm:w-auto focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-900"
                >
                  <Download
                    className="h-4 w-4 text-slate-700"
                    aria-hidden="true"
                  />
                  <span>Download Resume</span>
                </a>
              ) : (
                <button
                  type="button"
                  onClick={onOpenResume}
                  className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-800 transition-colors duration-150 hover:border-slate-400 hover:bg-slate-100/70 whitespace-nowrap shrink-0 sm:w-auto focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-900"
                >
                  <Download
                    className="h-4 w-4 text-slate-700"
                    aria-hidden="true"
                  />
                  <span>Download Resume</span>
                </button>
              )}

            </div>

            {/* SOCIAL PROFILES */}
            <div className="mt-8 flex items-center gap-5 border-t border-slate-200/80 pt-6">

              <span className="text-xs font-medium uppercase tracking-wider text-slate-500">
                Profiles
              </span>

              {/* LinkedIn */}
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Rasul Shaikh on LinkedIn"
                className="inline-flex items-center gap-2 text-sm font-medium text-slate-700 transition-colors hover:text-blue-900 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-900"
              >
                <LinkedInIcon className="h-4 w-4" />
                <span>LinkedIn</span>
              </a>

              {/* GitHub */}
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Rasul Shaikh on GitHub"
                className="inline-flex items-center gap-2 text-sm font-medium text-slate-700 transition-colors hover:text-blue-900 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-900"
              >
                <GitHubIcon className="h-4 w-4" />
                <span>GitHub</span>
              </a>

            </div>
          </div>

          {/* RIGHT COLUMN: PROFILE PHOTO */}
          <div className="lg:col-span-5">

            <div className="mx-auto max-w-xs lg:max-w-sm">

              <div className="relative overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">

                {/* Your Profile Image */}
                <div className="aspect-[4/5] w-full bg-slate-100">

                  <img
                    src={activePortraitUrl}
                    alt="Portrait of Rasul Shaikh, Frontend Developer"
                    className="h-full w-full object-cover object-top"
                  />

                </div>

                {/* Upload Photo Option */}
               
              </div>

            </div>
          </div>

        </div>

        {/* SCROLL INDICATOR */}
        <div className="mt-12 flex justify-center sm:mt-16">

          <a
            href="#about"
            onClick={(e) => {
              e.preventDefault();
              document
                .getElementById('about')
                ?.scrollIntoView({ behavior: 'smooth' });
            }}
            className="inline-flex items-center gap-2 text-xs font-medium tracking-wide text-slate-500 transition-colors hover:text-blue-900 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-900"
          >
            <span>Scroll to explore</span>

            <ArrowDown
              className="h-3.5 w-3.5"
              aria-hidden="true"
            />

          </a>

        </div>

      </div>
    </section>
  );
}
