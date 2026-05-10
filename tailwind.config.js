/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        turf: '#136f63',
        chalk: '#f8fafc',
        ink: '#111827',
        signal: '#ffbf47',
        rush: '#d64045',
        visor: '#2f80ed',
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        board: '0 18px 60px rgba(0, 0, 0, 0.28)',
      },
    },
  },
  plugins: [],
};
