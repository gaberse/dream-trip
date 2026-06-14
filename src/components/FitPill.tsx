import { CalendarDays } from "lucide-react";
import { C, FONT } from "../constants/colors";

interface FitPillProps {
  text: string;
}

export function FitPill({ text }: FitPillProps) {
  return (
    <span
      style={{
        display: "inline-flex", alignItems: "center", gap: 3, fontSize: 10.5,
        fontWeight: 600, padding: "2px 8px", borderRadius: 999,
        color: C.muted, background: "#F1ECE0", fontFamily: FONT,
      }}
    >
      <CalendarDays size={11} /> {text}
    </span>
  );
}
