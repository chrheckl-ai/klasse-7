# Intro „Wo ist das?“ (Bildbeschreibung, Klasse 7)

Quellcode des 19-Sekunden-Intros auf der Übungsseite
`deutsch/bildbeschreibung/`. Gebaut mit [Remotion](https://www.remotion.dev).

## Aufbau

- `src/DetailScene.tsx`: drei Nahaufnahmen aus dem Hartmann-Bild, Auflösung mit Ringen,
  Satzverbesserung an der Ranke, Merksatz. Die Details stehen in `DETAILS`,
  der verbesserte Satz in `NEW_SENTENCE`, der Merksatz in `MOTTO`.
- `src/OutroScene.tsx`: roter Abschluss mit Titel, Arbeitsauftrag, Siegeln.
- `src/Intro.tsx`: setzt beide Szenen zusammen (Längen in `DETAIL_LEN`, `OUTRO_LEN`).
- `src/theme.ts`: Farben, Schriften, Format (1280 × 720, 30 fps).

## Ändern und neu erzeugen

Node.js (ab Version 20) installieren, dann in diesem Ordner:

```bash
npm install
npx remotion studio          # Vorschau im Browser, Änderungen live
npx remotion render Intro out/intro.mp4 --codec=h264 --crf=26
```

Danach `out/intro.mp4` nach `deutsch/bildbeschreibung/img/intro.mp4` kopieren.

Schriften: Cardo und Fira Sans (Google Fonts) müssen auf dem Rechner installiert sein,
sonst nimmt Remotion eine Ersatzschrift.

Bild: Codex Manesse, UB Heidelberg, Cod. Pal. germ. 848, fol. 184v, gemeinfrei.
