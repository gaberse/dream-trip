export interface ActivityDetail {
  what: string;
  where?: string;
  when?: string;
  good?: string;
  tip?: string;
  food?: string;
  extra?: string;
  note?: string;
  invite?: string;
  groups?: Array<{ label: string; items: string[] }>;
}

export type ActivitySource = "carol" | "melanie" | "gab" | "added";

export interface Activity {
  id: string;
  emoji: string;
  title: string;
  color: string;
  source?: ActivitySource;
  fits: string;
  desc: string;
  by?: string;
  ig?: string;
  tiktok?: string;
  url?: string;
  categoryId?: string;
  d: ActivityDetail;
}

export interface FixedEvent {
  emoji: string;
  day: string;
  label: string;
  color: string;
}

export interface Vote {
  name: string;
  order: string[];
  ts: number;
}

export interface IdeaPayload {
  id: string;
  title: string;
  emoji: string;
  by: string;
  ts: number;
  url?: string;
  categoryId?: string;
}

export type PreferenceLevel = "love" | "like" | "meh";

export interface PreferenceVote {
  name: string;
  email?: string;
  prefs: Record<string, PreferenceLevel>;
  ts: number;
}

export interface Category {
  id: string;
  emoji: string;
  label: string;
  activityIds: string[];
}

export interface ScheduleSlot {
  activityId: string | null;
}

export interface ScheduleDay {
  key: string;
  dateLabel: string;
  fixedLabel?: string;
  fixedEmoji?: string;
  main: ScheduleSlot | null;
  evening: ScheduleSlot | null;
}
