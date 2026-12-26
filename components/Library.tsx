'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { LIBRARY_DATA } from '../generated-site-content';
import { LibraryItem } from '../types';
import Pill from './Pill';

const TABS: { kind: LibraryItem['kind']; label: string; empty: string }[] = [
  { kind: 'tool', label: 'Tools', empty: 'No tools here yet.' },
  { kind: 'tutorial', label: 'Tutorials', empty: 'No tutorials here yet.' },
  { kind: 'article', label: 'Articles', empty: 'No articles here yet.' },
];

const Library: React.FC = () => {
  const [tab, setTab] = useState(TABS[0]);
  const items = LIBRARY_DATA.filter((item) => item.kind === tab.kind);

  return (
    <section id="free" className="band bg-peach">
      <div className="wrap grid gap-x-16 gap-y-10 lg:grid-cols-2">
        <div>
          <h2 className="section-title mb-4">Free, and no sign-up</h2>
          <p className="mb-6 max-w-[30em]">Things I make and share. Use them, and pass them on.</p>
          <div role="group" aria-label="Kind" className="flex flex-wrap gap-2">
            {TABS.map((item) => (
              <Pill key={item.kind} selected={item.kind === tab.kind} onClick={() => setTab(item)}>
                {item.label}
              </Pill>
            ))}
          </div>
        </div>

        <div className="lg:min-h-[220px]">
          {items.map((item) => (
            <Link
              key={item.link}
              href={item.link}
              className="group flex items-baseline justify-between gap-5 border-t-2 border-ink py-4"
            >
              <span>
                <span className="mb-1 block font-display text-[23px] font-extrabold leading-tight group-hover:underline">
                  {item.title}
                </span>
                {item.description}
              </span>
              <span className="shrink-0 text-[15px] font-medium">{item.meta ?? 'Open'}</span>
            </Link>
          ))}
          {items.length === 0 && (
            <p className="border-t-2 border-ink py-4">
              {tab.empty}{' '}
              <a href="#book" className="font-bold underline underline-offset-4">
                Tell me what you’d like to learn
              </a>
              .
            </p>
          )}
        </div>
      </div>
    </section>
  );
};

export default Library;
