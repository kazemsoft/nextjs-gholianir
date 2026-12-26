'use client';

import React, { useState } from 'react';

const ResumeButton: React.FC = () => {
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
        {status === 'working' ? 'Preparing PDF…' : 'Download résumé (PDF)'}
      </button>
      {status === 'error' && (
        <p role="alert" className="mt-2 text-[15px]">
          The PDF could not be made. Please try again.
        </p>
      )}
    </div>
  );
};

export default ResumeButton;
