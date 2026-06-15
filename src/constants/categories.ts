import type { Category } from "../types";

export const CATEGORIES: Category[] = [
  {
    id: "beach",
    emoji: "🏖️",
    label: "Beach & Nature",
    activityIds: ["mondrago", "llombards", "estrenc", "pontas"],
  },
  {
    id: "explore",
    emoji: "⛰️",
    label: "Adventure & Explore",
    activityIds: ["tramuntana", "kayak", "drach", "palma"],
  },
  {
    id: "food",
    emoji: "🍽️",
    label: "Food & Drinks",
    activityIds: ["dinner", "market"],
  },
  {
    id: "party",
    emoji: "🎉",
    label: "Party & Vibes",
    activityIds: ["egos", "nightout"],
  },
];
