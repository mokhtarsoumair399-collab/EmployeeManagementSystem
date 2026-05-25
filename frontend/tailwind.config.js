/** @type {import('tailwindcss').Config} */
export default {
  // Tailwind scans these files to find class names used by the app.
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      // Small brand palette used for primary buttons, focus rings, and highlights.
      colors: {
        brand: {
          50: '#eef8ff',
          100: '#d8efff',
          500: '#1677ff',
          600: '#0f61d4',
          700: '#104da8'
        }
      },
      // Reusable soft shadow for modals and elevated panels.
      boxShadow: {
        soft: '0 18px 50px rgba(15, 23, 42, 0.08)'
      }
    }
  },
  plugins: []
};
