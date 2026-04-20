/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: {
          50:  '#e8edf6',
          100: '#c5d0e8',
          200: '#9fb0d9',
          300: '#7991cb',
          400: '#5c79c0',
          500: '#3e61b5',
          600: '#3858ae',
          700: '#2f4da5',
          800: '#28439d',
          900: '#1a308d',
        },
        sindical: '#1a308d',
        clinica:  '#0f766e',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
