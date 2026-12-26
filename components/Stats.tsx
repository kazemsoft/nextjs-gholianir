import React from 'react';
import { LangProps, TEXT } from '../i18n';

const Stats: React.FC<LangProps> = ({ lang }) => (
  <section aria-label={TEXT[lang].stats.label} className="bg-ink px-[max(5vw,16px)] py-11 text-white">
    <dl className="wrap grid gap-x-10 gap-y-7 sm:grid-cols-2 lg:grid-cols-4">
      {TEXT[lang].stats.items.map((stat) => (
        <div key={stat.value} className="flex flex-col-reverse justify-end">
          <dt>{stat.label}</dt>
          <dd className="font-display text-[clamp(40px,4vw,52px)] font-black leading-[1.05] rtl:text-[clamp(32px,3vw,40px)]">{stat.value}</dd>
        </div>
      ))}
    </dl>
  </section>
);

export default Stats;
