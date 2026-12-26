'use client';

import React, { useState } from 'react';
import { LangProps, TEXT } from '../i18n';

const ResumeButton: React.FC<LangProps> = ({ lang }) => {
  const t = TEXT[lang].experience;
  const [status, setStatus] = useState<'idle' | 'working' | 'error'>('idle');

  const download = async () => {
    setStatus('working');
    try {
      const { generateResumePDF } = await import('../utils/generateResumePDF');
      await generateResumePDF();
      setStatus('idle');
    } catch (error) {
      console.error('Failed to generate resume:', error);
      setStatus('error');
    }
  };

  return (
    <div>
      <button
        type="button"
        onClick={download}
        disabled={status === 'working'}
        className="min-h-12 rounded-full border-2 border-ink px-6 font-bold hover:bg-tint disabled:opacity-60"
      >
        {status === 'working' ? t.resumeWorking : t.resume}
      </button>
      {status === 'error' && (
        <p role="alert" className="mt-2 text-[15px]">
          {t.resumeError}
        </p>
      )}
    </div>
  );
};

export default ResumeButton;
