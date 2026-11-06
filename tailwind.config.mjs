/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        canvas: {
          light: '#F4F1EA',
          dark: '#141517',
        },
        graphite: {
          light: '#141517',
          dark: '#F4F1EA',
        },
        muted: {
          light: '#6B6B66',
          dark: '#8A8A85',
        },
        klein: {
          DEFAULT: '#0029FF',
          dark: '#6B83FF',
          hover: '#0022D6',
          hoverDark: '#8AA0FF',
        },
        borderSubtle: {
          light: 'rgba(20, 21, 23, 0.12)',
          dark: 'rgba(244, 241, 234, 0.12)',
        }
      },
      fontFamily: {
        display: ['"Manrope"', '-apple-system', 'BlinkMacSystemFont', 'sans-serif'],
        sans: ['"Manrope"', '-apple-system', 'BlinkMacSystemFont', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
    },
  },
  plugins: [],
}
