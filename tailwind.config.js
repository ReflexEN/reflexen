/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  darkMode: "class",
  theme: {
    extend: {
      // Colors reference CSS variables defined in index.css, so a single
      // class set works for both light and dark themes (toggled via `.dark`).
      colors: {
        bg: "var(--c-bg)",
        surface: "var(--c-surface)",
        "surface-2": "var(--c-surface-2)",
        border: "var(--c-border)",
        text: "var(--c-text)",
        muted: "var(--c-muted)",
        accent: "var(--c-accent)",
        "accent-ink": "var(--c-accent-ink)",
        again: "var(--c-again)",
        good: "var(--c-good)",
        easy: "var(--c-easy)",
      },
      fontFamily: {
        display: ['Fraunces', 'Georgia', 'serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['"IBM Plex Mono"', 'ui-monospace', 'monospace'],
      },
      borderRadius: {
        xl2: "1.25rem",
      },
      keyframes: {
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(8px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        "scale-in": {
          "0%": { opacity: "0", transform: "scale(0.96)" },
          "100%": { opacity: "1", transform: "scale(1)" },
        },
      },
      animation: {
        "fade-up": "fade-up 0.4s ease both",
        "scale-in": "scale-in 0.25s ease both",
      },
    },
  },
  plugins: [],
};
