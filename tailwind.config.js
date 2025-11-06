module.exports = {
  content: ['./src/**/*.{js,jsx,ts,tsx}', './public/index.html'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        neonBlue: '#6c5ce7',
        neonSoft: '#a29bfe',
        dpBg: '#1a1f3c',
        dpBorder: '#3b4272',
        glowGreen: '#2ecc71',
        glowCyan: '#3498db',
        glowPurple: '#9b59b6',
        glowOrange: '#f39c12'
      },
      backgroundImage: {
        'cyber-gradient': 'radial-gradient(circle at top, #0f132e, #070b1e 60%, #000000)'
      }
    }
  },
  plugins: []
};