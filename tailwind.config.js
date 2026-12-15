export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      },
      colors: {
        brand: {
          50: '#f8efe5',
          100: '#f2e6dc',
          200: '#d8bfa9',
          300: '#b89475',
          400: '#8f6c4f',
          500: '#6f513d',
          600: '#5c4333',
          700: '#493529',
          800: '#3d2a1d',
          900: '#2b1f16',
        },
      },
    },
  },
  plugins: [],
};
