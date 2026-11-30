/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./app/**/*.{js,jsx,ts,tsx}', './src/**/*.{js,jsx,ts,tsx}'],
  presets: [require('nativewind/preset')],
  theme: {
    extend: {
      colors: {
        canvas: '#07070D',
        surface: '#11111A',
        border: '#2A2633',
        muted: '#A9A4B4',
        accent: '#FF3E95',
      },
    },
  },
  plugins: [],
};
