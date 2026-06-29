import type { Config } from 'tailwindcss'

const config: Config = {
  content: ['./src/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: {
    extend: {
      colors: {
        gold: {
          DEFAULT: '#C9A84C',
          light: '#E8D48B',
          dark: '#8B7332',
        },
        karbala: {
          DEFAULT: '#0D4A2B',
          light: '#1A6B3C',
          dark: '#082E1B',
        },
        dark: {
          DEFAULT: '#0a0a0a',
          lighter: '#111111',
          card: '#0f0f0f',
        },
      },
      fontFamily: {
        heading: ['Playfair Display', 'Georgia', 'serif'],
        amiri: ['Amiri', 'serif'],
      },
    },
  },
  plugins: [],
}
export default config
