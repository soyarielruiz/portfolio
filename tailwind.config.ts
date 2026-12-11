import type { Config } from 'tailwindcss';

export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        background: 'var(--bg)',
        'background-subtle': 'var(--bg-subtle)',
        border: 'var(--border)',
        foreground: 'var(--text)',
        'foreground-muted': 'var(--text-muted)',
        accent: 'var(--accent)',
        'accent-muted': 'var(--accent-muted)',
        danger: 'var(--danger)',
      },
      fontFamily: {
        sans: ['Inter Variable', 'sans-serif'],
        mono: ['JetBrains Mono Variable', 'monospace'],
      },
    },
  },
  plugins: [],
} satisfies Config;
