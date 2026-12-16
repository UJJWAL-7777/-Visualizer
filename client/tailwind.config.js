/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['Space Grotesk', 'Inter', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      colors: {
        space: {
          950: '#050816',
          900: '#0a0f24',
          850: '#0e1530',
          800: '#131c3d',
        },
        electric: {
          400: '#38bdf8',
          500: '#3b82f6',
          600: '#2563eb',
        },
        violetglow: {
          400: '#a78bfa',
          500: '#8b5cf6',
          600: '#7c3aed',
        },
      },
      backgroundImage: {
        'radial-hero': 'radial-gradient(ellipse at top, rgba(59, 130, 246, 0.14), transparent 60%)',
        'radial-violet': 'radial-gradient(circle at 80% 20%, rgba(139, 92, 246, 0.12), transparent 50%)',
      },
    },
  },
  plugins: [],
};
