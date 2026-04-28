/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  theme: {
    extend: {
      colors: {
        paper: {
          DEFAULT: '#f4ead5',
          deep: '#ebd9b4',
        },
        ink: {
          DEFAULT: '#2a1a0f',
          soft: '#5a3d2b',
        },
        terracotta: {
          DEFAULT: '#c1502e',
          deep: '#8a3318',
        },
        ochre: '#d9a441',
        olive: '#6b7a3a',
        azulejo: '#1b5e7a',
      },
      fontFamily: {
        display: ['Fraunces', 'Georgia', 'serif'],
        mono: ['"DM Mono"', 'ui-monospace', 'monospace'],
        sans: ['"Noto Sans SC"', 'ui-sans-serif', 'system-ui'],
      },
      boxShadow: {
        'card': '4px 4px 0 #2a1a0f',
        'card-hover': '6px 6px 0 #2a1a0f',
        'card-deep': '8px 8px 0 #2a1a0f',
      },
    },
  },
  plugins: [],
};
