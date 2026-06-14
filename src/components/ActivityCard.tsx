import { forwardRef } from "react";
import { ChevronUp, ChevronDown, GripVertical, Info } from "lucide-react";
import { Badge } from "./Badge";
import { FitPill } from "./FitPill";
import { C, FONT } from "../constants/colors";
import type { Activity } from "../types";

interface ActivityCardProps {
  activity: Activity;
  index: number;
  total: number;
  isDragging: boolean;
  onPointerDown: (e: React.PointerEvent<HTMLDivElement>, id: string) => void;
  onPointerMove: (e: React.PointerEvent<HTMLDivElement>) => void;
  onPointerUp: (e: React.PointerEvent<HTMLDivElement>) => void;
  onMoveUp: () => void;
  onMoveDown: () => void;
  onOpenModal: () => void;
}

export const ActivityCard = forwardRef<HTMLDivElement, ActivityCardProps>(
  ({ activity: a, index: i, total, isDragging, onPointerDown, onPointerMove, onPointerUp, onMoveUp, onMoveDown, onOpenModal }, ref) => {
    return (
      <div
        ref={ref}
        style={{
          display: "flex", alignItems: "stretch", background: C.white,
          border: `1px solid ${isDragging ? a.color : C.line}`, borderRadius: 16, overflow: "hidden",
          boxShadow: isDragging ? "0 14px 30px rgba(11,59,84,0.18)" : "0 1px 2px rgba(11,59,84,0.05)",
          transform: isDragging ? "scale(1.02)" : "scale(1)",
          transition: isDragging ? "none" : "transform .15s, box-shadow .15s, border-color .15s",
          position: "relative", zIndex: isDragging ? 5 : 1,
        }}
      >
        <div style={{ width: 44, background: a.color, color: C.white, display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 800, fontSize: 18, flexShrink: 0 }}>
          {i + 1}
        </div>

        <div onClick={onOpenModal} style={{ flex: 1, padding: "10px 8px 9px 12px", minWidth: 0, cursor: "pointer" }}>
          <div style={{ display: "flex", gap: 6, flexWrap: "wrap", alignItems: "center" }}>
            <Badge source={a.source} by={a.by} />
            {a.fits && <FitPill text={a.fits} />}
          </div>
          <div style={{ fontSize: 15.5, fontWeight: 700, color: C.ink, display: "flex", gap: 7, alignItems: "center", marginTop: 4, fontFamily: FONT }}>
            <span style={{ fontSize: 17 }}>{a.emoji}</span>
            <span style={{ overflow: "hidden", textOverflow: "ellipsis" }}>{a.title}</span>
          </div>
          <div style={{ fontSize: 12.5, lineHeight: 1.35, color: C.muted, marginTop: 3, fontFamily: FONT }}>{a.desc}</div>
          <div style={{ display: "inline-flex", alignItems: "center", gap: 4, marginTop: 6, fontSize: 11.5, fontWeight: 600, color: a.color, fontFamily: FONT }}>
            <Info size={13} /> tap for details
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", borderLeft: `1px solid ${C.line}` }}>
          <button onClick={onMoveUp} aria-label="Move up" style={{ flex: 1, width: 34, border: "none", background: "transparent", color: i === 0 ? "#C9D3D8" : C.sea, cursor: "pointer" }}>
            <ChevronUp size={18} />
          </button>
          <button onClick={onMoveDown} aria-label="Move down" style={{ flex: 1, width: 34, border: "none", background: "transparent", color: i === total - 1 ? "#C9D3D8" : C.sea, cursor: "pointer" }}>
            <ChevronDown size={18} />
          </button>
        </div>

        <div
          onPointerDown={(e) => onPointerDown(e, a.id)}
          onPointerMove={onPointerMove}
          onPointerUp={onPointerUp}
          onPointerCancel={onPointerUp}
          aria-label="Drag to reorder"
          style={{ width: 42, display: "flex", alignItems: "center", justifyContent: "center", color: C.muted, cursor: "grab", touchAction: "none", background: "#F6F1E6" }}
        >
          <GripVertical size={20} />
        </div>
      </div>
    );
  }
);

ActivityCard.displayName = "ActivityCard";
