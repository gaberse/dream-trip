import { useState } from "react";
import { ChevronLeft, Check } from "lucide-react";
import { C, FONT } from "../constants/colors";
import { GROUP_MEMBERS } from "../constants/group";

interface NameScreenProps {
  name: string;
  email: string;
  onChangeName: (v: string) => void;
  onChangeEmail: (v: string) => void;
  onNext: () => void;
  onBack: () => void;
}

const MEMBER_COLORS: Record<string, string> = {
  Carol:     C.coral,
  Melanie:   C.green,
  Annabelle: C.violet,
  Alicia:    C.turq,
  Shreya:    C.pink,
  Gab:       C.gold,
};

function isValidEmail(v: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim());
}

export function NameScreen({ name, email, onChangeName, onChangeEmail, onNext, onBack }: NameScreenProps) {
  const [emailTouched, setEmailTouched] = useState(false);
  const emailValid = isValidEmail(email);
  const showEmailError = emailTouched && email.length > 0 && !emailValid;
  const canContinue = GROUP_MEMBERS.includes(name) && emailValid;

  return (
    <div style={{ minHeight: "100vh", background: `linear-gradient(160deg, ${C.sand} 0%, #D4F0F0 100%)`, fontFamily: FONT }}>
      <div style={{ maxWidth: 560, margin: "0 auto", padding: "20px 20px 48px" }}>

        <button
          onClick={onBack}
          style={{ display: "flex", alignItems: "center", gap: 4, fontSize: 14, fontWeight: 600, color: C.sea, background: "transparent", border: "none", cursor: "pointer", fontFamily: FONT, padding: "8px 0" }}
        >
          <ChevronLeft size={18} /> Back
        </button>

        <div style={{ marginTop: 36, textAlign: "center" }}>
          <div style={{ fontSize: 48 }}>👋</div>
          <h1 style={{ fontSize: 28, fontWeight: 800, color: C.ink, margin: "14px 0 6px", fontFamily: FONT }}>
            Who are you?
          </h1>
          <p style={{ fontSize: 14.5, color: C.muted, fontFamily: FONT, margin: 0 }}>
            Pick your name so we know whose picks are whose!
          </p>
        </div>

        {/* Person cards */}
        <div
          style={{
            marginTop: 28,
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: 10,
          }}
        >
          {GROUP_MEMBERS.map((member) => {
            const color = MEMBER_COLORS[member] ?? C.sea;
            const selected = name === member;
            const initial = member[0].toUpperCase();

            return (
              <button
                key={member}
                onClick={() => onChangeName(member)}
                style={{
                  background: selected ? `${color}12` : C.white,
                  border: `2px solid ${selected ? color : C.line}`,
                  borderRadius: 16,
                  padding: "16px 12px",
                  cursor: "pointer",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  gap: 8,
                  transition: "border-color .15s, background .15s",
                  boxShadow: selected ? `0 4px 16px ${color}30` : "0 1px 3px rgba(0,0,0,0.05)",
                  position: "relative",
                }}
              >
                {/* Avatar circle */}
                <div
                  style={{
                    width: 52,
                    height: 52,
                    borderRadius: 999,
                    background: selected ? color : `${color}25`,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: 22,
                    fontWeight: 800,
                    color: selected ? "#fff" : color,
                    fontFamily: FONT,
                    transition: "background .15s, color .15s",
                    position: "relative",
                  }}
                >
                  {initial}
                  {selected && (
                    <div
                      style={{
                        position: "absolute",
                        bottom: -3,
                        right: -3,
                        width: 18,
                        height: 18,
                        borderRadius: 999,
                        background: color,
                        border: `2px solid ${C.white}`,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                      }}
                    >
                      <Check size={10} color="#fff" strokeWidth={3} />
                    </div>
                  )}
                </div>

                <span
                  style={{
                    fontSize: 14,
                    fontWeight: selected ? 800 : 600,
                    color: selected ? color : C.ink,
                    fontFamily: FONT,
                    transition: "color .15s",
                  }}
                >
                  {member}
                </span>
              </button>
            );
          })}
        </div>

        {/* Email input */}
        <div style={{ marginTop: 20 }}>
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
              style={{
                width: "100%",
                boxSizing: "border-box",
                padding: "16px 18px",
                fontSize: 16,
                fontFamily: FONT,
                color: C.ink,
                background: C.white,
                border: `2px solid ${showEmailError ? C.coral : emailValid ? C.green : C.line}`,
                borderRadius: 16,
                outline: "none",
                transition: "border-color .2s",
                textAlign: "center",
              }}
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
          style={{
            marginTop: 16,
            width: "100%",
            padding: "16px",
            fontSize: 16.5,
            fontWeight: 800,
            fontFamily: FONT,
            color: C.white,
            background: canContinue ? C.coral : "#A9C3CE",
            border: "none",
            borderRadius: 16,
            cursor: canContinue ? "pointer" : "default",
            boxShadow: canContinue ? "0 8px 24px rgba(255,111,94,0.35)" : "none",
            transition: "all .2s",
          }}
        >
          Let's go →
        </button>
      </div>
    </div>
  );
}
