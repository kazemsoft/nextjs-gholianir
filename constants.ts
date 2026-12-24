import { EducationItem } from './types';

export const SOCIAL_LINKS = {
  telegram: 'https://t.me/MKQoliyan',
  instagram: 'https://www.instagram.com/m.k.qoliyan/',
  linkedin: 'https://www.linkedin.com/in/qoliyan/',
};

export const EDUCATION_DATA: EducationItem[] = [
  {
    degree: 'Associate’s Degree in Accounting',
    university: 'Islamic Azad University, Garmsar',
  },
  {
    degree: 'Bachelor’s Degree in Software Technology Engineering',
    university: 'Islamic Azad University, Garmsar',
  },
];

// Free call: hours offered, in Tehran time, and weekdays off (0 = Sunday).
export const CALL_TIMES = ['10:00', '14:00', '17:00', '20:00'];
export const CALL_DAYS_OFF = [4, 5];
