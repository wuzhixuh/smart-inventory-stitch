/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', '-apple-system', 'BlinkMacSystemFont', 'SF Pro Display', 'Segoe UI', 'sans-serif']
      },
      colors: {
        ios: {
          blue: '#007aff',
          gray: '#8e8e93',
          green: '#34c759',
          orange: '#ff9500',
          red: '#ff3b30',
          grouped: '#f2f2f7',
          surface: '#ffffff',
          ink: '#1c1c1e'
        }
      },
      boxShadow: {
        soft: '0 12px 30px rgba(28, 28, 30, 0.08)',
        float: '0 24px 60px rgba(28, 28, 30, 0.14)'
      }
    }
  },
  plugins: []
}
