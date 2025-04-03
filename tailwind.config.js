/** @type {import('tailwindcss').Config} */
export default {
    content: [
      "./index.html",
      "./src/**/*.{js,ts,jsx,tsx}", // Scan all JS/TS/JSX/TSX files in src
    ],
    theme: {
      extend: {
        // Add custom theme settings here (colors, fonts, etc.)
        fontFamily: {
          sans: ['Inter', 'sans-serif'], // Using Inter font
        },
        colors: {
          // Dark Theme Palette
          'dark-bg': '#111827',        // Very Dark Gray/Blue (Main Background)
          'dark-card': '#1F2937',      // Dark Gray/Blue (Card Backgrounds)
          'light-text': '#F3F4F6',     // Very Light Gray (Main Text)
          'medium-text': '#9CA3AF',    // Medium Gray (Secondary Text)
          'primary': '#38BDF8',       // Light Sky Blue (Accent 1 - Brighter for dark bg)
          'secondary': '#6366F1',     // Indigo (Accent 2 - Also works on dark)
          'accent': '#F59E0B',        // Amber/Gold (Accent 3 - Good contrast)
          // Keep light mode colors for reference or potential toggle later
          'light-bg-ref': '#F9FAFB',
          'dark-text-ref': '#1F2937',
        },
        backgroundImage: {
           // Define a subtle dark gradient
          'dark-gradient': 'linear-gradient(145deg, #111827 0%, #1F2937 100%)',
          // Example: Define a subtle texture background (optional)
          // 'subtle-dark-texture': "url('/src/assets/subtle-dark-texture.png')",
        },
        animation: {
          'fade-in-up': 'fadeInUp 0.8s ease-out forwards',
        },
        keyframes: {
          fadeInUp: {
            '0%': { opacity: '0', transform: 'translateY(20px)' },
            '100%': { opacity: '1', transform: 'translateY(0)' },
          },
        }
      },
    },
    plugins: [],
  }
  