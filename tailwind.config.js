/**  @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      },
      colors: {
        primary: 'var(--bg-primary)',
        secondary: 'var(--bg-secondary)',
        'text-primary': 'var(--text-primary)',
        'text-secondary': 'var(--text-secondary)',
        'accent-primary': 'var(--accent-primary)',
        'accent-secondary': 'var(--accent-secondary)',
        'accent-error': 'var(--accent-error)',
        border: 'var(--border-color)',
      },
      boxShadow: {
        'custom': '0 4px 6px -1px var(--shadow-color), 0 2px 4px -1px var(--shadow-color)',
      },
    },
  },
  plugins: [],
}
 