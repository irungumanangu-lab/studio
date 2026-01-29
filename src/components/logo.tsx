import React from 'react';

export function Logo({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 200 40"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="Tarz Elite Logo"
    >
      <defs>
        <linearGradient id="goldGradient" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" style={{ stopColor: 'hsl(var(--primary))', stopOpacity: 0.8 }} />
          <stop offset="100%" style={{ stopColor: 'hsl(var(--primary))', stopOpacity: 1 }} />
        </linearGradient>
      </defs>
      <text
        fontFamily="Playfair Display, serif"
        fontSize="32"
        fontWeight="bold"
        fill="url(#goldGradient)"
        x="10"
        y="30"
      >
        Tarz
      </text>
      <text
        fontFamily="PT Sans, sans-serif"
        fontSize="32"
        fontWeight="400"
        fill="hsl(var(--foreground))"
        x="95"
        y="30"
      >
        Elite
      </text>
    </svg>
  );
}
