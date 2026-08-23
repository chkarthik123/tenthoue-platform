/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        charcoal: {
          950: '#0A0A0A',
          900: '#121212', // Background standard
          850: '#181818',
          800: '#1E1E1E', // Card surface
          700: '#252525',
          600: '#2E2E2E',
          500: '#3D3D3D',
        },
        indigo: {
          50: '#F3E8FF',
          100: '#E9D5FF',
          200: '#D8B4FE',
          300: '#C084FC',
          400: '#A855F7',
          500: '#7C4DFF',
          600: '#6200EA', // Primary Electric Indigo
          700: '#5300C7',
          800: '#4500A5',
          900: '#370084',
          950: '#26005C',
        },
        cyan: {
          50: '#E0F7FA',
          100: '#B2EBF2',
          200: '#80DEEA',
          300: '#4DD0E1',
          400: '#26C6DA',
          500: '#00E5FF', // Secondary Cyber Cyan
          600: '#00B8D4',
          700: '#0097A7',
          800: '#00838F',
          900: '#006064',
          950: '#00363A',
        },
        ash: {
          50: '#FAFAFA',
          100: '#F5F5F5',
          200: '#EEEEEE',
          300: '#E0E0E0', // Text Light Ash
          400: '#BDBDBD',
          500: '#9E9E9E',
          600: '#757575',
          700: '#616161',
          800: '#424242',
          900: '#212121',
        },
        gold: {
          400: '#00E5FF',
          500: '#00E5FF',
          600: '#6200EA',
          700: '#5300C7',
        }
      },
      fontFamily: {
        sans: ['Plus Jakarta Sans', 'Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        'cyan-sm': '0 0 10px rgba(0, 229, 255, 0.2)',
        'cyan-md': '0 0 20px rgba(0, 229, 255, 0.35)',
        'cyan-lg': '0 0 35px rgba(0, 229, 255, 0.45)',
        'indigo-sm': '0 0 12px rgba(98, 0, 234, 0.3)',
        'indigo-md': '0 0 25px rgba(98, 0, 234, 0.45)',
        'indigo-lg': '0 0 40px rgba(98, 0, 234, 0.6)',
      },
      backgroundImage: {
        'indigo-gradient': 'linear-gradient(135deg, #7C4DFF 0%, #6200EA 50%, #370084 100%)',
        'cyan-gradient': 'linear-gradient(135deg, #18FFFF 0%, #00E5FF 50%, #00B8D4 100%)',
        'hybrid-gradient': 'linear-gradient(135deg, #00E5FF 0%, #6200EA 100%)',
      }
    },
  },
  plugins: [],
};
