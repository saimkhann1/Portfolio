import React from 'react';
import { capabilitiesMatrix } from '../data/capabilities';

const CapabilitiesSection = () => {
  return (
    <section id="capabilities" className="py-16 sm:py-24 border-b border-hairline transition-colors duration-150">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="mb-10">
          <p className="font-mono text-xs uppercase tracking-[0.08em] text-accent font-medium mb-2">
            04 / TECHNICAL CAPABILITIES MATRIX
          </p>
          <h2 className="text-2xl sm:text-3xl font-semibold tracking-[-0.025em] text-ink">
            Tools &amp; technologies used in production.
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {capabilitiesMatrix.map((group) => (
            <div
              key={group.category}
              className="bg-surface border border-hairline hover:border-hairline-hover transition-colors duration-150 rounded-xl overflow-hidden"
            >
              <div className="px-5 py-3.5 bg-nested border-b border-hairline flex items-center justify-between">
                <h3 className="text-sm font-semibold text-ink">
                  {group.category}
                </h3>
                <span className="font-mono text-[10px] text-muted">
                  {group.code}
                </span>
              </div>
              <ul className="divide-y divide-hairline px-5 py-1">
                {group.items.map((item) => (
                  <li
                    key={item}
                    className="py-2.5 font-mono text-xs flex items-center justify-between gap-2"
                  >
                    <span className="text-slate">{item}</span>
                    <span
                      className="w-1 h-1 rounded-full bg-accent/70 shrink-0"
                      aria-hidden="true"
                    />
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CapabilitiesSection;
