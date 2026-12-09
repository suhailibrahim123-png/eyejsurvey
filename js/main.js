/* ===== EASY SETTINGS ===== */
const WHATSAPP_NUMBER = "919567919466";          // country code + number, no + or spaces
const YOUTUBE_SHORT_IDS = [];                    // add YouTube Shorts video IDs, e.g. ["AbC123xyz_0", "..."]
const G = "assets/images/gallery/";              // gallery folder
const EXT = ".svg";                              // change to ".jpg" after you add your own photos

const wa = (t) => `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(t)}`;
const $ = (s, r = document) => r.querySelector(s);

const SERVICES = [
  ["Total Station Survey", "📐", "total-station-01", "Accurate land measurements, topographic data collection and construction site surveying."],
  ["Theodolite Survey", "🔭", "total-station-02", "Precision horizontal and vertical angle measurements for engineering and construction."],
  ["GPS & GNSS Survey", "🛰️", "gnss-01", "Advanced satellite-based positioning and geographical data collection."],
  ["Layout Marking", "📍", "construction-01", "Accurate building layout marking and construction site positioning."],
  ["Road Alignment Survey", "🛣️", "road-survey-01", "Professional road alignment and engineering survey support."],
  ["Plot Demarcation", "🗺️", "plot-demarcation-01", "Land boundary identification, plot measurements and demarcation."],
  ["Piling Point Setting", "🏗️", "piling-project-01", "Precision piling point marking and large-scale piling layout solutions."],
  ["AutoCAD Survey Drawings", "📝", "land-survey-01", "Professional digital survey drawings and DWG deliverables."],
  ["ArcGIS Mapping", "🌍", "gnss-02", "GIS-based geographical mapping and spatial data outputs."],
  ["Civil 3D Survey Data", "📊", "road-survey-02", "Professional engineering survey data and Civil 3D-compatible outputs."]
];
const WHY = [["🏅","15+ Years of Experience"],["📡","Advanced Surveying Equipment"],["🎯","Highly Accurate Measurements"],["👷","Professional Technical Team"],["⏱️","Timely Project Execution"],["💾","Reliable Digital Deliverables"],["📞","Professional Customer Support"],["🧭","South India Service Coverage"]];
const TECH = [["Total Station","Field measurement & layout"],["Digital Theodolite","Angle measurement"],["GNSS / GPS Receivers","Satellite positioning"],["Tripods & Accessories","Stable field setup"],["AutoCAD","DWG survey drawings"],["ArcGIS","GIS mapping"],["Autodesk Civil 3D","Engineering survey data"],["Field Survey Gear","Professional site equipment"]];
const GALLERY = [
  ["Total Station Survey","total-station-01"],["Total Station Survey","total-station-02"],
  ["GPS & GNSS Survey","gnss-01"],["GPS & GNSS Survey","gnss-02"],
  ["Land Survey","land-survey-01"],["Land Survey","land-survey-02"],
  ["Plot Demarcation","plot-demarcation-01"],["Plot Demarcation","plot-demarcation-02"],
  ["Road Survey","road-survey-01"],["Road Survey","road-survey-02"],
  ["Piling Point Setting","piling-project-01"],["Piling Point Setting","piling-project-02"],
  ["Construction Projects","construction-01"],["Construction Projects","construction-02"],
  ["Survey Equipment","equipment-01"],["Survey Equipment","equipment-02"],["Survey Equipment","equipment-03"],
  ["Team & Field Work","team-fieldwork-01"],["Team & Field Work","team-fieldwork-02"]
].map(([c, f]) => ({ c, src: G + f + EXT, alt: `${c} sample photo` }));

/* WhatsApp links */
document.querySelectorAll("[data-wa]").forEach(a => { a.href = wa("Hello EYE J Digital Land Survey, I would like a survey enquiry."); a.target = "_blank"; a.rel = "noopener"; });

/* Services */
$("#serviceGrid").innerHTML = SERVICES.map(([t, i, img, d]) => `
  <article class="card reveal"><img src="${G + img + EXT}" alt="${t}" loading="lazy">
  <div><h3>${i} ${t}</h3><p>${d}</p><div class="row">
  <a href="#contact" data-svc="${t}">Learn More</a>
  <a class="btn wa" target="_blank" rel="noopener" href="${wa("Hello, I need " + t + ".")}">WhatsApp Enquiry</a></div></div></article>`).join("");
document.querySelectorAll("[data-svc]").forEach(a => a.addEventListener("click", () => { $("select[name=svc]").value = a.dataset.svc; }));
$("#whyGrid").innerHTML = WHY.map(([i, t]) => `<div class="feat reveal"><i>${i}</i><h3>${t}</h3></div>`).join("");
$("#techGrid").innerHTML = TECH.map(([t, d]) => `<div class="feat reveal"><h3>${t}</h3><p>${d}</p></div>`).join("");
$("select[name=svc]").innerHTML = '<option value="">Select a service</option>' + SERVICES.map(s => `<option>${s[0]}</option>`).join("");

/* Gallery + lightbox */
const cats = ["All", ...new Set(GALLERY.map(g => g.c))];
$("#filters").innerHTML = cats.map((c, i) => `<button class="${i ? "" : "on"}" data-c="${c}">${c}</button>`).join("");
let shown = GALLERY, idx = 0;
function renderGallery(c) {
  shown = c === "All" ? GALLERY : GALLERY.filter(g => g.c === c);
  $("#masonry").innerHTML = shown.map((g, i) => `<button data-i="${i}" aria-label="Open ${g.alt}"><img src="${g.src}" alt="${g.alt}" loading="lazy"></button>`).join("");
}
renderGallery("All");
$("#filters").addEventListener("click", e => {
  const b = e.target.closest("button"); if (!b) return;
  document.querySelectorAll("#filters button").forEach(x => x.classList.toggle("on", x === b));
  renderGallery(b.dataset.c);
});
const lb = $("#lb"), lbImg = $("img", lb);
const show = i => { idx = (i + shown.length) % shown.length; lbImg.src = shown[idx].src; lbImg.alt = shown[idx].alt; };
$("#masonry").addEventListener("click", e => { const b = e.target.closest("button"); if (!b) return; show(+b.dataset.i); lb.hidden = false; });
$(".p", lb).onclick = () => show(idx - 1); $(".n", lb).onclick = () => show(idx + 1); $(".x", lb).onclick = () => lb.hidden = true;
lb.addEventListener("click", e => { if (e.target === lb) lb.hidden = true; });
document.addEventListener("keydown", e => { if (lb.hidden) return; if (e.key === "Escape") lb.hidden = true; if (e.key === "ArrowLeft") show(idx - 1); if (e.key === "ArrowRight") show(idx + 1); });

/* YouTube shorts */
$("#shorts").innerHTML = YOUTUBE_SHORT_IDS.length
  ? YOUTUBE_SHORT_IDS.map(id => `<iframe loading="lazy" src="https://www.youtube.com/embed/${id}" title="EYE J Survey short" allowfullscreen></iframe>`).join("")
  : `<div class="ytcard"><h3>▶ EYE J Survey on YouTube</h3><p>Watch our survey shorts and field work videos on our channel.</p></div>`;

/* Menu */
const nav = $("#nav"), burger = $(".burger");
burger.onclick = () => burger.setAttribute("aria-expanded", nav.classList.toggle("open"));
nav.addEventListener("click", e => { if (e.target.tagName === "A") { nav.classList.remove("open"); burger.setAttribute("aria-expanded", "false"); } });

/* Back to top */
const top = $(".totop");
top.onclick = () => scrollTo({ top: 0, behavior: "smooth" });
addEventListener("scroll", () => top.classList.toggle("show", scrollY > 600), { passive: true });

/* Reveal + counters */
const count = el => {
  const end = +el.dataset.count, dec = +(el.dataset.dec || 0), sfx = el.dataset.suffix || "", t0 = performance.now();
  const step = t => { const p = Math.min((t - t0) / 1600, 1); el.textContent = (end * p).toLocaleString("en-IN", { minimumFractionDigits: dec, maximumFractionDigits: dec }) + (p === 1 ? sfx : ""); if (p < 1) requestAnimationFrame(step); };
  requestAnimationFrame(step);
};
const io = new IntersectionObserver(es => es.forEach(e => {
  if (!e.isIntersecting) return;
  e.target.classList.add("in");
  e.target.querySelectorAll("[data-count]").forEach(count);
  io.unobserve(e.target);
}), { threshold: .15 });
document.querySelectorAll(".reveal,.stats").forEach(el => io.observe(el));

/* Enquiry form -> WhatsApp */
$("#enq").addEventListener("submit", e => {
  e.preventDefault();
  const f = new FormData(e.target), v = k => (f.get(k) || "").trim(), err = $("#err");
  if (v("name").length < 2) return err.textContent = "Please enter your full name.";
  if (!/^[+\d][\d\s-]{7,14}$/.test(v("phone"))) return err.textContent = "Please enter a valid phone number.";
  if (!v("loc")) return err.textContent = "Please enter the project location.";
  if (!v("svc")) return err.textContent = "Please choose a survey service.";
  err.textContent = "";
  window.open(wa(`Survey Enquiry\nName: ${v("name")}\nPhone: ${v("phone")}\nLocation: ${v("loc")}\nService: ${v("svc")}\nDetails: ${v("desc") || "-"}`), "_blank", "noopener");
});
