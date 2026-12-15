/*
  Sagen aus Minden – Skript
  ----------------------------
  Neue Sage hinzufügen: einfach einen weiteren Eintrag in SAGEN unten anlegen.
  Bild einfügen: Datei in den Ordner "bilder" legen und bei "bild" den Dateinamen
  eintragen, z. B. bild: "bilder/teufelsstein.jpg". Ist "bild" leer, erscheint ein Platzhalter.
*/
{
  // Felder leer lassen = auf der Seite steht „folgt“.
  // bereich: z. B. "Weser" oder "Dom" – sobald es zwei verschiedene gibt, erscheint der Filter.
  const SAGEN = [
    {
      id: "1",
      titel: "Sage 1",
      ort: "",
      bereich: "",
      typ: "",
      zeit: "",
      bild: "",
      kurz: "",
      text: [],
      quelle: ""
    },
    {
      id: "2",
      titel: "Sage 2",
      ort: "",
      bereich: "",
      typ: "",
      zeit: "",
      bild: "",
      kurz: "",
      text: [],
      quelle: ""
    },
    {
      id: "3",
      titel: "Sage 3",
      ort: "",
      bereich: "",
      typ: "",
      zeit: "",
      bild: "",
      kurz: "",
      text: [],
      quelle: ""
    },
    {
      id: "4",
      titel: "Sage 4",
      ort: "",
      bereich: "",
      typ: "",
      zeit: "",
      bild: "",
      kurz: "",
      text: [],
      quelle: ""
    },
    {
      id: "5",
      titel: "Sage 5",
      ort: "",
      bereich: "",
      typ: "",
      zeit: "",
      bild: "",
      kurz: "",
      text: [],
      quelle: ""
    },
    {
      id: "6",
      titel: "Sage 6",
      ort: "",
      bereich: "",
      typ: "",
      zeit: "",
      bild: "",
      kurz: "",
      text: [],
      quelle: ""
    }
  ];

  const $ = (s, r = document) => r.querySelector(s);
  const or = v => (v && String(v).trim()) || "folgt";
  const esc = v => String(v).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);

  // Bild oder Platzhalter
  const slot = (s, cls = "") =>
    `<figure class="slot ${cls}" data-label="Bild: ${esc(s.titel)}">` +
    (s.bild ? `<img src="${esc(s.bild)}" alt="${esc(s.titel)}" loading="lazy">` : "") +
    `</figure>`;

  // ---------- Karten ----------
  const grid = $("#grid");
  grid.innerHTML = SAGEN.map((s, i) => `
    <button class="card" data-i="${i}" data-b="${esc(s.bereich)}" aria-label="${esc(s.titel)} lesen">
      ${slot(s)}
      <span class="card-kind">${s.typ || s.ort ? esc([s.typ, s.ort].filter(Boolean).join(" · ")) : "Minden"}</span>
      <h3>${esc(s.titel)}</h3>
      <p>${esc(s.kurz || "Text folgt.")}</p>
      <span class="more">Weiterlesen <i>→</i></span>
    </button>`).join("");
  $("#factCount").textContent = SAGEN.length;

  // ---------- Filter (nur sichtbar, wenn es mindestens zwei Bereiche gibt) ----------
  const count = $("#count"), filter = $("#filter");
  const setCount = n => { count.textContent = `${n} ${n === 1 ? "Sage" : "Sagen"}`; };
  setCount(SAGEN.length);
  const bereiche = [...new Set(SAGEN.map(s => s.bereich).filter(Boolean))];
  if (bereiche.length > 1) {
    filter.innerHTML = ["alle", ...bereiche].map((b, i) =>
      `<button class="chip" data-f="${esc(b)}" aria-pressed="${i === 0}">${b === "alle" ? "Alle" : esc(b)}</button>`).join("");
  } else filter.remove();
  filter.addEventListener("click", e => {
    const b = e.target.closest(".chip");
    if (!b) return;
    const f = b.dataset.f;
    filter.querySelectorAll(".chip").forEach(c => c.setAttribute("aria-pressed", c === b));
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
    $("#rKind").textContent = s.typ || "Sage aus Minden";
    $("#rTitle").textContent = s.titel;
    $("#rMeta").innerHTML = [["Ort", s.ort], ["Bereich", s.bereich], ["Zeit", s.zeit]]
      .map(([k, v]) => `<div><dt>${k}</dt><dd>${esc(or(v))}</dd></div>`).join("");
    $("#rText").innerHTML = (s.text.length ? s.text.map(p => `<p>${esc(p)}</p>`).join("") : `<p class="mute">Hier kommt die Nacherzählung der Sage hin.</p>`) +
      `<p class="src">Quelle: ${esc(or(s.quelle))}</p>`;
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
