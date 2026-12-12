/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["Schibsted Grotesk", "system-ui", "sans-serif"],
        mono: ["Fragment Mono", "ui-monospace", "monospace"],
      },
      colors: {
        night: "#07080A", // page ground
        panel: "#0D0F12", // cards
        track: "#15181D", // empty bar tracks
        code: "#111318",
        hair: "#1B1E24", // card and section borders
        seam: "#23272E", // row dividers
        edge: "#2E333B",
        rule: "#4A505B", // button outlines, "before" bars
        dull: "#5B6270",
        mute: "#9BA1AC", // secondary text
        soft: "#C9CDD4", // body text on dark
        snow: "#ECEEF1", // primary text
        volt: {
          DEFAULT: "#C6F35E",
          ink: "#1F2610", // text on volt
          label: "#2F3A12",
        },
      },
    },
  },
  plugins: [],
};
