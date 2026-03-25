/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Primary Brand Colors - SaaS Professional Theme
        primary: '#6366F1',      // Indigo
        secondary: '#8B5CF6',    // Purple
        accent: '#06B6D4',       // Cyan

        // Background Colors
        'bg-dark': '#0F172A',    // Dark blue/slate
        'bg-light': '#F8FAFC',   // Light clean

        // Card Type Colors
        'card-research': '#10B981',   // Emerald
        'card-insight': '#EF4444',    // Red
        'card-feature': '#3B82F6',    // Blue
        'card-roadmap': '#8B5CF6',    // Purple
        'card-note': '#F59E0B',       // Amber
        'card-ai': '#F97316',         // Orange

        // Text Colors
        'text-primary': '#0F172A',    // Dark text
        'text-secondary': '#64748B',  // Secondary text
        'text-muted': '#94A3B8',      // Muted text
        'text-light': '#FFFFFF',      // Light text
      },
      fontFamily: {
        outfit: ['"Outfit"', 'sans-serif'],
        'space-grotesk': ['"Space Grotesk"', 'sans-serif'],
      },
      backgroundImage: {
        // AI/SaaS style gradients
        'gradient-indigo-purple': 'linear-gradient(135deg, #6366F1 0%, #8B5CF6 100%)',
        'gradient-cyan-glow': 'radial-gradient(circle, rgba(6, 182, 212, 0.3) 0%, transparent 70%)',
        'gradient-dark': 'linear-gradient(135deg, #0F172A 0%, #1E293B 100%)',
      },
      backdropBlur: {
        xl: '32px',
      },
    },
  },
  plugins: [],
}
