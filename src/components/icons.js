import React from 'react';

const sw = { fill: 'none', stroke: 'currentColor', strokeWidth: 1.6, strokeLinecap: 'round', strokeLinejoin: 'round' };

export const IconGrid = (p) => (
  <svg viewBox="0 0 24 24" width="20" height="20" {...p}>
    <rect x="3" y="3"  width="7" height="7" rx="1.5" {...sw} />
    <rect x="14" y="3" width="7" height="7" rx="1.5" {...sw} />
    <rect x="3" y="14" width="7" height="7" rx="1.5" {...sw} />
    <rect x="14" y="14" width="7" height="7" rx="1.5" {...sw} />
  </svg>
);

export const IconFilter = (p) => (
  <svg viewBox="0 0 24 24" width="18" height="18" {...p}>
    <path d="M4 6h16M7 12h10M10 18h4" {...sw} />
  </svg>
);

export const IconPrint = (p) => (
  <svg viewBox="0 0 24 24" width="18" height="18" {...p}>
    <path d="M7 9V4h10v5" {...sw} />
    <rect x="4" y="9" width="16" height="8" rx="2" {...sw} />
    <rect x="7" y="14" width="10" height="6" rx="1" {...sw} />
  </svg>
);

export const IconClock = (p) => (
  <svg viewBox="0 0 24 24" width="18" height="18" {...p}>
    <circle cx="12" cy="12" r="9" {...sw} />
    <path d="M12 7v5l3 2" {...sw} />
  </svg>
);

export const IconSearch = (p) => (
  <svg viewBox="0 0 24 24" width="16" height="16" {...p}>
    <circle cx="11" cy="11" r="6" {...sw} />
    <path d="M20 20l-3.5-3.5" {...sw} />
  </svg>
);

export const IconPlus = (p) => (
  <svg viewBox="0 0 24 24" width="16" height="16" {...p}>
    <path d="M12 5v14M5 12h14" {...sw} />
  </svg>
);

export const IconDownload = (p) => (
  <svg viewBox="0 0 24 24" width="18" height="18" {...p}>
    <path d="M12 4v12M7 11l5 5 5-5M5 20h14" {...sw} />
  </svg>
);

export const IconChat = (p) => (
  <svg viewBox="0 0 24 24" width="14" height="14" {...p}>
    <path d="M5 5h14v10H9l-4 4V5z" {...sw} />
  </svg>
);

export const IconClose = (p) => (
  <svg viewBox="0 0 24 24" width="18" height="18" {...p}>
    <path d="M6 6l12 12M18 6L6 18" {...sw} />
  </svg>
);

export const IconTrash = (p) => (
  <svg viewBox="0 0 24 24" width="16" height="16" {...p}>
    <path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13" {...sw} />
  </svg>
);
