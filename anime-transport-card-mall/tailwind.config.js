/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        pink: {
          100: '#FFE3EC',
          500: '#FF6B9D'
        },
        purple: {
          100: '#F2D7E9',
          500: '#C44569'
        },
        sky: {
          100: '#E7F2FF',
          500: '#74B9FF'
        },
        gray: {
          100: '#F8F9FA',
          900: '#2D3436'
        }
      },
      fontFamily: {
        sans: ['-apple-system','BlinkMacSystemFont','PingFang SC','Source Han Sans','Segoe UI','Roboto','Helvetica','Arial','sans-serif']
      },
      boxShadow: {
        card: '0 10px 25px rgba(196,69,105,0.15)'
      },
      borderRadius: {
        xl: '20px'
      }
    }
  },
  plugins: []
}