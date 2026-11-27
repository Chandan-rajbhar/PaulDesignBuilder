/**
 * Design Tokens & Theme Configuration
 * Extracted directly from Stitch Google Export (warm_heritage_craftsmanship DESIGN.md)
 */
export const theme = {
  colors: {
    primary: "#3F6B5A",
    primaryDark: "#265343",
    primaryContainer: "#3F6B5A",
    onPrimary: "#FFFFFF",
    onPrimaryContainer: "#BAEAD4",
    primaryFixed: "#BDEDD7",
    primaryFixedDim: "#A2D1BC",

    secondary: "#7B5733",
    secondaryTimber: "#A47C55",
    secondaryContainer: "#FECEA1",
    onSecondaryContainer: "#795632",
    secondaryFixed: "#FFDCBE",

    tertiary: "#444C48",
    tertiaryContainer: "#5C645F",
    onTertiaryContainer: "#D9E1DB",

    surface: "#F8F9FF",
    surfaceContainerLowest: "#FFFFFF",
    surfaceContainerLow: "#EFF4FF",
    surfaceContainer: "#E5EEFF",
    surfaceContainerHigh: "#E0E9F9",
    surfaceContainerHighest: "#DAE3F4",

    onSurface: "#131C28",
    onSurfaceVariant: "#414944",
    inverseSurface: "#28313D",
    inverseOnSurface: "#EAF1FF",

    outline: "#717974",
    outlineVariant: "#C0C8C3",
    borderDelicate: "#E2E0D8",

    error: "#BA1A1A",
    errorContainer: "#FFDAD6",
    onError: "#FFFFFF",
    onErrorContainer: "#93000A",
  },
  typography: {
    displayHero: {
      fontFamily: "Playfair Display",
      fontSize: "28px",
      lineHeight: "36px",
      fontWeight: "600",
      letterSpacing: "-0.01em",
    },
    headlineLg: {
      fontFamily: "Playfair Display",
      fontSize: "24px",
      lineHeight: "32px",
      fontWeight: "600",
    },
    headlineMd: {
      fontFamily: "Playfair Display",
      fontSize: "20px",
      lineHeight: "28px",
      fontWeight: "600",
    },
    titleSm: {
      fontFamily: "Plus Jakarta Sans",
      fontSize: "16px",
      lineHeight: "24px",
      fontWeight: "600",
    },
    bodyLg: {
      fontFamily: "Plus Jakarta Sans",
      fontSize: "15px",
      lineHeight: "22px",
      fontWeight: "400",
    },
    bodyMd: {
      fontFamily: "Plus Jakarta Sans",
      fontSize: "14px",
      lineHeight: "20px",
      fontWeight: "400",
    },
    labelMd: {
      fontFamily: "Plus Jakarta Sans",
      fontSize: "13px",
      lineHeight: "18px",
      fontWeight: "500",
    },
    caption: {
      fontFamily: "Plus Jakarta Sans",
      fontSize: "12px",
      lineHeight: "16px",
      fontWeight: "500",
    },
    overline: {
      fontFamily: "Plus Jakarta Sans",
      fontSize: "11px",
      lineHeight: "14px",
      fontWeight: "700",
      letterSpacing: "0.06em",
    },
  },
  radii: {
    sm: "8px",
    md: "12px",
    button: "14px",
    card: "16px",
    sheet: "28px",
    pill: "9999px",
  },
} as const;
