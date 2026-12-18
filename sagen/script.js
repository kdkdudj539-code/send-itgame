/*
  Sagen der Mindener Umgebung – Skript

  Alles zu den Sagen steht in der Liste SAGEN direkt hier unten. Pro Sage:
  - bild1 / bild2: { src: "bilder/datei.jpg", alt: "was zu sehen ist", caption: "Bildunterschrift" }
                   Bilddateien in den Ordner "bilder" legen. Leeres src = Platzhalter.
  - audio:         bleibt vorerst leer ("Audio folgt"). Später z. B. "audio/porta.mp3".
  - text:          die Sage, ein Eintrag pro Absatz.
  - hinweis:       Notiz für euch, was noch fehlt. Leer lassen, sobald die Sage fertig ist.
  - ort, einordnung, charaktere: die Info-Box rechts.
  - lat / lng:     Position des roten Pins (Google Maps: Rechtsklick auf den Ort → Zahlen anklicken = kopiert).
*/

/* ---------- Google Maps ----------
  Hier euren API-Schlüssel eintragen (Anleitung in der README).
  Bleibt das leer, zeigt die Seite stattdessen eine freie OpenStreetMap-Karte.
*/
const GOOGLE_MAPS_KEY = "";

const SAGEN = [
  {
    id: "min-und-din",
    name: "Gründung Mindens („Min und Din“)",
    kurzname: "Min und Din",
    lat: 52.2893, lng: 8.9205,
    ort: "Minden an der Weser (historische Altstadt / Weserfurt)",
    einordnung: "Gründungs- und Namenssage (Verknüpfung von Sachsenkriegen und Stadtgeschichte)",
    charaktere: "Karl der Große, Herzog Widukind",
    text: [
      "Nach langen, erbitterten Kämpfen im 8. Jahrhundert begegneten sich Frankenkönig Karl der Große und Sachsenherzog Widukind an der Weserfurt.",
      "Anstatt den Streit weiterzutragen, übergab Widukind seine Festung am Flussufer mit den Worten: „Disse borch schall nun myn unde dyn seyn“ (diese Burg soll nun mein und dein sein).",
      "Karl erwiderte erfreut: „So trage sie auch den Namen Min-din.“ Aus diesem Friedensschluss am Wasser soll die Stadt Minden hervorgegangen sein."
    ],
    hinweis: "",
    bild1: { src: "", alt: "Minden an der Weser", caption: "Bildunterschrift folgt" },
    bild2: { src: "", alt: "Mindener Altstadt", caption: "Bildunterschrift folgt" },
    audio: ""
  },
  {
    id: "teufel-porta",
    name: "Teufel und Weserdurchbruch",
    kurzname: "Teufel und Weserdurchbruch",
    lat: 52.2440, lng: 8.9196,
    ort: "Porta Westfalica (Weserdurchbruch zwischen Wiehen- und Wesergebirge, am Kaiser-Wilhelm-Denkmal)",
    einordnung: "Natur- und Teufelssage (erklärt eine markante Landschaftsform)",
    charaktere: "Der Teufel, die Bewohner der Region, die Weser (als Naturmacht)",
    text: [
      "In grauer Vorzeit versperrte der Teufel der Weser den Weg mit gewaltigen Felsbrocken, um das Land zu überfluten und die Menschen zu unterwerfen.",
      "In ihrer Not flehten die Bewohner um Rettung – da fuhr ein Blitz vom Himmel herab und spaltete mit donnerndem Getöse das Gebirge.",
      "Die Fluten brachen durch die klaffende Schlucht, fanden ihren Weg nach Norden und formten die Westfälische Pforte."
    ],
    hinweis: "",
    bild1: { src: "bilder/porta-blick-jakobsberg.jpg", alt: "Blick vom Wittekindsberg über das Wesertal auf den Jakobsberg mit Fernsehturm", caption: "Blick über die Porta Westfalica auf den Jakobsberg" },
    bild2: { src: "bilder/kaiser-wilhelm-denkmal.jpg", alt: "Kaiser-Wilhelm-Denkmal an der Porta Westfalica", caption: "Das Kaiser-Wilhelm-Denkmal über dem Weserdurchbruch" },
    audio: ""
  },
  {
    id: "wittekindsquelle",
    name: "Die Wittekindsquelle",
    kurzname: "Wittekindsquelle",
    lat: 52.2468, lng: 8.8815,
    ort: "Wiehengebirge / Raum Minden–Porta Westfalica (am Wittekindsberg, nahe der Margarethenkapelle)",
    einordnung: "Quellen- und Bekehrungssage im Kontext der Christianisierung",
    charaktere: "Herzog Widukind (ggf. Missionare/Begleiter je nach Fassung)",
    text: [
      "In regionalen Nacherzählungen wird Herzog Widukinds Hinwendung zum Christentum mit einem Quellwunder im Umfeld des Wiehengebirges verknüpft, bevor es zum Ausgleich in Minden kommt."
    ],
    hinweis: "Genauen Quell-Wortlaut aus lokaler Literatur ggf. noch ergänzen.",
    bild1: { src: "bilder/wittekindsquelle-hoch.jpg", alt: "Die gemauerte Wittekindsquelle mit Gittertor im herbstlichen Wald", caption: "Die Wittekindsquelle am Wittekindsberg" },
    bild2: { src: "bilder/wittekindsquelle-quer.jpg", alt: "Die Wittekindsquelle mit Inschrift im Steinbogen, umgeben von Herbstlaub", caption: "Inschrift „Wittekindsquelle“ über dem Quellbecken" },
    audio: ""
  },
  {
    id: "dutten",
    name: "Die Dutten im Mindener Wald",
    kurzname: "Dutten im Mindener Wald",
    lat: 52.3650, lng: 8.8350,
    ort: "Mindener Wald (Waldgebiet im Kreis Minden-Lübbecke)",
    einordnung: "Wald- und Überlieferungssage aus dem Minden-Ravensberger Raum",
    charaktere: "Je nach lokaler Fassung zu ergänzen (z. B. Waldbewohner/Figuren der Überlieferung)",
    text: [
      "Unter dem Titel „Die Dutten im Mindener Wald“ ist ein klassisches Motiv aus den Sagensammlungen des Minden-Ravensberger Landes überliefert."
    ],
    hinweis: "Vollständigen Wortlaut nach Nachschlagen in einer lokalen Sammlung ergänzen. Exakte Teilorte/Flurnamen prüfen.",
    bild1: { src: "", alt: "Mindener Wald", caption: "Bildunterschrift folgt" },
    bild2: { src: "", alt: "Mindener Wald", caption: "Bildunterschrift folgt" },
    audio: ""
  },
  {
    id: "schatz-jakobsberg",
    name: "Der Schatz am Jakobsberg",
    kurzname: "Schatz am Jakobsberg",
    lat: 52.2418, lng: 8.9361,
    ort: "Jakobsberg (Höhenzug bei Porta Westfalica / Wesergebirge)",
    einordnung: "Schatz- und Bergsage",
    charaktere: "Schatzhüter/Geister (je nach Fassung) sowie Suchende",
    text: [
      "Rund um den Jakobsberg hält sich die Überlieferung eines verborgenen Schatzes („Der Schatz im Jakobsberg“).",
      "Solche Berg- und Schatzsagen verbinden reale Aussichtspunkte und Wege mit der Vorstellung, dass im Gestein mehr ruht als nur Stein."
    ],
    hinweis: "Genauen Hergang/Bedingungen aus regionaler Sammlung ergänzen.",
    bild1: { src: "bilder/porta-blick-jakobsberg.jpg", alt: "Der Jakobsberg mit Fernsehturm, vom Wittekindsberg aus gesehen", caption: "Der Jakobsberg von gegenüber, vom Wittekindsberg aus" },
    bild2: { src: "", alt: "Jakobsberg", caption: "Bildunterschrift folgt" },
    audio: ""
  },
  {
    id: "wittekind-im-berg",
    name: "Wittekind in den Berg gegangen",
    kurzname: "Wittekind im Berg",
    lat: 52.2487, lng: 8.9000,
    ort: "Wittekindsberg / Wedigenstein (Porta Westfalica)",
    einordnung: "Entrückungs- und Bergsage",
    charaktere: "Herzog Widukind",
    text: [
      "Um den Wittekindsberg und den Wedigenstein ranken sich Sagen über Herzog Widukind und das Motiv des entrückten Herrschers im Berg („Wittekind im Wedigenstein“).",
      "In der Erzählung verschwindet der alte Herzog nicht für immer, sondern ruht im Inneren des Berges weiter."
    ],
    hinweis: "",
    bild1: { src: "bilder/berghotel-wittekindsburg.jpg", alt: "Das Berghotel Wittekindsburg im Nebel auf dem Wittekindsberg", caption: "Berghotel Wittekindsburg auf dem Wittekindsberg" },
    bild2: { src: "", alt: "Wedigenstein", caption: "Bildunterschrift folgt" },
    audio: ""
  }
];


/* ---------- kleine Hilfen ---------- */
const $ = id => document.getElementById(id);
// Text sicher in HTML einsetzen
const esc = t => String(t).replace(/[&<>"']/g, z => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[z]);


/* ---------- Seiten wechseln (wie zeigeSeite in Projekt1) ---------- */
// Die Adresse merkt sich die Seite (#karte, #projekt, #sage-...), so funktioniert auch "Zurück" im Browser.
function zeigeSeite(name) {
  location.hash = name;
}

function seiteAnzeigen() {
  const hash = location.hash.slice(1) || "karte";
  let seite = hash;

  if (hash.startsWith("sage-")) {
    const sage = SAGEN.find(s => "sage-" + s.id === hash);
    if (sage) { fuelleSage(sage); seite = "sage"; }
    else seite = "karte";
  }
  if (!$("seite-" + seite)) seite = "karte";

  document.querySelectorAll(".seite").forEach(s => s.classList.remove("aktiv"));
  $("seite-" + seite).classList.add("aktiv");
  document.querySelectorAll(".left-texts button").forEach(b =>
    b.classList.toggle("aktiv", b.dataset.seite === seite));
  window.scrollTo(0, 0);

  if (seite !== "sage") document.title = "Sagen der Mindener Umgebung";
  if (seite === "karte") karteAnzeigen();
}

function zurueck() {
  zeigeSeite("karte");
}

window.addEventListener("hashchange", seiteAnzeigen);


/* ---------- Liste neben der Karte ---------- */
$("liste").innerHTML = SAGEN.map(s => `
  <li>
    <button data-id="${s.id}">
      <span class="dot"></span>
      <strong>${esc(s.kurzname)}</strong>
      <small>${esc(s.einordnung.split(" (")[0])}</small>
    </button>
  </li>`).join("");

$("liste").addEventListener("click", e => {
  const b = e.target.closest("button");
  if (b) zeigeSeite("sage-" + b.dataset.id);
});


/* ---------- Karte ---------- */
// Mit Schlüssel: Google Maps. Ohne Schlüssel: freie Karte (OpenStreetMap), damit die Seite trotzdem läuft.
let karte = null;          // "google" oder "osm", sobald gebaut
let ersteAnzeige = true;
const punkte = {};         // Marker nach id
let gMap = null, lMap = null;

function karteBauen() {
  if (GOOGLE_MAPS_KEY) googleLaden();
  else osmBauen();
}

// Liste ↔ Punkt verbinden (für beide Karten gleich)
function listeVerbinden(s, zeigeName, versteckeName) {
  const eintrag = document.querySelector(`#liste button[data-id="${s.id}"]`);
  eintrag.addEventListener("mouseenter", zeigeName);
  eintrag.addEventListener("mouseleave", versteckeName);
  eintrag.addEventListener("focus", zeigeName);
  eintrag.addEventListener("blur", versteckeName);
  return eintrag;
}

/* Roter Karten-Pin (für Google Maps und die Ersatzkarte gleich) */
const PIN = `<svg class="pin" viewBox="0 0 30 40" width="30" height="40" aria-hidden="true">
  <path d="M15 1C7.3 1 1 7.1 1 14.7 1 25 15 39 15 39s14-14 14-24.3C29 7.1 22.7 1 15 1z"/>
  <circle cx="15" cy="14.5" r="5.2"/></svg>`;

/* --- Google Maps --- */
function googleLaden() {
  window.googleKarteBauen = googleBauen;
  const js = document.createElement("script");
  js.src = "https://maps.googleapis.com/maps/api/js?key=" + encodeURIComponent(GOOGLE_MAPS_KEY) +
    "&v=weekly&language=de&region=DE&libraries=marker&loading=async&callback=googleKarteBauen";
  js.async = true;
  js.onerror = () => { console.warn("Google Maps nicht erreichbar, nehme OpenStreetMap."); osmBauen(); };
  document.head.appendChild(js);
  // Falscher Schlüssel: Google ruft diese Funktion auf
  window.gm_authFailure = () => {
    console.warn("Google-Maps-Schlüssel ungültig, nehme OpenStreetMap.");
    const alt = $("map"), neu = alt.cloneNode(false);   // frische, leere Kartenfläche
    alt.replaceWith(neu);
    gMap = null; karte = null; ersteAnzeige = true;
    osmBauen();
  };
}

function googleBauen() {
  gMap = new google.maps.Map($("map"), {
    center: { lat: 52.28, lng: 8.86 },
    zoom: 11,
    mapId: "DEMO_MAP_ID",            // nötig für die eigenen Punkte
    mapTypeControl: true,
    streetViewControl: false,
    fullscreenControl: true,
    clickableIcons: false
  });

  SAGEN.forEach(s => {
    // Eigener Punkt mit Namensschild, das beim Drüberfahren erscheint
    const el = document.createElement("div");
    el.className = "g-punkt";
    el.innerHTML = `<span class="g-name">${esc(s.kurzname)}</span>${PIN.replace("pin", "pin\" id=\"punkt-" + s.id)}`;

    const m = new google.maps.marker.AdvancedMarkerElement({
      map: gMap,
      position: { lat: s.lat, lng: s.lng },
      content: el,
      title: s.name
    });
    m.addEventListener("gmp-click", () => zeigeSeite("sage-" + s.id));

    const eintrag = listeVerbinden(s, () => el.classList.add("hover"), () => el.classList.remove("hover"));
    el.addEventListener("mouseenter", () => eintrag.classList.add("hover"));
    el.addEventListener("mouseleave", () => eintrag.classList.remove("hover"));

    punkte[s.id] = { zeigeName: () => el.classList.add("hover") };
  });

  karte = "google";
  if ($("seite-karte").classList.contains("aktiv")) karteAnzeigen();
}

/* --- Ersatz ohne Schlüssel: Leaflet + OpenStreetMap-Karte (Stil "Voyager" von CARTO) --- */
function osmBauen() {
  if (lMap) return;
  if (typeof L === "undefined") { $("kartenHinweis").hidden = false; return; }

  lMap = L.map("map", { minZoom: 9, maxZoom: 18 });
  let geladen = false;
  L.tileLayer("https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png", {
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>-Mitwirkende &copy; <a href="https://carto.com/attributions">CARTO</a>',
    subdomains: "abcd",
    maxZoom: 19
  })
    .on("tileload", () => { geladen = true; $("kartenHinweis").hidden = true; })
    .on("tileerror", () => { if (!geladen) $("kartenHinweis").hidden = false; })
    .addTo(lMap);

  SAGEN.forEach(s => {
    const icon = L.divIcon({
      className: "punkt-icon",
      html: PIN.replace("pin", "pin\" id=\"punkt-" + s.id),
      iconSize: [30, 40],
      iconAnchor: [15, 40]
    });
    const m = L.marker([s.lat, s.lng], { icon, title: s.name, keyboard: true })
      .bindTooltip(s.kurzname, { direction: "top", offset: [0, -40], className: "sagen-tip" })
      .on("click", () => zeigeSeite("sage-" + s.id))
      .addTo(lMap);

    const eintrag = listeVerbinden(s,
      () => { m.openTooltip(); punktMarkieren(s.id, true); },
      () => { m.closeTooltip(); punktMarkieren(s.id, false); });
    m.on("mouseover", () => eintrag.classList.add("hover"));
    m.on("mouseout", () => eintrag.classList.remove("hover"));

    punkte[s.id] = { zeigeName: () => m.openTooltip() };
  });

  karte = "osm";
  if ($("seite-karte").classList.contains("aktiv")) karteAnzeigen();
}

function punktMarkieren(id, an) {
  const p = $("punkt-" + id);
  if (p) p.classList.toggle("hover", an);
}

/* --- gemeinsam --- */
function alleZeigen() {
  if (karte === "google") {
    const g = new google.maps.LatLngBounds();
    SAGEN.forEach(s => g.extend({ lat: s.lat, lng: s.lng }));
    gMap.fitBounds(g, { top: 90, right: 60, bottom: 60, left: 60 });
  } else if (karte === "osm") {
    lMap.fitBounds(L.latLngBounds(SAGEN.map(s => [s.lat, s.lng])), { paddingTopLeft: [60, 90], paddingBottomRight: [60, 60] });
  }
}

function karteAnzeigen() {
  if (!karte) return;
  setTimeout(() => {
    if (karte === "osm") lMap.invalidateSize();   // Karte war evtl. versteckt
    if (ersteAnzeige) { alleZeigen(); ersteAnzeige = false; }
  }, 30);
}

// Von der Sage aus: zurück zur Karte und hinzoomen
function aufKarteZeigen(s) {
  zeigeSeite("karte");
  if (!karte) return;
  ersteAnzeige = false;
  setTimeout(() => {
    if (karte === "google") {
      gMap.setZoom(14);
      gMap.panTo({ lat: s.lat, lng: s.lng });
      punkte[s.id].zeigeName();
    } else {
      lMap.invalidateSize();
      lMap.flyTo([s.lat, s.lng], 14, { duration: 1 });
      lMap.once("moveend", () => punkte[s.id].zeigeName());
    }
  }, 60);
}


/* ---------- Unterseite einer Sage füllen ---------- */
let aktuelle = 0;

// Ein Bild-Slot: echtes Bild oder Platzhalter, immer mit Bildunterschrift
function bildSlot(b, nr) {
  const bild = b && b.src
    ? `<button class="bild-knopf" aria-label="Bild vergrößern: ${esc(b.alt)}"><img src="${esc(b.src)}" alt="${esc(b.alt)}" loading="lazy"></button>`
    : `<div class="bild-leer">Bild ${nr} folgt</div>`;
  return `<figure class="bild">${bild}<figcaption>${esc((b && b.caption) || "Bildunterschrift folgt")}</figcaption></figure>`;
}

function fuelleSage(s) {
  aktuelle = SAGEN.indexOf(s);
  document.title = s.kurzname + " – Sagen der Mindener Umgebung";

  $("sageName").textContent = s.name;
  $("sageOrt").textContent = s.einordnung.split(" (")[0];
  $("sagePos").textContent = `Sage ${aktuelle + 1} von ${SAGEN.length}`;

  // Links: zwei Bild-Slots
  $("bilder").innerHTML = bildSlot(s.bild1, 1) + bildSlot(s.bild2, 2);

  // Mitte: Text (+ Hinweis, solange etwas fehlt)
  $("sageText").innerHTML = s.text.map(p => `<p>${esc(p)}</p>`).join("") +
    (s.hinweis ? `<p class="hinweis"><strong>Noch zu ergänzen:</strong> ${esc(s.hinweis)}</p>` : "");

  // Rechts oben: Hörspiel
  $("audio").innerHTML = s.audio
    ? `<audio controls preload="metadata" src="${esc(s.audio)}"></audio>`
    : `<div class="audio-leer" aria-disabled="true"><span class="play"></span><span>Audio folgt</span></div>`;

  // Rechts unten: Infos
  $("infos").innerHTML = [["Ort", s.ort], ["Einordnung", s.einordnung], ["Charaktere", s.charaktere]]
    .map(([k, v]) => `<div><dt>${k}</dt><dd>${esc(v)}</dd></div>`).join("");

  $("aufKarte").onclick = () => aufKarteZeigen(s);

  // Vorherige / nächste Sage
  const vor = SAGEN[(aktuelle - 1 + SAGEN.length) % SAGEN.length];
  const nach = SAGEN[(aktuelle + 1) % SAGEN.length];
  $("vorherige").textContent = "← " + vor.kurzname;
  $("naechste").textContent = nach.kurzname + " →";
  $("vorherige").onclick = () => zeigeSeite("sage-" + vor.id);
  $("naechste").onclick = () => zeigeSeite("sage-" + nach.id);
}

// Bild anklicken = groß ansehen
$("bilder").addEventListener("click", e => {
  const img = e.target.closest(".bild-knopf img");
  if (!img) return;
  $("grossBild").src = img.src;
  $("grossBild").alt = img.alt;
  $("grossText").textContent = img.closest("figure").querySelector("figcaption").textContent;
  $("gross").hidden = false;
  requestAnimationFrame(() => $("gross").classList.add("an"));
  $("grossZu").focus();
});
function grossZu() {
  $("gross").classList.remove("an");
  setTimeout(() => { $("gross").hidden = true; }, 250);
}
$("grossZu").addEventListener("click", grossZu);
$("gross").addEventListener("click", e => { if (e.target.id === "gross") grossZu(); });

// Escape auf einer Sage = zurück zur Karte
document.addEventListener("keydown", e => {
  if (e.key !== "Escape") return;
  if (!$("gross").hidden) grossZu();
  else if ($("seite-sage").classList.contains("aktiv")) zurueck();
});


/* ---------- Start ---------- */
karteBauen();
seiteAnzeigen();
