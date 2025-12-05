/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  theme: {
    extend: {
      colors: {
        'brut-beige': '#F5F5DC',
        'brut-black': '#000000',
        'brut-blue': '#00FFFF',
        'brut-yellow': '#FFFF00',
        'brut-green': '#00FF00',
        'brut-red': '#FF0000',
      },
      fontFamily: {
        'archivo': ['Archivo Black', 'sans-serif'],
        'lexend': ['Lexend Mega', 'sans-serif'],
        'public': ['Public Sans', 'sans-serif'],
      },
      animation: {
        'marquee': 'marquee 20s linear infinite',
      },
      keyframes: {
        marquee: {
          '0%': { transform: 'translateX(0%)' },
          '100%': { transform: 'translateX(-50%)' },
        },
      },
      boxShadow: {
        'brut': '4px 4px 0px 0px rgba(0,0,0,1)',
        'brut-hover': '6px 6px 0px 0px rgba(0,0,0,1)',
      }
    },
  },
  plugins: [],
}