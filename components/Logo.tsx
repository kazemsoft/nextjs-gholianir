import React from 'react';
import Link from 'next/link';
import { homePath, LangProps, TEXT } from '../i18n';

const Logo: React.FC<LangProps> = ({ lang }) => (
  <Link href={homePath(lang)} className="flex min-h-11 items-center gap-3 whitespace-nowrap font-display text-lg max-[359px]:gap-2 max-[359px]:text-base sm:text-xl font-extrabold hover:text-peach">
    <svg width="46" height="22" viewBox="0 0 46 22" fill="none" stroke="currentColor" strokeWidth="3" aria-hidden="true">
      <circle cx="11" cy="11" r="9" />
      <circle cx="35" cy="11" r="9" />
      <path d="M20 10c1-2 5-2 6 0" />
    </svg>
    {TEXT[lang].name}
  </Link>
);

export default Logo;
