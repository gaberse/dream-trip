import { useState } from "react";
import { Plus, X, Link } from "lucide-react";
import { C, FONT } from "../constants/colors";
import { IDEA_EMOJIS } from "../constants/emojis";
import { CATEGORIES } from "../constants/categories";

interface AddIdeaCardProps {
  onAdd: (title: string, emoji: string, url?: string, categoryId?: string) => void;
}

function normalizeUrl(raw: string): string | undefined {
  const trimmed = raw.trim();
  if (!trimmed) return undefined;
  if (trimmed.startsWith("http://") || trimmed.startsWith("https://")) return trimmed;
  return "https://" + trimmed;
}

export function AddIdeaCard({ onAdd }: AddIdeaCardProps) {
  const [expanded, setExpanded] = useState(false);
  const [selectedEmoji, setSelectedEmoji] = useState("✨");
  const [text, setText] = useState("");
  const [url, setUrl] = useState("");
  const [categoryId, setCategoryId] = useState<string | null>(null);

  function handleAdd() {
    const t = text.trim();
    if (!t) return;
    onAdd(t, selectedEmoji, normalizeUrl(url), categoryId ?? undefined);
    setText("");
    setSelectedEmoji("✨");
    setUrl("");
    setCategoryId(null);
    setExpanded(false);
  }

  function handleCancel() {
    setText("");
    setSelectedEmoji("✨");
    setUrl("");
    setCategoryId(null);
    setExpanded(false);
  }

  if (!expanded) {
    return (
      <button
        onClick={() => setExpanded(true)}
        style={{ width: "100%", padding: "14px 16px", background: "transparent", border: `1.5px dashed ${C.violet}`, borderRadius: 16, display: "flex", alignItems: "center", gap: 10, cursor: "pointer", fontFamily: FONT, color: C.violet, fontSize: 14, fontWeight: 600 }}
      >
        <div style={{ width: 30, height: 30, borderRadius: 999, background: "#F1ECFF", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
          <Plus size={16} />
        </div>
        Got another idea? Add it here
      </button>
    );
  }

  return (
    <div style={{ background: "#F6F1FF", border: `1.5px solid ${C.violet}`, borderRadius: 16, padding: "14px" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
        <span style={{ fontSize: 13.5, fontWeight: 800, color: C.violet, fontFamily: FONT }}>✨ Add your idea</span>
        <button onClick={handleCancel} style={{ border: "none", background: "transparent", cursor: "pointer", color: C.muted, padding: 0, display: "flex" }}>
          <X size={18} />
        </button>
      </div>

      {/* Category */}
      <div style={{ marginBottom: 12 }}>
        <div style={{ fontSize: 11, fontWeight: 700, color: C.muted, textTransform: "uppercase", letterSpacing: 1, marginBottom: 7, fontFamily: FONT }}>Category</div>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
          {CATEGORIES.map((cat) => {
            const active = categoryId === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => setCategoryId(active ? null : cat.id)}
                style={{
                  display: "flex", alignItems: "center", gap: 5,
                  padding: "6px 12px", borderRadius: 999, fontFamily: FONT, fontSize: 12.5, fontWeight: 600, cursor: "pointer",
                  border: `1.5px solid ${active ? C.violet : C.line}`,
                  background: active ? "#EDE8FF" : C.white,
                  color: active ? C.violet : C.muted,
                  transition: "all .15s",
                }}
              >
                <span style={{ fontSize: 14 }}>{cat.emoji}</span>
                {cat.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Emoji */}
      <div style={{ marginBottom: 10 }}>
        <div style={{ fontSize: 11, fontWeight: 700, color: C.muted, textTransform: "uppercase", letterSpacing: 1, marginBottom: 6, fontFamily: FONT }}>Pick an emoji</div>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
          {IDEA_EMOJIS.map((e) => (
            <button
              key={e}
              onClick={() => setSelectedEmoji(e)}
              style={{ fontSize: 20, width: 40, height: 40, border: `2px solid ${selectedEmoji === e ? C.violet : C.line}`, borderRadius: 10, background: selectedEmoji === e ? "#EDE8FF" : C.white, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" }}
            >
              {e}
            </button>
          ))}
        </div>
      </div>

      {/* Title */}
      <div style={{ display: "flex", gap: 8, marginTop: 4 }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "center", width: 44, height: 44, background: C.white, border: `1.5px solid ${C.line}`, borderRadius: 12, fontSize: 22, flexShrink: 0 }}>
          {selectedEmoji}
        </div>
        <input
          value={text}
          onChange={(e) => setText(e.target.value)}
          onKeyDown={(e) => { if (e.key === "Enter") handleAdd(); }}
          placeholder="What's the idea?"
          autoFocus
          style={{ flex: 1, padding: "11px 13px", fontSize: 14, fontFamily: FONT, color: C.ink, background: C.white, border: `1.5px solid ${C.line}`, borderRadius: 12, outline: "none" }}
        />
      </div>

      {/* URL */}
      <div style={{ display: "flex", alignItems: "center", gap: 8, marginTop: 8 }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "center", width: 44, height: 44, flexShrink: 0, color: C.muted }}>
          <Link size={16} />
        </div>
        <input
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          placeholder="Instagram or TikTok URL (optional)"
          style={{ flex: 1, padding: "11px 13px", fontSize: 13, fontFamily: FONT, color: C.ink, background: C.white, border: `1.5px solid ${C.line}`, borderRadius: 12, outline: "none" }}
        />
      </div>

      <button
        onClick={handleAdd}
        disabled={!text.trim()}
        style={{ marginTop: 10, width: "100%", padding: "11px", fontSize: 14, fontWeight: 700, fontFamily: FONT, color: C.white, background: text.trim() ? C.violet : "#C9BEE8", border: "none", borderRadius: 12, cursor: text.trim() ? "pointer" : "default" }}
      >
        Add idea
      </button>
    </div>
  );
}
