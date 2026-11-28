import {
  AbsoluteFill,
  Easing,
  Interactive,
  interpolate,
  useCurrentFrame,
} from "remotion";
import { clamp, colors, sans, serif } from "./theme";

const SEALS = ["🦅", "🐎", "🛡️", "🏰", "✒️"];

export const OutroScene = () => {
  const frame = useCurrentFrame();
  const ease = Easing.bezier(0.16, 1, 0.3, 1);

  return (
    <AbsoluteFill
      name="Abschluss"
      style={{
        backgroundColor: colors.accent,
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <Interactive.Div
        name="Titel"
        style={{
          position: "absolute",
          top: 80,
          fontFamily: serif,
          fontWeight: 700,
          fontSize: 100,
          color: "#fff",
          opacity: interpolate(frame, [5, 25], [0, 1], { ...clamp, easing: ease }),
          scale: interpolate(frame, [5, 25], [1.08, 1], { ...clamp, easing: ease }),
        }}
      >
        Ritter, Rösser, Rüstungen
      </Interactive.Div>

      <Interactive.Div
        name="Siegel-Text"
        style={{
          position: "absolute",
          top: 236,
          textAlign: "center",
          lineHeight: 1.2,
          fontFamily: sans,
          fontWeight: 600,
          fontSize: 46,
          color: colors.goldLight,
          opacity: interpolate(frame, [35, 50], [0, 1], { ...clamp, easing: ease }),
        }}
      >
        Meistere die fünf Stationen
        <br />
        und sammle alle Siegel!
      </Interactive.Div>

      <div style={{ position: "absolute", top: 405, display: "flex", gap: 34 }}>
        {SEALS.map((s, i) => {
          const at = 50 + i * 8;
          return (
            <div
              key={s}
              style={{
                width: 116,
                height: 116,
                borderRadius: 58,
                border: `6px solid ${colors.gold}`,
                backgroundColor: colors.goldLight,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: 60,
                opacity: interpolate(frame, [at, at + 6], [0, 1], clamp),
                scale: interpolate(frame, [at, at + 8, at + 14], [0.2, 1.18, 1], clamp),
              }}
            >
              {s}
            </div>
          );
        })}
      </div>

      <Interactive.Div
        name="Los"
        style={{
          position: "absolute",
          top: 575,
          fontFamily: sans,
          fontWeight: 800,
          fontSize: 56,
          color: colors.goldLight,
          opacity: interpolate(frame, [100, 115], [0, 1], clamp),
        }}
      >
        Los geht&apos;s!
      </Interactive.Div>
    </AbsoluteFill>
  );
};
