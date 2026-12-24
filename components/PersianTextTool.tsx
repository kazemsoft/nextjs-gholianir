'use client';

import React, { useState } from 'react';
import { cleanPersianText } from '../utils/persianText';

const SAMPLE =
  'سلام ، اين يك متن نمونه است كه از يك فايل قديمي كپي شده . كتاب ها را مي خوانم و 25 نكته را يادداشت مي كنم .';

const PersianTextTool: React.FC = () => {
  const [text, setText] = useState(SAMPLE);
  const [persianDigits, setPersianDigits] = useState(true);
  const [copyLabel, setCopyLabel] = useState('Copy cleaned text');
  const cleaned = cleanPersianText(text, { persianDigits });

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(cleaned);
      setCopyLabel('Copied');
    } catch {
      setCopyLabel('Select the text to copy it');
    }
    setTimeout(() => setCopyLabel('Copy cleaned text'), 2500);
  };

  return (
    <>
      <div className="grid gap-6 lg:grid-cols-2">
        <div>
          <label htmlFor="raw-text" className="mb-2 block font-bold">
            Your text
          </label>
          <textarea
            id="raw-text"
            dir="rtl"
            lang="fa"
            rows={9}
            value={text}
            onChange={(event) => setText(event.target.value)}
            className="field text-[19px] leading-[1.8]"
          />
        </div>
        <div>
          <label htmlFor="clean-text" className="mb-2 block font-bold">
            Cleaned
          </label>
          <textarea
            id="clean-text"
            dir="rtl"
            lang="fa"
            rows={9}
            readOnly
            value={cleaned}
            className="field bg-peach text-[19px] leading-[1.8]"
          />
        </div>
      </div>
      <div className="mt-4 flex flex-wrap items-center justify-between gap-4">
        <label className="flex min-h-11 items-center gap-3 font-medium">
          <input
            type="checkbox"
            checked={persianDigits}
            onChange={(event) => setPersianDigits(event.target.checked)}
            className="h-6 w-6 accent-suit"
          />
          Use Persian digits
        </label>
        <button type="button" onClick={copy} className="min-h-[52px] rounded-full bg-ink px-7 font-bold text-white hover:bg-suit">
          {copyLabel}
        </button>
      </div>
    </>
  );
};

export default PersianTextTool;
