/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // ✅ ORIC MUET Official Colors
        'oric-navy': '#0A2463',
        'oric-dark-navy': '#061B4A',
        'oric-blue': '#1E3A8A',
        'oric-royal': '#2563EB',
        'oric-light-blue': '#DBEAFE',
        'oric-gold': '#F59E0B',
        'oric-dark-gold': '#D97706',
        'oric-success': '#10B981',
        'oric-danger': '#EF4444',
        'oric-warning': '#F97316',
        'oric-gray': '#F3F4F6',
        'oric-dark-gray': '#1F2937',
        'oric-text': '#4B5563',
      },
      fontFamily: {
        'oric': ['Poppins', 'Segoe UI', 'system-ui', 'sans-serif'],
      },
      backgroundImage: {
        'oric-hero': 'linear-gradient(135deg, #0A2463 0%, #1E3A8A 50%, #2563EB 100%)',
        'oric-gradient': 'linear-gradient(135deg, #0A2463 0%, #1E3A8A 100%)',
        'oric-gold-gradient': 'linear-gradient(135deg, #F59E0B 0%, #D97706 100%)',
      },
      boxShadow: {
        'oric': '0 2px 8px rgba(10, 36, 99, 0.08)',
        'oric-lg': '0 8px 24px rgba(10, 36, 99, 0.12)',
        'oric-hover': '0 8px 24px rgba(37, 99, 235, 0.2)',
        'oric-gold': '0 4px 12px rgba(245, 158, 11, 0.4)',
      },
      borderRadius: {
        'oric': '12px',
        'oric-sm': '8px',
        'oric-lg': '16px',
      }
    },
  },
  plugins: [],
}