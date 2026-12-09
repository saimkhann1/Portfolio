import React from 'react';
import { approachPillars } from '../data/capabilities';

const ApproachSection = () => {
  return (
    <section id="approach" className="py-16 sm:py-24 border-b border-hairline transition-colors duration-150">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="mb-10 max-w-2xl">
          <p className="font-mono text-xs uppercase tracking-[0.08em] text-accent font-medium mb-2">
            03 / HOW I BUILD
          </p>
          <h2 className="text-2xl sm:text-3xl font-semibold tracking-[-0.025em] text-ink mb-3">
            Engineering &amp; design approach.
          </h2>
          <p className="text-sm sm:text-base text-slate leading-relaxed">
            Software holds up over time when database integrity, interface clarity, and
            codebase structure are treated as one continuous system.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {approachPillars.map((pillar) => (
            <div
              key={pillar.number}
              className="bg-surface border border-hairline hover:border-hairline-hover transition-colors duration-150 rounded-xl p-6 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between pb-4 mb-4 border-b border-hairline">
                  <span className="font-mono text-sm font-semibold text-accent">
                    {pillar.number}.
                  </span>
                  <span className="font-mono text-[10px] uppercase tracking-[0.06em] text-muted">
                    PRINCIPLE
                  </span>
                </div>
                <h3 className="text-lg font-semibold text-ink mb-2.5">
                  {pillar.title}
                </h3>
                <p className="text-sm text-slate leading-relaxed">
                  {pillar.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ApproachSection;
