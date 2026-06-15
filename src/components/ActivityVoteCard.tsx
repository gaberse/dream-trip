import { useState } from "react";
import { Info, ExternalLink, Pencil, Trash2, Check, X } from "lucide-react";
import { Badge } from "./Badge";
import { FitPill } from "./FitPill";
import { C, FONT } from "../constants/colors";
import { IDEA_EMOJIS } from "../constants/emojis";
import type { Activity, PreferenceLevel } from "../types";
import "../styles/sheet.css";

interface ActivityVoteCardProps {
  activity: Activity;
  preference: PreferenceLevel | null;
  onPreference: (level: PreferenceLevel) => void;
  isOwner?: boolean;
  onEdit?: (id: string, title: string, emoji: string) => void;
  onDelete?: (id: string) => void;
}

const PREFS: Array<{ level: PreferenceLevel; emoji: string; label: string; activeColor: string; activeBg: string }> = [
  { level: "love", emoji: "🔥", label: "Must do!", activeColor: C.coral, activeBg: "#FFF0EE" },
  { level: "like", emoji: "💛", label: "Love it",  activeColor: C.gold,  activeBg: "#FFF8E1" },
  { level: "meh",  emoji: "🤷", label: "Either way", activeColor: C.muted, activeBg: "#F2F0ED" },
];

function InfoSheet({ activity: a, onClose }: { activity: Activity; onClose: () => void }) {
  const [closing, setClosing] = useState(false);

  function handleClose() {
    setClosing(true);
  }

  return (
    <div
      onClick={handleClose}
      className={`sheet-backdrop${closing ? " closing" : ""}`}
      style={{ position: "fixed", inset: 0, zIndex: 50, background: "rgba(0,0,0,0.4)" }}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        onAnimationEnd={() => { if (closing) onClose(); }}
        className={`sheet-panel${closing ? " closing" : ""}`}
        style={{ position: "absolute", bottom: 0, left: 0, right: 0, background: C.white, borderRadius: "22px 22px 0 0", padding: "20px 18px 40px", maxHeight: "80vh", overflowY: "auto" }}
      >
        <div style={{ width: 36, height: 4, borderRadius: 999, background: C.line, margin: "0 auto 16px" }} />

        <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 14 }}>
          <span style={{ fontSize: 28 }}>{a.emoji}</span>
          <div>
            <Badge source={a.source} by={a.by} />
            <h2 style={{ fontSize: 20, fontWeight: 800, color: C.ink, margin: "6px 0 0", fontFamily: FONT, lineHeight: 1.2 }}>{a.title}</h2>
          </div>
        </div>

        <p style={{ fontSize: 14, color: C.muted, fontFamily: FONT, lineHeight: 1.55, margin: "0 0 12px" }}>{a.d.what}</p>

        {([ ["Where", a.d.where], ["When", a.d.when], ["Good for", a.d.good], ["Tip", a.d.tip], ["Food", a.d.food], ["Instagram", a.ig] ] as [string, string | undefined][])
          .filter(([, v]) => v)
          .map(([label, v]) => (
            <div key={label} style={{ marginBottom: 8, fontSize: 13.5, fontFamily: FONT, lineHeight: 1.45 }}>
              <span style={{ fontWeight: 700, color: a.color }}>{label}: </span>
              <span style={{ color: C.ink }}>{v}</span>
            </div>
          ))}

        {a.d.extra && (
          <div style={{ marginTop: 10, marginBottom: 8, background: "#F8F5FF", borderRadius: 12, padding: "10px 14px", fontSize: 13.5, fontFamily: FONT, lineHeight: 1.5, color: C.ink, borderLeft: `3px solid ${a.color}` }}>
            {a.d.extra}
          </div>
        )}

        {a.d.groups?.map((g) => (
          <div key={g.label} style={{ marginTop: 12, background: C.sand, borderRadius: 12, padding: "10px 14px" }}>
            <div style={{ fontSize: 12, fontWeight: 800, color: a.color, fontFamily: FONT, marginBottom: 4 }}>{g.label}</div>
            {g.items.map((it, k) => (
              <div key={k} style={{ fontSize: 13, color: C.ink, display: "flex", gap: 6, marginTop: 3, fontFamily: FONT }}>
                <span style={{ color: a.color }}>•</span><span>{it}</span>
              </div>
            ))}
          </div>
        ))}

        {a.d.note && (
          <div style={{ marginTop: 12, fontSize: 12.5, color: C.muted, fontStyle: "italic", fontFamily: FONT }}>{a.d.note}</div>
        )}

        {a.tiktok && (
          <a
            href={a.tiktok}
            target="_blank"
            rel="noopener noreferrer"
            style={{ marginTop: 14, display: "flex", alignItems: "center", justifyContent: "center", gap: 8, padding: "11px", background: "#010101", border: "none", borderRadius: 12, cursor: "pointer", textDecoration: "none" }}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="white"><path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1V9.01a6.34 6.34 0 0 0-.79-.05 6.34 6.34 0 0 0-6.34 6.34 6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.33-6.34V8.69a8.18 8.18 0 0 0 4.78 1.52V6.76a4.85 4.85 0 0 1-1.01-.07z"/></svg>
            <span style={{ fontSize: 13, fontWeight: 700, color: "#fff", fontFamily: FONT }}>Watch on TikTok</span>
          </a>
        )}

        <button
          onClick={handleClose}
          style={{ marginTop: 18, width: "100%", padding: "13px", fontSize: 15, fontWeight: 700, fontFamily: FONT, color: C.white, background: a.color, border: "none", borderRadius: 14, cursor: "pointer" }}
        >
          Got it
        </button>
      </div>
    </div>
  );
}

export function ActivityVoteCard({ activity: a, preference, onPreference, isOwner, onEdit, onDelete }: ActivityVoteCardProps) {
  const [sheetOpen, setSheetOpen] = useState(false);
  const [editing, setEditing] = useState(false);
  const [editTitle, setEditTitle] = useState(a.title);
  const [editEmoji, setEditEmoji] = useState(a.emoji);

  function handleSaveEdit() {
    const t = editTitle.trim();
    if (!t) return;
    onEdit?.(a.id, t, editEmoji);
    setEditing(false);
  }

  function handleCancelEdit() {
    setEditTitle(a.title);
    setEditEmoji(a.emoji);
    setEditing(false);
  }

  if (editing) {
    return (
      <div style={{ background: C.white, border: `1.5px solid ${C.violet}`, borderRadius: 16, padding: "14px", boxShadow: `0 2px 10px ${C.violet}22` }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 10 }}>
          <span style={{ fontSize: 13, fontWeight: 800, color: C.violet, fontFamily: FONT }}>Edit idea</span>
          <button onClick={handleCancelEdit} style={{ border: "none", background: "transparent", cursor: "pointer", color: C.muted, display: "flex", padding: 0 }}>
            <X size={16} />
          </button>
        </div>

        <div style={{ display: "flex", flexWrap: "wrap", gap: 5, marginBottom: 10 }}>
          {IDEA_EMOJIS.map((e) => (
            <button
              key={e}
              onClick={() => setEditEmoji(e)}
              style={{ fontSize: 18, width: 36, height: 36, border: `2px solid ${editEmoji === e ? C.violet : C.line}`, borderRadius: 9, background: editEmoji === e ? "#EDE8FF" : C.white, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" }}
            >
              {e}
            </button>
          ))}
        </div>

        <div style={{ display: "flex", gap: 8 }}>
          <div style={{ width: 40, height: 40, borderRadius: 10, background: "#F1ECFF", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 20, flexShrink: 0 }}>
            {editEmoji}
          </div>
          <input
            value={editTitle}
            onChange={(e) => setEditTitle(e.target.value)}
            onKeyDown={(e) => { if (e.key === "Enter") handleSaveEdit(); if (e.key === "Escape") handleCancelEdit(); }}
            autoFocus
            style={{ flex: 1, padding: "10px 12px", fontSize: 14, fontFamily: FONT, color: C.ink, background: "#F8F5FF", border: `1.5px solid ${C.line}`, borderRadius: 10, outline: "none" }}
          />
          <button
            onClick={handleSaveEdit}
            disabled={!editTitle.trim()}
            style={{ width: 40, height: 40, display: "flex", alignItems: "center", justifyContent: "center", background: editTitle.trim() ? C.violet : "#C9BEE8", border: "none", borderRadius: 10, cursor: editTitle.trim() ? "pointer" : "default", color: C.white, flexShrink: 0 }}
          >
            <Check size={16} />
          </button>
        </div>
      </div>
    );
  }

  return (
    <>
      <div
        style={{
          background: C.white,
          border: `1.5px solid ${preference ? a.color : C.line}`,
          borderRadius: 16,
          overflow: "hidden",
          boxShadow: preference ? `0 2px 10px ${a.color}22` : "0 1px 2px rgba(11,59,84,0.05)",
          transition: "border-color .15s, box-shadow .15s",
        }}
      >
        <div style={{ padding: "11px 12px 10px" }}>
          <div style={{ display: "flex", alignItems: "flex-start", gap: 8 }}>
            <div style={{ flex: 1 }}>
              <div style={{ display: "flex", gap: 5, flexWrap: "wrap", alignItems: "center" }}>
                <Badge source={a.source} by={a.by} />
                {a.fits && <FitPill text={a.fits} />}
              </div>
              <div style={{ fontSize: 15, fontWeight: 700, color: C.ink, display: "flex", gap: 6, alignItems: "center", marginTop: 5, fontFamily: FONT }}>
                <span style={{ fontSize: 17 }}>{a.emoji}</span>
                <span>{a.title}</span>
              </div>
              <div style={{ fontSize: 12, lineHeight: 1.35, color: C.muted, marginTop: 2, fontFamily: FONT }}>{a.desc}</div>
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: 5, flexShrink: 0 }}>
              <button
                onClick={() => setSheetOpen(true)}
                aria-label="More info"
                style={{ background: "#F0F6FB", border: "none", borderRadius: 8, width: 30, height: 30, display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", color: C.sea }}
              >
                <Info size={14} />
              </button>

              {a.url && (
                <a
                  href={a.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Open link"
                  style={{ background: "#F1ECFF", border: "none", borderRadius: 8, width: 30, height: 30, display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", color: C.violet, textDecoration: "none" }}
                >
                  <ExternalLink size={14} />
                </a>
              )}

              {isOwner && (
                <>
                  <button
                    onClick={() => setEditing(true)}
                    aria-label="Edit idea"
                    style={{ background: "#F1ECFF", border: "none", borderRadius: 8, width: 30, height: 30, display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", color: C.violet }}
                  >
                    <Pencil size={13} />
                  </button>
                  <button
                    onClick={() => onDelete?.(a.id)}
                    aria-label="Delete idea"
                    style={{ background: "#FFF0EE", border: "none", borderRadius: 8, width: 30, height: 30, display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", color: C.coral }}
                  >
                    <Trash2 size={13} />
                  </button>
                </>
              )}
            </div>
          </div>
        </div>

        <div style={{ display: "flex", borderTop: `1px solid ${C.line}` }}>
          {PREFS.map((p, idx) => {
            const active = preference === p.level;
            return (
              <button
                key={p.level}
                onClick={() => onPreference(p.level)}
                style={{
                  flex: 1, border: "none",
                  borderRight: idx < 2 ? `1px solid ${C.line}` : "none",
                  padding: "9px 4px", display: "flex", flexDirection: "column", alignItems: "center", gap: 2,
                  background: active ? p.activeBg : "transparent",
                  cursor: "pointer", fontFamily: FONT, transition: "background .15s",
                }}
              >
                <span style={{ fontSize: 17 }}>{p.emoji}</span>
                <span style={{ fontSize: 10, fontWeight: active ? 700 : 500, color: active ? p.activeColor : C.muted }}>
                  {p.label}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {sheetOpen && <InfoSheet activity={a} onClose={() => setSheetOpen(false)} />}
    </>
  );
}
