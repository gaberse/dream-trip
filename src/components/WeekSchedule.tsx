import { useState, useEffect } from "react";
import { Save } from "lucide-react";
import { C, FONT } from "../constants/colors";
import type { Activity, ScheduleDay } from "../types";

interface WeekScheduleProps {
  schedule: ScheduleDay[];
  activities: Activity[];
  isAdmin?: boolean;
  onSave?: (schedule: ScheduleDay[]) => void;
}

const DAY_COLORS: Record<string, string> = {
  mon6: C.sea,
  tue7: C.turq,
  wed8: C.gold,
  thu9: C.green,
  fri10: C.coral,
  sat11: C.violet,
  sun12: C.pink,
};

function SlotRow({
  label,
  emoji,
  activityId,
  activities,
  isAdmin,
  onChange,
}: {
  label: string;
  emoji: string;
  activityId: string | null;
  activities: Activity[];
  isAdmin?: boolean;
  onChange?: (id: string | null) => void;
}) {
  const act = activityId ? activities.find((a) => a.id === activityId) : null;

  return (
    <div style={{ display: "flex", alignItems: "center", gap: 10, minHeight: 32 }}>
      <span style={{ fontSize: 11, fontWeight: 700, color: C.muted, fontFamily: FONT, width: 42, flexShrink: 0, textAlign: "right" }}>
        {emoji} {label}
      </span>
      {isAdmin ? (
        <select
          value={activityId ?? ""}
          onChange={(e) => onChange?.(e.target.value || null)}
          style={{
            flex: 1, fontSize: 13, fontFamily: FONT, color: act ? C.ink : C.muted,
            border: `1.5px solid ${C.line}`, borderRadius: 8, padding: "6px 10px",
            background: C.white, outline: "none", cursor: "pointer",
          }}
        >
          <option value="">— TBD —</option>
          {activities.map((a) => (
            <option key={a.id} value={a.id}>{a.emoji} {a.title}</option>
          ))}
        </select>
      ) : (
        <div style={{ display: "flex", alignItems: "center", gap: 6, flex: 1 }}>
          {act ? (
            <>
              <span style={{ fontSize: 15 }}>{act.emoji}</span>
              <span style={{ fontSize: 13, fontWeight: 600, color: C.ink, fontFamily: FONT }}>{act.title}</span>
            </>
          ) : (
            <span style={{ fontSize: 12.5, color: C.muted, fontStyle: "italic", fontFamily: FONT }}>TBD</span>
          )}
        </div>
      )}
    </div>
  );
}

export function WeekSchedule({ schedule, activities, isAdmin, onSave }: WeekScheduleProps) {
  const [draft, setDraft] = useState<ScheduleDay[]>(schedule);
  const [dirty, setDirty] = useState(false);

  useEffect(() => {
    setDraft(schedule);
    setDirty(false);
  }, [schedule]);

  function updateSlot(dayKey: string, slot: "main" | "evening", activityId: string | null) {
    setDraft((prev) =>
      prev.map((d) =>
        d.key === dayKey
          ? { ...d, [slot]: { activityId } }
          : d
      )
    );
    setDirty(true);
  }

  function handleSave() {
    onSave?.(draft);
    setDirty(false);
  }

  return (
    <div>
      {isAdmin && dirty && (
        <button
          onClick={handleSave}
          style={{
            width: "100%", marginBottom: 12, padding: "12px", display: "flex", alignItems: "center",
            justifyContent: "center", gap: 8, fontSize: 14, fontWeight: 700, fontFamily: FONT,
            color: C.white, background: C.green, border: "none", borderRadius: 12, cursor: "pointer",
          }}
        >
          <Save size={15} /> Save week plan
        </button>
      )}

      <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
        {draft.map((day) => {
          const color = DAY_COLORS[day.key] ?? C.sea;
          const hasSun = day.key === "sun12";

          return (
            <div
              key={day.key}
              style={{
                background: C.white,
                border: `1px solid ${C.line}`,
                borderRadius: 14,
                overflow: "hidden",
              }}
            >
              {/* Colored header */}
              <div
                style={{
                  background: color,
                  padding: "7px 14px",
                  display: "flex",
                  alignItems: "center",
                  gap: 8,
                }}
              >
                <span style={{ fontSize: 12.5, fontWeight: 800, color: "#fff", fontFamily: FONT, letterSpacing: 0.3 }}>
                  {day.dateLabel}
                </span>
                {day.fixedLabel && (
                  <span style={{ fontSize: 11.5, color: "rgba(255,255,255,0.88)", fontFamily: FONT, fontWeight: 500 }}>
                    · {day.fixedEmoji} {day.fixedLabel}
                  </span>
                )}
              </div>

              {/* Slots */}
              {(day.main !== null || day.evening !== null) && (
                <div style={{ padding: "10px 14px", display: "flex", flexDirection: "column", gap: 6 }}>
                  {day.main !== null && (
                    <SlotRow
                      label="Day"
                      emoji="☀️"
                      activityId={day.main.activityId}
                      activities={activities}
                      isAdmin={isAdmin}
                      onChange={(id) => updateSlot(day.key, "main", id)}
                    />
                  )}
                  {day.evening !== null && (
                    <SlotRow
                      label="Night"
                      emoji="🌙"
                      activityId={day.evening.activityId}
                      activities={activities}
                      isAdmin={isAdmin}
                      onChange={(id) => updateSlot(day.key, "evening", id)}
                    />
                  )}
                </div>
              )}

              {hasSun && (
                <div style={{ padding: "10px 14px", fontSize: 13, color: C.muted, fontStyle: "italic", fontFamily: FONT }}>
                  See you in Paris! 🗼
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
