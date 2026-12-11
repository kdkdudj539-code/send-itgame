/*
  Sagen unserer Stadt – Skript
  ----------------------------
  Neue Sage hinzufügen: einfach einen weiteren Eintrag in SAGEN unten anlegen.
  Bild einfügen: Datei in den Ordner "bilder" legen und bei "bild" den Dateinamen
  eintragen, z. B. bild: "bilder/teufelsstein.jpg". Ist "bild" leer, erscheint ein Platzhalter.
*/
{
  const SAGEN = [
    {
      id: "teufelsstein",
      titel: "Der Teufelsstein",
      ort: "Waldrand am Kreuzweg",
      bereich: "Wald",
      typ: "Teufelssage",
      zeit: "Bau der Kirche",
      bild: "",
      kurz: "Der Teufel wollte die neue Kirche zerschlagen. Ein Hahn kam ihm zuvor.",
      text: [
        "Als die Leute der Stadt ihre erste steinerne Kirche bauten, sah der Teufel das gar nicht gern. In einer Herbstnacht riss er auf dem Hügel einen gewaltigen Felsen aus dem Boden, um ihn noch vor Sonnenaufgang auf den frisch gemauerten Turm zu schleudern.",
        "Die Magd des Müllers hatte ihn bemerkt. Sie lief in den Hühnerstall und schlug mit der flachen Hand gegen die Wand, bis der Hahn aufwachte und laut krähte. Der Teufel glaubte, der Morgen sei schon da, und seine Kraft verließ ihn. Der Stein fiel ihm aus den Klauen und schlug am Waldrand in die Erde.",
        "Dort liegt er bis heute. Wer genau hinsieht, erkennt an der Oberseite fünf tiefe Rillen. Man sagt, es seien die Spuren seiner Krallen, und wer nachts an dem Stein vorbeigeht, solle sich nicht umdrehen."
      ],
      quelle: "Nach einer Erzählung aus der Stadtchronik"
    },
    {
      id: "glocke-im-teich",
      titel: "Die Glocke im Mühlenteich",
      ort: "Mühlenteich",
      bereich: "Wasser",
      typ: "Glockensage",
      zeit: "Dreißigjähriger Krieg",
      bild: "",
      kurz: "Im Krieg versenkt, läutet sie seitdem in jeder Heiligen Nacht unter Wasser.",
      text: [
        "Als im großen Krieg fremde Soldaten durch das Land zogen, nahmen sie den Städten die Glocken weg, um daraus Kanonen zu gießen. Die Leute wollten ihre Glocke nicht hergeben. In der Nacht holten sie sie vom Turm, luden sie auf einen Ochsenkarren und brachten sie zum Mühlenteich.",
        "Dort ließen sie die Glocke ins tiefe Wasser gleiten und schworen sich, sie nach dem Krieg wieder heraufzuholen. Doch keiner der Männer, die dabei gewesen waren, kam aus dem Krieg zurück, und niemand wusste mehr, an welcher Stelle sie lag.",
        "Seitdem, so heißt es, kann man in der Heiligen Nacht um Mitternacht am Ufer stehen und ganz leise ein Läuten aus der Tiefe hören. Wer es hört, dem soll im neuen Jahr kein Unglück geschehen."
      ],
      quelle: "Nach mündlicher Überlieferung"
    },
    {
      id: "weisse-frau",
      titel: "Die weiße Frau vom Burgberg",
      ort: "Burgruine",
      bereich: "Burg und Stadt",
      typ: "Erlösungssage",
      zeit: "Ende der Burgzeit",
      bild: "",
      kurz: "Eine Frau mit einem Schlüsselbund wartet auf der Ruine auf ihre Erlösung.",
      text: [
        "Auf dem Burgberg stehen nur noch ein paar Mauerreste. Früher aber lebte dort ein Ritter mit seiner Tochter, die den Schlüssel zur Schatzkammer verwahrte. Als die Burg belagert wurde, versteckte sie den Schatz so gut, dass ihn nach ihrem Tod niemand mehr fand.",
        "In hellen Vollmondnächten sieht man seitdem eine Frau in einem weißen Kleid zwischen den Mauern stehen. An ihrem Gürtel hängt ein schwerer Schlüsselbund, und manchmal hört man ihn klirren.",
        "Einmal soll ein junger Hirte sie angesprochen haben. Sie bat ihn, am nächsten Abend wiederzukommen und ihr ohne ein Wort den Schlüssel abzunehmen, dann sei sie erlöst und der Schatz gehöre ihm. Der Hirte kam, doch als sie vor ihm stand, rief er vor Schreck ihren Namen. Die Frau seufzte und verschwand. Seither wartet sie wieder."
      ],
      quelle: "Nach einem Heimatbuch"
    },
    {
      id: "schatz-unter-der-linde",
      titel: "Der Schatz unter der Linde",
      ort: "Linde am Marktplatz",
      bereich: "Burg und Stadt",
      typ: "Schatzsage",
      zeit: "Unbestimmt",
      bild: "",
      kurz: "Drei Männer graben nachts nach Gold. Ein einziges Wort lässt alles versinken.",
      text: [
        "Unter der alten Linde am Markt soll eine Truhe voller Gold liegen. Heben kann sie nur, wer in einer Neumondnacht gräbt und dabei kein einziges Wort spricht, ganz gleich, was geschieht.",
        "Drei Männer aus der Stadt wollten es wagen. Sie gruben schweigend, bis ihre Spaten auf Holz stießen. Da kam ein Wagen mit vier schwarzen Pferden über den Platz gerast, direkt auf sie zu. Einer der Männer schrie: „Pass auf!“",
        "Im selben Augenblick war der Wagen fort, und die Truhe sank mit einem dumpfen Grollen in die Tiefe. Das Loch füllte sich mit Wasser. Die Linde steht noch heute, und der Schatz liegt angeblich noch immer darunter."
      ],
      quelle: "Nach einem Gespräch mit einer Anwohnerin"
    },
    {
      id: "irrlicht-im-moor",
      titel: "Das Irrlicht im Moor",
      ort: "Moorwiesen hinter der Stadt",
      bereich: "Wasser",
      typ: "Irrlichtsage",
      zeit: "19. Jahrhundert",
      bild: "",
      kurz: "Ein Licht im Nebel zeigt Wanderern den Weg, aber nicht den richtigen.",
      text: [
        "Wer früher abends von den Nachbardörfern in die Stadt wollte, musste über die Moorwiesen. Bei Nebel sah man dort oft ein kleines, flackerndes Licht, als ob jemand mit einer Laterne vorausginge.",
        "Ein Händler, der vom Markt kam, folgte dem Licht, weil er glaubte, es sei ein anderer Heimkehrer. Das Licht führte ihn immer weiter vom Weg ab, bis er bis zu den Knien im Moor stand. Erst als die Kirchturmuhr zwölf schlug, erlosch es, und der Mann fand im Mondlicht mühsam zurück.",
        "Die Alten sagten, das Licht sei die Seele eines Landvermessers, der zu Lebzeiten Grenzsteine versetzt habe und nun keine Ruhe finde. Man solle ihm niemals folgen, sondern stehen bleiben und warten, bis es vorüberzieht."
      ],
      quelle: "Nach einer Sammlung von Heimatsagen"
    },
    {
      id: "riese-vom-huenenberg",
      titel: "Der Riese vom Hünenberg",
      ort: "Hünenberg",
      bereich: "Wald",
      typ: "Riesensage",
      zeit: "Vorzeit",
      bild: "",
      kurz: "Ein Riese leerte seine Stiefel aus, und aus dem Sand wurde ein Berg.",
      text: [
        "In der Zeit, bevor es die Stadt gab, lebten in der Gegend Riesen. Einer von ihnen wanderte eines Tages vom Meer her durch das flache Land und hatte dabei viel Sand in seine Stiefel bekommen.",
        "Als es ihn zu sehr drückte, setzte er sich hin, zog die Stiefel aus und schüttete sie aus. Aus dem einen Stiefel wurde der Hünenberg, aus dem anderen der kleine Hügel gegenüber. Die großen Steine, die dort im Wald liegen, sollen die Kiesel aus seinen Schuhen sein.",
        "Noch heute nennen manche die Senke zwischen den beiden Hügeln „die Ferse“, weil der Riese dort seinen Fuß aufgesetzt habe."
      ],
      quelle: "Nach der Stadtchronik"
    }
  ];

  const $ = (s, r = document) => r.querySelector(s);
  const esc = v => String(v).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);

  // Bild oder Platzhalter
  const slot = (s, cls = "") =>
    `<figure class="slot ${cls}" data-label="Bild: ${esc(s.titel)}">` +
    (s.bild ? `<img src="${esc(s.bild)}" alt="${esc(s.titel)}, ${esc(s.ort)}" loading="lazy">` : "") +
    `</figure>`;

  // ---------- Karten ----------
  const grid = $("#grid");
  grid.innerHTML = SAGEN.map((s, i) => `
    <button class="card" data-i="${i}" data-b="${esc(s.bereich)}" aria-label="${esc(s.titel)} lesen">
      ${slot(s)}
      <span class="card-kind">${esc(s.typ)} · ${esc(s.ort)}</span>
      <h3>${esc(s.titel)}</h3>
      <p>${esc(s.kurz)}</p>
      <span class="more">Weiterlesen <i>→</i></span>
    </button>`).join("");
  $("#factCount").textContent = SAGEN.length;

  // ---------- Filter ----------
  const count = $("#count");
  const setCount = n => { count.textContent = `${n} ${n === 1 ? "Sage" : "Sagen"}`; };
  setCount(SAGEN.length);
  $("#filter").addEventListener("click", e => {
    const b = e.target.closest(".chip");
    if (!b) return;
    const f = b.dataset.f;
    document.querySelectorAll(".chip").forEach(c => c.setAttribute("aria-pressed", c === b));
    let n = 0;
    grid.querySelectorAll(".card").forEach(c => {
      const hit = f === "alle" || c.dataset.b === f;
      c.classList.toggle("out", !hit);
      if (hit) n++;
    });
    setCount(n);
  });

  // ---------- Slide-over (gemeinsam für Menü und Leser) ----------
  const shade = $("#shade");
  let open = null, lastFocus = null;

  function show(sheet) {
    if (open && open !== sheet) hide(false);
    lastFocus = document.activeElement;
    open = sheet;
    shade.hidden = false;
    requestAnimationFrame(() => { shade.classList.add("on"); sheet.classList.add("on"); });
    sheet.setAttribute("aria-hidden", "false");
    document.body.classList.add("locked");
    setTimeout(() => $("[data-close]", sheet).focus({ preventScroll: true }), 60);
  }
  function hide(restore = true) {
    if (!open) return;
    open.classList.remove("on");
    open.setAttribute("aria-hidden", "true");
    if (open === reader && location.hash.startsWith("#sage-") && location.hash !== "#sage-oder-maerchen") {
      try { history.replaceState(null, "", location.pathname + location.search); } catch (_) {}
    }
    open = null;
    shade.classList.remove("on");
    setTimeout(() => { if (!open) shade.hidden = true; }, 350);
    document.body.classList.remove("locked");
    if (restore && lastFocus) lastFocus.focus({ preventScroll: true });
  }
  shade.addEventListener("click", () => hide());
  document.querySelectorAll("[data-close]").forEach(b => b.addEventListener("click", () => hide()));

  // Menü
  const menu = $("#menu"), menuBtn = $("#menuBtn");
  menuBtn.addEventListener("click", () => show(menu));
  menu.addEventListener("click", e => { if (e.target.closest("a")) hide(false); });

  // Leser
  const reader = $("#reader"), body = $("#rBody");
  let cur = 0;

  function fill(i, dir) {
    cur = (i + SAGEN.length) % SAGEN.length;
    const s = SAGEN[cur];
    $("#rPic").innerHTML = slot(s, "slot-wide");
    $("#rKind").textContent = s.typ;
    $("#rTitle").textContent = s.titel;
    $("#rMeta").innerHTML = [["Ort", s.ort], ["Bereich", s.bereich], ["Zeit", s.zeit]]
      .map(([k, v]) => `<div><dt>${k}</dt><dd>${esc(v)}</dd></div>`).join("");
    $("#rText").innerHTML = s.text.map(p => `<p>${esc(p)}</p>`).join("") +
      `<p class="src">Quelle: ${esc(s.quelle)}</p>`;
    $("#rPos").textContent = `Sage ${cur + 1} von ${SAGEN.length}`;
    $("#rPrev").innerHTML = `← <span>${esc(SAGEN[(cur - 1 + SAGEN.length) % SAGEN.length].titel)}</span><b>Vorherige</b>`;
    $("#rNext").innerHTML = `<span>${esc(SAGEN[(cur + 1) % SAGEN.length].titel)}</span><b>Nächste</b> →`;
    body.scrollTop = 0;
    if (dir) {
      body.style.setProperty("--dir", dir > 0 ? "32px" : "-32px");
      body.classList.remove("swap"); void body.offsetWidth; body.classList.add("swap");
    }
    try { history.replaceState(null, "", "#sage-" + s.id); } catch (_) {}
  }
  function read(i) { fill(i, 0); if (open !== reader) show(reader); }

  grid.addEventListener("click", e => {
    const c = e.target.closest(".card");
    if (c) read(+c.dataset.i);
  });
  $("#rPrev").addEventListener("click", () => fill(cur - 1, -1));
  $("#rNext").addEventListener("click", () => fill(cur + 1, 1));

  document.addEventListener("keydown", e => {
    if (!open) return;
    if (e.key === "Escape") hide();
    if (open === reader && e.key === "ArrowRight") fill(cur + 1, 1);
    if (open === reader && e.key === "ArrowLeft") fill(cur - 1, -1);
    if (e.key === "Tab") { // Fokus im Panel halten
      const f = [...open.querySelectorAll("button,a[href]")].filter(x => x.offsetParent);
      if (!f.length) return;
      if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); f[f.length - 1].focus(); }
      else if (!e.shiftKey && document.activeElement === f[f.length - 1]) { e.preventDefault(); f[0].focus(); }
    }
  });

  // Direktlink: …/#sage-teufelsstein öffnet diese Sage
  function fromHash() {
    const id = location.hash.replace("#sage-", "");
    const i = SAGEN.findIndex(s => s.id === id);
    if (i > -1) read(i);
  }
  window.addEventListener("hashchange", fromHash);
  fromHash();

  // ---------- Bäume im Titelbild ----------
  const trees = $("#trees");
  if (trees) {
    let seed = 7;
    const rnd = () => (seed = seed * 16807 % 2147483647) / 2147483647;
    const spots = [];
    for (let x = 20; x < 400; x += 22 + rnd() * 14) spots.push(x);
    for (let x = 720; x < 800; x += 24 + rnd() * 12) spots.push(x);
    for (let x = 900; x < 1190; x += 22 + rnd() * 14) spots.push(x);
    trees.innerHTML = spots.map(x => {
      const h = 34 + rnd() * 30, w = h * .42, base = 300 + Math.sin(x / 140) * 14;
      return `<path d="M${x.toFixed(1)} ${(base - h).toFixed(1)} L${(x + w).toFixed(1)} ${base.toFixed(1)} H${(x - w).toFixed(1)}Z"/>`;
    }).join("");
  }
}
