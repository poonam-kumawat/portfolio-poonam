/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{html,ts}"],
  theme: {
    extend: {
      colors: {
        // Warm off-white surfaces and charcoal ink
        paper: {
          DEFAULT: '#FAF8F4',
          deep: '#F3EFE7',
        },
        ink: {
          DEFAULT: '#1F1D24',
          soft: '#45414D',
          muted: '#6B6672',
        },
        line: '#E6E0D6',
        // Engineering path accent (blue)
        eng: {
          50: '#EFF3FF',
          100: '#DDE6FF',
          500: '#3D63DD',
          600: '#2F50C2',
          700: '#263F99',
        },
        // Product path accent (violet)
        pm: {
          50: '#F5F1FF',
          100: '#E9E1FF',
          500: '#7A5AF0',
          600: '#6442D8',
          700: '#4F33AE',
        },
        // Follows the active profile (data-profile on <html>), see styles.css
        accent: {
          50: 'rgb(var(--accent-50) / <alpha-value>)',
          100: 'rgb(var(--accent-100) / <alpha-value>)',
          500: 'rgb(var(--accent-500) / <alpha-value>)',
          600: 'rgb(var(--accent-600) / <alpha-value>)',
          700: 'rgb(var(--accent-700) / <alpha-value>)',
        },
      },
      fontFamily: {
        heading: ['"Plus Jakarta Sans"', 'Inter', 'sans-serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
        serif: ['Fraunces', 'Georgia', 'serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
      boxShadow: {
        card: '0 1px 2px rgba(31, 29, 36, 0.04), 0 8px 24px -12px rgba(31, 29, 36, 0.12)',
        lift: '0 2px 4px rgba(31, 29, 36, 0.04), 0 22px 44px -18px rgba(31, 29, 36, 0.22)',
      },
      maxWidth: {
        content: '72rem',
      },
    },
  },
  plugins: [],
};
