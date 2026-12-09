import React from 'react';
import { educationEntry, experienceData } from '../data/experience';

const ExperienceSection = () => {
  return (
    <section id="experience" className="py-16 sm:py-24 border-b border-hairline transition-colors duration-150">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="mb-10">
          <p className="font-mono text-xs uppercase tracking-[0.08em] text-accent font-medium mb-2">
            02 / WORK EXPERIENCE &amp; EDUCATION
          </p>
          <h2 className="text-2xl sm:text-3xl font-semibold tracking-[-0.025em] text-ink">
            Engineering ledger.
          </h2>
        </div>

        {/* Clean Vertical Ledger */}
        <div className="bg-surface border border-hairline rounded-xl divide-y divide-hairline">
          {experienceData.map((entry) => (
            <div
              key={entry.id}
              className="p-6 sm:p-8 grid grid-cols-1 md:grid-cols-12 gap-5 md:gap-8"
            >
              {/* Left Monospace Ledger Column */}
              <div className="md:col-span-4 space-y-1.5">
                <div className="font-mono text-xs font-medium text-accent">
                  {entry.period}
                </div>
                <h3 className="text-lg font-semibold text-ink">
                  {entry.organization}
                </h3>
                <p className="font-mono text-xs text-muted">
                  {entry.location}
                </p>
              </div>

              {/* Right Roles & Responsibilities Column */}
              <div className="md:col-span-8 space-y-4">
                <div className="space-y-2">
                  {entry.roles.map((role) => (
                    <div
                      key={role.title}
                      className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-hairline last:border-b-0 last:pb-0"
                    >
                      <div className="flex items-center gap-2.5">
                        <span className="text-sm sm:text-base font-semibold text-ink">
                          {role.title}
                        </span>
                        {role.badge && (
                          <span className="font-mono text-[10px] uppercase tracking-[0.05em] px-2 py-0.5 rounded bg-accent-tint border border-accent-border text-accent font-medium">
                            {role.badge}
                          </span>
                        )}
                      </div>
                      <span className="font-mono text-xs text-muted">
                        {role.timeframe}
                      </span>
                    </div>
                  ))}
                </div>

                <p className="text-sm text-slate leading-relaxed">
                  {entry.summary}
                </p>

                <ul className="space-y-2 pt-1">
                  {entry.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm leading-relaxed"
                    >
                      <span
                        className="w-1.5 h-1.5 rounded-full bg-accent mt-2 shrink-0"
                        aria-hidden="true"
                      />
                      <span className="text-slate">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}

          {/* Brief Single-Line Education Entry at Bottom of Timeline */}
          <div className="px-6 py-4 sm:px-8 bg-nested/60 flex flex-col sm:flex-row sm:items-center justify-between gap-2 rounded-b-xl">
            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-sm">
              <span className="font-mono text-xs uppercase tracking-[0.06em] text-muted">
                Education:
              </span>
              <span className="font-medium text-ink">
                {educationEntry.institution}
              </span>
              <span className="text-muted" aria-hidden="true">
                &mdash;
              </span>
              <span className="text-slate">{educationEntry.degree}</span>
            </div>
            <span className="font-mono text-xs text-muted shrink-0">
              {educationEntry.period}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ExperienceSection;
