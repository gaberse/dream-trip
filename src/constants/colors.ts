export const C = {
  ink: "#0B3B54",
  sea: "#0E7FA8",
  turq: "#16B3C6",
  coral: "#FF6F5E",
  pink: "#E45C92",
  gold: "#E0A024",
  green: "#2E8B6F",
  sunset: "#F08A3C",
  violet: "#8B5CF6",
  purple: "#9D4EDD",
  sand: "#FBF3E5",
  line: "#E7DAC2",
  white: "#FFFFFF",
  muted: "#5E7682",
} as const;

export type ColorKey = keyof typeof C;

export const FONT =
  'ui-rounded, "SF Pro Rounded", "Hiragino Maru Gothic ProN", "Quicksand", system-ui, -apple-system, sans-serif';
