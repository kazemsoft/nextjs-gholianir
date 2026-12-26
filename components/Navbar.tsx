'use client';

import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { homePath, LangProps, TEXT } from '../i18n';
import LanguageSwitcher from './LanguageSwitcher';
import Logo from './Logo';

const Navbar: React.FC<LangProps> = ({ lang }) => {
  const [isOpen, setIsOpen] = useState(false);
  const t = TEXT[lang].nav;
  const home = homePath(lang);
  const callLink = { name: t.call, href: `${home}#call` };
  const links = [
    { name: t.services, href: `${home}#services` },
    { name: t.work, href: `${home}#work` },
    { name: t.experience, href: `${home}#experience` },
    { name: t.free, href: `${home}#free` },
    { name: t.answers, href: `${home}#answers` },
  ];

  return (
    <nav aria-label={t.label} className="wrap relative flex items-center justify-between gap-3 sm:gap-4">
      <Logo lang={lang} />

      <div className="hidden gap-6 font-medium lg:flex">
        {links.map((link) => (
          <a key={link.href} href={link.href} className="flex min-h-11 items-center hover:text-peach">
            {link.name}
          </a>
        ))}
      </div>

      <div className="flex items-center gap-2">
        <LanguageSwitcher lang={lang} />
        <a
          href={callLink.href}
          className="hidden min-h-11 items-center rounded-full bg-peach px-6 font-bold text-ink hover:bg-peach-light sm:flex"
        >
          {callLink.name}
        </a>
        <button
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          aria-expanded={isOpen}
          aria-controls="mobile-menu"
          aria-label={isOpen ? t.close : t.open}
          className="flex h-11 w-11 items-center justify-center lg:hidden"
        >
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {isOpen && (
        <div id="mobile-menu" className="absolute inset-x-0 top-full z-20 mt-3 rounded-3xl bg-white p-4 text-ink lg:hidden">
          {[...links, callLink].map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setIsOpen(false)}
              className="flex min-h-12 items-center rounded-2xl px-4 text-lg font-bold hover:bg-tint"
            >
              {link.name}
            </a>
          ))}
        </div>
      )}
    </nav>
  );
};

export default Navbar;
