'use client';

import React, { useState } from 'react';
import Image from 'next/image';

const VIEWS = [
  {
    label: 'I build',
    title: 'I build web products and AI tools',
    text: 'Full-stack developer in Tehran, working remotely with teams in Iran, Dubai and Canada.',
    link: 'See the work',
    href: '#work',
  },
  {
    label: 'I teach',
    title: 'I teach people to build with AI',
    text: 'Web development and practical AI, for one person or a whole team, on a project you care about.',
    link: 'Ask about lessons',
    href: '#book',
  },
  {
    label: 'I share',
    title: 'I give a lot of it away',
    text: 'Free tools you can use right now, plus a free first call for anyone who is stuck.',
    link: 'Open the free library',
    href: '#free',
  },
];

const LENS = 'relative aspect-square w-[min(100%,560px)] rounded-full border-[16px] border-ink sm:border-[20px]';

const Hero: React.FC = () => {
  const [active, setActive] = useState(0);
  const view = VIEWS[active];

  return (
    <div className="wrap mt-8 md:mt-11">
      <div className="flex flex-wrap items-center justify-center gap-5 xl:flex-nowrap xl:gap-0">
        <div className={`${LENS} flex flex-col items-center justify-center bg-white p-[5%] text-center text-ink`}>
          <h1 className="max-w-[8.6em] text-balance font-display text-[clamp(25px,6.4vw,54px)] font-black leading-[1.06] tracking-[-0.02em]">
            {view.title}
          </h1>
          <p className="mt-[clamp(8px,2vw,18px)] max-w-[21em] text-balance text-[clamp(14px,3.6vw,19px)] leading-[1.45]">
            {view.text}
          </p>
          <a
            href={view.href}
            className="mt-[clamp(2px,1.5vw,14px)] flex min-h-11 items-center font-bold text-suit underline underline-offset-4 hover:text-ink"
          >
            {view.link}
          </a>
        </div>

        <svg className="relative -mx-2.5 -mt-[120px] hidden shrink-0 xl:block" width="92" height="90" viewBox="0 0 92 90" aria-hidden="true">
          <path d="M4 66C18 14 74 14 88 66" fill="none" stroke="#10131c" strokeWidth="20" />
        </svg>

        <div className={`${LENS} overflow-hidden bg-tint`}>
          <Image
            src="/portraite.jpg"
            alt="M.K. Qoliyan in a blue suit and round black glasses, arms crossed, in an office"
            width={896}
            height={1200}
            priority
            sizes="(max-width: 600px) 130vw, 730px"
            className="absolute left-[-40%] top-[-10%] w-[140%] max-w-none"
          />
        </div>
      </div>

      <div role="group" aria-label="What I do" className="mt-9 flex flex-wrap justify-center gap-2 sm:gap-3">
        {VIEWS.map((item, index) => (
          <button
            key={item.label}
            type="button"
            aria-pressed={index === active}
            onClick={() => setActive(index)}
            className={`min-h-[52px] rounded-full border-2 border-white px-5 font-bold transition-colors sm:px-7 ${
              index === active ? 'bg-white text-ink' : 'text-white hover:bg-suit-dark'
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>
    </div>
  );
};

export default Hero;
