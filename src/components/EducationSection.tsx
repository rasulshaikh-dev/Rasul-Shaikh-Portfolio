import React from 'react';
import { GraduationCap } from 'lucide-react';
import { EDUCATION } from '../data/portfolioData';
import { Reveal } from './Reveal';

export function EducationSection() {
  return (
    <section
      id="education"
      aria-labelledby="education-heading"
      className="border-b border-slate-200/80 bg-slate-50 py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-widest text-blue-900">
            Academic Background
          </p>
          <h2
            id="education-heading"
            className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-950 [text-wrap:balance] sm:text-4xl"
          >
            Education
          </h2>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-3">
          {EDUCATION.map((item) => (
            <Reveal
              key={item.id}
              as="article"
              className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-6 transition-colors duration-150 hover:border-blue-900/30"
            >
              <div>
                <div className="flex items-center justify-between gap-3">
                  <span className="font-mono text-xs font-medium tabular-nums text-blue-900">
                    {item.period}
                  </span>
                  <GraduationCap
                    className="h-4 w-4 shrink-0 text-slate-400"
                    aria-hidden="true"
                  />
                </div>

                <h3 className="mt-4 font-display text-lg font-bold leading-snug text-slate-950">
                  {item.degree}
                </h3>
                <p className="mt-2 text-sm text-slate-600">{item.institution}</p>
              </div>

              <div className="mt-6 flex items-baseline justify-between border-t border-slate-100 pt-4 text-sm">
                <span className="text-slate-500">{item.metricLabel}</span>
                <span className="font-mono font-semibold tabular-nums text-slate-900">
                  {item.metricValue}
                </span>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
