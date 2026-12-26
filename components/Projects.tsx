'use client';

import React, { useState } from 'react';
import { LangProps, localize, TEXT } from '../i18n';
import { PROJECTS_DATA } from '../generated-projects';
import Pill from './Pill';
import ProjectArt from './ProjectArt';

const TAGS = [...new Set(PROJECTS_DATA.flatMap((project) => project.tags))];
const LENS_LINK =
  'flex aspect-square w-full items-center justify-center rounded-full border-[6px] border-ink text-center font-display text-[27px] font-extrabold leading-[1.15]';

const Projects: React.FC<LangProps> = ({ lang }) => {
  const t = TEXT[lang].projects;
  const [filter, setFilter] = useState<string | null>(null);
  const projects = PROJECTS_DATA.filter((project) => !filter || project.tags.includes(filter)).map((project) =>
    localize(project, lang)
  );

  return (
    <section id="work" className="band bg-tint">
      <div className="wrap">
        <div className="mb-11 flex flex-wrap items-center justify-between gap-5">
          <h2 className="section-title">{t.title}</h2>
          <div role="group" aria-label={t.filter} className="flex flex-wrap gap-2">
            <Pill selected={!filter} onClick={() => setFilter(null)}>
              {t.all}
            </Pill>
            {TAGS.map((name) => (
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
                <ProjectArt lang={lang} name={project.art} />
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
            <a href="#call" className={`${LENS_LINK} border-dashed hover:bg-white`}>
              {t.yourProject[0]}
              <br />
              {t.yourProject[1]}
            </a>
            <h3 className="mb-1.5 mt-5 font-display text-[27px] font-extrabold leading-tight">{t.yours}</h3>
            <p>{t.yoursText}</p>
          </article>
        </div>
      </div>
    </section>
  );
};

export default Projects;
