'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { LangProps, localize, localPath, TEXT } from '../i18n';
import { LIBRARY_DATA } from '../generated-site-content';
import { LibraryItem } from '../types';
import Pill from './Pill';

const KINDS: LibraryItem['kind'][] = ['tool', 'tutorial', 'article'];

const Library: React.FC<LangProps> = ({ lang }) => {
  const t = TEXT[lang].library;
  const [kind, setKind] = useState(KINDS[0]);
  const items = LIBRARY_DATA.filter((item) => item.kind === kind).map((item) => localize(item, lang));

  return (
    <section id="free" className="band bg-peach">
      <div className="wrap grid gap-x-16 gap-y-10 lg:grid-cols-2">
        <div>
          <h2 className="section-title mb-4">{t.title}</h2>
          <p className="mb-6 max-w-[30em]">{t.intro}</p>
          <div role="group" aria-label={t.group} className="flex flex-wrap gap-2">
            {KINDS.map((item) => (
              <Pill key={item} selected={item === kind} onClick={() => setKind(item)}>
                {t.tabs[item]}
              </Pill>
            ))}
          </div>
        </div>

        <div className="lg:min-h-[220px]">
          {items.map((item) => (
            <Link
              key={item.link}
              href={localPath(lang, item.link)}
              className="group flex items-baseline justify-between gap-5 border-t-2 border-ink py-4"
            >
              <span>
                <span className="mb-1 block font-display text-[23px] font-extrabold leading-tight group-hover:underline">
                  {item.title}
                </span>
                {item.description}
              </span>
              <span className="shrink-0 text-[15px] font-medium">{item.meta ?? t.open}</span>
            </Link>
          ))}
          {items.length === 0 && (
            <p className="border-t-2 border-ink py-4">
              {t.empty[kind]}{' '}
              <a href="#call" className="font-bold underline underline-offset-4">
                {t.suggest}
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
