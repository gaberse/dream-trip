import { useState } from "react";
import { Copy, Check, Users, Mail, BarChart2 } from "lucide-react";
import { C, FONT } from "../constants/colors";
import { GROUP_MEMBERS } from "../constants/group";
import { WeekSchedule } from "../components/WeekSchedule";
import type { Activity, PreferenceLevel, PreferenceVote, ScheduleDay } from "../types";

interface AdminScreenProps {
  votes: PreferenceVote[];
  activities: Activity[];
  schedule: ScheduleDay[];
  onRefresh: () => void;
  onSaveSchedule: (schedule: ScheduleDay[]) => void;
}

const SCORE: Record<PreferenceLevel, number> = { love: 3, like: 2, meh: 1 };
const PREF_EMOJI: Record<PreferenceLevel, string> = { love: "🔥", like: "💛", meh: "🤷" };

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
      return { ...a, total, loves, likes, mehs, voters: loves + likes + mehs };
    })
    .filter((a) => a.voters > 0)
    .sort((a, b) => b.total - a.total);
}

function CopyButton({ text, label }: { text: string; label: string }) {
  const [copied, setCopied] = useState(false);
  function handleCopy() {
    navigator.clipboard.writeText(text).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  }
  return (
    <button
      onClick={handleCopy}
      style={{ display: "flex", alignItems: "center", gap: 5, fontSize: 12, fontWeight: 600, color: copied ? C.green : C.sea, background: "transparent", border: `1px solid ${copied ? C.green : C.line}`, borderRadius: 999, padding: "5px 12px", cursor: "pointer", fontFamily: FONT, transition: "all .2s" }}
    >
      {copied ? <Check size={12} /> : <Copy size={12} />}
      {copied ? "Copied!" : label}
    </button>
  );
}

export function AdminScreen({ votes, activities, schedule, onRefresh, onSaveSchedule }: AdminScreenProps) {
  const scored = scoreActivities(votes, activities);
  const votedNames = new Set(votes.map((v) => v.name));
  const pending = GROUP_MEMBERS.filter((m) => !votedNames.has(m));
  const emails = votes.filter((v) => v.email).map((v) => v.email as string);
  const emailList = emails.join(", ");

  return (
    <div style={{ minHeight: "100vh", background: "#F4F6F9", fontFamily: FONT }}>
      <div style={{ maxWidth: 640, margin: "0 auto", padding: "28px 16px 60px" }}>

        {/* Header */}
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 24 }}>
          <div>
            <div style={{ fontSize: 11, fontWeight: 700, color: C.sea, letterSpacing: 2 }}>ADMIN · DREAM TRIP</div>
            <h1 style={{ fontSize: 26, fontWeight: 800, color: C.ink, margin: "4px 0 0", fontFamily: FONT }}>Mallorca 6–12 Jul 🏝️</h1>
          </div>
          <button
            onClick={onRefresh}
            style={{ fontSize: 12, fontWeight: 600, color: C.sea, background: C.white, border: `1px solid ${C.line}`, borderRadius: 999, padding: "7px 14px", cursor: "pointer", fontFamily: FONT }}
          >
            Refresh
          </button>
        </div>

        {/* Status row */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 10, marginBottom: 20 }}>
          {[
            { icon: <Users size={16} color={C.sea} />, value: `${votes.length} / ${GROUP_MEMBERS.length}`, label: "Voted" },
            { icon: <Mail size={16} color={C.sea} />, value: `${emails.length}`, label: "Emails collected" },
            { icon: <BarChart2 size={16} color={C.sea} />, value: `${scored.length}`, label: "Activities voted" },
          ].map(({ icon, value, label }) => (
            <div key={label} style={{ background: C.white, border: `1px solid ${C.line}`, borderRadius: 14, padding: "12px 14px" }}>
              <div style={{ marginBottom: 6 }}>{icon}</div>
              <div style={{ fontSize: 22, fontWeight: 800, color: C.ink, fontFamily: FONT }}>{value}</div>
              <div style={{ fontSize: 11, color: C.muted, fontFamily: FONT, marginTop: 2 }}>{label}</div>
            </div>
          ))}
        </div>

        {/* Who's voted */}
        <div style={{ background: C.white, border: `1px solid ${C.line}`, borderRadius: 18, padding: "16px 18px", marginBottom: 16 }}>
          <div style={{ fontSize: 12, fontWeight: 800, color: C.sea, textTransform: "uppercase", letterSpacing: 1, marginBottom: 12 }}>Who's voted</div>
          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            {GROUP_MEMBERS.map((member) => {
              const vote = votes.find((v) => v.name === member);
              const voteCount = vote ? Object.keys(vote.prefs).length : 0;
              return (
                <div key={member} style={{ display: "flex", alignItems: "center", gap: 10 }}>
                  <div style={{ width: 8, height: 8, borderRadius: 999, background: vote ? C.green : C.line, flexShrink: 0 }} />
                  <span style={{ fontSize: 14, fontWeight: 600, color: vote ? C.ink : C.muted, fontFamily: FONT, flex: 1 }}>{member}</span>
                  {vote?.email && <span style={{ fontSize: 12, color: C.muted, fontFamily: FONT }}>{vote.email}</span>}
                  {vote
                    ? <span style={{ fontSize: 11, color: C.sea, fontWeight: 700, fontFamily: FONT }}>{voteCount} picks</span>
                    : <span style={{ fontSize: 11, color: C.muted, fontFamily: FONT }}>pending</span>}
                </div>
              );
            })}
          </div>
          {pending.length > 0 && (
            <div style={{ marginTop: 14, padding: "10px 12px", background: "#FFF8E1", borderRadius: 10, fontSize: 12.5, color: C.gold, fontWeight: 600, fontFamily: FONT }}>
              ⏳ Still waiting on: {pending.join(", ")}
            </div>
          )}
        </div>

        {/* Emails */}
        {emails.length > 0 && (
          <div style={{ background: C.white, border: `1px solid ${C.line}`, borderRadius: 18, padding: "16px 18px", marginBottom: 16 }}>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 12 }}>
              <div style={{ fontSize: 12, fontWeight: 800, color: C.sea, textTransform: "uppercase", letterSpacing: 1 }}>Emails</div>
              <CopyButton text={emailList} label="Copy all" />
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
              {votes.filter((v) => v.email).map((v) => (
                <div key={v.name} style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                  <span style={{ fontSize: 13, fontWeight: 600, color: C.ink, fontFamily: FONT }}>{v.name}</span>
                  <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                    <span style={{ fontSize: 13, color: C.muted, fontFamily: FONT }}>{v.email}</span>
                    <CopyButton text={v.email!} label="Copy" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Full vote breakdown */}
        {votes.length > 0 && (
          <div style={{ background: C.white, border: `1px solid ${C.line}`, borderRadius: 18, padding: "16px 18px", marginBottom: 16 }}>
            <div style={{ fontSize: 12, fontWeight: 800, color: C.sea, textTransform: "uppercase", letterSpacing: 1, marginBottom: 12 }}>Vote breakdown</div>
            <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
              {votes.map((v) => {
                const byLevel = { love: [] as string[], like: [] as string[], meh: [] as string[] };
                for (const [id, level] of Object.entries(v.prefs)) {
                  const a = activities.find((x) => x.id === id);
                  if (a) byLevel[level as PreferenceLevel].push(`${a.emoji} ${a.title}`);
                }
                return (
                  <div key={v.name}>
                    <div style={{ fontSize: 13, fontWeight: 800, color: C.ink, fontFamily: FONT, marginBottom: 6 }}>{v.name}</div>
                    {(["love", "like", "meh"] as PreferenceLevel[]).map((level) =>
                      byLevel[level].length > 0 ? (
                        <div key={level} style={{ fontSize: 12, color: C.muted, fontFamily: FONT, marginBottom: 3 }}>
                          <span>{PREF_EMOJI[level]} </span>
                          {byLevel[level].join(" · ")}
                        </div>
                      ) : null
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Week plan editor */}
        <div style={{ background: C.white, border: `1px solid ${C.line}`, borderRadius: 18, padding: "16px 18px", marginBottom: 16 }}>
          <div style={{ fontSize: 12, fontWeight: 800, color: C.sea, textTransform: "uppercase", letterSpacing: 1, marginBottom: 14 }}>🗓️ Week plan</div>
          <WeekSchedule
            schedule={schedule}
            activities={activities}
            isAdmin
            onSave={onSaveSchedule}
          />
        </div>

        {/* Activity ranking */}
        {scored.length > 0 && (
          <div style={{ background: C.white, border: `1px solid ${C.line}`, borderRadius: 18, padding: "16px 18px" }}>
            <div style={{ fontSize: 12, fontWeight: 800, color: C.sea, textTransform: "uppercase", letterSpacing: 1, marginBottom: 12 }}>Activity ranking</div>
            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              {scored.map((a, idx) => (
                <div key={a.id} style={{ display: "flex", alignItems: "center", gap: 10 }}>
                  <span style={{ fontSize: 13, fontWeight: 700, color: C.muted, width: 20, textAlign: "right", fontFamily: FONT }}>{idx + 1}.</span>
                  <span style={{ fontSize: 15 }}>{a.emoji}</span>
                  <span style={{ fontSize: 13, fontWeight: 600, color: C.ink, flex: 1, fontFamily: FONT }}>{a.title}</span>
                  <div style={{ display: "flex", gap: 4 }}>
                    {a.loves > 0 && <span style={{ fontSize: 11, color: C.coral, fontWeight: 700, fontFamily: FONT }}>🔥{a.loves}</span>}
                    {a.likes > 0 && <span style={{ fontSize: 11, color: C.gold, fontWeight: 700, fontFamily: FONT }}>💛{a.likes}</span>}
                    {a.mehs > 0 && <span style={{ fontSize: 11, color: C.muted, fontWeight: 700, fontFamily: FONT }}>🤷{a.mehs}</span>}
                  </div>
                  <span style={{ fontSize: 12, fontWeight: 800, color: C.sea, fontFamily: FONT, width: 28, textAlign: "right" }}>{a.total}pt</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
