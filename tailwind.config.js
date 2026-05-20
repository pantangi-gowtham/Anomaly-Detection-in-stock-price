export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif']
      },
      boxShadow: {
        glow: '0 20px 60px rgba(56, 189, 248, 0.18)'
      },
      backgroundImage: {
        hero: 'radial-gradient(circle at top, rgba(56,189,248,0.18), transparent 35%), linear-gradient(180deg, #0f172a 0%, #020617 100%)'
      }
    }
  },
  plugins: []
};
