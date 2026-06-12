/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html','./src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        gold: '#c9a84c',
        'gold-light': '#e8cc7a',
        'gold-dim': '#7a5e28',
        ember: '#c85a28',
        night: '#07050200',
      },
      fontFamily: {
        display: ['"IM Fell English"', 'serif'],
        body: ['"Crimson Pro"', 'serif'],
        label: ['"Cormorant Garamond"', 'serif'],
      }
    }
  },
  plugins: [],
}
