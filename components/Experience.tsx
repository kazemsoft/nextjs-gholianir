'use client';

import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { digits, formatDuration, formatPeriod, LangProps, localize, TEXT } from '../i18n';
import { EXPERIENCE_DATA } from '../generated-experiences';
import { EDUCATION_DATA } from '../constants';
import { parsePeriod } from '../utils/period';
import ResumeButton from './ResumeButton';

const FIRST_YEAR = 2022;
const ROW = 'grid gap-x-5 gap-y-1.5 text-start md:grid-cols-[220px_minmax(0,1fr)] md:px-3';

interface ExperienceProps extends LangProps {
  today: string; // ISO date, set on the server so both renders agree
}

const Experience: React.FC<ExperienceProps> = ({ lang, today }) => {
  const t = TEXT[lang].experience;
  const now = new Date(today);
  const years = Array.from({ length: now.getUTCFullYear() - FIRST_YEAR + 1 }, (_, i) => FIRST_YEAR + i);
  const totalMonths = years.length * 12;

  const jobs = EXPERIENCE_DATA.map((job) => ({
    job: localize(job, lang),
    period: parsePeriod(job.date, now),
  })).filter(({ period }) => period.end > FIRST_YEAR * 12);
  const [openId, setOpenId] = useState<string | null>(jobs[0]?.job.id ?? null);

  return (
    <section id="experience" className="band">
      <div className="wrap">
        <h2 className="section-title mb-3">{t.title}</h2>
        <p className="mb-9 max-w-[44em]">
          {t.intro}
        </p>

        <div className={`${ROW} text-[15px] font-medium max-md:hidden`} aria-hidden="true">
          <span />
          <div className="grid" style={{ gridTemplateColumns: `repeat(${years.length}, minmax(0, 1fr))` }}>
            {years.map((year) => (
              <span key={year}>{digits(year, lang)}</span>
            ))}
          </div>
        </div>

        {/* Phones: a vertical line with one dot per job. From md up: bars across the years. */}
        {jobs.map(({ job, period }, index) => {
          const isOpen = job.id === openId;
          const start = Math.max(period.start - FIRST_YEAR * 12, 0);
          const end = Math.min(period.end - FIRST_YEAR * 12, totalMonths);

          return (
            <div key={job.id} className="relative border-[#b9c0d4] max-md:ps-9 md:border-t">
              <span
                aria-hidden="true"
                className={`absolute start-[9px] w-0.5 bg-periwinkle md:hidden ${index === 0 ? 'top-6' : 'top-0'} ${
                  index === jobs.length - 1 && !isOpen ? 'h-6' : 'bottom-0'
                }`}
              />
              <span
                aria-hidden="true"
                className={`absolute start-0 top-[18px] h-5 w-5 rounded-full border-[3px] border-suit md:hidden ${
                  period.current ? 'bg-suit' : 'bg-white'
                }`}
              />
              <button
                type="button"
                aria-expanded={isOpen}
                aria-controls={`job-${job.id}`}
                onClick={() => setOpenId(isOpen ? null : job.id)}
                className={`${ROW} w-full items-center py-3.5 max-md:grid-cols-[minmax(0,1fr)_auto] md:hover:bg-tint`}
              >
                <span>
                  <span className="mb-1 block text-[15px] font-medium text-suit md:hidden">
                    {formatPeriod(job.date, lang)}{' '}
                    <span className="whitespace-nowrap">({formatDuration(period.end - period.start, lang)})</span>
                  </span>
                  <strong className="block font-display text-[19px] font-extrabold leading-tight">{job.company}</strong>
                  <span className="text-[15px]">{job.role}</span>
                </span>
                <ChevronDown
                  aria-hidden="true"
                  className={`h-6 w-6 text-suit md:hidden ${isOpen ? 'rotate-180' : ''}`}
                />
                <span className="relative block h-[26px] max-md:hidden">
                  <span
                    className={`absolute inset-y-0 rounded-full ${period.current ? 'bg-suit' : 'bg-periwinkle'}`}
                    style={{
                      insetInlineStart: `${(start / totalMonths) * 100}%`,
                      width: `${((end - start) / totalMonths) * 100}%`,
                    }}
                  />
                </span>
              </button>
              {isOpen && (
                <div id={`job-${job.id}`} className={`${ROW} pb-7 pt-1`}>
                  <p className="text-[15px] font-medium">
                    <span className="max-md:hidden">
                      {formatPeriod(job.date, lang)}
                      <br />
                    </span>
                    {job.location}
                    <br />
                    {job.type}
                  </p>
                  <div className="max-w-[46em]">
                    <ul className="list-disc space-y-1.5 ps-5">
                      {job.description.map((line) => (
                        <li key={line}>{line}</li>
                      ))}
                    </ul>
                    <p dir="ltr" className="mt-3 text-[15px] font-medium text-suit rtl:text-right">
                      {job.skills.join(', ')}
                    </p>
                  </div>
                </div>
              )}
            </div>
          );
        })}

        <div className="flex flex-wrap items-center justify-between gap-5 border-t border-[#b9c0d4] pt-7 max-md:mt-6 md:px-3">
          <div>
            <h3 className="font-bold">{t.education}</h3>
            {EDUCATION_DATA.map((item) => localize(item, lang)).map((item) => (
              <p key={item.degree}>
                {item.degree}
                {t.comma} {item.university}
              </p>
            ))}
          </div>
          <ResumeButton lang={lang} />
        </div>
      </div>
    </section>
  );
};

export default Experience;
