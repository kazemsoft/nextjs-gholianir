import React from 'react';
import Link from 'next/link';

const Logo: React.FC = () => (
  <Link href="/" className="flex min-h-11 items-center gap-3 font-display text-xl font-extrabold hover:text-peach">
    <svg width="46" height="22" viewBox="0 0 46 22" fill="none" stroke="currentColor" strokeWidth="3" aria-hidden="true">
      <circle cx="11" cy="11" r="9" />
      <circle cx="35" cy="11" r="9" />
      <path d="M20 10c1-2 5-2 6 0" />
    </svg>
    M.K. Qoliyan
  </Link>
);

export default Logo;
