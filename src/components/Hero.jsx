import React from 'react';

const proofMetrics = [
  'Promoted Intern → Full-Stack Dev @ Next Codify',
  'UI/UX Design Systems @ Yaqoob Group',

];

const Hero = () => {
  return (
    <section
      id="top"
      className="pt-14 pb-16 sm:pt-20 sm:pb-24 border-b border-hairline transition-colors duration-150"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1.63fr)_minmax(0,1fr)] gap-10 lg:gap-12 lg:items-stretch">
          {/* Left Column (62% — Work-First Focus) */}
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.08em] text-accent font-medium mb-4">
              FULL-STACK DEVELOPER (LARAVEL &amp; REACT) &bull; UI/UX DESIGNER
            </p>

            <h1 className="text-3xl sm:text-5xl font-semibold tracking-[-0.03em] leading-[1.12] text-ink mb-6 max-w-2xl">
              I build scalable web applications—from database architecture to clean user
              interfaces.
            </h1>

            <p className="text-base sm:text-lg text-slate leading-relaxed max-w-2xl mb-7">
              Product-focused developer with hands-on software house experience shipping
              multi-tenant Laravel backends, React &amp; Inertia SPAs, secure REST APIs,
              and production Figma design systems.
            </p>

            {/* 3 Compact Work Proof Metrics */}
            <ul
              className="flex flex-wrap gap-2 mb-8"
              aria-label="Production experience highlights"
            >
              {proofMetrics.map((metric) => (
                <li
                  key={metric}
                  className="inline-flex items-center gap-2 px-3 py-1.5 rounded-md bg-surface border border-hairline font-mono text-[11px] text-ink transition-colors duration-150"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-accent shrink-0" aria-hidden="true" />
                  <span>{metric}</span>
                </li>
              ))}
            </ul>

            <div className="flex flex-wrap items-center gap-3.5">
              <a
                href="#work"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-md bg-cta-bg text-cta-text text-sm font-semibold hover:bg-cta-hover-bg hover:text-cta-hover-text transition-colors duration-150"
              >
                <span>Explore Selected Work</span>
                <svg
                  className="w-4 h-4"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <line x1="5" y1="12" x2="19" y2="12" />
                  <polyline points="12 5 19 12 12 19" />
                </svg>
              </a>

              <a
                href="#contact"
                className="inline-flex items-center px-5 py-2.5 rounded-md bg-surface border border-input-border hover:border-hairline-hover text-ink text-sm font-medium transition-colors duration-150"
              >
                Start a Conversation
              </a>
            </div>
          </div>

          {/* Right Column (38% — Editorial Portrait Card matched to left column height) */}
          <aside aria-label="Portrait and engineering focus" className="flex flex-col">
            <div className="flex-1 flex flex-col rounded-xl bg-surface border border-hairline hover:border-hairline-hover transition-colors duration-150 p-3">
              <div className="relative rounded-lg overflow-hidden border border-hairline bg-nested aspect-[4/4.2] lg:aspect-auto lg:flex-1 lg:min-h-0">
                <img
                  src="/my-photo.jpg"
                  alt="Saim Ali Khan — Full-Stack Developer and UI/UX Designer"
                  className="w-full h-full lg:absolute lg:inset-0 object-cover object-top"
                />
              </div>

              <div className="shrink-0 mt-2.5 rounded-lg bg-nested border border-hairline divide-y divide-hairline font-mono text-[11px] leading-snug">
                <div className="px-3 py-2 text-ink flex items-center justify-between gap-2">
                  <span>Focus: Multi-Tenant SaaS, REST APIs &amp; Design Systems</span>
                  <span className="w-1.5 h-1.5 rounded-full bg-accent shrink-0" aria-hidden="true" />
                </div>
                <div className="px-3 py-2 text-slate">
                  Core Stack: Laravel &bull; React.js &bull; Vue &bull; Inertia &bull; MySQL &bull; Figma
                </div>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
};

export default Hero;
