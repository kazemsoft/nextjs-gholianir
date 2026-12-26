const DAY_MS = 24 * 60 * 60 * 1000;

export interface CalendarDate {
  year: number;
  month: number;
  day: number;
}

export const JALALI_MONTHS = {
  en: [
    'Farvardin',
    'Ordibehesht',
    'Khordad',
    'Tir',
    'Mordad',
    'Shahrivar',
    'Mehr',
    'Aban',
    'Azar',
    'Dey',
    'Bahman',
    'Esfand',
  ],
  fa: [
    'فروردین',
    'اردیبهشت',
    'خرداد',
    'تیر',
    'مرداد',
    'شهریور',
    'مهر',
    'آبان',
    'آذر',
    'دی',
    'بهمن',
    'اسفند',
  ],
};

const jalaliParts = new Intl.DateTimeFormat('en-US-u-ca-persian-nu-latn', {
  year: 'numeric',
  month: 'numeric',
  day: 'numeric',
  timeZone: 'UTC',
});

export function toJalali(date: Date): CalendarDate {
  const parts = jalaliParts.formatToParts(date);
  const read = (type: string) => parseInt(parts.find((part) => part.type === type)?.value ?? '', 10);

  return { year: read('year'), month: read('month'), day: read('day') };
}

/** Returns null when the date does not exist, e.g. 30 Esfand in a common year. */
export function fromJalali({ year, month, day }: CalendarDate): Date | null {
  // Nowruz falls on 20 or 21 March, so this guess is at most a couple of days out.
  const dayOfYear = month <= 7 ? (month - 1) * 31 + day : 186 + (month - 7) * 30 + day;
  const guess = Date.UTC(year + 621, 2, 20) + dayOfYear * DAY_MS;

  for (let offset = -4; offset <= 4; offset++) {
    const candidate = new Date(guess + offset * DAY_MS);
    const jalali = toJalali(candidate);
    if (jalali.year === year && jalali.month === month && jalali.day === day) return candidate;
  }

  return null;
}
