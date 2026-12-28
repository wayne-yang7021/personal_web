/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './resume.html', './src/**/*.{js,jsx}'],
  // Colours follow the CSS variables in src/index.css, so utilities also switch with the depth map.
  theme: {
    extend: {
      colors: { ground: 'var(--ground)', ink: 'var(--ink)', accent: 'var(--accent)' },
      fontFamily: { display: 'var(--display)', sans: 'var(--sans)' },
    },
  },
  future: { hoverOnlyWhenSupported: true },
  plugins: [],
};
