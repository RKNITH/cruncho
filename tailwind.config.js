/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Bebas Neue"', 'cursive'],
        body: ['"DM Sans"', 'sans-serif'],
        accent: ['"Permanent Marker"', 'cursive'],
      },
      colors: {
        brand: {
          orange: '#FF6B00',
          yellow: '#FFD93D',
          red: '#FF2D2D',
          dark: '#0D0D0D',
          card: '#1A1A1A',
          muted: '#2A2A2A',
        },
      },
    },
  },
  plugins: [],
};
