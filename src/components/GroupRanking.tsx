import { RefreshCw, Users } from "lucide-react";
import { C, FONT } from "../constants/colors";
import type { Activity, Vote } from "../types";

interface GroupRankingProps {
  votes: Vote[];
  activities: Activity[];
  onRefresh: () => void;
}

const MEDALS = ["🥇", "🥈", "🥉"];

export function GroupRanking({ votes, activities, onRefresh }: GroupRankingProps) {
  const byId = Object.fromEntries(activities.map((a) => [a.id, a]));
  const N = activities.length;
  const valid = votes.filter((v) => Array.isArray(v.order) && v.order.length > 0);

  const scores = activities
    .map((a) => {
      let sum = 0, cnt = 0;
      valid.forEach((v) => {
        const idx = v.order.indexOf(a.id);
        if (idx >= 0) { sum += idx; cnt++; }
      });
      return { id: a.id, avg: cnt ? sum / cnt : N, cnt };
    })
    .sort((x, y) => x.avg - y.avg);

  return (
    <div style={{ marginTop: 26 }}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 7, fontSize: 18, fontWeight: 800, color: C.ink, fontFamily: FONT }}>
          <Users size={18} color={C.sea} /> Group favourites
        </div>
        <button onClick={onRefresh} style={{ display: "flex", alignItems: "center", gap: 5, fontSize: 13, fontWeight: 600, color: C.sea, background: "transparent", border: "none", cursor: "pointer", fontFamily: FONT }}>
          <RefreshCw size={14} /> Refresh
        </button>
      </div>

      <div style={{ fontSize: 13, color: C.muted, marginTop: 2, fontFamily: FONT }}>
        {valid.length === 0 ? "No votes yet — be the first!" : `${valid.length} ${valid.length === 1 ? "person has" : "people have"} voted`}
      </div>

      {valid.length > 0 && (
        <>
          <div style={{ marginTop: 12, display: "flex", flexDirection: "column", gap: 8 }}>
            {scores.map((s, idx) => {
              const a = byId[s.id];
              if (!a) return null;
              const fill = Math.max(8, Math.round((1 - s.avg / Math.max(1, N - 1)) * 100));
              return (
                <div key={s.id} style={{ background: C.white, border: `1px solid ${C.line}`, borderRadius: 14, padding: "10px 12px" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                    <span style={{ width: 22, textAlign: "center", fontWeight: 800, color: C.muted, fontFamily: FONT }}>
                      {idx < 3 ? MEDALS[idx] : idx + 1}
                    </span>
                    <span style={{ fontSize: 15 }}>{a.emoji}</span>
                    <span style={{ fontSize: 14.5, fontWeight: 700, color: C.ink, flex: 1, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap", fontFamily: FONT }}>
                      {a.title}
                    </span>
                  </div>
                  <div style={{ marginTop: 7, height: 8, background: "#EEF3F3", borderRadius: 999, overflow: "hidden" }}>
                    <div style={{ width: `${fill}%`, height: "100%", background: a.color, borderRadius: 999, transition: "width .4s" }} />
                  </div>
                </div>
              );
            })}
          </div>
          <div style={{ marginTop: 12, fontSize: 12.5, color: C.muted, fontFamily: FONT }}>
            <b style={{ color: C.ink }}>Voted:</b> {valid.map((v) => v.name).join(" · ")}
          </div>
        </>
      )}
    </div>
  );
}
