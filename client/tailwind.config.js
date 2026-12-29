/**
 * Tailwind CSS Configuration for SkillSaathi AI
 * Design tokens mapping docs/DESIGN.md (colors, radii, shadows, fonts)
 */
import tailwindcssAnimate from 'tailwindcss-animate';

export default {
  content: [
    './index.html',
    './src/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        // Brand
        'primary-navy': '#17324D',
        'primary-blue': '#2457A6',
        'secondary-teal': '#0F766E',
        'accent-amber': '#F2A541',
        // Surfaces
        'page-bg': '#F7F9FC',
        'surface': '#FFFFFF',
        'surface-secondary': '#EFF4F8',
        // Text
        'text-primary': '#172B3A',
        'text-secondary': '#526579',
        'text-muted': '#718096',
        // Status
        success: '#16845B',
        'success-bg': '#E6F4EE',
        warning: '#B7791F',
        'warning-bg': '#FBF3E4',
        error: '#C0393D',
        'error-bg': '#FBEAEA',
        info: '#2457A6',
        'info-bg': '#E8F0FB',
        // Borders
        border: '#E3EAF1',
        // Chat
        'chat-user': '#E8F0FB',
        // shadcn/ui semantic tokens (bridge to SkillSaathi palette via CSS vars in src/index.css)
        background: 'var(--background)',
        foreground: 'var(--foreground)',
        card: 'var(--card)',
        'card-foreground': 'var(--card-foreground)',
        popover: 'var(--popover)',
        'popover-foreground': 'var(--popover-foreground)',
        primary: 'var(--primary)',
        'primary-foreground': 'var(--primary-foreground)',
        secondary: 'var(--secondary)',
        'secondary-foreground': 'var(--secondary-foreground)',
        muted: 'var(--muted)',
        'muted-foreground': 'var(--muted-foreground)',
        accent: 'var(--accent)',
        'accent-foreground': 'var(--accent-foreground)',
        destructive: 'var(--destructive)',
        'destructive-foreground': 'var(--destructive-foreground)',
        input: 'var(--input)',
        ring: 'var(--ring)',
      },
      fontFamily: {
        sans: [
          'Inter',
          '"Noto Sans Devanagari"',
          '"Noto Sans Bengali"',
          'system-ui',
          'sans-serif',
        ],
      },
      borderRadius: {
        btn: '10px',
        input: '10px',
        card: '14px',
        panel: '20px',
        modal: '16px',
        badge: '999px',
      },
      boxShadow: {
        soft: '0 4px 16px rgba(23,50,77,0.06)',
      },
      spacing: {
        13: '3.25rem',
        18: '4.5rem',
      },
      keyframes: {
        'fade-in': {
          from: { opacity: 0, transform: 'translateY(4px)' },
          to: { opacity: 1, transform: 'translateY(0)' },
        },
        'typing-dot': {
          '0%, 80%, 100%': { opacity: 0.25 },
          '40%': { opacity: 1 },
        },
      },
      animation: {
        'fade-in': 'fade-in 0.2s ease-out',
        'typing-dot': 'typing-dot 1.2s ease-in-out infinite',
      },
    },
  },
  plugins: [tailwindcssAnimate],
}
