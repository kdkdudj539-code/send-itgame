# Sagen aus Minden

Website für das Literaturprojekt. `index.html` im Browser öffnen (für die Karte braucht man Internet).

- `index.html`: Aufbau (obere Leiste, Seite Karte, Seite Sage, Seite Über das Projekt)
- `style.css`: Design. Farben stehen oben als Variablen (`--grund`, `--flaeche`, ...).
- `script.js`: die Sagen (Liste `SAGEN` ganz oben), Seitenwechsel, Karte
- `bilder/`: Bilder zu den Sagen
- `audio/`: Hörspiele (MP3)

## Etwas eintragen

Alles passiert in `script.js` in der Liste `SAGEN`:

- Bilder: `bilder: ["bilder/porta1.jpg", "bilder/porta2.jpg"]` (das erste wird groß angezeigt)
- Hörspiel: `audio: "audio/porta.mp3"`
- Text: `text: ["Erster Absatz ...", "Zweiter Absatz ..."]`
- Weitere Infos: `infos: [["Heute zu sehen", "..."], ["Quelle", "..."]]`
- Punkt verschieben: `lat` und `lng` ändern (Google Maps: Rechtsklick auf den Ort, Koordinaten kopieren)

Leere Felder zeigen einen Platzhalter.

## Karte

Leaflet mit dem grauen Kartenstil „Positron“ von CARTO, Kartendaten von OpenStreetMap. Der Hinweis unten rechts auf der Karte (Attribution) muss stehen bleiben.
