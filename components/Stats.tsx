import React from 'react';

const STATS = [
  { value: '20 years', label: 'building for the web, since 2006' },
  { value: '50+ sites', label: 'delivered as a freelancer' },
  { value: '50K+', label: 'downloads of the Footab Android app' },
  { value: '1,000+', label: 'active users on the NovinCloud console' },
];

const Stats: React.FC = () => (
  <section aria-label="Results" className="bg-ink px-[max(5vw,16px)] py-11 text-white">
    <dl className="wrap grid gap-x-10 gap-y-7 sm:grid-cols-2 lg:grid-cols-4">
      {STATS.map((stat) => (
        <div key={stat.value} className="flex flex-col-reverse justify-end">
          <dt>{stat.label}</dt>
          <dd className="font-display text-[clamp(40px,4vw,52px)] font-black leading-[1.05]">{stat.value}</dd>
        </div>
      ))}
    </dl>
  </section>
);

export default Stats;
