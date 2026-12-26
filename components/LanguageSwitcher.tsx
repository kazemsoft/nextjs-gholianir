'use client';

import React from 'react';
import { usePathname } from 'next/navigation';
import { LangProps, LANGS, localPath, TEXT } from '../i18n';

const LanguageSwitcher: React.FC<LangProps> = ({ lang }) => {
  // The same page's English address, e.g. "/fa/tools/jalali-date" becomes "/tools/jalali-date".
  const path = usePathname().replace(/^\/fa(?=\/|$)/, '') || '/';

  return (
    <div role="group" aria-label={TEXT[lang].nav.language} className="flex rounded-full border-2 border-white p-0.5">
      {LANGS.map(({ code, name, short }) => (
        <a
          key={code}
          href={localPath(code, path)}
          lang={code}
          hrefLang={code}
          aria-label={name}
          aria-current={code === lang ? 'true' : undefined}
          className={`flex h-10 min-w-10 items-center justify-center rounded-full px-2 text-[15px] font-bold ${
            code === lang ? 'bg-white text-ink' : 'text-white hover:bg-suit-dark'
          }`}
        >
          {short}
        </a>
      ))}
    </div>
  );
};

export default LanguageSwitcher;
