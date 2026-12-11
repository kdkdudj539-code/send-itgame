# Sagen unserer Stadt

Website für das Literaturprojekt. Öffne `index.html` im Browser.

- `index.html`: Aufbau der Seite (Kopfzeile, Titel, Sagen, Sage oder Märchen, Projekt, Fußzeile)
- `style.css`: das komplette Design. Farben stehen ganz oben als Variablen (`--bg`, `--ink`, ...), dort kommt später die Farbe rein.
- `script.js`: die Sagen selbst (Liste `SAGEN` oben), Filter und das seitlich hereingleitende Lese-Panel.
- `bilder/`: hier kommen die Bilder rein.

## Bild zu einer Sage einfügen

1. Bild in den Ordner `bilder` legen, z. B. `bilder/teufelsstein.jpg`.
2. In `script.js` bei der passenden Sage `bild: "bilder/teufelsstein.jpg"` eintragen.

Ohne Bild zeigt die Seite einen gestrichelten Platzhalter. Querformat (etwa 4:3 oder 3:2) passt am besten.

Titelbild und Projektbild: in `index.html` stehen Kommentare, wo das `<img>` hingehört.

## Neue Sage

In `script.js` einen Eintrag in `SAGEN` kopieren und anpassen. `id` nur mit Kleinbuchstaben und Bindestrichen, dann funktioniert auch der Direktlink `index.html#sage-<id>`.
