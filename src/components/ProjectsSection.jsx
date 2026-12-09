import React, { useState } from 'react';
import { projectsData } from '../data/projects';
import ProjectCard from './ProjectCard';
import CaseStudyDrawer from './CaseStudyDrawer';

const filterTabs = ['All', 'Full-Stack SaaS', 'UI/UX & Frontend'];

const ProjectsSection = () => {
  const [activeFilter, setActiveFilter] = useState('All');
  const [selectedProject, setSelectedProject] = useState(null);

  const filteredProjects =
    activeFilter === 'All'
      ? projectsData
      : projectsData.filter((p) => p.categories.includes(activeFilter));

  return (
    <section id="work" className="py-16 sm:py-24 border-b border-hairline transition-colors duration-150">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        {/* Section Header & Filter Tabs */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.08em] text-accent font-medium mb-2">
              01 / SELECTED WORK &amp; CASE STUDIES
            </p>
            <h2 className="text-2xl sm:text-3xl font-semibold tracking-[-0.025em] text-ink">
              Production systems &amp; design architecture.
            </h2>
          </div>

          {/* Filter Tabs */}
          <div
            className="inline-flex flex-wrap items-center gap-1.5 p-1 rounded-lg bg-surface border border-hairline self-start md:self-auto"
            role="tablist"
            aria-label="Filter projects by category"
          >
            {filterTabs.map((tab) => {
              const count =
                tab === 'All'
                  ? projectsData.length
                  : projectsData.filter((p) => p.categories.includes(tab)).length;
              const isActive = activeFilter === tab;

              return (
                <button
                  key={tab}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveFilter(tab)}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium transition-colors duration-150 cursor-pointer ${
                    isActive
                      ? 'bg-accent-tint text-accent border border-accent-border'
                      : 'text-slate hover:text-ink border border-transparent'
                  }`}
                >
                  <span>{tab}</span>
                  <span
                    className={`font-mono text-[10px] ${
                      isActive ? 'text-accent' : 'text-muted'
                    }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* 2-Column Project Grid (Featured #1 Full-Width at top when present) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredProjects.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
              isFeaturedLayout={project.featured}
              onOpenCaseStudy={setSelectedProject}
            />
          ))}
        </div>
      </div>

      {/* Interactive Slide-Over Case Study Drawer */}
      <CaseStudyDrawer
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
};

export default ProjectsSection;
