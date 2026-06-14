import { ChevronLeft } from "lucide-react";
import { ActivityVoteCard } from "../components/ActivityVoteCard";
import { AddIdeaCard } from "../components/AddIdeaCard";
import { C, FONT } from "../constants/colors";
import { ACTIVITIES } from "../constants/activities";
import { CATEGORIES } from "../constants/categories";
import type { Activity, PreferenceLevel } from "../types";

interface VotingScreenProps {
  name: string;
  prefs: Record<string, PreferenceLevel>;
  customIdeas: Activity[];
  onPreference: (id: string, level: PreferenceLevel) => void;
  onAddIdea: (title: string, emoji: string, url?: string, categoryId?: string) => void;
  onEditIdea: (id: string, title: string, emoji: string) => void;
  onDeleteIdea: (id: string) => void;
  onSubmit: () => void;
  onBack: () => void;
  busy: boolean;
}

const BASE_BY_ID = Object.fromEntries(ACTIVITIES.map((a) => [a.id, a]));

export function VotingScreen({ name, prefs, customIdeas, onPreference, onAddIdea, onEditIdea, onDeleteIdea, onSubmit, onBack, busy }: VotingScreenProps) {
  const totalActivities = ACTIVITIES.length + customIdeas.length;
  const votedCount = Object.keys(prefs).length;
  const progressPct = totalActivities > 0 ? Math.round((votedCount / totalActivities) * 100) : 0;

  return (
    <div style={{ minHeight: "100vh", background: `linear-gradient(180deg, ${C.sand} 0%, #EAF6F4 100%)`, fontFamily: FONT }}>
      <div style={{ maxWidth: 560, margin: "0 auto", padding: "20px 16px 60px" }}>

        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 20 }}>
          <button onClick={onBack} style={{ display: "flex", alignItems: "center", gap: 4, fontSize: 14, fontWeight: 600, color: C.sea, background: "transparent", border: "none", cursor: "pointer", fontFamily: FONT, padding: "8px 0" }}>
            <ChevronLeft size={18} /> Back
          </button>
          <div style={{ fontSize: 12, fontWeight: 700, color: C.sea, fontFamily: FONT }}>
            Hey {name}! 👋
          </div>
        </div>

        <h1 style={{ fontSize: 28, fontWeight: 800, color: C.ink, margin: "0 0 6px", fontFamily: FONT, lineHeight: 1.15 }}>
          What are you<br />excited about?
        </h1>
        <p style={{ fontSize: 14, color: C.muted, fontFamily: FONT, margin: 0 }}>
          Rate each activity — no wrong answers!
        </p>

        <div style={{ marginTop: 14, background: C.white, borderRadius: 12, padding: "10px 14px", border: `1px solid ${C.line}` }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 6 }}>
            <span style={{ fontSize: 12, fontWeight: 700, color: C.ink, fontFamily: FONT }}>Your picks</span>
            <span style={{ fontSize: 12, color: C.muted, fontFamily: FONT }}>{votedCount} of {totalActivities}</span>
          </div>
          <div style={{ height: 6, background: C.line, borderRadius: 999, overflow: "hidden" }}>
            <div style={{ width: `${progressPct}%`, height: "100%", background: progressPct === 100 ? C.green : C.coral, borderRadius: 999, transition: "width .3s" }} />
          </div>
        </div>

        <div style={{ marginTop: 8, display: "flex", gap: 12, flexWrap: "wrap" }}>
          {([["🔥", "Must do!", C.coral], ["💛", "Love it", C.gold], ["🤷", "Either way", C.muted]] as const).map(([emoji, label, color]) => (
            <div key={label} style={{ display: "flex", alignItems: "center", gap: 4, fontSize: 11.5, color, fontWeight: 600, fontFamily: FONT }}>
              {emoji} {label}
            </div>
          ))}
        </div>

        {CATEGORIES.map((cat) => {
          const base = cat.activityIds.map((id) => BASE_BY_ID[id]).filter(Boolean);
          const extra = customIdeas.filter((a) => a.categoryId === cat.id);
          const activities = [...base, ...extra];
          return (
            <div key={cat.id} style={{ marginTop: 24 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 10 }}>
                <span style={{ fontSize: 15 }}>{cat.emoji}</span>
                <span style={{ fontSize: 11, fontWeight: 800, color: C.muted, textTransform: "uppercase", letterSpacing: 1, fontFamily: FONT }}>{cat.label}</span>
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                {activities.map((a) => (
                  <ActivityVoteCard
                    key={a.id}
                    activity={a}
                    preference={prefs[a.id] ?? null}
                    onPreference={(level) => onPreference(a.id, level)}
                    isOwner={a.by === name && a.source === "added"}
                    onEdit={onEditIdea}
                    onDelete={onDeleteIdea}
                  />
                ))}
              </div>
            </div>
          );
        })}

        {customIdeas.some((a) => !a.categoryId) && (
          <div style={{ marginTop: 24 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 10 }}>
              <span style={{ fontSize: 15 }}>💡</span>
              <span style={{ fontSize: 11, fontWeight: 800, color: C.muted, textTransform: "uppercase", letterSpacing: 1, fontFamily: FONT }}>Added by the group</span>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              {customIdeas.filter((a) => !a.categoryId).map((a) => (
                <ActivityVoteCard
                  key={a.id}
                  activity={a}
                  preference={prefs[a.id] ?? null}
                  onPreference={(level) => onPreference(a.id, level)}
                  isOwner={a.by === name}
                  onEdit={onEditIdea}
                  onDelete={onDeleteIdea}
                />
              ))}
            </div>
          </div>
        )}

        <div style={{ marginTop: 16 }}>
          <AddIdeaCard onAdd={onAddIdea} />
        </div>

        <button
          onClick={onSubmit}
          disabled={busy}
          style={{ marginTop: 20, width: "100%", padding: "16px", fontSize: 16.5, fontWeight: 800, fontFamily: FONT, color: C.white, background: C.coral, border: "none", borderRadius: 16, cursor: "pointer", boxShadow: "0 8px 24px rgba(255,111,94,0.35)", display: "flex", alignItems: "center", justifyContent: "center", gap: 8 }}
        >
          {busy ? "Saving..." : "Send my picks! →"}
        </button>

        <div style={{ marginTop: 10, textAlign: "center", fontSize: 12, color: C.muted, fontFamily: FONT }}>
          Not sure? You can still send and update later ✦
        </div>
      </div>
    </div>
  );
}
