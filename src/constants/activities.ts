import { C } from "./colors";
import type { Activity, FixedEvent, IdeaPayload } from "../types";

export const ACTIVITIES: Activity[] = [
  {
    id: "mondrago", emoji: "🏝️", title: "Mondragó Natural Park", color: C.turq, source: "carol", fits: "any beach day", tiktok: "https://www.tiktok.com/@viveremaiorca/video/7509409607618448662",
    desc: "Cala Mondragó + S'Amarador — turquoise coves & easy walks",
    d: { what: "A protected nature park with two gorgeous coves — Cala Mondragó & S'Amarador — fine sand, clear turquoise water, backed by pine forest.", where: "~15 min from the house", good: "An easy beach day plus a short coastal walk between the two coves", tip: "Go before 11am — the car park fills fast. Open 9–16h.", note: "Carol shared this link in the group 💬" },
  },
  {
    id: "calahop", emoji: "🏝️", title: "Cala-hopping near home", color: C.turq, source: "gab", fits: "an early morning (parking!)", tiktok: "https://www.tiktok.com/@lixnmae/video/7613128467730795798",
    desc: "Caló des Moro & s'Almunia — the famous coves by the house",
    d: { what: "Caló des Moro & Cala s'Almunia — the postcard turquoise coves right next to Cala Llombards, plus Cala Santanyí nearby. A morning of cove-hopping on foot.", where: "5–10 min from the house", good: "Seeing the most photogenic coves of the southeast", tip: "Tiny car parks that fill before 9am in July — go at sunrise or walk in.", note: "Remember: the Friday boat already hops loads of calas with zero parking stress 🚤" },
  },
  {
    id: "tramuntana", emoji: "⛰️", title: "Tramuntana road trip", color: C.green, source: "carol", fits: "the big road-trip day", tiktok: "https://vt.tiktok.com/ZSQQtDXrU/",
    desc: "Valldemossa, Deià & Port de Sóller — the scenic mountain day",
    d: { what: "Mallorca's mountain range (a UNESCO World Heritage site): pretty stone villages and dramatic coastline — Valldemossa, Deià, Sóller & Port de Sóller.", where: "NW corner — about 2h drive each way", good: "Scenery, villages & photos; a full change of pace from the beach", tip: "Leave early — it's a whole day in the car.", food: "This is where Melanie's Sóller spots are (see the 'Eat in Sóller' card) — sort lunch/brunch here.", note: "Carol shared this World Heritage link in the group 💬" },
  },
  {
    id: "dinner", emoji: "🍽️", title: "A dinner out (we pick the spot)", color: C.gold, source: "carol", fits: "any evening",
    desc: "Restaurants for a group dinner — we choose together",
    d: { what: "A dinner out, all together — we pick the spot, nothing locked in.", where: "Ses Salines / Cala d'Or — 15–30 min", good: "A relaxed evening together", groups: [{ label: "Ideas on the table", items: ["Triple — Ses Salines (Carol)", "Es Magatzem — Ses Salines (Carol)", "Da Marcello — Cala d'Or (Melanie)"] }], invite: "Got another spot? Add it as an idea below 👇" },
  },
  {
    id: "sollerfood", emoji: "🥐", title: "Eat in Sóller (Melanie's picks)", color: C.green, source: "melanie", fits: "the Tramuntana day",
    desc: "Brunch & lunch spots up in Sóller — pairs with the mountain day",
    d: { what: "Melanie's brunch & lunch picks, all up in Sóller / Port de Sóller — so they pair perfectly with the Tramuntana road-trip day.", where: "Sóller & Port de Sóller (NW) — same area as the mountain day", good: "Eating really well on the mountain day", groups: [{ label: "The spots", items: ["Miga de Nube — 'best brunch in all of Spain!'", "Neni — Port de Sóller", "Paitiki Beach — Port de Sóller (amazing hummus)", "La Romaguera — Sóller"] }], note: "Tip: only really works on the Tramuntana day, since it's the same far-NW corner." },
  },
  {
    id: "sacalobra", emoji: "🏞️", title: "Sa Calobra (Torrent de Pareis)", color: C.green, source: "gab", fits: "the Tramuntana day", tiktok: "https://vt.tiktok.com/ZSQQtLWgg/",
    desc: "Jaw-dropping gorge & cove in the mountains — by boat or the wild road",
    d: { what: "A dramatic cove where the Torrent de Pareis gorge meets the sea, walled in by 200m cliffs — one of Mallorca's most spectacular spots.", where: "Far NW, in the Tramuntana — same side as the mountain day", good: "Adding a 'wow' to the Tramuntana day", tip: "Two ways in: the famous 12km hairpin road (26 bends — wild but slow with summer traffic), or the easy way — the Barcos Azules boat from Port de Sóller (~40 min, daily in summer, book ahead). Paid parking at the bottom.", note: "Gorgeous, but it's the far NW — only really doable as part of the Tramuntana day." },
  },
  {
    id: "egos", emoji: "🍹", title: "Egos beach club (tardeo)", color: C.coral, source: "gab", fits: "a chill afternoon", ig: "@egos_beachclub_restaurant", tiktok: "https://vt.tiktok.com/ZSQQtDAF3/",
    desc: "Pool, sunbeds & a chill DJ — afternoon vibes, all of us",
    d: { what: "A beach club in Cala d'Or — pool, sunbeds / Balinese beds, a chill DJ and cocktails (and soft drinks!).", where: "~25–30 min from the house", good: "A relaxed afternoon 'tardeo' that works for everyone", tip: "~€45 day pass with food/drink credit. Book sunbeds online." },
  },
  {
    id: "nightout", emoji: "🪩", title: "Night out in Cala d'Or (Lola)", color: C.pink, source: "gab", fits: "a night out (18+)", ig: "@lolamallorca", tiktok: "https://vt.tiktok.com/ZSQQtqha8/",
    desc: "Cocktails & a DJ at Lola — for the over-18 crew, close to home",
    d: { what: "A night out for the over-18s. Cala d'Or has chilled cocktail-bar-with-DJ spots like Lola — fun, not a heavy nightclub.", where: "~25–30 min — taxi back (no driving after drinks)", good: "Dancing & cocktails after dinner, without going far", tip: "Bars/clubs are 18+, so the under-18 sits this one out." },
  },
  {
    id: "estrenc", emoji: "🌊", title: "Es Trenc beach day", color: C.turq, source: "gab", fits: "a full beach day", tiktok: "https://www.tiktok.com/@rebeccabulgherini/video/7649339539915394336",
    desc: "Long white-sand beach, Caribbean-style turquoise water",
    d: { what: "A long natural beach of fine white sand and shallow turquoise water — 'Caribbean-style' — in a protected area.", where: "~25–30 min west, right next to Ses Salines", good: "A full beach day, totally different from the little rocky coves", tip: "Paid parking (~€8) and it fills early in July." },
  },
  {
    id: "pontas", emoji: "🌅", title: "Es Pontàs sunset", color: C.sunset, source: "gab", fits: "sunset, any evening", tiktok: "https://vt.tiktok.com/ZSQQGHmg7/",
    desc: "A natural rock arch — quick sunset & photo stop",
    d: { what: "A huge natural stone arch rising out of the sea, with a clifftop viewpoint.", where: "Cala Santanyí — about 5 min from the house", good: "A quick stop, especially for sunset and photos", tip: "Free; short walk over rocks. Swimming there is only for strong swimmers." },
  },
  {
    id: "market", emoji: "🧺", title: "Santanyí market morning", color: C.gold, source: "gab", fits: "Wed or Sat morning", tiktok: "https://vt.tiktok.com/ZSQQtR9p3/",
    desc: "Open-air market — local food, crafts & a wander",
    d: { what: "Santanyí's open-air street market — 150+ stalls of local food, crafts, ceramics, clothes and fabrics.", where: "Santanyí town — about 10 min", when: "Wednesday & Saturday mornings (~9–14h)", good: "A morning stroll, coffee and a souvenir", tip: "Bring cash; little shade, so hat + sunscreen." },
  },
  {
    id: "llombards", emoji: "😎", title: "Lazy day at our cove", color: C.turq, source: "carol", fits: "a do-nothing day", tiktok: "https://www.tiktok.com/@georgeonholiday/video/7619605837484559636",
    desc: "Cala Llombards — the beach right below the house",
    d: { what: "Cala Llombards — the cove right below where we're staying.", where: "0 min — it's home", good: "A do-nothing beach day with zero driving", tip: "The little car park fills early, but you can just walk down." },
  },
];

export const FIXED: FixedEvent[] = [
  { emoji: "📍", day: "Mon 6", label: "Arrive & settle in", color: C.sea },
  { emoji: "🚤", day: "Fri 10", label: "Boat trip — already booked!", color: C.turq },
  { emoji: "✈️", day: "Sun 12", label: "Fly to Paris (around midday)", color: C.pink },
];

export function makeIdea(payload: Pick<IdeaPayload, "id" | "title" | "emoji" | "by" | "url" | "categoryId">): Activity {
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
