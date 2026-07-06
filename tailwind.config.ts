import type { Config } from 'tailwindcss';

export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      boxShadow: {
        panel: '0 12px 28px rgb(16 32 24 / 0.08)'
      },
      colors: {
        field: '#F4FAF6',
        ink: '#102018'
      }
    }
  },
  plugins: []
} satisfies Config;
