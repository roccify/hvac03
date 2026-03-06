/** @type {import('tailwindcss').Config} */

// ============================================================
// BRAND COLOR PALETTES - Uncomment ONE palette below.
// The Filipino VA only needs to change which block is active.
// ============================================================

// LANDSCAPING - Green
// const brandColors = {
//   50:  '#f0fdf4',
//   100: '#dcfce7',
//   200: '#bbf7d0',
//   300: '#86efac',
//   400: '#4ade80',
//   500: '#22c55e',
//   600: '#16a34a',
//   700: '#15803d',
//   800: '#166534',
//   900: '#14532d',
//   950: '#052e16',
// };

// PLUMBING - Steel & Slate
// const brandColors = {
//   50:  '#EEF2F7',
//   100: '#D6E0EC',
//   200: '#ADBFD9',
//   300: '#7F9BBF',
//   400: '#5677A3',
//   500: '#2E5882',
//   600: '#1B4F72',
//   700: '#163F5C',
//   800: '#112F45',
//   900: '#0D2235',
//   950: '#1A2F45',
// };

// ELECTRICAL - Amber
// const brandColors = {
//   50:  '#fffbeb',
//   100: '#fef3c7',
//   200: '#fde68a',
//   300: '#fcd34d',
//   400: '#fbbf24',
//   500: '#f59e0b',
//   600: '#d97706',
//   700: '#b45309',
//   800: '#92400e',
//   900: '#78350f',
//   950: '#451a03',
// };

// SALON - Rose/Mauve
// const brandColors = {
//   50:  '#fff1f2',
//   100: '#ffe4e6',
//   200: '#fecdd3',
//   300: '#fda4af',
//   400: '#fb7185',
//   500: '#f43f5e',
//   600: '#e11d48',
//   700: '#be123c',
//   800: '#9f1239',
//   900: '#881337',
//   950: '#4c0519',
// };

// RESTAURANT - Burgundy/Dark Red
// const brandColors = {
//   50:  '#fef2f2',
//   100: '#fee2e2',
//   200: '#fecaca',
//   300: '#fca5a5',
//   400: '#f87171',
//   500: '#ef4444',
//   600: '#dc2626',
//   700: '#b91c1c',
//   800: '#991b1b',
//   900: '#7f1d1d',
//   950: '#450a0a',
// };

// CLEANING - Cyan/Light Blue
// const brandColors = {
//   50:  '#ecfeff',
//   100: '#cffafe',
//   200: '#a5f3fc',
//   300: '#67e8f9',
//   400: '#22d3ee',
//   500: '#06b6d4',
//   600: '#0891b2',
//   700: '#0e7490',
//   800: '#155e75',
//   900: '#164e63',
//   950: '#083344',
// };

// CONTRACTOR - Slate/Dark Gray
// const brandColors = {
//   50:  '#f8fafc',
//   100: '#f1f5f9',
//   200: '#e2e8f0',
//   300: '#cbd5e1',
//   400: '#94a3b8',
//   500: '#64748b',
//   600: '#475569',
//   700: '#334155',
//   800: '#1e293b',
//   900: '#0f172a',
//   950: '#020617',
// };

// HVAC - Deep Navy + Desert Gold (DEFAULT - currently active)
const brandColors = {
  50:  '#fef9ee',
  100: '#fdefd4',
  200: '#fad9a8',
  300: '#f7bc6c',
  400: '#f39d38',
  500: '#E8A020',
  600: '#d4861a',
  700: '#b06518',
  800: '#8c4f1a',
  900: '#724218',
  950: '#3d1f08',
};

export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  safelist: [
    { pattern: /^bg-brand-/ },
    { pattern: /^text-brand-/ },
    { pattern: /^border-brand-/ },
    { pattern: /^ring-brand-/ },
    { pattern: /^hover:bg-brand-/, variants: ['hover'] },
    { pattern: /^hover:text-brand-/, variants: ['hover'] },
    { pattern: /^hover:border-brand-/, variants: ['hover'] },
    { pattern: /^group-hover:bg-brand-/, variants: ['group-hover'] },
    { pattern: /^group-hover:text-brand-/, variants: ['group-hover'] },
    { pattern: /^group-hover:border-brand-/, variants: ['group-hover'] },
    { pattern: /^focus:ring-brand-/, variants: ['focus'] },
    { pattern: /^focus:border-brand-/, variants: ['focus'] },
  ],
  theme: {
    extend: {
      colors: {
        brand: brandColors,
      },
      fontFamily: {
        display: ['"Syne"', 'system-ui', 'sans-serif'],
        body: ['"DM Sans"', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
