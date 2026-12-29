/**
 * Tailwind CSS Configuration for SkillSaathi AI
 * Design tokens matching DESIGN.md color system
 */

export default {
  content: [
    './index.html',
    './src/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        // Design System Color Tokens
        primary: {
          navy: '#17324D',
          blue: '#2457A6',
        },
        secondary: {
          teal: '#0F766E',
        },
        accent: {
          amber: '#F2A541',
        },
        white: '#FFFFFF',
        // Status colors
        success: '#10B981',
        warning: '#F59E0B',
        error: '#EF4444',
        info: '#3B82F6',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['Poppins', 'sans-serif'],
      },
      borderRadius: {
        btn: '10px',
        input: '10px',
        card: '14px',
        modal: '16px',
      },
      boxShadow: {
        soft: '0 4px 16px rgba(23,50,77,0.06)',
      },
      keyframes: {
        'accordion-down': {
          from: { height: 0 },
          to: { height: 'var(--radix-accordion-height)' },
        },
        'accordion-up': {
          from: { height: 'var(--radix-accordion-height)' },
          to: { height: 0 },
        },
      },
      animation: {
        'accordion-down': 'accordion-down 0.2s ease-out',
        'accordion-up': 'accordion-up 0.2s ease-out',
      },
    },
  },
  plugins: [],
}