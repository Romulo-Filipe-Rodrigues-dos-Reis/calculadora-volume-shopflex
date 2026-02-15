import React from 'react';

interface IconProps {
  className?: string;
}

export const PinIcon: React.FC<IconProps> = ({ className }) => (
  <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M16 8v8m-8-8v8m-4-4h16" />
    <path d="M10.5 3.5 L13.5 3.5 L15 8 L12 10 L9 8 Z" transform="rotate(45 12 12)" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M12 10 L12 20" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export const ChevronDownIcon: React.FC<IconProps> = ({ className }) => (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
    </svg>
);
