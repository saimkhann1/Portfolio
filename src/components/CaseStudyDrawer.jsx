import React, { useEffect } from 'react';
import ProjectMockup from './ProjectMockup';

const CaseStudyDrawer = ({ project, onClose }) => {
  useEffect(() => {
    if (!project) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-labelledby="case-study-title"
    >
      {/* Dimmed Backdrop */}
      <div
        className="fixed inset-0 bg-backdrop transition-opacity duration-200"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Slide-over Panel */}
      <div className="relative z-10 w-full max-w-2xl bg-surface border-l border-hairline h-full overflow-y-auto flex flex-col transition-colors duration-150">
        {/* Sticky Drawer Header */}
        <div className="sticky top-0 z-20 bg-surface border-b border-hairline px-6 py-4 flex items-center justify-between gap-4">
          <div>
            <span className="font-mono text-[11px] uppercase tracking-[0.06em] text-accent font-medium block">
              CASE STUDY {project.number} &bull; {project.category}
            </span>
            <h2
              id="case-study-title"
              className="text-base sm:text-lg font-semibold text-ink leading-snug"
            >
              {project.title}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close case study drawer"
            className="p-2 rounded-md bg-nested border border-hairline hover:border-hairline-hover text-slate hover:text-ink transition-colors cursor-pointer shrink-0"
          >
            <svg
              className="w-4 h-4"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            >
              <path d="M6 6l12 12M6 18L18 6" />
            </svg>
          </button>
        </div>

        {/* Drawer Body */}
        <div className="p-6 space-y-7 flex-1">
          <ProjectMockup type={project.mockupType} />

          {/* Metrics Row */}
          <div className="grid grid-cols-3 gap-3">
            {project.metrics.map((metric) => (
              <div
                key={metric.label}
                className="p-3 rounded-lg bg-nested border border-hairline"
              >
                <div className="font-mono text-[10px] uppercase tracking-[0.06em] text-muted">
                  {metric.label}
                </div>
                <div className="text-sm font-semibold text-ink mt-0.5">
                  {metric.value}
                </div>
              </div>
            ))}
          </div>

          {/* Overview */}
          <div>
            <h3 className="font-mono text-xs uppercase tracking-[0.06em] text-muted mb-2">
              System Overview
            </h3>
            <p className="text-sm text-slate leading-relaxed">
              {project.caseStudy.overview}
            </p>
          </div>

          {/* Problem & Solution */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="p-4 rounded-lg bg-nested border border-hairline">
              <h4 className="font-mono text-[11px] uppercase tracking-[0.06em] text-ink font-semibold mb-1.5">
                Problem Context
              </h4>
              <p className="text-xs sm:text-sm text-slate leading-relaxed">
                {project.problem}
              </p>
            </div>
            <div className="p-4 rounded-lg bg-nested border border-hairline">
              <h4 className="font-mono text-[11px] uppercase tracking-[0.06em] text-accent font-semibold mb-1.5">
                Engineered Solution
              </h4>
              <p className="text-xs sm:text-sm text-slate leading-relaxed">
                {project.solution}
              </p>
            </div>
          </div>

          {/* Architecture Highlights */}
          <div>
            <h3 className="font-mono text-xs uppercase tracking-[0.06em] text-muted mb-3">
              Architecture &amp; Technical Decisions
            </h3>
            <div className="divide-y divide-hairline border border-hairline bg-nested rounded-lg">
              {project.caseStudy.architectureHighlights.map((item) => (
                <div key={item.title} className="p-4">
                  <div className="flex items-start gap-2.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-accent mt-1.5 shrink-0" />
                    <div>
                      <h4 className="text-sm font-semibold text-ink mb-1">
                        {item.title}
                      </h4>
                      <p className="text-xs sm:text-sm text-slate leading-relaxed">
                        {item.detail}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Schema / Flow Diagram */}
          <div>
            <h3 className="font-mono text-xs uppercase tracking-[0.06em] text-muted mb-2">
              Data Model / Flow Blueprint
            </h3>
            <pre className="p-4 rounded-lg bg-code-bg border border-hairline text-code-text font-mono text-xs overflow-x-auto leading-relaxed">
              <code>{project.caseStudy.schemaSnippet}</code>
            </pre>
          </div>

          {/* Stack */}
          <div>
            <h3 className="font-mono text-xs uppercase tracking-[0.06em] text-muted mb-2.5">
              Technology Stack
            </h3>
            <div className="flex flex-wrap gap-2">
              {project.stack.map((tech) => (
                <span
                  key={tech}
                  className="font-mono text-xs px-2.5 py-1 rounded bg-nested border border-hairline text-ink"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Sticky Drawer Footer */}
        <div className="sticky bottom-0 bg-surface border-t border-hairline px-6 py-4 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            {project.github && (
              <a
                href={project.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-md bg-cta-bg hover:bg-cta-hover-bg text-cta-text hover:text-cta-hover-text text-xs font-semibold transition-colors"
              >
                <span>View GitHub Repository</span>
                <span aria-hidden="true">&nearr;</span>
              </a>
            )}
            {project.live && (
              <a
                href={project.live}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-md bg-nested border border-hairline hover:border-hairline-hover text-ink text-xs font-medium transition-colors"
              >
                <span>Open Live Demo</span>
                <span aria-hidden="true">&nearr;</span>
              </a>
            )}
          </div>
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 rounded-md bg-nested border border-hairline hover:border-hairline-hover text-xs font-medium text-slate hover:text-ink transition-colors cursor-pointer"
          >
            Close Drawer
          </button>
        </div>
      </div>
    </div>
  );
};

export default CaseStudyDrawer;
