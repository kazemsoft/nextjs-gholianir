export const MONTHS = ['jan', 'feb', 'mar', 'apr', 'may', 'jun', 'jul', 'aug', 'sep', 'oct', 'nov', 'dec'];

export interface Period {
  start: number; // months since year 0
  end: number; // exclusive: the month after the last one worked
  current: boolean;
}

function toMonth(text: string): number {
  const [month, year] = text.trim().split(/\s+/);
  const index = MONTHS.indexOf((month ?? '').slice(0, 3).toLowerCase());

  if (index < 0 || !/^\d{4}$/.test(year ?? '')) {
    throw new Error(`Expected a date like "Mar 2024", got "${text}"`);
  }

  return Number(year) * 12 + index;
}

/** Reads the `date` of an experience entry, e.g. "Feb 2023 - Present". */
export function parsePeriod(date: string, now: Date): Period {
  const [from, to] = date.split(' - ');
  const current = to?.trim().toLowerCase() === 'present';
  const last = current ? now.getUTCFullYear() * 12 + now.getUTCMonth() : toMonth(to ?? '');

  return { start: toMonth(from), end: last + 1, current };
}
