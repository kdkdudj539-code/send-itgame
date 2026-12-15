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

/* ---------- Google Maps ----------
  Hier euren API-Schlüssel eintragen (Anleitung in der README).
  Bleibt das leer, zeigt die Seite stattdessen eine freie OpenStreetMap-Karte.
*/
const GOOGLE_MAPS_KEY = "";

const SAGEN = [
  {
    id: "wittekindsquelle",
    name: "Die Wittekindsquelle",
    ort: "Bergkirchen, Bad Oeynhausen",
    lat: 52.2560, lng: 8.7600,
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
    ort: "Porta Westfalica, Weserdurchbruch",
    lat: 52.2440, lng: 8.9196,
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
    ort: "Mindener Wald, Hille",
    lat: 52.3650, lng: 8.8350,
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
    ort: "Minden, am Dom",
    lat: 52.2886, lng: 8.9177,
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
    lat: 52.2418, lng: 8.9361,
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
    ort: "Wittekindsberg (Wittekindsburg), Porta Westfalica",
    lat: 52.2478, lng: 8.8839,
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
    el.innerHTML = `<span class="g-name">${esc(s.name)}</span><span class="punkt" id="punkt-${s.id}"></span>`;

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
      html: `<span class="punkt" id="punkt-${s.id}"></span>`,
      iconSize: [22, 22],
      iconAnchor: [11, 11]
    });
    const m = L.marker([s.lat, s.lng], { icon, title: s.name, keyboard: true })
      .bindTooltip(s.name, { direction: "top", offset: [0, -12], className: "sagen-tip" })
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
    gMap.fitBounds(g, 60);
  } else if (karte === "osm") {
    lMap.fitBounds(L.latLngBounds(SAGEN.map(s => [s.lat, s.lng])), { padding: [60, 60] });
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
