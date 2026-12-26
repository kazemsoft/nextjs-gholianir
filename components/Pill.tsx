import React from 'react';

interface PillProps {
  selected: boolean;
  onClick: () => void;
  onDark?: boolean;
  children: React.ReactNode;
}

/** One choice in a group of toggle buttons. */
const Pill: React.FC<PillProps> = ({ selected, onClick, onDark = false, children }) => {
  const colors = onDark
    ? selected
      ? 'border-white bg-peach text-ink'
      : 'border-white text-white hover:bg-suit-dark'
    : selected
      ? 'border-ink bg-ink text-white'
      : 'border-ink text-ink hover:bg-white';

  return (
    <button
      type="button"
      aria-pressed={selected}
      onClick={onClick}
      className={`min-h-12 rounded-full border-2 px-5 font-bold transition-colors ${colors}`}
    >
      {children}
    </button>
  );
};

export default Pill;
