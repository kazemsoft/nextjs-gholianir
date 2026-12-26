import React from 'react';
import { SOCIAL_LINKS } from '../constants';
import { LangProps, TEXT } from '../i18n';
import Logo from './Logo';

const NETWORKS = ['telegram', 'instagram', 'linkedin'] as const;

const Footer: React.FC<LangProps> = ({ lang }) => (
  <footer className="bg-suit px-[max(5vw,16px)] pb-10 text-white">
    <div className="wrap flex flex-wrap items-center justify-between gap-x-8 gap-y-3 border-t-2 border-periwinkle pt-6">
      <Logo lang={lang} />
      <div className="flex flex-wrap gap-x-7 gap-y-1">
        {NETWORKS.map((network) => (
          <a
            key={network}
            href={SOCIAL_LINKS[network]}
            target="_blank"
            rel="noopener noreferrer"
            className="flex min-h-11 items-center underline underline-offset-4 hover:text-peach"
          >
            {TEXT[lang].social[network]}
          </a>
        ))}
      </div>
    </div>
  </footer>
);

export default Footer;
