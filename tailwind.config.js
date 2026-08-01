/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/app/**/*.{js,jsx}",
    "./src/components/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: "#F5F5F0",
        surface: "#FFFFFF",
        surface2: "#EDEFE5",
        ink: "#161D18",
        muted: "#666D5D",
        faint: "#9A9F8F",
        border: "#E3E4D7",
        borderStrong: "#CACCBB",
        primary: {
          DEFAULT: "#213A28",
          dark: "#122019",
          deep: "#0D1712",
          light: "#E2E8DC",
        },
        accent: {
          DEFAULT: "#B4863C",
          dark: "#8C6428",
          soft: "#D9AE6C",
          light: "#F2E6CB",
        },
        danger: {
          DEFAULT: "#AA4936",
          dark: "#87392A",
          light: "#F2DED6",
        },
      },
      fontFamily: {
        display: ["var(--font-fraunces)", "serif"],
        sans: ["var(--font-manrope)", "sans-serif"],
        mono: ["var(--font-plex-mono)", "monospace"],
      },
      fontSize: {
        "2xs": ["0.6875rem", { lineHeight: "1rem", letterSpacing: "0.03em" }],
      },
      borderRadius: {
        xl2: "1rem",
        card: "1.125rem",
        pill: "999px",
      },
      boxShadow: {
        xs: "0 1px 2px rgba(15, 20, 16, 0.05)",
        card: "0 1px 1px rgba(15, 20, 16, 0.03), 0 8px 20px -10px rgba(15, 20, 16, 0.10)",
        cardHover: "0 1px 1px rgba(15, 20, 16, 0.04), 0 18px 32px -14px rgba(15, 20, 16, 0.16)",
        elevated: "0 1px 1px rgba(15, 20, 16, 0.04), 0 30px 60px -20px rgba(13, 23, 18, 0.45)",
        hero: "inset 0 1px 0 0 rgba(255,255,255,0.07), 0 1px 1px rgba(15, 20, 16, 0.04), 0 30px 60px -20px rgba(13, 23, 18, 0.5)",
        inner: "inset 0 1px 0 0 rgba(255,255,255,0.06)",
        focus: "0 0 0 3px rgba(33, 58, 40, 0.20)",
      },
      transitionTimingFunction: {
        out: "cubic-bezier(0.16, 1, 0.3, 1)",
      },
      spacing: {
        safe: "env(safe-area-inset-bottom)",
      },
      keyframes: {
        shimmer: {
          "0%": { backgroundPosition: "-400px 0" },
          "100%": { backgroundPosition: "400px 0" },
        },
        fadeUp: {
          "0%": { opacity: "0", transform: "translateY(6px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
      animation: {
        shimmer: "shimmer 1.6s ease-in-out infinite",
        fadeUp: "fadeUp 0.4s cubic-bezier(0.16, 1, 0.3, 1) both",
      },
    },
  },
  plugins: [],
};
