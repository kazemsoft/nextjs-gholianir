'use client';

import React, { useEffect, useState } from 'react';
import { CALL_DAYS_OFF, CALL_TIMES } from '../constants';
import { nextCallDays } from '../utils/callDays';
import Pill from './Pill';

const Booking: React.FC = () => {
  const [days, setDays] = useState<string[]>([]);
  const [day, setDay] = useState<string | null>(null); // null: no call, just a message
  const [time, setTime] = useState(CALL_TIMES[0]);
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [error, setError] = useState('');

  // Dates depend on the visitor's clock, so they are filled in after the page loads.
  useEffect(() => {
    const upcoming = nextCallDays(new Date(), 5, CALL_DAYS_OFF);
    setDays(upcoming);
    setDay(upcoming[0]);
  }, []);

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const fields = Object.fromEntries(new FormData(form));
    setStatus('loading');

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...fields, slot: day ? `${day}, ${time} (Tehran)` : undefined }),
      });

      if (!response.ok) {
        const data = await response.json().catch(() => null);
        throw new Error(data?.error);
      }

      form.reset();
      setStatus('success');
    } catch (cause) {
      setError((cause instanceof Error && cause.message) || 'Failed to send. Please try again.');
      setStatus('error');
    }
  };

  return (
    <section id="book" className="band bg-suit text-white">
      <div className="wrap grid gap-x-16 gap-y-11 lg:grid-cols-2">
        <div>
          <h2 className="section-title mb-4">Book a free 20&#8209;minute call</h2>
          <p className="mb-7 max-w-[32em]">
            Tell me what you’re building or learning. You’ll leave with a next step, whether or not we work together.
          </p>

          <div role="group" aria-labelledby="call-day" className="mb-6">
            <h3 id="call-day" className="mb-2.5 font-bold">
              Day
            </h3>
            <div className="flex min-h-12 flex-wrap gap-2">
              {days.map((label) => (
                <Pill key={label} onDark selected={label === day} onClick={() => setDay(label)}>
                  {label}
                </Pill>
              ))}
              <Pill onDark selected={day === null} onClick={() => setDay(null)}>
                No call, just a message
              </Pill>
            </div>
          </div>

          {day && (
            <div role="group" aria-labelledby="call-time">
              <h3 id="call-time" className="mb-2.5 font-bold">
                Time in Tehran
              </h3>
              <div className="flex flex-wrap gap-2">
                {CALL_TIMES.map((label) => (
                  <Pill key={label} onDark selected={label === time} onClick={() => setTime(label)}>
                    {label}
                  </Pill>
                ))}
              </div>
            </div>
          )}
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4 rounded-[36px] bg-white p-5 text-ink sm:p-10">
          <div>
            <label htmlFor="name" className="mb-1.5 block font-bold">
              Name
            </label>
            <input id="name" name="name" required maxLength={200} autoComplete="name" className="field" />
          </div>
          <div>
            <label htmlFor="email" className="mb-1.5 block font-bold">
              Email or Telegram username
            </label>
            <input id="email" name="email" required maxLength={200} autoComplete="email" className="field" />
          </div>
          <div>
            <label htmlFor="message" className="mb-1.5 block font-bold">
              What should we talk about?
            </label>
            <textarea id="message" name="message" required maxLength={1000} rows={4} className="field" />
          </div>
          <button
            type="submit"
            disabled={status === 'loading'}
            className="min-h-14 rounded-full bg-peach px-5 text-lg font-bold hover:bg-peach-light disabled:opacity-60"
          >
            {status === 'loading' ? 'Sending…' : day ? `Request ${day}, ${time}` : 'Send message'}
          </button>
          <p role="status" className="min-h-[1.5em] text-[15px] font-medium">
            {status === 'success' && 'Sent. I’ll reply to confirm.'}
            {status === 'error' && error}
          </p>
        </form>
      </div>
    </section>
  );
};

export default Booking;
