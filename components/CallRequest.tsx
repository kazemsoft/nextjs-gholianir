'use client';

import React, { useState } from 'react';
import { LangProps, TEXT } from '../i18n';
import Pill from './Pill';

const CallRequest: React.FC<LangProps> = ({ lang }) => {
  const t = TEXT[lang].call;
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
      setNote(wantsCall ? t.sentCall : t.sentMessage);
    } catch (cause) {
      setStatus('error');
      setNote((cause instanceof Error && cause.message) || TEXT[lang].errors.failed);
    }
  };

  return (
    <section id="call" className="band bg-suit text-white">
      <div className="wrap grid gap-x-16 gap-y-9 lg:grid-cols-2">
        <div>
          <h2 className="section-title mb-4">{t.title}</h2>
          <p className="mb-7 max-w-[32em]">
            {t.intro}
          </p>
          <div role="group" aria-label={t.group} className="flex flex-wrap gap-2">
            <Pill onDark selected={wantsCall} onClick={() => choose(true)}>
              {t.callMe}
            </Pill>
            <Pill onDark selected={!wantsCall} onClick={() => choose(false)}>
              {t.justMessage}
            </Pill>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4 rounded-[36px] bg-white p-5 text-ink sm:p-10">
          <input type="hidden" name="lang" value={lang} />
          <input type="hidden" name="kind" value={wantsCall ? 'call' : 'message'} />
          <div>
            <label htmlFor="name" className="mb-1.5 block font-bold">
              {t.name}
            </label>
            <input id="name" name="name" required maxLength={200} autoComplete="name" className="field" />
          </div>
          {wantsCall ? (
            <div>
              <label htmlFor="phone" className="mb-1.5 block font-bold">
                {t.phone}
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
                {t.phoneHint}
              </p>
            </div>
          ) : (
            <div>
              <label htmlFor="email" className="mb-1.5 block font-bold">
                {t.contact}
              </label>
              <input id="email" name="email" dir="ltr" required maxLength={200} autoComplete="email" className="field" />
            </div>
          )}
          <div>
            <label htmlFor="message" className="mb-1.5 block font-bold">
              {wantsCall ? t.about : t.message}
            </label>
            <textarea id="message" name="message" required={!wantsCall} maxLength={1000} rows={4} className="field" />
          </div>
          <button
            type="submit"
            disabled={status === 'loading'}
            className="min-h-14 rounded-full bg-peach px-5 text-lg font-bold hover:bg-peach-light disabled:opacity-60"
          >
            {status === 'loading' ? t.sending : wantsCall ? t.submitCall : t.submitMessage}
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
