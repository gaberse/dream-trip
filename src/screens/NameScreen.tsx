import { useState } from "react";
import { ChevronLeft } from "lucide-react";
import { C, FONT } from "../constants/colors";

interface NameScreenProps {
  name: string;
  email: string;
  onChangeName: (v: string) => void;
  onChangeEmail: (v: string) => void;
  onNext: () => void;
  onBack: () => void;
}

function isValidEmail(v: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim());
}

export function NameScreen({ name, email, onChangeName, onChangeEmail, onNext, onBack }: NameScreenProps) {
  const [emailTouched, setEmailTouched] = useState(false);
  const emailValid = isValidEmail(email);
  const showEmailError = emailTouched && email.length > 0 && !emailValid;
  const canContinue = name.trim().length > 0 && emailValid;

  return (
    <div style={{ minHeight: "100vh", background: `linear-gradient(160deg, ${C.sand} 0%, #D4F0F0 100%)`, fontFamily: FONT }}>
      <div style={{ maxWidth: 560, margin: "0 auto", padding: "20px 20px 48px" }}>

        <button onClick={onBack} style={{ display: "flex", alignItems: "center", gap: 4, fontSize: 14, fontWeight: 600, color: C.sea, background: "transparent", border: "none", cursor: "pointer", fontFamily: FONT, padding: "8px 0" }}>
          <ChevronLeft size={18} /> Back
        </button>

        <div style={{ marginTop: 40, textAlign: "center" }}>
          <div style={{ fontSize: 52 }}>👋</div>
          <h1 style={{ fontSize: 30, fontWeight: 800, color: C.ink, margin: "16px 0 8px", fontFamily: FONT }}>
            First, who are you?
          </h1>
          <p style={{ fontSize: 15, color: C.muted, fontFamily: FONT }}>
            So we know whose picks are whose — and so Gab can send you the schedule!
          </p>
        </div>

        <div style={{ marginTop: 32, display: "flex", flexDirection: "column", gap: 12 }}>
          <input
            value={name}
            onChange={(e) => onChangeName(e.target.value)}
            onKeyDown={(e) => { if (e.key === "Enter" && canContinue) onNext(); }}
            placeholder="Your name"
            autoFocus
            style={{ width: "100%", boxSizing: "border-box", padding: "16px 18px", fontSize: 18, fontFamily: FONT, color: C.ink, background: C.white, border: `2px solid ${name.trim() ? C.coral : C.line}`, borderRadius: 16, outline: "none", transition: "border-color .2s", textAlign: "center" }}
          />
          <div>
            <input
              value={email}
              onChange={(e) => onChangeEmail(e.target.value)}
              onBlur={() => setEmailTouched(true)}
              onKeyDown={(e) => { if (e.key === "Enter" && canContinue) onNext(); }}
              placeholder="Your email"
              type="email"
              inputMode="email"
              autoComplete="email"
              style={{ width: "100%", boxSizing: "border-box", padding: "16px 18px", fontSize: 18, fontFamily: FONT, color: C.ink, background: C.white, border: `2px solid ${showEmailError ? C.coral : emailValid ? C.green : C.line}`, borderRadius: 16, outline: "none", transition: "border-color .2s", textAlign: "center" }}
            />
            {showEmailError && (
              <p style={{ margin: "6px 0 0", fontSize: 12.5, color: C.coral, fontFamily: FONT, textAlign: "center" }}>
                That doesn't look like a valid email — double check it!
              </p>
            )}
          </div>
        </div>

        <button
          onClick={onNext}
          disabled={!canContinue}
          style={{ marginTop: 20, width: "100%", padding: "16px", fontSize: 16.5, fontWeight: 800, fontFamily: FONT, color: C.white, background: canContinue ? C.coral : "#A9C3CE", border: "none", borderRadius: 16, cursor: canContinue ? "pointer" : "default", boxShadow: canContinue ? "0 8px 24px rgba(255,111,94,0.35)" : "none", transition: "all .2s" }}
        >
          Continue →
        </button>
      </div>
    </div>
  );
}
