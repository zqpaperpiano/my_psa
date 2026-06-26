/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class', // Enable dark mode
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // BACKGROUNDS (for divs, cards, sections)
        'dark-base': '#0f0f1e',        // Main page background
        'dark-surface': '#1a1a2e',     // Cards, modals, panels
        'dark-hover': '#2d2d44',       // What it looks like on hover
        
        // ACCENTS (for buttons, highlights, important stuff)
        'accent-pink': '#ff6b9d',      // Main button color
        'accent-purple': '#c77dff',    // Secondary button/highlights
        'accent-purple-dark': '#9d4edd', // Darker purple buttons
        
        // BORDERS & DIVIDERS
        'dark-border': '#4a4a6a',      // Border lines
        'dark-divider': '#2d3d5c',     // Subtle dividers
        
        // TEXT (for actual words)
        'dark-text': '#e8e8f0',        // Main text
        'dark-text-secondary': '#b0b0c0', // Dimmer text
        'dark-text-muted': '#888899',  // Very dim text

        'phase-prep': '#7ec8c2',           // Soft teal (fresh start)
        'phase-dev': '#5b9ef5',            // Bright blue (active work)
        'phase-qa': '#ffb347',             // Warm orange (testing)
        'phase-post': '#ff6b9d',           // Pink (celebration/done)
      },
    },
  },
  plugins: [],
}