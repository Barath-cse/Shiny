/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Luxury Brand Identity Colors
        chocolate: {
          light: '#7A4529',
          DEFAULT: '#60351F', // Brand primary Chocolate Brown
          dark: '#482513',
        },
        ivory: {
          light: '#FBF8F3',
          DEFAULT: '#F4EBDD', // Brand primary Soft Ivory
          dark: '#E8DBC6',
          muted: '#DECDB5',
        },
        champagne: {
          light: '#DFC6A7',
          DEFAULT: '#C7A47A', // Brand primary Champagne
          dark: '#A98154',
          subtle: '#F4ECE1',
        },
        espresso: {
          DEFAULT: '#1B1918', // Brand primary Deep Espresso
          light: '#2E2B2A',
          muted: '#4A4644',
        },
      },
      fontFamily: {
        serif: ['"Playfair Display"', '"Cormorant Garamond"', 'Georgia', 'serif'],
        display: ['"Playfair Display"', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'Inter', 'system-ui', 'sans-serif'],
        price: ['"Tenor Sans"', '"Plus Jakarta Sans"', 'sans-serif'],
        signature: ['MonteCarlo', 'cursive'],
      },
      letterSpacing: {
        'luxury': '0.22em',
        'subtle': '0.08em',
        'loose': '0.15em',
      },
      boxShadow: {
        'luxury': '0 20px 40px -15px rgba(96, 53, 31, 0.08)',
        'luxury-lg': '0 30px 60px -20px rgba(27, 25, 24, 0.12)',
        'subtle': '0 4px 20px -2px rgba(27, 25, 24, 0.05)',
      },
      animation: {
        'fade-in': 'fadeIn 0.7s ease-in-out',
        'shimmer': 'shimmer 2.5s infinite linear',
        'float-slow': 'float 6s ease-in-out infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0', transform: 'translateY(10px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-6px)' },
        }
      }
    },
  },
  plugins: [],
}

