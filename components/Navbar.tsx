'use client';

import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import Logo from './Logo';

const LINKS = [
  { name: 'Services', href: '/#services' },
  { name: 'Work', href: '/#work' },
  { name: 'Experience', href: '/#experience' },
  { name: 'Free library', href: '/#free' },
  { name: 'Answers', href: '/#answers' },
];

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav aria-label="Main" className="wrap relative flex items-center justify-between gap-4">
      <Logo />

      <div className="hidden gap-7 font-medium lg:flex">
        {LINKS.map((link) => (
          <a key={link.href} href={link.href} className="flex min-h-11 items-center hover:text-peach">
            {link.name}
          </a>
        ))}
      </div>

      <div className="flex items-center gap-2">
        <a
          href="/#book"
          className="hidden min-h-11 items-center rounded-full bg-peach px-6 font-bold text-ink hover:bg-peach-light sm:flex"
        >
          Book a free call
        </a>
        <button
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          aria-expanded={isOpen}
          aria-controls="mobile-menu"
          aria-label={isOpen ? 'Close menu' : 'Open menu'}
          className="flex h-11 w-11 items-center justify-center lg:hidden"
        >
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {isOpen && (
        <div id="mobile-menu" className="absolute inset-x-0 top-full z-20 mt-3 rounded-3xl bg-white p-4 text-ink lg:hidden">
          {[...LINKS, { name: 'Book a free call', href: '/#book' }].map((link) => (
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
