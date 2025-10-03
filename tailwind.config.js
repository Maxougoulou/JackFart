/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: { pumpkin: '#FF6B00', spectral: '#4B0082', toxic: '#00FF7F', night: '#0B0B0B' },
      fontFamily: { sans: ['Inter', 'system-ui', 'sans-serif'], display: ['Lilita One', 'Inter', 'sans-serif'] },
      boxShadow: { glow: '0 0 40px rgba(0,255,127,0.35)' },
      backgroundImage: { 'hero-gradient': 'radial-gradient(1200px 700px at 50% -10%, rgba(75,0,130,.45), transparent 60%), radial-gradient(800px 500px at 100% 0%, rgba(0,255,127,.10), transparent 60%), radial-gradient(600px 400px at 0% 0%, rgba(255,107,0,.15), transparent 60%)' }
    }
  },
  plugins: [],
}