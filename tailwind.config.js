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
        // Primary brand color - Electric Cyan (used sparingly)
        primary: '#00FFF0',
        // Neutral accents
        navy: '#0A1A3A',
        slate: '#1E293B',
        // Bright accents (used very sparingly)
        orange: '#FF6B35',
        purple: '#9D4EDD',
        lime: '#B8FF00', // Minimal use
        magenta: '#FF00D0', // Rare use
      },
      backgroundImage: {
        'gradient-primary': 'linear-gradient(135deg, #00FFF0 0%, #0A1A3A 100%)',
        'gradient-subtle': 'linear-gradient(135deg, rgba(0, 255, 240, 0.1) 0%, rgba(10, 26, 58, 0.1) 100%)',
        'gradient-card': 'linear-gradient(135deg, rgba(30, 41, 59, 0.8) 0%, rgba(15, 23, 42, 0.8) 100%)',
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'pulse-subtle': 'pulse-subtle 2s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        'pulse-subtle': {
          '0%, 100%': { opacity: 1 },
          '50%': { opacity: 0.8 },
        }
      }
    },
  },
  plugins: [],
}