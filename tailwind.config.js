/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
      },
      colors: {
        brand: {
          primary: '#1F6F5C',
          soft: '#DDEFE8',
          accent: '#F2A541',
        },
        ink: {
          primary: '#14201C',
          secondary: '#5C6B66',
          onBrand: '#FFFFFF',
        },
        surface: {
          page: '#F5F7F6',
          card: '#FFFFFF',
          sunken: '#E9EEEC',
          canvas: '#F5F5F5',
        },
        border: {
          default: '#D8DFDC',
        },
      },
      boxShadow: {
        card: '0px 4px 16px 0px rgba(20, 32, 28, 0.08)',
      },
    },
  },
  plugins: [],
}
