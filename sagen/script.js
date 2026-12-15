/*
  Sagen aus Minden – Skript

  So tragt ihr etwas ein (alles in der Liste SAGEN):
  - bilder: Dateien in den Ordner "bilder" legen, z. B. bilder: ["bilder/porta1.jpg", "bilder/porta2.jpg"]
            Das erste Bild wird groß angezeigt.
  - audio:  Hörspiel in den Ordner "audio" legen, z. B. audio: "audio/porta.mp3"
  - text:   die Sage, ein Eintrag pro Absatz: text: ["Erster Absatz ...", "Zweiter Absatz ..."]
  - infos:  weitere Infos als Paare: infos: [["Heute zu sehen", "..."], ["Quelle", "..."]]
  - lat/lng: Position des Punktes auf der Karte (in Google Maps: Rechtsklick auf den Ort → Koordinaten kopieren)
  Leere Felder zeigen auf der Seite einen Platzhalter.
*/

const SAGEN = [
  {
    id: "wittekindsquelle",
    name: "Die Wittekindsquelle",
    ort: "Bergkirchen, Bad Oeynhausen",
    lat: 52.2552, lng: 8.8050,
    kurz: "Die Sage von der Quelle bei Bergkirchen.",
    figuren: "Wittekind",
    bilder: [],
    audio: "",
    text: [],
    infos: []
  },
  {
    id: "teufel-porta",
    name: "Der Teufel und die Porta",
    ort: "Porta Westfalica",
    lat: 52.2430, lng: 8.9195,
    kurz: "Wie der Teufel den Durchbruch zwischen Wiehen- und Wesergebirge machte.",
    figuren: "Der Teufel",
    bilder: [],
    audio: "",
    text: [],
    infos: []
  },
  {
    id: "dutten",
    name: "Die Dutten im Mindener Wald",
    ort: "Mindener Wald",
    lat: 52.3350, lng: 8.8350,
    kurz: "Von den Dutten im Mindener Wald.",
    figuren: "Die Dutten",
    bilder: [],
    audio: "",
    text: [],
    infos: []
  },
  {
    id: "min-und-din",
    name: "Min und Din",
    ort: "Minden",
    lat: 52.2889, lng: 8.9178,
    kurz: "Die Gründung Mindens und wie die Stadt zu ihrem Namen kam.",
    figuren: "Karl der Große, Wittekind",
    bilder: [],
    audio: "",
    text: [],
    infos: []
  },
  {
    id: "schatz-jakobsberg",
    name: "Der Schatz vom Jakobsberg",
    ort: "Jakobsberg, Porta Westfalica",
    lat: 52.2405, lng: 8.9330,
    kurz: "Vom Schatz, der im Jakobsberg liegen soll.",
    figuren: "",
    bilder: [],
    audio: "",
    text: [],
    infos: []
  },
  {
    id: "wittekind-im-berg",
    name: "Wittekind im Berg",
    ort: "Wittekindsberg, Porta Westfalica",
    lat: 52.2520, lng: 8.8990,
    kurz: "Wie Wittekind in den Berg und in den Stein ging.",
    figuren: "Wittekind",
    bilder: [],
    audio: "",
    text: [],
    infos: []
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

  if (seite !== "sage") document.title = "Sagen aus Minden";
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
      <strong>${esc(s.name)}</strong>
      <small>${esc(s.ort)}</small>
    </button>
  </li>`).join("");

$("liste").addEventListener("click", e => {
  const b = e.target.closest("button");
  if (b) zeigeSeite("sage-" + b.dataset.id);
});


/* ---------- Karte ---------- */
let karte = null;
let ersteAnzeige = true;
const punkte = {};   // Marker nach id

function karteBauen() {
  if (typeof L === "undefined") {          // Leaflet nicht geladen (kein Internet)
    $("kartenHinweis").hidden = false;
    return;
  }

  karte = L.map("map", { zoomControl: true, minZoom: 9, maxZoom: 18 });

  // Graue Karte (CARTO "Positron", Daten von OpenStreetMap)
  let kachelGeladen = false;
  L.tileLayer("https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png", {
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>-Mitwirkende &copy; <a href="https://carto.com/attributions">CARTO</a>',
    subdomains: "abcd",
    maxZoom: 19
  })
    .on("tileload", () => { kachelGeladen = true; $("kartenHinweis").hidden = true; })
    .on("tileerror", () => { if (!kachelGeladen) $("kartenHinweis").hidden = false; })
    .addTo(karte);

  SAGEN.forEach(s => {
    const icon = L.divIcon({
      className: "punkt-icon",
      html: `<span class="punkt" id="punkt-${s.id}"></span>`,
      iconSize: [22, 22],
      iconAnchor: [11, 11]
    });
    const m = L.marker([s.lat, s.lng], { icon, title: s.name, keyboard: true })
      .bindTooltip(s.name, { direction: "top", offset: [0, -12], className: "sagen-tip" })
      .on("click", () => zeigeSeite("sage-" + s.id))
      .addTo(karte);

    // Punkt auf der Karte ↔ Eintrag in der Liste
    const eintrag = document.querySelector(`#liste button[data-id="${s.id}"]`);
    m.on("mouseover", () => eintrag.classList.add("hover"));
    m.on("mouseout", () => eintrag.classList.remove("hover"));
    eintrag.addEventListener("mouseenter", () => { m.openTooltip(); punktMarkieren(s.id, true); });
    eintrag.addEventListener("mouseleave", () => { m.closeTooltip(); punktMarkieren(s.id, false); });
    eintrag.addEventListener("focus", () => m.openTooltip());
    eintrag.addEventListener("blur", () => m.closeTooltip());

    punkte[s.id] = m;
  });
}

function punktMarkieren(id, an) {
  const p = $("punkt-" + id);
  if (p) p.classList.toggle("hover", an);
}

function alleZeigen() {
  const grenzen = L.latLngBounds(SAGEN.map(s => [s.lat, s.lng]));
  karte.fitBounds(grenzen, { padding: [60, 60] });
}

function karteAnzeigen() {
  if (!karte) return;
  // Die Karte war evtl. versteckt: Größe neu berechnen
  setTimeout(() => {
    karte.invalidateSize();
    if (ersteAnzeige) { alleZeigen(); ersteAnzeige = false; }
  }, 30);
}

// Von der Sage aus: zurück zur Karte und hinzoomen
function aufKarteZeigen(s) {
  zeigeSeite("karte");
  if (!karte) return;
  setTimeout(() => {
    ersteAnzeige = false;
    karte.invalidateSize();
    karte.flyTo([s.lat, s.lng], 14, { duration: 1 });
    karte.once("moveend", () => punkte[s.id].openTooltip());
  }, 60);
}


/* ---------- Unterseite einer Sage füllen ---------- */
let aktuelle = 0;

function fuelleSage(s) {
  aktuelle = SAGEN.indexOf(s);
  document.title = s.name + " – Sagen aus Minden";

  $("sageName").textContent = s.name;
  $("sageOrt").textContent = s.ort;
  $("sagePos").textContent = `Sage ${aktuelle + 1} von ${SAGEN.length}`;

  // Bilder
  const g = $("galerie");
  g.classList.toggle("ein-bild", s.bilder.length === 1);
  if (s.bilder.length) {
    g.innerHTML = s.bilder.map((src, i) =>
      `<figure class="bild"><img src="${esc(src)}" alt="${esc(s.name)}, Bild ${i + 1}" loading="lazy"></figure>`).join("");
  } else {
    g.innerHTML = ["Hauptbild", "Bild 2", "Bild 3"].map(t =>
      `<figure class="bild"><span>${t}: ${esc(s.name)}</span></figure>`).join("");
  }

  // Hörspiel
  $("audio").innerHTML = s.audio
    ? `<audio controls preload="metadata" src="${esc(s.audio)}"></audio>`
    : `<div class="audio-leer">Das Hörspiel zu dieser Sage folgt.</div>`;

  // Text
  $("sageText").innerHTML = s.text.length
    ? s.text.map(p => `<p>${esc(p)}</p>`).join("")
    : `<p class="platzhalter">Hier kommt die Sage hin.</p>`;

  // Infos
  const infos = [["Ort", s.ort], ["Figuren", s.figuren || "folgt"], ...s.infos];
  $("infos").innerHTML = infos.map(([k, v]) =>
    `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join("");

  $("aufKarte").onclick = () => aufKarteZeigen(s);

  // Vorherige / nächste Sage
  const vor = SAGEN[(aktuelle - 1 + SAGEN.length) % SAGEN.length];
  const nach = SAGEN[(aktuelle + 1) % SAGEN.length];
  $("vorherige").textContent = "← " + vor.name;
  $("naechste").textContent = nach.name + " →";
  $("vorherige").onclick = () => zeigeSeite("sage-" + vor.id);
  $("naechste").onclick = () => zeigeSeite("sage-" + nach.id);
}

// Escape auf einer Sage = zurück zur Karte
document.addEventListener("keydown", e => {
  if (e.key === "Escape" && $("seite-sage").classList.contains("aktiv")) zurueck();
});


/* ---------- Start ---------- */
karteBauen();
seiteAnzeigen();
