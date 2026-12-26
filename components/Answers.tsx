'use client';

import React, { useState } from 'react';
import { LangProps, localize, TEXT } from '../i18n';
import { ANSWERS_DATA } from '../generated-site-content';

const Answers: React.FC<LangProps> = ({ lang }) => {
  const t = TEXT[lang].answers;
  const answers = ANSWERS_DATA.map((item) => localize(item, lang));
  const [active, setActive] = useState(0);
  const current = answers[active];

  if (!current) return null;

  return (
    <section id="answers" className="band">
      <div className="wrap grid items-start gap-x-16 gap-y-9 lg:grid-cols-2">
        <div>
          <h2 className="section-title mb-4">{t.title}</h2>
          <p className="mb-6 max-w-[30em]">{t.intro}</p>
          <div className="flex flex-col items-start gap-2.5">
            {answers.map((item, index) => (
              <button
                key={item.question}
                type="button"
                aria-pressed={index === active}
                onClick={() => setActive(index)}
                className={`min-h-12 rounded-3xl border-2 border-suit px-5 py-2 text-start font-medium transition-colors ${
                  index === active ? 'bg-suit text-white' : 'text-suit hover:bg-tint'
                }`}
              >
                {item.question}
              </button>
            ))}
          </div>
        </div>

        <div aria-live="polite" className="flex min-h-[260px] flex-col gap-4 rounded-[36px] bg-tint p-5 sm:p-9">
          <p className="max-w-[85%] self-end rounded-3xl rounded-ee bg-suit px-5 py-3.5 text-white">{current.question}</p>
          <p className="max-w-[90%] self-start rounded-3xl rounded-es bg-white px-5 py-4">{current.answer}</p>
        </div>
      </div>
    </section>
  );
};

export default Answers;
