/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,ts,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Manrope"', '"Noto Sans SC"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        display: ['"Manrope"', '"Noto Sans SC"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        mono: ['"IBM Plex Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace']
      },
      colors: {
        primary: '#181512',
        'background-light': '#f6f1e8',
        'background-dark': '#111111',
        'card-dark': '#171717',
        'grid-line-light': '#d9d0c3',
        'grid-line-dark': '#2a2a2a'
      },
      backgroundImage: {
        'grid-pattern-light':
          'linear-gradient(to right, rgba(24,21,18,0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(24,21,18,0.08) 1px, transparent 1px)',
        'grid-pattern-dark':
          'linear-gradient(to right, rgba(255,255,255,0.07) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.07) 1px, transparent 1px)'
      }
    }
  },
  plugins: []
};
