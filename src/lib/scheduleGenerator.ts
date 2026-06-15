import type { PreferenceVote, ScheduleDay } from "../types";

const SCORE: Record<string, number> = { love: 3, like: 2, meh: 1 };

const EVENING_IDS = new Set(["pontas", "egos", "nightout", "dinner"]);
const FULL_DAY_IDS = new Set(["tramuntana"]);

export const BASE_DAYS: ScheduleDay[] = [
  { key: "mon6",  dateLabel: "Mon · Jul 6",  fixedLabel: "Arrive & settle in",          fixedEmoji: "📍", main: null,                 evening: { activityId: null } },
  { key: "tue7",  dateLabel: "Tue · Jul 7",  main: { activityId: null }, evening: { activityId: null } },
  { key: "wed8",  dateLabel: "Wed · Jul 8",  main: { activityId: null }, evening: { activityId: null } },
  { key: "thu9",  dateLabel: "Thu · Jul 9",  main: { activityId: null }, evening: { activityId: null } },
  { key: "fri10", dateLabel: "Fri · Jul 10", fixedLabel: "Boat trip — already booked!", fixedEmoji: "🚤", main: null,                 evening: { activityId: null } },
  { key: "sat11", dateLabel: "Sat · Jul 11", main: { activityId: null }, evening: { activityId: null } },
  { key: "sun12", dateLabel: "Sun · Jul 12", fixedLabel: "Fly to Paris",                fixedEmoji: "✈️", main: null,                 evening: null },
];

export function generateSchedule(votes: PreferenceVote[], activityIds: string[]): ScheduleDay[] {
  const scores: Record<string, number> = {};
  for (const id of activityIds) {
    scores[id] = 0;
    for (const v of votes) {
      const p = v.prefs?.[id];
      if (p) scores[id] = (scores[id] ?? 0) + (SCORE[p] ?? 0);
    }
  }

  const sorted = [...activityIds].sort((a, b) => (scores[b] ?? 0) - (scores[a] ?? 0));

  const eveningBucket = sorted.filter((id) => EVENING_IDS.has(id));
  const fullDayBucket = sorted.filter((id) => FULL_DAY_IDS.has(id));
  const dayBucket = sorted.filter((id) => !EVENING_IDS.has(id) && !FULL_DAY_IDS.has(id) && id !== "market");

  const schedule = BASE_DAYS.map((d) => ({
    ...d,
    main: d.main ? { ...d.main } : null,
    evening: d.evening ? { ...d.evening } : null,
  }));

  const assigned = new Set<string>();

  // Market → prefer Wed 8, fallback Sat 11
  if (activityIds.includes("market")) {
    const wed = schedule.find((d) => d.key === "wed8");
    const sat = schedule.find((d) => d.key === "sat11");
    const target = wed?.main?.activityId === null ? wed : sat;
    if (target?.main) { target.main.activityId = "market"; assigned.add("market"); }
  }

  // Full-day activities → first available main slot
  for (const id of fullDayBucket) {
    if (assigned.has(id)) continue;
    const slot = schedule.find((d) => d.main && d.main.activityId === null);
    if (slot?.main) { slot.main.activityId = id; assigned.add(id); }
  }

  // Evening activities → fill evening slots by score order
  for (const id of eveningBucket) {
    if (assigned.has(id)) continue;
    const slot = schedule.find((d) => d.evening && d.evening.activityId === null);
    if (slot?.evening) { slot.evening.activityId = id; assigned.add(id); }
  }

  // Day activities → fill remaining main slots by score order
  for (const id of dayBucket) {
    if (assigned.has(id)) continue;
    const slot = schedule.find((d) => d.main && d.main.activityId === null);
    if (slot?.main) { slot.main.activityId = id; assigned.add(id); }
  }

  return schedule;
}
