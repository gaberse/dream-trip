import { useState } from "react";
import { C, FONT } from "../constants/colors";

const LAT = 39.3137321;
const LNG = 3.1182179;

const embedUrl = (zoom: number) =>
  `https://maps.google.com/maps?q=${LAT},${LNG}&t=m&z=${zoom}&ie=UTF8&iwloc=&output=embed`;

export function HouseMap() {
  const [zoom, setZoom] = useState(17);

  return (
    <div style={{ marginTop: 16, background: C.white, borderRadius: 18, overflow: "hidden", border: `1px solid ${C.line}` }}>
      <div style={{ padding: "14px 18px 10px", display: "flex", alignItems: "center", gap: 8 }}>
        <span style={{ fontSize: 16 }}>🏡</span>
        <div>
          <div style={{ fontSize: 11.5, fontWeight: 700, color: C.sea, textTransform: "uppercase", letterSpacing: 1, fontFamily: FONT }}>
            Our home base
          </div>
          <div style={{ fontSize: 13, fontWeight: 700, color: C.ink, fontFamily: FONT, marginTop: 1 }}>
            Casa S'Almurnia · right by the sea
          </div>
        </div>
      </div>

      <div style={{ position: "relative" }}>
        <iframe
          key={zoom}
          title="Casa S'Almurnia location"
          src={embedUrl(zoom)}
          width="100%"
          height="240"
          style={{ display: "block", border: 0 }}
          allowFullScreen
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />

        <div style={{ position: "absolute", bottom: 12, right: 12, display: "flex", flexDirection: "column", gap: 4, zIndex: 10 }}>
          <button
            onClick={() => setZoom((z) => Math.min(z + 1, 20))}
            aria-label="Zoom in"
            style={{ width: 32, height: 32, borderRadius: 8, background: C.white, border: `1px solid ${C.line}`, boxShadow: "0 1px 4px rgba(0,0,0,0.15)", fontSize: 18, fontWeight: 700, color: C.ink, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", lineHeight: 1 }}
          >
            +
          </button>
          <button
            onClick={() => setZoom((z) => Math.max(z - 1, 10))}
            aria-label="Zoom out"
            style={{ width: 32, height: 32, borderRadius: 8, background: C.white, border: `1px solid ${C.line}`, boxShadow: "0 1px 4px rgba(0,0,0,0.15)", fontSize: 18, fontWeight: 700, color: C.ink, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", lineHeight: 1 }}
          >
            −
          </button>
        </div>
      </div>
    </div>
  );
}
