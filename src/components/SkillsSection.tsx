import React from 'react';
import { SKILL_GROUPS } from '../data/portfolioData';
import { Reveal } from './Reveal';
import { SkillIcon } from './TechIcon';

export function SkillsSection() {
  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="border-b border-slate-200/80 bg-slate-50 py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-widest text-blue-900">
            Technical Skills
          </p>
          <h2
            id="skills-heading"
            className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-950 [text-wrap:balance] sm:text-4xl"
          >
            Technologies I Work With
          </h2>
          <p className="mt-3 text-base leading-relaxed text-slate-600">
            The languages, styling frameworks, design tools, and development
            utilities I use to craft responsive frontend experiences.
          </p>
        </div>

        <div className="mt-12 space-y-12">
          {SKILL_GROUPS.map((group) => (
            <Reveal key={group.id}>
              <div className="flex flex-col gap-1 border-b border-slate-200 pb-3 sm:flex-row sm:items-baseline sm:justify-between">
                <h3 className="font-display text-lg font-semibold text-slate-900">
                  {group.category}
                </h3>
                <p className="text-sm text-slate-500">{group.description}</p>
              </div>

              <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {group.items.map((skill) => (
                  <div
                    key={skill.name}
                    className="flex items-start gap-4 rounded-xl border border-slate-200 bg-white p-4 transition-colors duration-150 hover:border-blue-900/30"
                  >
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-slate-100 text-blue-900">
                      <SkillIcon name={skill.name} className="h-5 w-5" />
                    </div>
                    <div className="min-w-0">
                      <h4 className="font-display text-sm font-semibold text-slate-900">
                        {skill.name}
                      </h4>
                      <p className="mt-1 text-xs leading-relaxed text-slate-600">
                        {skill.role}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
