import type { Config } from "tailwindcss";

const rgb = (variable: string) => `rgb(var(${variable}) / <alpha-value>)`;

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./stories/**/*.{js,ts,jsx,tsx,mdx}",
    "./.storybook/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["var(--font-family)", "sans-serif"],
      },
      fontSize: {
        xs: [
          "var(--label-2-size)",
          { lineHeight: "var(--label-2-leading)", letterSpacing: "var(--label-2-tracking)" },
        ],
        sm: [
          "var(--caption-2-size)",
          { lineHeight: "var(--caption-2-leading)", letterSpacing: "var(--caption-2-tracking)" },
        ],
        base: [
          "var(--body-2-size)",
          { lineHeight: "var(--body-2-leading)", letterSpacing: "var(--body-2-tracking)" },
        ],
        lg: [
          "var(--body-1-size)",
          { lineHeight: "var(--body-1-leading)", letterSpacing: "var(--body-1-tracking)" },
        ],
        xl: [
          "var(--h6-size)",
          { lineHeight: "var(--h6-leading)", letterSpacing: "var(--h6-tracking)" },
        ],
        "2xl": [
          "var(--h5-size)",
          { lineHeight: "var(--h5-leading)", letterSpacing: "var(--h5-tracking)" },
        ],
        "3xl": [
          "var(--h4-size)",
          { lineHeight: "var(--h4-leading)", letterSpacing: "var(--h4-tracking)" },
        ],
        "4xl": [
          "var(--h3-size)",
          { lineHeight: "var(--h3-leading)", letterSpacing: "var(--h3-tracking)" },
        ],
        "5xl": [
          "var(--h2-size)",
          { lineHeight: "var(--h2-leading)", letterSpacing: "var(--h2-tracking)" },
        ],
        "6xl": [
          "var(--h1-size)",
          { lineHeight: "var(--h1-leading)", letterSpacing: "var(--h1-tracking)" },
        ],
      },
      colors: {
        black: rgb("--black-rgb"),
        white: rgb("--white-rgb"),
        gray: {
          10: rgb("--gray-10-rgb"),
          20: rgb("--gray-20-rgb"),
          30: rgb("--gray-30-rgb"),
          40: rgb("--gray-40-rgb"),
          50: rgb("--gray-50-rgb"),
        },
        "cool-gray": rgb("--cool-gray-rgb"),
        blue: {
          10: rgb("--blue-10-rgb"),
          20: rgb("--blue-20-rgb"),
          30: rgb("--blue-30-rgb"),
        },
        green: {
          10: rgb("--green-10-rgb"),
          20: rgb("--green-20-rgb"),
        },
        primary: rgb("--black-rgb"),
        secondary: rgb("--white-rgb"),
        background: rgb("--black-rgb"),
        foreground: rgb("--white-rgb"),
        surface: rgb("--gray-10-rgb"),
        "surface-dark": rgb("--surface-dark-rgb"),
        muted: rgb("--gray-30-rgb"),
        subtle: rgb("--gray-40-rgb"),
        faint: rgb("--gray-50-rgb"),
        soft: rgb("--gray-20-rgb"),
        inverse: rgb("--black-rgb"),
        accent: rgb("--blue-10-rgb"),
        success: rgb("--green-20-rgb"),
        warning: rgb("--green-10-rgb"),
        error: rgb("--red-rgb"),
        info: rgb("--blue-10-rgb"),
        chat: rgb("--cool-gray-rgb"),
      },
      borderRadius: {
        bubble: "var(--radius-bubble)",
      },
      boxShadow: {
        1: "var(--shadow-1)",
        glow: "var(--glow-1)",
      },
      zIndex: {
        hero: "var(--z-hero)",
        "hero-glass": "var(--z-hero-glass)",
        "hero-front": "var(--z-hero-front)",
        page: "var(--z-page)",
        footer: "var(--z-footer)",
        overlay: "var(--z-overlay)",
        header: "var(--z-header)",
        cursor: "var(--z-cursor)",
        intro: "var(--z-intro)",
      },
      screens: {
        sm: "480px",
        md: "768px",
        lg: "1280px",
        xl: "1920px",
      },
    },
  },
  plugins: [],
};
export default config;
