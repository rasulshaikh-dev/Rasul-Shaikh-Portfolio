import React from 'react';
import { ABOUT_HIGHLIGHTS } from '../data/portfolioData';
import { Reveal } from './Reveal';

export function AboutSection() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="border-b border-slate-200/80 bg-white py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Narrative Column */}
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold uppercase tracking-widest text-blue-900">
              About
            </p>
            <h2
              id="about-heading"
              className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-950 [text-wrap:balance] sm:text-4xl"
            >
              A Little About Me
            </h2>

            <div className="mt-6 space-y-4 text-base leading-relaxed text-slate-600">
              <p>
                I am a Bachelor of Computer Applications (BCA) student at SRTM
                University, Nanded, currently based in Pune, Maharashtra, and
                preparing to launch my career as a Frontend Developer.
              </p>
              <p>
                My focus is on building modern, responsive, and accessible web
                applications using React, TypeScript, and clean CSS architecture.
                I care deeply about how an interface feels to use—clear visual
                hierarchy, readable typography, dependable layout behavior across
                screen sizes, and maintainable code underneath.
              </p>
              <p>
                I approach every project with an eagerness to learn, refine edge
                cases, and bridge thoughtful UI/UX principles with solid frontend
                engineering fundamentals.
              </p>
            </div>
          </div>

          {/* Key Focus Areas */}
          <div className="lg:col-span-7">
            <div className="divide-y divide-slate-200 border-t border-b border-slate-200">
              {ABOUT_HIGHLIGHTS.map((item, index) => (
                <div
                  key={item.title}
                  className="grid grid-cols-1 gap-2 py-5 sm:grid-cols-12 sm:gap-6"
                >
                  <div className="flex items-baseline gap-3 sm:col-span-5">
                    <span className="font-mono text-xs font-medium tabular-nums text-blue-900">
                      0{index + 1}
                    </span>
                    <h3 className="font-display text-base font-semibold text-slate-900">
                      {item.title}
                    </h3>
                  </div>
                  <p className="text-sm leading-relaxed text-slate-600 sm:col-span-7">
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
