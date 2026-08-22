/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        navy: {
          950: '#001B3D',
          900: '#002147',
          800: '#0A2E5C',
          700: '#123C73',
          50: '#F0F4F8',
        },
        emerald: {
          brand: '#006C49',
          bright: '#4EDE23',
          mint: '#10B981',
          light: '#E6F4ED',
          border: '#A7F3D0',
        },
        surface: {
          bg: '#F8F9FA',
          card: '#FFFFFF',
          border: '#E1E3E4',
          subtle: '#F1F3F5',
        },
        charcoal: {
          DEFAULT: '#191C1D',
          muted: '#4A5568',
        },
      },
      fontFamily: {
        sans: ['var(--font-inter)', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        card: '0 4px 20px -2px rgba(0, 27, 61, 0.06), 0 2px 6px -1px rgba(0, 27, 61, 0.04)',
        'card-hover': '0 12px 32px -4px rgba(0, 27, 61, 0.12), 0 4px 12px -2px rgba(0, 27, 61, 0.08)',
        navy: '0 10px 25px -5px rgba(0, 27, 61, 0.3)',
      },
    },
  },
  plugins: [],
};
