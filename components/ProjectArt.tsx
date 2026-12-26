import React from 'react';
import { Lang, LangProps } from '../i18n';
import { ProjectArt as ArtName } from '../types';

const DRAWINGS: Record<ArtName, { label: Record<Lang, string>; art: React.ReactNode }> = {
  cloud: {
    label: {
      en: 'Drawing of a cloud console with server rows and a usage chart',
      fa: 'طرح کنسول ابری با ردیف سرورها و نمودار مصرف',
    },
    art: (
      <>
        <rect width="300" height="300" fill="#2340b8" />
        <rect x="52" y="78" width="260" height="240" rx="10" fill="#ffffff" />
        <rect x="52" y="78" width="58" height="240" fill="#10131c" />
        <rect x="66" y="100" width="30" height="7" rx="3" fill="#ffc49b" />
        <rect x="66" y="120" width="30" height="7" rx="3" fill="#6d7dbd" />
        <rect x="66" y="140" width="30" height="7" rx="3" fill="#6d7dbd" />
        <path d="M126 176l24-26 24 12 28-40 26 20 36-34 40 10v70H126z" fill="#dfe6ff" />
        <path d="M126 176l24-26 24 12 28-40 26 20 36-34 40 10" fill="none" stroke="#2340b8" strokeWidth="5" />
        <g fill="#e9ecf6">
          <rect x="126" y="196" width="180" height="20" rx="4" />
          <rect x="126" y="224" width="180" height="20" rx="4" />
          <rect x="126" y="252" width="180" height="20" rx="4" />
        </g>
        <g fill="#f29b63">
          <circle cx="138" cy="206" r="4" />
          <circle cx="138" cy="234" r="4" />
          <circle cx="138" cy="262" r="4" />
        </g>
      </>
    ),
  },
  health: {
    label: {
      en: 'Drawing of a phone showing a heart rate line and a chat',
      fa: 'طرح گوشی با خط ضربان قلب و گفت‌وگو',
    },
    art: (
      <>
        <rect width="300" height="300" fill="#ffc49b" />
        <path d="M96 330V66q0-16 16-16h110q16 0 16 16v264z" fill="#d97d42" />
        <rect x="82" y="44" width="136" height="290" rx="18" fill="#10131c" />
        <rect x="90" y="52" width="120" height="270" rx="11" fill="#ffffff" />
        <path d="M90 122h30l9-16 13 44 14-66 13 50 8-12h33" fill="none" stroke="#2340b8" strokeWidth="5" strokeLinejoin="round" />
        <rect x="124" y="176" width="76" height="26" rx="12" fill="#2340b8" />
        <rect x="100" y="212" width="84" height="38" rx="12" fill="#dfe6ff" />
        <rect x="138" y="260" width="62" height="24" rx="12" fill="#2340b8" />
      </>
    ),
  },
  shield: {
    label: {
      en: 'Drawing of a shield above a week of screen time bars',
      fa: 'طرح سپر بالای نمودار یک هفته زمان استفاده از صفحه',
    },
    art: (
      <>
        <rect width="300" height="300" fill="#ffffff" />
        <g fill="#2340b8">
          <rect x="34" y="206" width="26" height="100" />
          <rect x="70" y="182" width="26" height="120" />
          <rect x="106" y="222" width="26" height="100" />
          <rect x="142" y="194" width="26" height="120" />
          <rect x="178" y="236" width="26" height="100" />
          <rect x="214" y="212" width="26" height="100" />
          <rect x="250" y="190" width="26" height="120" />
        </g>
        <path d="M150 36l62 22v46c0 40-28 64-62 78-34-14-62-38-62-78V58z" fill="#f29b63" />
        <path d="M150 36l62 22v46c0 40-28 64-62 78z" fill="#d97d42" />
        <path d="M124 106l19 19 36-40" fill="none" stroke="#10131c" strokeWidth="11" />
      </>
    ),
  },
  browser: {
    label: {
      en: 'Drawing of a company website in a browser window',
      fa: 'طرح وب‌سایت یک شرکت در پنجره مرورگر',
    },
    art: (
      <>
        <rect width="300" height="300" fill="#8ea2ea" />
        <rect x="44" y="82" width="240" height="190" rx="10" fill="#5f76cd" />
        <rect x="32" y="70" width="240" height="190" rx="10" fill="#ffffff" />
        <path d="M32 94V80q0-10 10-10h220q10 0 10 10v14z" fill="#10131c" />
        <rect x="50" y="112" width="96" height="14" fill="#10131c" />
        <rect x="50" y="132" width="70" height="14" fill="#10131c" />
        <rect x="50" y="158" width="46" height="16" rx="8" fill="#f29b63" />
        <path d="M168 180l0-50 34-20 34 20v50z" fill="#2340b8" />
        <path d="M202 110l34 20v50h-34z" fill="#182c80" />
        <g fill="#dfe6ff">
          <rect x="50" y="196" width="60" height="46" />
          <rect x="122" y="196" width="60" height="46" />
          <rect x="194" y="196" width="60" height="46" />
        </g>
      </>
    ),
  },
  ship: {
    label: {
      en: 'Drawing of a cargo ship carrying containers',
      fa: 'طرح کشتی باری با کانتینر',
    },
    art: (
      <>
        <rect width="300" height="300" fill="#ffd9bf" />
        <circle cx="214" cy="84" r="30" fill="#ffffff" />
        <path d="M40 176h222l-24 60H66z" fill="#10131c" />
        <g>
          <rect x="66" y="144" width="46" height="32" fill="#2340b8" />
          <rect x="114" y="144" width="46" height="32" fill="#f29b63" />
          <rect x="162" y="144" width="46" height="32" fill="#2340b8" />
          <rect x="66" y="110" width="46" height="32" fill="#f29b63" />
          <rect x="114" y="110" width="46" height="32" fill="#8ea2ea" />
        </g>
        <path d="M214 176v-62h30v62z" fill="#ffffff" />
        <rect x="220" y="122" width="18" height="10" fill="#10131c" />
        <path d="M0 222q25-14 50 0t50 0 50 0 50 0 50 0 50 0v90H0z" fill="#2340b8" />
        <path d="M0 250q25-14 50 0t50 0 50 0 50 0 50 0 50 0v60H0z" fill="#182c80" />
      </>
    ),
  },
};

/** A project drawing seen through one lens of the glasses. */
const ProjectArt: React.FC<LangProps & { name: ArtName }> = ({ lang, name }) => {
  const { label, art } = DRAWINGS[name];

  return (
    <svg viewBox="0 0 300 300" role="img" aria-label={label[lang]} className="block w-full">
      <defs>
        <clipPath id={`lens-${name}`}>
          <circle cx="150" cy="150" r="138" />
        </clipPath>
      </defs>
      <g clipPath={`url(#lens-${name})`}>{art}</g>
      <circle cx="150" cy="150" r="142" fill="none" stroke="#10131c" strokeWidth="12" />
    </svg>
  );
};

export default ProjectArt;
