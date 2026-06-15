import { C } from "./colors";
import type { Activity, FixedEvent, IdeaPayload } from "../types";

export const ACTIVITIES: Activity[] = [

  // ─── CAROL'S IDEAS ─────────────────────────────────────────────────────────
  {
    id: "mondrago", emoji: "🏝️", title: "Mondragó Natural Park",
    color: C.turq, fits: "any beach day",
    tiktok: "https://www.tiktok.com/@viveremaiorca/video/7509409607618448662",
    desc: "Cala Mondragó + S'Amarador — turquoise coves & easy walks",
    d: {
      what: "A protected nature park with two gorgeous coves — Cala Mondragó & S'Amarador — fine sand, clear turquoise water, backed by pine forest.",
      where: "~15 min from the house",
      good: "An easy beach day plus a short coastal walk between the two coves",
      tip: "Go before 11am — the car park fills fast. Open 9–16h.",
      note: "Carol shared this link in the group 💬",
    },
  },
  {
    id: "llombards", emoji: "😎", title: "Lazy day at our cove",
    color: C.turq, fits: "any day — zero effort",
    tiktok: "https://www.tiktok.com/@georgeonholiday/video/7619605837484559636",
    desc: "Cala Llombards — the beach right below the house",
    d: {
      what: "Cala Llombards — the cove right below where we're staying. Do absolutely nothing, beautifully.",
      where: "0 min — walk down from the house",
      good: "A total do-nothing day with zero driving, zero planning",
      tip: "The little car park fills early, but you can just walk down.",
    },
  },
  {
    id: "tramuntana", emoji: "⛰️", title: "Tramuntana full day",
    color: C.green, fits: "the big road-trip day",
    tiktok: "https://vt.tiktok.com/ZSQQtDXrU/",
    desc: "Valldemossa → Deià → Sóller → Sa Calobra — the full northwest day",
    d: {
      what: "Mallorca's mountain range (UNESCO World Heritage): stone villages clinging to cliffsides, dramatic coastal views and the best food on the island. Route: Valldemossa → Deià → Sóller → Port de Sóller → Sa Calobra.",
      where: "NW corner — about 2h drive each way from home",
      good: "Scenery, villages, photos — a full change of pace from the beach",
      tip: "Leave early, it's a whole day. Fornalutx (one of Spain's prettiest villages) is 5 min from Sóller — worth a quick stop.",
      food: "Melanie's picks in Sóller / Port de Sóller: Miga de Nube ('best brunch in all of Spain!'), Neni, Paitiki Beach (amazing hummus), La Romaguera.",
      extra: "Sa Calobra: a jaw-dropping gorge where 200m cliffs meet the sea. Two ways in: the famous 26-bend hairpin road, or the Barcos Azules boat from Port de Sóller (~40 min, book ahead). One of Mallorca's most spectacular spots.",
      note: "Carol shared this World Heritage link in the group 💬",
    },
  },
  {
    id: "dinner", emoji: "🍽️", title: "A dinner out (we pick the spot)",
    color: C.gold, fits: "any evening",
    desc: "Restaurants for a group dinner — we choose together",
    d: {
      what: "A dinner out, all together — we pick the spot, nothing locked in.",
      where: "Ses Salines / Cala d'Or — 15–30 min",
      good: "A relaxed evening together",
      groups: [{
        label: "Ideas on the table",
        items: [
          "Triple — Ses Salines (Carol)",
          "Es Magatzem — Ses Salines (Carol)",
          "Da Marcello — Cala d'Or (Melanie)",
        ],
      }],
      invite: "Got another spot? Add it as an idea below 👇",
    },
  },

  // ─── GAB'S IDEAS ───────────────────────────────────────────────────────────
  {
    id: "market", emoji: "🧺", title: "Santanyí market morning",
    color: C.gold, fits: "Wed or Sat morning",
    tiktok: "https://vt.tiktok.com/ZSQQtR9p3/",
    desc: "Open-air market — local food, crafts & a wander",
    d: {
      what: "Santanyí's open-air street market — 150+ stalls of local food, crafts, ceramics, clothes and fabrics. Buzzy, colourful, very Mallorcan.",
      where: "Santanyí town — about 10 min from the house",
      when: "Wednesday & Saturday mornings (~9–14h)",
      good: "A morning stroll, coffee, local snacks and a souvenir",
      tip: "Bring cash; little shade so hat + sunscreen.",
    },
  },
  {
    id: "pontas", emoji: "🌅", title: "Es Pontàs sunset",
    color: C.sunset, fits: "any evening — 5 min from home",
    tiktok: "https://vt.tiktok.com/ZSQQGHmg7/",
    desc: "The famous rock arch at sunset — the easiest wow of the trip",
    d: {
      what: "A massive natural stone arch rising from the sea, with a clifftop viewpoint right above it. One of the most photographed spots on the island.",
      where: "Cala Santanyí — 5 min from the house",
      good: "Free, no planning, any evening — pair it with a cóctel at the beach below",
      tip: "Short walk over rocks to get to the best viewpoint. Swimming there is for strong swimmers only.",
    },
  },
  {
    id: "estrenc", emoji: "🌊", title: "Es Trenc beach day",
    color: C.turq, fits: "a full beach day",
    tiktok: "https://www.tiktok.com/@rebeccabulgherini/video/7649339539915394336",
    desc: "Long white-sand beach, Caribbean-style turquoise water",
    d: {
      what: "A long natural beach of fine white sand and shallow turquoise water — 'Caribbean-style' — in a protected area. Completely different vibe from the rocky coves.",
      where: "~25–30 min west, right next to Ses Salines",
      good: "A full beach day with a totally different landscape",
      tip: "Paid parking (~€8) and it fills early in July. Combine with dinner at Ses Salines on the way back.",
    },
  },
  {
    id: "kayak", emoji: "🛶", title: "Kayak from Cala Figuera",
    color: C.sea, fits: "any morning — no parking, walk from home",
    desc: "Paddle to Caló des Moro, Es Pontàs & hidden coves — from €20, 4h",
    d: {
      what: "Kayak or SUP rental departing from the port of Cala Figuera — you paddle along the Santanyí coastline and reach spots impossible to get to by car: Caló des Moro, Cala s'Almunia, Es Pontàs and Mondragó from the sea.",
      where: "Cala Figuera — about 15 min from the house",
      when: "Any morning, ~4 hours. Book the day before in July.",
      good: "Zero parking stress, see the most photogenic coves from the water, works for all fitness levels",
      tip: "Groups up to 9 — you all fit. From ~€20/person. SUP rental also available in Cala d'Or.",
    },
  },
  {
    id: "drach", emoji: "🦇", title: "Cuevas del Drach",
    color: C.violet, fits: "a half-day",
    desc: "Dragon Caves: underground lake & a live classical music concert on boats",
    d: {
      what: "Massive limestone caves in Porto Cristo with an underground lake — one of the largest in the world. At the end of the walk, musicians perform a classical music concert from boats floating on the lake. Completely unique.",
      where: "Porto Cristo — ~35 min from the house",
      when: "Open daily, entry every hour 10:00–17:00 (+ 18:00 in July)",
      good: "All ages, totally unique, a full 1h experience — pairs well with lunch in Porto Cristo harbour",
      tip: "Book tickets online — in July they sell out days in advance. Bring a light layer, it's cool inside.",
    },
  },
  {
    id: "palma", emoji: "🏛️", title: "Palma afternoon & evening",
    color: C.sea, fits: "any afternoon/evening",
    desc: "Old town, cathedral, shopping & dinner by the port",
    d: {
      what: "Palma in the late afternoon: the gothic cathedral La Seu (Gaudí worked on the interior), the old town's narrow streets and boutiques, shopping — Zara, local shops, markets — and dinner or drinks at the port as the sun goes down.",
      where: "~1h from the house",
      when: "Arrive around 16:00, back by 23:00 — no beach morning sacrificed",
      good: "City vibe, architecture, shopping and the best food scene on the island",
      tip: "⚠️ Historic centre is a Low Emission Zone (ZBE) — park in an underground car park like Parc de la Mar. Fines are €200. Or taxi from the outskirts.",
    },
  },

  // ─── PARTY / TARDEO ────────────────────────────────────────────────────────
  {
    id: "egos", emoji: "🍹", title: "Egos beach club (tardeo)",
    color: C.coral, fits: "any afternoon — not just weekends",
    ig: "@egos_beachclub_restaurant",
    tiktok: "https://vt.tiktok.com/ZSQQtDAF3/",
    desc: "Pool, sunbeds & a chill DJ — afternoon vibes, all of us",
    d: {
      what: "A beach club in Cala d'Or — pool, sunbeds / Balinese beds, a chill DJ and cocktails (and soft drinks!). This is the tardeo for all 6.",
      where: "~25–30 min from the house",
      good: "A relaxed afternoon that works for everyone, any day of the week",
      tip: "~€45 day pass with food/drink credit. Book sunbeds online in advance.",
    },
  },
  {
    id: "nightout", emoji: "🪩", title: "Night out at Lola (Cala d'Or)",
    color: C.pink, fits: "any night (18+) — opens every night",
    ig: "@lolamallorca",
    tiktok: "https://vt.tiktok.com/ZSQQtqha8/",
    desc: "Cocktails & DJ at Lola — for the over-18 crew, any night",
    d: {
      what: "A night out for the over-18s at Lola in Cala d'Or — a chilled cocktail bar with a DJ, fun without being a heavy nightclub. Opens every single night.",
      where: "Cala d'Or — ~25–30 min, taxi back (no driving after drinks)",
      good: "Dancing & cocktails after dinner, any night of the week",
      tip: "18+ only. Dinner first at Diferent (sister venue, same group @mallorca_projects), then over to Lola.",
    },
  },
];

// ─── FIXED EVENTS ─────────────────────────────────────────────────────────────
export const FIXED: FixedEvent[] = [
  { emoji: "📍", day: "Mon 6", label: "Arrive & settle in", color: C.sea },
  { emoji: "🚤", day: "Fri 10", label: "Boat trip — already booked!", color: C.turq },
  { emoji: "✈️", day: "Sun 12", label: "Fly to Paris (around midday)", color: C.pink },
];

// ─── HELPER ───────────────────────────────────────────────────────────────────
export function makeIdea(
  payload: Pick<IdeaPayload, "id" | "title" | "emoji" | "by" | "url" | "categoryId">
): Activity {
  const by = payload.by || "A friend";
  return {
    id: payload.id,
    emoji: payload.emoji || "✨",
    title: payload.title,
    color: C.violet,
    source: "added",
    by,
    url: payload.url,
    categoryId: payload.categoryId,
    fits: "",
    desc: `Added by ${by}`,
    d: { what: payload.title, good: `Suggested by ${by}` },
  };
}
