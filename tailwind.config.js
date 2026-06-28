/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        header: ['Playfair Display', 'serif'],
        body: ['Quicksand', 'sans-serif'],
      },
      colors: {
        // BACKGROUNDS
        'cottage-base': '#18120d',
        'cottage-surface': '#3d3731',
        'cottage-hover': '#5a5450',
        'cottage-border': '#7a7470',
        'cottage-divider': '#4a4440',
        
        // TEXT
        'cottage-text': '#f5f1ed',
        'cottage-text-secondary': '#d0cac4',
        'cottage-text-muted': '#b8b1aa',
        
        // ACCENTS
        'cottage-pink': '#f0a89c',
        'cottage-purple': '#d4b8e8',
        'cottage-purple-dark': '#c4a8dc',
        
        // PHASES
        'phase-prep': '#a8c9a8',
        'phase-dev': '#b8d4e8',
        'phase-qa': '#e8d4b8',
        'phase-post': '#f0a89c',
      },
    },
  },
  plugins: [],
}