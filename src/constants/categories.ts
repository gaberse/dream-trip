import type { Category } from "../types";

export const CATEGORIES: Category[] = [
  {
    id: "beach",
    emoji: "🏖️",
    label: "Beach & Nature",
    activityIds: ["mondrago", "calahop", "estrenc", "llombards", "pontas"],
  },
  {
    id: "explore",
    emoji: "⛰️",
    label: "Adventure & Explore",
    activityIds: ["tramuntana", "sacalobra", "market"],
  },
  {
    id: "food",
    emoji: "🍽️",
    label: "Food & Drinks",
    activityIds: ["sollerfood", "dinner"],
  },
  {
    id: "party",
    emoji: "🎉",
    label: "Party & Vibes",
    activityIds: ["egos", "nightout"],
  },
];
