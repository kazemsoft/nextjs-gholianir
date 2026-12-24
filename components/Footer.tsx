import React from 'react';
import { SOCIAL_LINKS } from '../constants';
import Logo from './Logo';

const LINKS = [
  { name: 'Telegram', href: SOCIAL_LINKS.telegram },
  { name: 'Instagram', href: SOCIAL_LINKS.instagram },
  { name: 'LinkedIn', href: SOCIAL_LINKS.linkedin },
];

const Footer: React.FC = () => (
  <footer className="bg-suit px-[max(5vw,16px)] pb-10 text-white">
    <div className="wrap flex flex-wrap items-center justify-between gap-x-8 gap-y-3 border-t-2 border-periwinkle pt-6">
      <Logo />
      <div className="flex flex-wrap gap-x-7 gap-y-1">
        {LINKS.map((link) => (
          <a
            key={link.name}
            href={link.href}
            target="_blank"
            rel="noopener noreferrer"
            className="flex min-h-11 items-center underline underline-offset-4 hover:text-peach"
          >
            {link.name}
          </a>
        ))}
      </div>
    </div>
  </footer>
);

export default Footer;
