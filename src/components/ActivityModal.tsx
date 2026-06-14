import { X } from "lucide-react";
import { Badge } from "./Badge";
import { C, FONT } from "../constants/colors";
import type { Activity } from "../types";

interface ActivityModalProps {
  activity: Activity;
  onClose: () => void;
}

export function ActivityModal({ activity: a, onClose }: ActivityModalProps) {
  const fields: Array<[string, string | undefined]> = [
    ["Fits", a.fits || undefined],
    ["Where", a.d.where],
    ["When", a.d.when],
    ["Good for", a.d.good],
    ["Tip", a.d.tip],
    ["Sóller food", a.d.food],
    ["Instagram", a.ig],
  ];

  return (
    <div
      onClick={onClose}
      style={{ position: "fixed", inset: 0, background: "rgba(11,59,84,0.45)", display: "flex", alignItems: "flex-end", justifyContent: "center", padding: 12, zIndex: 50 }}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        style={{ width: "100%", maxWidth: 480, maxHeight: "85vh", overflowY: "auto", background: C.white, borderRadius: 22, padding: "20px 18px 22px", boxShadow: "0 -10px 40px rgba(11,59,84,0.3)" }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
          <Badge source={a.source} by={a.by} />
          <button onClick={onClose} aria-label="Close" style={{ border: "none", background: "#F1ECE0", borderRadius: 999, width: 32, height: 32, display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", color: C.ink }}>
            <X size={18} />
          </button>
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: 10, marginTop: 10 }}>
          <span style={{ fontSize: 30 }}>{a.emoji}</span>
          <h2 style={{ fontSize: 21, fontWeight: 800, color: C.ink, margin: 0, fontFamily: FONT }}>{a.title}</h2>
        </div>

        <p style={{ fontSize: 14.5, lineHeight: 1.5, color: C.ink, marginTop: 12, fontFamily: FONT }}>{a.d.what}</p>

        {fields.filter(([, v]) => v).map(([label, v]) => (
          <div key={label} style={{ marginTop: 10, fontSize: 13.5, lineHeight: 1.45, fontFamily: FONT }}>
            <span style={{ fontWeight: 700, color: a.color }}>{label}: </span>
            <span style={{ color: C.ink }}>{v}</span>
          </div>
        ))}

        {a.d.groups && (
          <div style={{ marginTop: 14, background: C.sand, borderRadius: 14, padding: "12px 14px" }}>
            {a.d.groups.map((g) => (
              <div key={g.label} style={{ marginTop: 4 }}>
                <div style={{ fontSize: 12.5, fontWeight: 800, color: a.color, fontFamily: FONT }}>{g.label}</div>
                {g.items.map((it, k) => (
                  <div key={k} style={{ fontSize: 13, color: C.ink, display: "flex", gap: 6, marginTop: 3, fontFamily: FONT }}>
                    <span style={{ color: a.color }}>•</span><span>{it}</span>
                  </div>
                ))}
              </div>
            ))}
            {a.d.invite && (
              <div style={{ marginTop: 10, fontSize: 12.5, color: C.violet, fontWeight: 600, fontFamily: FONT }}>{a.d.invite}</div>
            )}
          </div>
        )}

        {a.d.note && (
          <div style={{ marginTop: 14, fontSize: 12.5, color: C.muted, fontStyle: "italic", fontFamily: FONT }}>{a.d.note}</div>
        )}

        <button onClick={onClose} style={{ marginTop: 18, width: "100%", padding: "13px", fontSize: 15.5, fontWeight: 700, fontFamily: FONT, color: C.white, background: a.color, border: "none", borderRadius: 14, cursor: "pointer" }}>
          Got it
        </button>
      </div>
    </div>
  );
}
