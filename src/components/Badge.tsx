import { C, FONT } from "../constants/colors";
import type { ActivitySource } from "../types";

interface BadgeProps {
  source?: ActivitySource;
  by?: string;
}

const BADGE_MAP: Record<ActivitySource, { text: (by?: string) => string; fg: string; bg: string }> = {
  carol:   { text: () => "💬 Carol's idea",                 fg: C.sea,    bg: "#E6F3F8" },
  melanie: { text: () => "🍽️ Melanie's idea",              fg: C.green,  bg: "#E4F2EC" },
  gab:     { text: () => "💡 Gab's idea",                   fg: C.coral,  bg: "#FFEDE9" },
  added:   { text: (by) => `✨ ${by ?? "A friend"}'s idea`, fg: C.violet, bg: "#F1ECFF" },
};

export function Badge({ source, by }: BadgeProps) {
  if (!source) return null;
  const m = BADGE_MAP[source] ?? BADGE_MAP.added;
  return (
    <span
      style={{
        display: "inline-flex", alignItems: "center", fontSize: 10.5, fontWeight: 700,
        padding: "2px 8px", borderRadius: 999, color: m.fg, background: m.bg, fontFamily: FONT,
      }}
    >
      {m.text(by)}
    </span>
  );
}
