/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        forest: '#0F3D2E',
        'forest-deep': '#09261C',
        'forest-soft': '#1A5441',
        leaf: '#4C9A5B',
        'leaf-light': '#74BC80',
        marigold: '#F59E0B',
        'marigold-soft': '#FDE68A',
        saffron: '#E8622C',
        'saffron-dark': '#C94E1E',
        cream: '#FFF8EC',
        'cream-dark': '#F4E8D1',
        ink: '#1F2A24',
        'ink-muted': '#47554D',
      },
      fontFamily: {
        display: ['"Fraunces"', '"Tiro Devanagari Hindi"', 'Georgia', 'serif'],
        sans: ['"Inter"', '"Noto Sans Devanagari"', 'system-ui', 'sans-serif'],
        hindiDisplay: ['"Tiro Devanagari Hindi"', '"Fraunces"', 'serif'],
        hindiSans: ['"Noto Sans Devanagari"', '"Inter"', 'sans-serif'],
      },
      borderRadius: {
        card: '16px',
      },
      boxShadow: {
        soft: '0 12px 32px -12px rgba(15, 61, 46, 0.16)',
        glow: '0 0 40px -8px rgba(245, 158, 11, 0.45)',
        glass: '0 8px 30px rgba(15, 61, 46, 0.12)',
      },
    },
  },
  plugins: [],
};
