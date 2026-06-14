import { RefreshCw, Edit3, Check, Clock } from "lucide-react";
import { C, FONT } from "../constants/colors";
import { FIXED } from "../constants/activities";
import { GROUP_MEMBERS } from "../constants/group";
import type { Activity, PreferenceLevel, PreferenceVote } from "../types";

interface ResultsScreenProps {
  votes: PreferenceVote[];
  myName: string;
  activities: Activity[];
  onUpdateVotes: () => void;
  onRefresh: () => void;
}

const SCORE: Record<PreferenceLevel, number> = { love: 3, like: 2, meh: 1 };
const MEDALS = ["🥇", "🥈", "🥉"];

const PREF_CONFIG = [
  { level: "love" as PreferenceLevel, emoji: "🔥", label: "Must do!", bg: "#FFF0EE", color: C.coral },
  { level: "like" as PreferenceLevel, emoji: "💛", label: "Love it",  bg: "#FFF8E1", color: C.gold },
  { level: "meh"  as PreferenceLevel, emoji: "🤷", label: "Either way", bg: "#F2F0ED", color: C.muted },
];

function scoreActivities(votes: PreferenceVote[], activities: Activity[]) {
  return activities
    .map((a) => {
      let total = 0, loves = 0, likes = 0, mehs = 0;
      for (const v of votes) {
        const p = v.prefs?.[a.id];
        if (!p) continue;
        total += SCORE[p];
        if (p === "love") loves++;
        else if (p === "like") likes++;
        else mehs++;
      }
      const maxPossible = votes.length * 3;
      return { ...a, total, maxPossible, pct: maxPossible > 0 ? (total / maxPossible) * 100 : 0, loves, likes, mehs };
    })
    .filter((a) => a.loves + a.likes + a.mehs > 0)
    .sort((a, b) => b.total - a.total);
}

export function ResultsScreen({ votes, myName, activities, onUpdateVotes, onRefresh }: ResultsScreenProps) {
  const scored = scoreActivities(votes, activities);
  const voters = votes.map((v) => v.name);
  const hasVotes = votes.length > 0;

  const myVote = votes.find((v) => v.name === myName);
  const activityById = Object.fromEntries(activities.map((a) => [a.id, a]));
  const votedNames = new Set(votes.map((v) => v.name));

  return (
    <div style={{ minHeight: "100vh", background: `linear-gradient(180deg, ${C.sand} 0%, #EAF6F4 100%)`, fontFamily: FONT }}>
      <div style={{ maxWidth: 560, margin: "0 auto", padding: "28px 16px 60px" }}>

        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 20 }}>
          <div style={{ fontSize: 11, fontWeight: 700, color: C.sea, letterSpacing: 2, fontFamily: FONT }}>
            MALLORCA · 6–12 JUL
          </div>
          <button onClick={onRefresh} style={{ display: "flex", alignItems: "center", gap: 5, fontSize: 12, fontWeight: 600, color: C.sea, background: "transparent", border: `1px solid ${C.line}`, borderRadius: 999, padding: "5px 10px", cursor: "pointer", fontFamily: FONT }}>
            <RefreshCw size={12} /> Refresh
          </button>
        </div>

        <div style={{ fontSize: 40, marginBottom: 10 }}>🎉</div>
        <h1 style={{ fontSize: 30, fontWeight: 800, color: C.ink, margin: "0 0 4px", fontFamily: FONT }}>
          {myName ? `Thanks, ${myName}!` : "Here's what we want!"}
        </h1>
        <p style={{ fontSize: 14, color: C.muted, fontFamily: FONT, margin: "0 0 18px" }}>
          Your picks are saved. Here's the summary so far.
        </p>

        {/* Personal summary */}
        {myVote && (
          <div style={{ background: C.white, border: `1px solid ${C.line}`, borderRadius: 18, padding: "14px 16px", marginBottom: 16 }}>
            <div style={{ fontSize: 12, fontWeight: 800, color: C.sea, textTransform: "uppercase", letterSpacing: 1, fontFamily: FONT, marginBottom: 12 }}>
              Your picks
            </div>
            {PREF_CONFIG.map(({ level, emoji, label, bg, color }) => {
              const ids = Object.entries(myVote.prefs)
                .filter(([, v]) => v === level)
                .map(([id]) => id);
              if (ids.length === 0) return null;
              return (
                <div key={level} style={{ marginBottom: 10 }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 5, marginBottom: 5 }}>
                    <span style={{ fontSize: 14 }}>{emoji}</span>
                    <span style={{ fontSize: 11, fontWeight: 700, color, fontFamily: FONT }}>{label}</span>
                  </div>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: 5 }}>
                    {ids.map((id) => {
                      const a = activityById[id];
                      if (!a) return null;
                      return (
                        <span
                          key={id}
                          style={{ display: "inline-flex", alignItems: "center", gap: 4, background: bg, color, fontSize: 12, fontWeight: 600, padding: "4px 10px", borderRadius: 999, fontFamily: FONT }}
                        >
                          {a.emoji} {a.title}
                        </span>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* Who's in */}
        <div style={{ background: C.white, border: `1px solid ${C.line}`, borderRadius: 18, padding: "14px 16px", marginBottom: 16 }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 12 }}>
            <div style={{ fontSize: 12, fontWeight: 800, color: C.sea, textTransform: "uppercase", letterSpacing: 1, fontFamily: FONT }}>
              Who's in?
            </div>
            <div style={{ fontSize: 12, color: C.muted, fontFamily: FONT }}>
              {votedNames.size} / {GROUP_MEMBERS.length}
            </div>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            {GROUP_MEMBERS.map((member) => {
              const voted = votedNames.has(member);
              return (
                <div key={member} style={{ display: "flex", alignItems: "center", gap: 10 }}>
                  <div style={{ width: 28, height: 28, borderRadius: 999, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, background: voted ? C.green : C.line }}>
                    {voted
                      ? <Check size={14} color="#fff" strokeWidth={2.5} />
                      : <Clock size={13} color={C.muted} strokeWidth={2} />}
                  </div>
                  <span style={{ fontSize: 14, fontWeight: voted ? 700 : 400, color: voted ? C.ink : C.muted, fontFamily: FONT }}>
                    {member}
                  </span>
                  {member === myName && (
                    <span style={{ fontSize: 11, color: C.sea, fontWeight: 600, fontFamily: FONT }}>(you)</span>
                  )}
                </div>
              );
            })}
          </div>
          {/* Progress bar */}
          <div style={{ marginTop: 14, height: 6, background: C.line, borderRadius: 999, overflow: "hidden" }}>
            <div style={{ width: `${(votedNames.size / GROUP_MEMBERS.length) * 100}%`, height: "100%", background: votedNames.size === GROUP_MEMBERS.length ? C.green : C.coral, borderRadius: 999, transition: "width .4s" }} />
          </div>
        </div>

        {/* Group leaderboard */}
        {hasVotes && scored.length > 0 && (
          <>
            <div style={{ fontSize: 12, fontWeight: 800, color: C.sea, textTransform: "uppercase", letterSpacing: 1, fontFamily: FONT, marginBottom: 8 }}>
              Group ranking
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              {scored.map((a, idx) => (
                <div key={a.id} style={{ background: C.white, border: `1px solid ${C.line}`, borderRadius: 16, padding: "12px 14px" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                    <span style={{ fontSize: 18, width: 26, textAlign: "center" }}>{idx < 3 ? MEDALS[idx] : `${idx + 1}.`}</span>
                    <span style={{ fontSize: 17 }}>{a.emoji}</span>
                    <span style={{ fontSize: 14.5, fontWeight: 700, color: C.ink, flex: 1, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap", fontFamily: FONT }}>
                      {a.title}
                    </span>
                    <div style={{ display: "flex", gap: 4, flexShrink: 0 }}>
                      {a.loves > 0 && <span style={{ fontSize: 11, background: "#FFF0EE", color: C.coral, fontWeight: 700, padding: "2px 6px", borderRadius: 999, fontFamily: FONT }}>🔥×{a.loves}</span>}
                      {a.likes > 0 && <span style={{ fontSize: 11, background: "#FFF8E1", color: C.gold, fontWeight: 700, padding: "2px 6px", borderRadius: 999, fontFamily: FONT }}>💛×{a.likes}</span>}
                    </div>
                  </div>
                  <div style={{ marginTop: 8, height: 7, background: "#EEF3F3", borderRadius: 999, overflow: "hidden" }}>
                    <div style={{ width: `${a.pct}%`, height: "100%", background: a.color, borderRadius: 999, transition: "width .4s" }} />
                  </div>
                </div>
              ))}
            </div>
          </>
        )}

        {!hasVotes && (
          <div style={{ marginTop: 8, textAlign: "center", padding: "32px 20px", background: C.white, borderRadius: 18, border: `1px solid ${C.line}` }}>
            <div style={{ fontSize: 36, marginBottom: 10 }}>🏖️</div>
            <div style={{ fontSize: 15, fontWeight: 600, color: C.ink, fontFamily: FONT }}>No picks yet!</div>
            <div style={{ fontSize: 13, color: C.muted, marginTop: 4, fontFamily: FONT }}>Share the link with the group so everyone can vote.</div>
          </div>
        )}

        <div style={{ marginTop: 20, background: "#E8F8F2", border: `1px solid #B2E8D4`, borderRadius: 18, padding: "16px 18px" }}>
          <div style={{ fontSize: 13, fontWeight: 800, color: C.green, marginBottom: 6, fontFamily: FONT }}>🗓️ What's next</div>
          <p style={{ fontSize: 13.5, lineHeight: 1.55, color: C.ink, margin: 0, fontFamily: FONT }}>
            Once everyone has voted, Gab will use these results to build the final day-by-day plan for Mallorca and share it in the group chat before we fly. The more picks, the better the plan! ✈️
          </p>
          <div style={{ marginTop: 12, display: "flex", flexWrap: "wrap", gap: 6 }}>
            {FIXED.map((f) => (
              <div key={f.day} style={{ display: "inline-flex", alignItems: "center", gap: 5, background: C.white, border: `1px solid ${C.line}`, borderRadius: 999, padding: "5px 10px", fontSize: 12, fontFamily: FONT }}>
                <span>{f.emoji}</span>
                <b style={{ color: f.color }}>{f.day}</b>
                <span style={{ color: C.muted }}>{f.label}</span>
              </div>
            ))}
          </div>
        </div>

        <button
          onClick={onUpdateVotes}
          style={{ marginTop: 16, width: "100%", padding: "14px", fontSize: 15, fontWeight: 700, fontFamily: FONT, color: C.sea, background: C.white, border: `1.5px solid ${C.sea}`, borderRadius: 16, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", gap: 8 }}
        >
          <Edit3 size={16} /> {myName ? `Update ${myName}'s picks` : "Update my picks"}
        </button>
      </div>
    </div>
  );
}
