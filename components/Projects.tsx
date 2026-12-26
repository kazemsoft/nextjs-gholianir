'use client';

import React, { useState } from 'react';
import { PROJECTS_DATA } from '../generated-projects';
import Pill from './Pill';
import ProjectArt from './ProjectArt';

const ALL = 'All';
const FILTERS = [ALL, ...new Set(PROJECTS_DATA.flatMap((project) => project.tags))];
const LENS_LINK =
  'flex aspect-square w-full items-center justify-center rounded-full border-[6px] border-ink text-center font-display text-[27px] font-extrabold leading-[1.15]';

const Projects: React.FC = () => {
  const [filter, setFilter] = useState(ALL);
  const projects = PROJECTS_DATA.filter((project) => filter === ALL || project.tags.includes(filter));

  return (
    <section id="work" className="band bg-tint">
      <div className="wrap">
        <div className="mb-11 flex flex-wrap items-center justify-between gap-5">
          <h2 className="section-title">Look closer at the work</h2>
          <div role="group" aria-label="Filter projects" className="flex flex-wrap gap-2">
            {FILTERS.map((name) => (
              <Pill key={name} selected={name === filter} onClick={() => setFilter(name)}>
                {name}
              </Pill>
            ))}
          </div>
        </div>

        <div className="grid gap-x-10 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => (
            <article key={project.id}>
              {project.art ? (
                <ProjectArt name={project.art} />
              ) : (
                <div className={`${LENS_LINK} bg-white p-8`}>{project.title}</div>
              )}
              <h3 className="mb-1.5 mt-5 font-display text-[27px] font-extrabold leading-tight">
                {project.link ? (
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline decoration-2 underline-offset-4 hover:text-suit"
                  >
                    {project.title}
                  </a>
                ) : (
                  project.title
                )}
              </h3>
              <p>{project.description}</p>
            </article>
          ))}
          <article>
            <a href="#book" className={`${LENS_LINK} border-dashed hover:bg-white`}>
              Your project
              <br />
              goes here
            </a>
            <h3 className="mb-1.5 mt-5 font-display text-[27px] font-extrabold leading-tight">Yours</h3>
            <p>The first call is free. Bring a sketch, a brief or just a question.</p>
          </article>
        </div>
      </div>
    </section>
  );
};

export default Projects;
