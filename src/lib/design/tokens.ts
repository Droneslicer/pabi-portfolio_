/**
 * Design system tokens for the PABI® Cinematic Portfolio.
 * Mirrors CSS custom properties in src/app/globals.css for programmatic use
 * across GSAP choreography, canvas/SVG treatments, and UI primitives.
 */
export const DESIGN_TOKENS = {
  colors: {
    canvas: "#080808",
    surface: "#101010",
    surfaceElevated: "#161616",
    ivory: "#f2ede4",
    ivoryMuted: "#d8d1c5",
    grey: "#8d8a84",
    greyDim: "#5d5a55",
    silver: "#c4c7ce",
    hairline: "rgba(242, 237, 228, 0.12)",
    hairlineStrong: "rgba(242, 237, 228, 0.24)",
  },
  motion: {
    easeEditorial: "power3.out",
    easeCinematic: "power4.out",
    durationFast: 0.45,
    durationBase: 0.85,
    durationSlow: 1.25,
    staggerEditorial: 0.08,
  },
  layout: {
    maxWidth: "1600px",
    navHeightPx: 76,
  },
} as const;
