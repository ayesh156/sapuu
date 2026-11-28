/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        ivory: {
          DEFAULT: '#FFFDFB',
          warm: '#FAF3EE',
        },
        blush: {
          light: '#FBE9E2',
          DEFAULT: '#F9E6E2',
          deep: '#F5D6D0',
        },
        gold: {
          light: '#D7B265',
          DEFAULT: '#B88A3B',
          muted: '#C9A154',
          hover: '#9E7329',
        },
        espresso: {
          DEFAULT: '#2C221E',
          body: '#5E4E47',
          muted: '#8C7A72',
        },
        emeraldGem: '#2E6F4E',
        gem: {
          garnet: '#8B2332',
          amber: '#C87632',
          yellow: '#DFB454',
          peridot: '#8FA354',
          slate: '#5B7A88',
          mauve: '#B7728C',
          emerald: '#2E6F4E',
        },
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', '-apple-system', 'sans-serif'],
      },
      boxShadow: {
        luxury: '0 10px 40px -12px rgba(44, 34, 30, 0.08)',
        'luxury-hover': '0 20px 50px -12px rgba(184, 138, 59, 0.16)',
        gold: '0 4px 20px -2px rgba(184, 138, 59, 0.28)',
      },
    },
  },
  plugins: [],
};
