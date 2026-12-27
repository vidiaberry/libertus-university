export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          navy: '#102A43',
          marine: '#1D4B6C',
          gold: '#D4AF37',
          sand: '#F7F1E3',
          smoke: '#F4F7FA'
        }
      },
      boxShadow: {
        soft: '0 18px 60px rgba(16, 42, 67, 0.12)'
      },
      fontFamily: {
        display: ['Inter', 'system-ui', 'sans-serif'],
        body: ['Inter', 'system-ui', 'sans-serif']
      }
    }
  },
  plugins: []
}
