const defaultTheme = require('tailwindcss/defaultTheme')

/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./src/**/*.{js,jsx,ts,tsx}'],
  darkMode: 'class',
  plugins: [
    require('@tailwindcss/aspect-ratio'),
    require('@tailwindcss/forms'),
  ],
  // theme is where you define your colors, spacing, fonts, etc. Anything visual
  theme: {
    fontSize: {
      xs: ['0.8125rem', { lineHeight: '1.5rem' }],
      sm: ['0.875rem', { lineHeight: '1.5rem' }],
      base: ['1rem', { lineHeight: '1.75rem' }],
      lg: ['1.125rem', { lineHeight: '1.75rem' }],
      xl: ['1.25rem', { lineHeight: '2rem' }],
      '2xl': ['1.5rem', { lineHeight: '2rem' }],
      '3xl': ['1.875rem', { lineHeight: '2.25rem' }],
      '4xl': ['2rem', { lineHeight: '2.5rem' }],
      '5xl': ['3rem', { lineHeight: '3.5rem' }],
      '6xl': ['3.75rem', { lineHeight: '1' }],
      '7xl': ['4.5rem', { lineHeight: '1' }],
      '8xl': ['6rem', { lineHeight: '1' }],
      '9xl': ['8rem', { lineHeight: '1' }],
    },
    // If you’d like to preserve the default values for a theme option but also add new values, add your extensions under the extend key in the theme section of your configuration file.
    extend: {
      colors: {
        // Neutrals with a slight green cast, so greys sit with the accent.
        primaryText: {
          50: '#f6f7f5',
          100: '#eceeea',
          200: '#d8ddd6',
          300: '#b8c0b8',
          400: '#8b968e',
          500: '#66716a',
          600: '#4d5751',
          700: '#38423c',
          800: '#252e29',
          900: '#18201b',
          950: '#0f1612',
        },
        // Deep green (the green of the Cameroonian flag, toned down for text).
        accent: {
          50: '#eef6f1',
          100: '#d4ecdd',
          200: '#a9d8bb',
          300: '#7bc199',
          400: '#4fa777',
          500: '#2e8b5a',
          600: '#1f7047',
          700: '#1a5a3a',
          800: '#164730',
          900: '#123a28',
          950: '#0a2217',
        },
        // Single warm spot colour: active nav marker and text selection only.
        sun: '#f2c230',
      },
      fontFamily: {
        display: ['"Bricolage Grotesque Variable"', ...defaultTheme.fontFamily.sans],
        serif: ['"Source Serif 4 Variable"', ...defaultTheme.fontFamily.serif],
      },
      // Same curve as EASE in src/lib/motion.ts, so CSS and framer-motion feel alike.
      transitionTimingFunction: {
        smooth: 'cubic-bezier(0.22, 1, 0.36, 1)',
      },
    },
  },
}
