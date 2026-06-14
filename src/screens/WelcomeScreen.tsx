import { C, FONT } from "../constants/colors";
import { FixedEvents } from "../components/FixedEvents";
import { HouseMap } from "../components/HouseMap";

interface WelcomeScreenProps {
  onNext: () => void;
}

export function WelcomeScreen({ onNext }: WelcomeScreenProps) {
  return (
    <div style={{ minHeight: "100vh", background: `linear-gradient(160deg, ${C.sand} 0%, #D4F0F0 100%)`, fontFamily: FONT, display: "flex", flexDirection: "column" }}>
      <div style={{ maxWidth: 560, margin: "0 auto", width: "100%", padding: "40px 20px 48px", display: "flex", flexDirection: "column", flex: 1 }}>

        <div style={{ letterSpacing: 2, fontSize: 11, fontWeight: 700, color: C.sea, marginBottom: 4 }}>
          MALLORCA · 6–12 JUL · 6 OF US
        </div>

        <div style={{ fontSize: 52, margin: "14px 0 0", lineHeight: 1 }}>🌊</div>

        <h1 style={{ fontSize: 34, fontWeight: 800, lineHeight: 1.1, color: C.ink, margin: "16px 0 0", fontFamily: FONT }}>
          Let's build our<br />dream week together
        </h1>

        <p style={{ fontSize: 15.5, lineHeight: 1.55, color: C.muted, margin: "14px 0 0", fontFamily: FONT }}>
          We each pick what excites us most — beaches, food, adventures, parties. Gab will use everyone's answers to build the perfect itinerary, so every voice counts. Takes 2 minutes! 💛
        </p>

        <div style={{ marginTop: 24, background: C.white, borderRadius: 18, padding: "16px 18px", border: `1px solid ${C.line}` }}>
          <div style={{ fontSize: 11.5, fontWeight: 700, color: C.sea, textTransform: "uppercase", letterSpacing: 1, marginBottom: 10, fontFamily: FONT }}>
            Already locked in 🔒
          </div>
          <FixedEvents />
        </div>

        <HouseMap />

        <div style={{ flex: 1 }} />

        <button
          onClick={onNext}
          style={{ marginTop: 32, width: "100%", padding: "17px", fontSize: 17, fontWeight: 800, fontFamily: FONT, color: C.white, background: C.coral, border: "none", borderRadius: 18, cursor: "pointer", boxShadow: "0 8px 24px rgba(255,111,94,0.38)", display: "flex", alignItems: "center", justifyContent: "center", gap: 8 }}
        >
          Let's go! →
        </button>

        <div style={{ textAlign: "center", marginTop: 14, fontSize: 12, color: C.muted, fontFamily: FONT }}>
          You can come back and update your picks anytime ✦
        </div>
      </div>
    </div>
  );
}
