const DAY_MS = 24 * 60 * 60 * 1000;

/** The next `count` days a call can be booked, starting tomorrow in Tehran, e.g. "Sat 26 Dec". */
export function nextCallDays(now: Date, count: number, daysOff: number[]): string[] {
  const tehranDate = new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Tehran' }).format(now);
  const label = new Intl.DateTimeFormat('en-GB', {
    weekday: 'short',
    day: 'numeric',
    month: 'short',
    timeZone: 'UTC',
  });
  const days: string[] = [];
  let day = Date.parse(`${tehranDate}T00:00:00Z`);

  while (days.length < count) {
    day += DAY_MS;
    if (!daysOff.includes(new Date(day).getUTCDay())) days.push(label.format(day).replace(',', ''));
  }

  return days;
}
