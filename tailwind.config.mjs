/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './src/**/*.{js,ts,jsx,tsx,mdx}',
    './theme.config.tsx',
  ],
  theme: {
    extend: {
      colors: {
        yonda: {
          dark: '#0d0e12',
          card: '#161922',
          border: '#242836',
          cyan: '#38bdf8',
          teal: '#2dd4bf',
          amber: '#fbbf24',
        },
      },
    },
  },
  plugins: [],
  darkMode: 'class',
}
