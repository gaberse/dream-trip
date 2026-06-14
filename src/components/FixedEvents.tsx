import { Lock } from "lucide-react";
import { C, FONT } from "../constants/colors";
import { FIXED } from "../constants/activities";

export function FixedEvents() {
  return (
    <div style={{ marginTop: 16 }}>
      <div style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 12, fontWeight: 700, color: C.muted, textTransform: "uppercase", letterSpacing: 1, fontFamily: FONT }}>
        <Lock size={13} /> Already set
      </div>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginTop: 8 }}>
        {FIXED.map((f) => (
          <div key={f.day} style={{ display: "flex", alignItems: "center", gap: 7, background: C.white, border: `1px solid ${C.line}`, borderRadius: 999, padding: "7px 12px", fontSize: 13, fontFamily: FONT }}>
            <span style={{ fontSize: 15 }}>{f.emoji}</span>
            <b style={{ color: f.color }}>{f.day}</b>
            <span style={{ color: C.muted }}>{f.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
