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

## Karte (Google Maps)

Die Startseite zeigt Google Maps, sobald in `script.js` ganz oben ein API-Schlüssel steht:

```js
const GOOGLE_MAPS_KEY = "AIza...";
```

So bekommt ihr den Schlüssel:

1. Auf console.cloud.google.com mit einem Google-Konto anmelden und ein Projekt anlegen.
2. Unter „APIs & Dienste“ die **Maps JavaScript API** aktivieren.
3. Unter „Anmeldedaten“ einen **API-Schlüssel** erstellen und in `script.js` eintragen.
4. Den Schlüssel unter „API-Einschränkungen“ auf die Maps JavaScript API beschränken.

Google verlangt dafür ein Rechnungskonto (Kreditkarte). Das kostenlose Kontingent reicht für ein Schulprojekt aber locker.
Eine Einschränkung auf eine Website funktioniert nur, wenn die Seite online liegt, nicht beim Öffnen als Datei vom eigenen Rechner.

Ohne Schlüssel (oder bei einem falschen) zeigt die Seite automatisch eine freie Karte (OpenStreetMap, Stil von CARTO). Die Punkte, Namen und Klicks funktionieren dort genauso. Der Hinweis unten rechts auf der Karte muss stehen bleiben.
