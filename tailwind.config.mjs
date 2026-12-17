/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  theme: {
    extend: {
      colors: {
        canvas: '#F4F1EA',
        graphite: '#141517',
        muted: '#6B6B66',
        klein: {
          DEFAULT: '#0029FF',
          hover: '#0022D6',
        },
        borderSubtle: 'rgba(20, 21, 23, 0.12)',
        borderStrong: 'rgba(20, 21, 23, 0.28)',
      },
      fontFamily: {
        display: ['"Unbounded"', '"Unbounded Fallback"', 'system-ui', 'sans-serif'],
        sans: ['"Golos Text"', '"Golos Fallback"', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      animation: {
        'marquee': 'marquee 35s linear infinite',
        'marquee-reverse': 'marquee-reverse 35s linear infinite',
      },
      keyframes: {
        marquee: {
          '0%': { transform: 'translateX(0%)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        'marquee-reverse': {
          '0%': { transform: 'translateX(-50%)' },
          '100%': { transform: 'translateX(0%)' },
        },
      },
    },
  },
  plugins: [],
}
