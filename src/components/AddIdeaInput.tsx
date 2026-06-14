import { Plus } from "lucide-react";
import { C, FONT } from "../constants/colors";

interface AddIdeaInputProps {
  value: string;
  onChange: (v: string) => void;
  onAdd: () => void;
}

export function AddIdeaInput({ value, onChange, onAdd }: AddIdeaInputProps) {
  return (
    <div style={{ marginTop: 12, background: "#F6F1FF", border: `1px dashed ${C.violet}`, borderRadius: 16, padding: "12px 13px" }}>
      <div style={{ fontSize: 13.5, fontWeight: 800, color: C.violet, fontFamily: FONT }}>✨ Add your own idea</div>
      <div style={{ fontSize: 12, color: C.muted, marginTop: 2, fontFamily: FONT }}>
        A beach, a restaurant, anything — it shows up for everyone with your name.
      </div>
      <div style={{ display: "flex", gap: 8, marginTop: 9 }}>
        <input
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onKeyDown={(e) => { if (e.key === "Enter") onAdd(); }}
          placeholder="e.g. Kayak the coves"
          style={{ flex: 1, minWidth: 0, padding: "11px 13px", fontSize: 15, fontFamily: FONT, color: C.ink, background: C.white, border: `1.5px solid ${C.line}`, borderRadius: 12, outline: "none" }}
        />
        <button
          onClick={onAdd}
          disabled={!value.trim()}
          style={{ display: "flex", alignItems: "center", gap: 5, padding: "0 15px", fontSize: 15, fontWeight: 700, fontFamily: FONT, color: C.white, background: value.trim() ? C.violet : "#C9BEE8", border: "none", borderRadius: 12, cursor: value.trim() ? "pointer" : "default" }}
        >
          <Plus size={17} /> Add
        </button>
      </div>
    </div>
  );
}
