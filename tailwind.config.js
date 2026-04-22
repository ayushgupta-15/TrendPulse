/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./src/**/*.{js,jsx,ts,tsx}', './public/index.html'],
  theme: {
    extend: {
      colors: {
        operations: {
          ink: '#111827',
          muted: '#667085',
          line: '#d9dee8',
          surface: '#ffffff',
          canvas: '#f5f7fb',
          blue: '#1d4ed8',
        },
      },
      borderRadius: {
        enterprise: '8px',
      },
      boxShadow: {
        panel: '0 1px 2px rgba(16, 24, 40, 0.05)',
      },
    },
  },
  plugins: [],
};
