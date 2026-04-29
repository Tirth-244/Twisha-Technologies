import React from 'react';

export function Logo({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
      {/* Outer broken circle */}
      <path d="M 50 95 C 25.147 95 5 74.853 5 50 C 5 25.147 25.147 5 50 5 C 74.853 5 95 25.147 95 50 C 95 68.618 83.693 84.588 67 91.5" stroke="currentColor" strokeWidth="6" strokeLinecap="round" />
      
      {/* Top horizontal connection */}
      <line x1="25" y1="30" x2="75" y2="30" stroke="currentColor" strokeWidth="5" />
      <circle cx="25" cy="30" r="5" fill="currentColor" />
      <circle cx="75" cy="30" r="5" fill="currentColor" />
      
      {/* Second horizontal connection */}
      <line x1="15" y1="45" x2="85" y2="45" stroke="currentColor" strokeWidth="5" />
      <circle cx="15" cy="45" r="5" fill="currentColor" />
      <circle cx="85" cy="45" r="5" fill="currentColor" />

      {/* Vertical bars of the T */}
      <line x1="40" y1="45" x2="40" y2="75" stroke="currentColor" strokeWidth="5" />
      <line x1="60" y1="45" x2="60" y2="75" stroke="currentColor" strokeWidth="5" />
      <circle cx="40" cy="75" r="5" fill="currentColor" />
      <circle cx="60" cy="75" r="5" fill="currentColor" />
      
      {/* Bottom loop connecting left vertical to outer circle */}
      <path d="M 40 75 C 40 85 30 85 20 75" stroke="currentColor" strokeWidth="5" fill="none" strokeLinecap="round" />
    </svg>
  );
}