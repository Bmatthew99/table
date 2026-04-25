import React from 'react';

export function Chip({ children, bg = '#f1f1f1', color = '#333', className = '' }) {
  return (
    <span className={`chip ${className}`} style={{ background: bg, color }}>
      {children}
    </span>
  );
}

export function ColorChip({ name, hex }) {
  if (!name) return null;
  return (
    <span className="chip color-chip">
      <span className="color-dot" style={{ background: hex }} />
      {name}
    </span>
  );
}
