'use client';

import React, { useState } from 'react';
import Pill from './Pill';

const CallRequest: React.FC = () => {
  const [wantsCall, setWantsCall] = useState(true);
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [note, setNote] = useState('');

  const choose = (call: boolean) => {
    setWantsCall(call);
    setStatus('idle');
    setNote('');
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const fields = Object.fromEntries(new FormData(form));
    setStatus('loading');
    setNote('');

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(fields),
      });

      if (!response.ok) {
        const data = await response.json().catch(() => null);
        throw new Error(data?.error);
      }

      form.reset();
      setStatus('success');
      setNote(wantsCall ? 'Got it. I’ll call you on that number.' : 'Sent. I’ll get back to you.');
    } catch (cause) {
      setStatus('error');
      setNote((cause instanceof Error && cause.message) || 'Failed to send. Please try again.');
    }
  };

  return (
    <section id="call" className="band bg-suit text-white">
      <div className="wrap grid gap-x-16 gap-y-9 lg:grid-cols-2">
        <div>
          <h2 className="section-title mb-4">Request a free call</h2>
          <p className="mb-7 max-w-[32em]">
            Leave your number and I’ll call you. I take requests any day, at any hour. Tell me what you’re building or
            learning, and you’ll leave with a next step, whether or not we work together.
          </p>
          <div role="group" aria-label="How to reach me" className="flex flex-wrap gap-2">
            <Pill onDark selected={wantsCall} onClick={() => choose(true)}>
              Call me
            </Pill>
            <Pill onDark selected={!wantsCall} onClick={() => choose(false)}>
              Just a message
            </Pill>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4 rounded-[36px] bg-white p-5 text-ink sm:p-10">
          <input type="hidden" name="kind" value={wantsCall ? 'call' : 'message'} />
          <div>
            <label htmlFor="name" className="mb-1.5 block font-bold">
              Name
            </label>
            <input id="name" name="name" required maxLength={200} autoComplete="name" className="field" />
          </div>
          {wantsCall ? (
            <div>
              <label htmlFor="phone" className="mb-1.5 block font-bold">
                Phone number
              </label>
              <input
                id="phone"
                name="phone"
                type="tel"
                dir="ltr"
                required
                maxLength={30}
                autoComplete="tel"
                aria-describedby="phone-hint"
                className="field"
              />
              <p id="phone-hint" className="mt-1.5 text-[15px]">
                Outside Iran? Start with your country code, such as +971.
              </p>
            </div>
          ) : (
            <div>
              <label htmlFor="email" className="mb-1.5 block font-bold">
                Email or Telegram username
              </label>
              <input id="email" name="email" required maxLength={200} autoComplete="email" className="field" />
            </div>
          )}
          <div>
            <label htmlFor="message" className="mb-1.5 block font-bold">
              {wantsCall ? 'What is it about? (optional)' : 'Your message'}
            </label>
            <textarea id="message" name="message" required={!wantsCall} maxLength={1000} rows={4} className="field" />
          </div>
          <button
            type="submit"
            disabled={status === 'loading'}
            className="min-h-14 rounded-full bg-peach px-5 text-lg font-bold hover:bg-peach-light disabled:opacity-60"
          >
            {status === 'loading' ? 'Sending…' : wantsCall ? 'Request a call' : 'Send message'}
          </button>
          <p role="status" className="min-h-[1.5em] text-[15px] font-medium">
            {note}
          </p>
        </form>
      </div>
    </section>
  );
};

export default CallRequest;
