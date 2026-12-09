import React from 'react';
import ProjectMockup from './ProjectMockup';

const ProjectCard = ({ project, isFeaturedLayout, onOpenCaseStudy }) => {
  return (
    <article
      className={`bg-surface border border-hairline hover:border-hairline-hover transition-colors duration-150 rounded-xl p-5 sm:p-6 flex flex-col ${
        isFeaturedLayout ? 'md:col-span-2' : ''
      }`}
    >
      <div
        className={
          isFeaturedLayout
            ? 'grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start'
            : 'flex flex-col flex-1'
        }
      >
        {/* 16:9 UI Mockup Preview Frame */}
        <div className={isFeaturedLayout ? 'lg:col-span-6' : 'mb-5'}>
          <ProjectMockup type={project.mockupType} />
        </div>

        {/* Content Column */}
        <div
          className={`flex flex-col justify-between ${
            isFeaturedLayout ? 'lg:col-span-6 h-full' : 'flex-1'
          }`}
        >
          <div>
            {/* Eyebrow Metadata */}
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <span className="font-mono text-[11px] uppercase tracking-[0.06em] text-accent font-medium">
                {project.number} / {project.shortLabel}
              </span>
              {project.featured && (
                <span className="font-mono text-[10px] uppercase tracking-[0.05em] px-2 py-0.5 rounded bg-accent-tint border border-accent-border text-accent">
                  Featured System
                </span>
              )}
            </div>

            <h3 className="text-xl sm:text-2xl font-semibold tracking-[-0.02em] text-ink mb-2.5">
              {project.title}
            </h3>

            <p className="text-sm text-slate leading-relaxed mb-4">
              {project.summary}
            </p>

            {/* Compact Problem / Solution Ledger */}
            <div className="mb-4 p-3.5 rounded-lg bg-nested border border-hairline space-y-1.5 text-xs">
              <p className="text-slate leading-relaxed">
                <span className="font-mono text-[11px] font-semibold text-ink mr-1.5">
                  PROBLEM:
                </span>
                {project.problem}
              </p>
              <p className="text-slate leading-relaxed">
                <span className="font-mono text-[11px] font-semibold text-accent mr-1.5">
                  SOLUTION:
                </span>
                {project.solution}
              </p>
            </div>

            {/* Tech Stack Tags */}
            <div className="flex flex-wrap gap-1.5 mb-5">
              {project.stack.map((tech) => (
                <span
                  key={tech}
                  className="font-mono text-[11px] px-2 py-0.5 rounded bg-nested border border-hairline text-slate"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {/* Footer Actions */}
          <div className="pt-4 border-t border-hairline flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-4">
              {project.github ? (
                <a
                  href={project.github}
                  target="_blank"
                  rel="noreferrer"
                  className="editorial-link font-mono text-xs font-medium text-ink hover:text-accent transition-colors"
                >
                  GitHub &nearr;
                </a>
              ) : (
                <span className="font-mono text-xs text-muted">
                  Design Case Study
                </span>
              )}

              {project.live ? (
                <a
                  href={project.live}
                  target="_blank"
                  rel="noreferrer"
                  className="editorial-link font-mono text-xs font-medium text-ink hover:text-accent transition-colors"
                >
                  Live Demo &nearr;
                </a>
              ) : (
                <button
                  type="button"
                  onClick={() => onOpenCaseStudy(project)}
                  className="editorial-link font-mono text-xs font-medium text-slate hover:text-ink transition-colors cursor-pointer"
                >
                  {project.liveLabel || 'Live Demo'} &nearr;
                </button>
              )}
            </div>

            <button
              type="button"
              onClick={() => onOpenCaseStudy(project)}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-md bg-cta-bg hover:bg-cta-hover-bg text-cta-text hover:text-cta-hover-text text-xs font-semibold transition-colors duration-150 cursor-pointer"
            >
              <span>Read Architecture &amp; Case Study</span>
              <span aria-hidden="true">&rarr;</span>
            </button>
          </div>
        </div>
      </div>
    </article>
  );
};

export default ProjectCard;
