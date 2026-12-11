import React from 'react';
import { Award } from 'lucide-react';
import { CERTIFICATION } from '../data/portfolioData';
import { Reveal } from './Reveal';

export function CertificationSection() {
  return (
    <section
      id="certification"
      aria-labelledby="certification-heading"
      className="border-b border-slate-200/80 bg-white py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold uppercase tracking-widest text-blue-900">
              Training
            </p>
            <h2
              id="certification-heading"
              className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-950 [text-wrap:balance] sm:text-4xl"
            >
              Certifications
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-600">
              Structured technical coursework supporting my foundation in web
              development and modern frontend interfaces.
            </p>
          </div>

          <Reveal className="lg:col-span-7">
            <article className="rounded-xl border border-slate-200 bg-slate-50/60 p-6 sm:p-8">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-900 text-white">
                    <Award className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <span className="text-sm font-semibold text-slate-800">
                    {CERTIFICATION.institute}
                  </span>
                </div>
                <span className="font-mono text-sm font-medium tabular-nums text-blue-900">
                  {CERTIFICATION.year}
                </span>
              </div>

              <h3 className="mt-5 font-display text-xl font-bold tracking-tight text-slate-950 sm:text-2xl">
                {CERTIFICATION.title}
              </h3>

              <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
                {CERTIFICATION.focusNote}
              </p>
            </article>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
