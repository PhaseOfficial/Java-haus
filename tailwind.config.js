/** @type {import('tailwindcss').Config} */
import plugin from 'tailwindcss/plugin';

export default {
  content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        "on-primary-fixed-variant": "#80290c",
        "secondary-container": "#e3e1c5",
        "on-secondary-fixed": "#1c1c0b",
        "on-tertiary-fixed": "#241a00",
        "on-surface-variant": "#56423c",
        "background": "#fcf9f4",
        "primary-fixed-dim": "#ffb59f",
        "on-secondary-container": "#64644d",
        "outline-variant": "#ddc0b8",
        "tertiary-fixed-dim": "#e9c349",
        "secondary-fixed": "#e6e4c8",
        "tertiary": "#735c00",
        "on-primary-container": "#ffffff",
        "inverse-surface": "#31302d",
        "on-error": "#ffffff",
        "on-secondary": "#ffffff",
        "error-container": "#ffdad6",
        "on-tertiary-fixed-variant": "#574500",
        "outline": "#8a726b",
        "on-primary": "#ffffff",
        "surface-variant": "#e5e2dd",
        "tertiary-container": "#cca730",
        "inverse-primary": "#ffb59f",
        "primary-fixed": "#ffdbd1",
        "surface-container-high": "#ebe8e3",
        "secondary": "#606049",
        "on-primary-fixed": "#3a0a00",
        "on-secondary-fixed-variant": "#484833",
        "on-tertiary": "#ffffff",
        "surface-dim": "#dcdad5",
        "error": "#ba1a1a",
        "surface-container-lowest": "#ffffff",
        "on-surface": "#1c1c19",
        "surface-container-highest": "#e5e2dd",
        "inverse-on-surface": "#f3f0eb",
        "surface-container": "#f0ede8",
        "surface": "#fcf9f4",
        "tertiary-fixed": "#ffe088",
        "primary": "#9f3f21",
        "on-error-container": "#93000a",
        "secondary-fixed-dim": "#c9c8ad",
        "on-background": "#1c1c19",
        "surface-tint": "#a04022",
        "on-tertiary-container": "#4f3d00",
        "primary-container": "#bf5737",
        "surface-container-low": "#f6f3ee",
        "surface-bright": "#fcf9f4",
        // Keeping descriptive names for convenience
        "matte-black": "#1c1c19",
        "deep-brown": "#3d3d29",
        "cream": "#f5f2ed",
        "gold": "#d4af37",
      },
      borderRadius: {
        "DEFAULT": "0.25rem",
        "lg": "0.5rem",
        "xl": "0.75rem",
        "full": "9999px"
      },
      spacing: {
        "margin-desktop": "64px",
        "margin-mobile": "20px",
        "gutter": "24px",
        "unit": "8px",
        "patchwork-gap": "40px"
      },
      fontFamily: {
        "subheading": ["Bricolage Grotesque", "sans-serif"],
        "headline-lg": ["Bodoni Moda", "serif"],
        "display-lg": ["Bodoni Moda", "serif"],
        "body-md": ["Hanken Grotesk", "sans-serif"],
        "body-lg": ["Hanken Grotesk", "sans-serif"],
        "headline-lg-mobile": ["Bodoni Moda", "serif"],
        "label-caps": ["Space Mono", "monospace"],
        // Legacy mapping for compatibility
        headline: ["Bodoni Moda", "serif"],
        body: ["Hanken Grotesk", "sans-serif"],
        label: ["Space Mono", "monospace"],
      },
      fontSize: {
        "subheading": ["20px", {"lineHeight": "28px", "fontWeight": "500"}],
        "headline-lg": ["48px", {"lineHeight": "56px", "fontWeight": "700"}],
        "display-lg": ["72px", {"lineHeight": "80px", "letterSpacing": "-0.02em", "fontWeight": "800"}],
        "body-md": ["16px", {"lineHeight": "24px", "fontWeight": "400"}],
        "body-lg": ["18px", {"lineHeight": "28px", "fontWeight": "400"}],
        "headline-lg-mobile": ["36px", {"lineHeight": "44px", "fontWeight": "700"}],
        "label-caps": ["12px", {"lineHeight": "16px", "letterSpacing": "0.1em", "fontWeight": "700"}]
      },
      animation: {
        marquee: 'marquee 10s linear infinite',
      },
      keyframes: {
        marquee: {
          '0%': { transform: 'translateX(100%)' },
          '100%': { transform: 'translateX(-100%)' },
        },
      },
    },
  },
  plugins: [
    plugin(function ({ addUtilities }) {
      addUtilities({
        '.custom-utility': {
          display: 'inline-block',
          padding: '0.5rem',
          backgroundColor: '#000b3f',
        },
      });
    }),
  ],
};
