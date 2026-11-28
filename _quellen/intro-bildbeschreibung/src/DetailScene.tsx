import {
  AbsoluteFill,
  Easing,
  Img,
  Interactive,
  interpolate,
  staticFile,
  useCurrentFrame,
} from "remotion";
import { clamp, colors, H, sans, serif, W } from "./theme";

// Hartmann-Bild in Originalpixeln
const IW = 991;
const IH = 1463;

// Die drei Details: Bildpunkt und Zeitfenster der Nahaufnahme
export const DETAILS = [
  { x: 470, y: 560, from: 0 }, // Adlerkopf der Helmzier
  { x: 190, y: 1255, from: 35 }, // Huf
  { x: 467, y: 267, from: 70 }, // Blüte der Ranke
];

const CLOSE = 6.5;

// Verbesserter Satz: [Wort, hervorgehoben?]
const NEW_SENTENCE: [string, boolean][] = [
  ["In", false], ["der", false], ["rechten", true], ["Bildhälfte", true],
  ["wächst", true], ["eine", false], ["grüne", true], ["Ranke", true],
  ["mit", false], ["roten", true], ["Blüten.", true],
];

const MOTTO = ["Genau hinsehen.", "Genau benennen.", "Treffend beschreiben."]; // Zoom der Nahaufnahmen
const REVEAL_START = 105;
const REVEAL_END = 150;
const FINAL_CX = 330; // Bildmitte in der Gesamtansicht (links)

export const DetailScene = () => {
  const frame = useCurrentFrame();
  const ease = Easing.bezier(0.65, 0, 0.35, 1);

  // aktuelle Nahaufnahme (harte Schnitte)
  const idx = frame < 35 ? 0 : frame < 70 ? 1 : 2;
  const d = DETAILS[idx];
  const local = frame - d.from;

  // leichter Zoom-Ruck in jeder Nahaufnahme
  const closeZoom = interpolate(local, [0, 35], [CLOSE * 1.12, CLOSE], {
    ...clamp,
    easing: Easing.bezier(0.16, 1, 0.3, 1),
  });

  // Herausfahren auf das ganze Bild
  const t = interpolate(frame, [REVEAL_START, REVEAL_END], [0, 1], { ...clamp, easing: ease });
  const zoom = frame < REVEAL_START ? closeZoom : CLOSE * Math.pow(1 / CLOSE, t);
  const fx = frame < REVEAL_START ? d.x : DETAILS[2].x + (IW / 2 - DETAILS[2].x) * t;
  const fy = frame < REVEAL_START ? d.y : DETAILS[2].y + (IH / 2 - DETAILS[2].y) * t;
  const cx = frame < REVEAL_START ? W / 2 : W / 2 + (FINAL_CX - W / 2) * t;

  const s = ((H - 40) / IH) * zoom;
  const left = cx - fx * s;
  const top = H / 2 - fy * s;

  return (
    <AbsoluteFill name="Wo ist das?" style={{ backgroundColor: colors.parchment }}>
      <div
        style={{
          position: "absolute",
          left,
          top,
          width: IW * s,
          height: IH * s,
          boxShadow: t > 0 ? `0 14px 36px rgba(60,30,10,${0.3 * t})` : "none",
        }}
      >
        <Img
          src={staticFile("hartmann.jpg")}
          style={{ width: "100%", height: "100%", display: "block" }}
        />
        {DETAILS.map((p, i) => {
          const at = 155 + i * 12;
          return (
            <div
              key={i}
              style={{
                position: "absolute",
                left: p.x * s,
                top: p.y * s,
                width: 92,
                height: 92,
                marginLeft: -46,
                marginTop: -46,
                borderRadius: 46,
                border: `6px solid ${colors.gold}`,
                boxShadow: "0 0 0 3px #fff, 0 4px 14px rgba(0,0,0,.4)",
                opacity:
                  i === 2
                    ? interpolate(frame, [at, at + 6], [0, 1], clamp)
                    : interpolate(frame, [at, at + 6, 188, 198], [0, 1, 1, 0.35], clamp),
                scale:
                  i === 2
                    ? interpolate(frame, [at, at + 7, at + 14, 200, 210, 220], [1.8, 0.92, 1, 1, 1.3, 1.1], clamp)
                    : interpolate(frame, [at, at + 7, at + 14], [1.8, 0.92, 1], clamp),
              }}
            />
          );
        })}
      </div>

      <Interactive.Div
        name="Frage"
        style={{
          position: "absolute",
          left: 80,
          bottom: 70,
          padding: "14px 34px",
          borderRadius: 14,
          backgroundColor: "rgba(29,36,51,.82)",
          fontFamily: serif,
          fontWeight: 700,
          fontSize: 96,
          color: "#fff",
          opacity: interpolate(frame, [4, 12, 100, 110], [0, 1, 1, 0], clamp),
        }}
      >
        Wo ist das?
      </Interactive.Div>

      <Interactive.Div
        name="Zähler"
        style={{
          position: "absolute",
          right: 80,
          bottom: 92,
          padding: "8px 20px",
          borderRadius: 30,
          backgroundColor: "rgba(29,36,51,.82)",
          fontFamily: sans,
          fontWeight: 700,
          fontSize: 44,
          color: "#fff",
          opacity: interpolate(frame, [4, 12, 100, 110], [0, 1, 1, 0], clamp),
        }}
      >
        {idx + 1} / 3
      </Interactive.Div>

      <Interactive.Div
        name="Alter Satz"
        style={{
          position: "absolute",
          left: 610,
          top: 150,
          fontFamily: serif,
          fontSize: 52,
          color: colors.muted,
          opacity: interpolate(frame, [195, 207, 328, 338], [0, 1, 1, 0], clamp),
        }}
      >
        Rechts ist eine Pflanze.
        <div
          style={{
            position: "absolute",
            left: -6,
            top: "55%",
            height: 5,
            borderRadius: 3,
            backgroundColor: colors.accent,
            width: interpolate(frame, [222, 234], [0, 532], {
              ...clamp,
              easing: Easing.bezier(0.65, 0, 0.35, 1),
            }),
          }}
        />
      </Interactive.Div>

      <div
        style={{
          position: "absolute",
          left: 610,
          top: 250,
          width: 590,
          display: "flex",
          flexWrap: "wrap",
          columnGap: 14,
          rowGap: 4,
          fontFamily: serif,
          fontSize: 52,
          lineHeight: 1.15,
          opacity: interpolate(frame, [328, 338], [1, 0], clamp),
        }}
      >
        {NEW_SENTENCE.map(([w, hi], i) => (
          <span
            key={i}
            style={{
              color: hi ? colors.accent : colors.ink,
              fontWeight: hi ? 700 : 400,
              opacity: interpolate(frame, [240 + i * 4, 246 + i * 4], [0, 1], clamp),
              translate: interpolate(frame, [240 + i * 4, 246 + i * 4], ["0px 14px", "0px 0px"], clamp),
            }}
          >
            {w}
          </span>
        ))}
      </div>

      {MOTTO.map((line, i) => (
        <div
          key={line}
          style={{
            position: "absolute",
            left: 610,
            top: 200 + i * 84,
            fontFamily: serif,
            fontWeight: 700,
            fontSize: 56,
            color: i === 2 ? colors.accent : colors.ink,
            opacity: interpolate(frame, [342 + i * 12, 354 + i * 12], [0, 1], clamp),
            translate: interpolate(frame, [342 + i * 12, 354 + i * 12], ["0px 20px", "0px 0px"], {
              ...clamp,
              easing: Easing.bezier(0.16, 1, 0.3, 1),
            }),
          }}
        >
          {line}
        </div>
      ))}
    </AbsoluteFill>
  );
};
