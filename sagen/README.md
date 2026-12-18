# Sagen der Mindener Umgebung

Website für das Literaturprojekt. `index.html` im Browser öffnen (für die Karte braucht man Internet).

- `index.html`: Aufbau (obere Leiste, Seite Karte, Seite Sage, Seite Über das Projekt)
- `style.css`: Design. Farben stehen oben als Variablen (`--grund`, `--flaeche`, ...).
- `script.js`: die Sagen (Liste `SAGEN` ganz oben), Seitenwechsel, Karte
- `bilder/`: Bilder zu den Sagen
- `audio/`: Hörspiele (MP3)

## Etwas eintragen

Alles passiert in `script.js` in der Liste `SAGEN` (ganz oben). Jede Sage hat:

- `bild1` und `bild2`: `{ src: "bilder/datei.jpg", alt: "was zu sehen ist", caption: "Bildunterschrift" }`. Leeres `src` = Platzhalter.
- `text`: die Sage, ein Eintrag pro Absatz
- `hinweis`: was noch fehlt (wird als graue Notiz angezeigt). Leeren, sobald die Sage fertig ist: `hinweis: ""`
- `ort`, `einordnung`, `charaktere`: die Info-Box
- `audio`: vorerst leer, dann steht dort „Audio folgt“. Später z. B. `audio: "audio/porta.mp3"`
- `lat` und `lng`: Position des roten Pins

## Bilder

Alle Bilder kommen in den Ordner `bilder/` (neben `index.html`). Schon drin:

| Datei | Verwendet bei |
|---|---|
| `porta-blick-jakobsberg.jpg` | Teufel und Weserdurchbruch (Bild 1), Schatz am Jakobsberg (Bild 1) |
| `kaiser-wilhelm-denkmal.jpg` | Teufel und Weserdurchbruch (Bild 2) |
| `wittekindsquelle-hoch.jpg` | Wittekindsquelle (Bild 1) |
| `wittekindsquelle-quer.jpg` | Wittekindsquelle (Bild 2) |
| `berghotel-wittekindsburg.jpg` | Wittekind im Berg (Bild 1) |
| `projekt-infotafel.jpg` | Seite „Über das Projekt“ |

Noch frei: Min und Din (Bild 1 und 2), Dutten (Bild 1 und 2), Jakobsberg (Bild 2), Wittekind im Berg (Bild 2).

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
