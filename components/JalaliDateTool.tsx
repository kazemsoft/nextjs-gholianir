'use client';

import React, { useEffect, useState } from 'react';
import { digits, LangProps, TEXT } from '../i18n';
import { CalendarDate, fromJalali, JALALI_MONTHS, toJalali } from '../utils/jalali';

const MIN_YEAR = 1200;
const MAX_YEAR = 1500;

const weekday = new Intl.DateTimeFormat('en-GB', { weekday: 'long', timeZone: 'UTC' });
const persianFormat = new Intl.DateTimeFormat('fa-IR-u-ca-persian', {
  weekday: 'long',
  day: 'numeric',
  month: 'long',
  year: 'numeric',
  timeZone: 'UTC',
});
// Browsers disagree on the order of the parts, so put them in the usual Persian order.
const persianDate = (date: Date) => {
  const parts = persianFormat.formatToParts(date);
  return ['weekday', 'day', 'month', 'year'].map((type) => parts.find((part) => part.type === type)?.value).join(' ');
};
const gregorianInPersian = new Intl.DateTimeFormat('fa-IR-u-ca-gregory', { dateStyle: 'long', timeZone: 'UTC' });
const isoDay = (date: Date) => date.toISOString().slice(0, 10);

const JalaliDateTool: React.FC<LangProps> = ({ lang }) => {
  const t = TEXT[lang].dateTool;
  const months = JALALI_MONTHS[lang];
  const [gregorian, setGregorian] = useState('');
  const [jalali, setJalali] = useState<CalendarDate | null>(null);

  const showGregorian = (value: string) => {
    setGregorian(value);
    const date = new Date(`${value}T00:00:00Z`);
    if (Number.isNaN(date.getTime())) return;
    const next = toJalali(date);
    if (next.year >= MIN_YEAR && next.year <= MAX_YEAR) setJalali(next);
  };

  const showJalali = (value: CalendarDate) => {
    setJalali(value);
    const inRange = value.year >= MIN_YEAR && value.year <= MAX_YEAR;
    const date = inRange ? fromJalali(value) : null;
    setGregorian(date ? isoDay(date) : '');
  };

  // Start from today in the visitor's own time zone.
  useEffect(() => {
    const now = new Date();
    showGregorian(isoDay(new Date(Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()))));
  }, []);

  if (!jalali) return <div className="min-h-[300px]" />;

  const result = gregorian ? new Date(`${gregorian}T00:00:00Z`) : null;

  return (
    <>
      <div className="grid gap-6 lg:grid-cols-2">
        <fieldset className="rounded-[36px] bg-white p-6 sm:p-9">
          <legend className="float-left mb-4 w-full font-display text-[25px] font-extrabold">{t.persian}</legend>
          <div className="clear-both grid grid-cols-[1fr_2fr_1.3fr] gap-3">
            <div>
              <label htmlFor="jalali-day" className="mb-1.5 block font-bold">
                {t.day}
              </label>
              <select
                id="jalali-day"
                value={jalali.day}
                onChange={(event) => showJalali({ ...jalali, day: Number(event.target.value) })}
                className="field px-2"
              >
                {Array.from({ length: 31 }, (_, i) => (
                  <option key={i} value={i + 1}>
                    {digits(i + 1, lang)}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label htmlFor="jalali-month" className="mb-1.5 block font-bold">
                {t.month}
              </label>
              <select
                id="jalali-month"
                value={jalali.month}
                onChange={(event) => showJalali({ ...jalali, month: Number(event.target.value) })}
                className="field px-2"
              >
                {months.map((name, i) => (
                  <option key={name} value={i + 1}>
                    {name}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label htmlFor="jalali-year" className="mb-1.5 block font-bold">
                {t.year}
              </label>
              <input
                id="jalali-year"
                type="number"
                min={MIN_YEAR}
                max={MAX_YEAR}
                value={jalali.year || ''}
                onChange={(event) => showJalali({ ...jalali, year: Number(event.target.value) })}
                className="field px-3"
              />
            </div>
          </div>
        </fieldset>

        <fieldset className="rounded-[36px] bg-white p-6 sm:p-9">
          <legend className="float-left mb-4 w-full font-display text-[25px] font-extrabold">{t.gregorian}</legend>
          <div className="clear-both">
            <label htmlFor="gregorian-date" className="mb-1.5 block font-bold">
              {t.date}
            </label>
            <input
              id="gregorian-date"
              type="date"
              min="1821-03-22"
              max="2122-03-20"
              value={gregorian}
              onChange={(event) => showGregorian(event.target.value)}
              className="field"
            />
          </div>
        </fieldset>
      </div>

      <div aria-live="polite" className="mt-6 rounded-[36px] bg-peach p-6 sm:p-9">
        {result ? (
          <>
            <p className="font-display text-[clamp(26px,4vw,42px)] font-black leading-tight">
              {lang === 'fa'
                ? persianDate(result)
                : `${jalali.day} ${months[jalali.month - 1]} ${jalali.year} is a ${weekday.format(result)}`}
            </p>
            <p dir="rtl" lang="fa" className="mt-2 text-xl ltr:text-left">
              {lang === 'fa' ? gregorianInPersian.format(result) : persianDate(result)}
            </p>
          </>
        ) : (
          <p className="text-xl font-bold">{t.outOfRange}</p>
        )}
      </div>
    </>
  );
};

export default JalaliDateTool;
