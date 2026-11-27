/**
 * Redmi 12 5G Device Configuration
 * Physical: 6.79-inch FHD+ (1080 x 2460, ~20.5:9 aspect ratio)
 * Logical CSS Viewport: 393 x 895 px
 */
export interface DeviceConfig {
  name: string;
  logicalWidth: number;
  logicalHeight: number;
  aspectRatio: number;
  deviceCornerRadius: number;
  screenCornerRadius: number;
  bezel: {
    top: number;
    side: number;
    bottom: number; // slightly thicker chin
  };
  punchHole: {
    diameter: number;
    topOffset: number;
  };
  safeArea: {
    top: number;
    bottom: number;
  };
  frameColors: {
    body: string;
    bezelHighlight: string;
    shadow: string;
  };
  breakpoints: {
    desktopFrameMin: number; // 1024px
    tabletMin: number; // 600px
  };
}

export const deviceConfig: DeviceConfig = {
  name: "Redmi 12 5G",
  logicalWidth: 393,
  logicalHeight: 895,
  aspectRatio: 393 / 895,
  deviceCornerRadius: 42,
  screenCornerRadius: 28,
  bezel: {
    top: 12,
    side: 10,
    bottom: 16, // classic Android chin
  },
  punchHole: {
    diameter: 14,
    topOffset: 12,
  },
  safeArea: {
    top: 44,
    bottom: 24,
  },
  frameColors: {
    body: "#1A1D20",
    bezelHighlight: "#2D333B",
    shadow: "0 24px 64px -12px rgba(19, 28, 40, 0.35), 0 8px 24px rgba(0, 0, 0, 0.15)",
  },
  breakpoints: {
    desktopFrameMin: 1024,
    tabletMin: 600,
  },
};
