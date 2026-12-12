/* Alonso BarBeer Shop — lógica del sitio. Lee todo desde window.SITE_CONFIG (config.js). */
{
const C = window.SITE_CONFIG;
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = v => String(v ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
const finePointer = matchMedia("(hover: hover) and (pointer: fine)").matches;
const money = n => C.currency + (Number.isInteger(n) ? n : n.toFixed(2));
const arrow = '<svg><use href="#i-arrow"/></svg>';

/* ---------- Enlaces y datos de contacto ---------- */
const waNumber = String(C.whatsapp.number).replace(/\D/g, "");
const waLink = text => `https://wa.me/${waNumber}?text=${encodeURIComponent(text)}`;
const plainWa = waLink(`Hola, quisiera información sobre ${C.business.name}.`);
const L = C.location;
const dirUrl = `https://www.google.com/maps/dir/?api=1&destination=${L.lat},${L.lng}`;

const cfgText = {
  address: L.address + ", " + L.city.split(",")[0],
  addressFull: `${L.address}, ${L.city}`,
  hoursNote: C.hours.confirmed ? "" : C.hours.note,
  waDisplay: C.whatsapp.display,
  igHandle: "@" + C.instagram.handle
};
$$("[data-cfg]").forEach(el => { el.textContent = cfgText[el.dataset.cfg] ?? ""; if (!el.textContent) el.hidden = true; });
$$("[data-wa-plain]").forEach(a => a.href = plainWa);
$$("[data-ig]").forEach(a => a.href = C.instagram.url);
$$("[data-maps]").forEach(a => a.href = L.mapsUrl);
$$("[data-social]").forEach(a => { const s = C.social.find(x => x.name === a.dataset.social); if (s) a.href = s.url; else a.remove(); });
$("#dirBtn").href = dirUrl;
$("#year").textContent = new Date().getFullYear();
$("#waTag").textContent = C.whatsapp.verified ? "Verificado" : "Información pendiente de validar";
if (C.whatsapp.verified) $("#waTag").remove();
$("#hoursTag").textContent = C.hours.confirmed ? "Horario confirmado por el negocio." : "Horario por confirmar. Las horas del formulario usan el horario publicado en su web como referencia.";

const dayNames = ["domingo", "lunes", "martes", "miércoles", "jueves", "viernes", "sábado"];
const today = new Date().getDay();
$("#hoursList").innerHTML = C.hours.display.map(([d, h]) => {
  const isToday = (d.startsWith("Lunes") && today >= 1 && today <= 5) || d.toLowerCase() === dayNames[today];
  return `<li class="${isToday ? "today" : ""}"><span>${esc(d)}</span><span>${esc(h)}</span></li>`;
}).join("");

/* ---------- Marquee ---------- */
const mqItems = C.marquee.map(t => `<span>${esc(t)}</span>`).join("");
$("#mq").innerHTML = mqItems + mqItems + mqItems + mqItems;

/* ---------- Servicios ---------- */
const cats = ["Todos", ...new Set(C.services.map(s => s.cat))];
$("#filters").innerHTML = cats.map((c, i) => `<button role="tab" type="button" aria-selected="${i === 0}" data-cat="${esc(c)}">${esc(c)}</button>`).join("");
$("#svcGrid").innerHTML = C.services.map(s => `
  <article class="svc reveal-up${s.featured ? " featured" : ""}" data-cat="${esc(s.cat)}">
    ${s.featured ? '<span class="ribbon">Más completo</span>' : ""}
    <div class="svc-top">
      <div><p class="svc-cat">${esc(s.cat)}</p><h3>${esc(s.name)}</h3></div>
      ${s.price != null ? `<p class="price">${money(s.price)}<small>IVA incl.</small></p>` : `<p class="price tbd">Precio por confirmar</p>`}
    </div>
    <p>${esc(s.desc)}</p>
    ${s.includes ? `<p class="inc">${esc(s.includes)}</p>` : ""}
    ${s.flag ? `<span class="tag tag-warn">${esc(s.flag)}</span>` : ""}
    <button class="svc-btn" type="button" data-service="${esc(s.id)}"><i>${arrow}</i>Solicitar este servicio</button>
  </article>`).join("");

$("#filters").addEventListener("click", e => {
  const b = e.target.closest("button"); if (!b) return;
  $$("#filters button").forEach(x => x.setAttribute("aria-selected", x === b));
  const cat = b.dataset.cat;
  $$(".svc").forEach(card => card.classList.toggle("hide", cat !== "Todos" && card.dataset.cat !== cat));
});

/* ---------- Galería + lightbox ---------- */
const G = C.gallery;
$("#galGrid").innerHTML = G.map((g, i) => `
  <button class="gal-item ${esc(g.size)}" type="button" data-i="${i}" aria-label="Ampliar: ${esc(g.alt)}">
    <img loading="lazy" decoding="async" src="${esc(g.src)}" alt="${esc(g.alt)}">
    ${g.label ? `<span class="lbl">${esc(g.label)}</span>` : ""}
  </button>`).join("");

const lb = $("#lb"), lbImg = $("#lbImg");
let lbIndex = 0, lbReturn = null;
const lbShow = i => {
  lbIndex = (i + G.length) % G.length;
  const g = G[lbIndex];
  lbImg.style.animation = "none"; void lbImg.offsetWidth; lbImg.style.animation = "";
  lbImg.src = g.src; lbImg.alt = g.alt;
  $("#lbCap").textContent = g.alt + (g.label ? " · " + g.label : "");
  $("#lbCount").textContent = `${lbIndex + 1} / ${G.length}`;
};
const lbOpen = i => { lbReturn = document.activeElement; lb.hidden = false; document.body.style.overflow = "hidden"; lbShow(i); $("#lbClose").focus(); };
const lbClose = () => { lb.hidden = true; document.body.style.overflow = ""; lbReturn?.focus(); };
$("#galGrid").addEventListener("click", e => { const b = e.target.closest(".gal-item"); if (b) lbOpen(+b.dataset.i); });
$("#lbClose").addEventListener("click", lbClose);
$("#lbPrev").addEventListener("click", () => lbShow(lbIndex - 1));
$("#lbNext").addEventListener("click", () => lbShow(lbIndex + 1));
lb.addEventListener("click", e => { if (e.target === lb) lbClose(); });
let tx = null;
lb.addEventListener("touchstart", e => { tx = e.touches[0].clientX; }, { passive: true });
lb.addEventListener("touchend", e => {
  if (tx == null) return; const dx = e.changedTouches[0].clientX - tx; tx = null;
  if (Math.abs(dx) > 45) lbShow(lbIndex + (dx < 0 ? 1 : -1));
});

/* ---------- Equipo ---------- */
const T = C.team;
$("#teamWrap").innerHTML = T.length ? `<div class="team-grid">${T.map((b, i) => `
  <article class="barber reveal-up">
    ${b.photo ? `<img loading="lazy" src="${esc(b.photo)}" alt="${esc(b.name)}">` : ""}
    <div><h3>${esc(b.name)}</h3><p class="svc-cat">${esc(b.role || "")}</p>
    ${b.bio ? `<p>${esc(b.bio)}</p>` : ""}${b.style ? `<p class="inc">${esc(b.style)}</p>` : ""}
    <button class="svc-btn" type="button" data-barber="${i}"><i>${arrow}</i>Pedir cita con ${esc(b.name.split(" ")[0])}</button></div>
  </article>`).join("")}</div>` : `
  <div class="team-empty reveal-up">
    <figure><img loading="lazy" src="${esc(C.media.teamPhoto)}" alt="Equipo de barberos de Alonso BarBeer Shop"></figure>
    <div class="te-copy">
      <h3>Un equipo, un mismo oficio.</h3>
      <p>Pronto vas a poder conocer a cada barbero por su nombre, su especialidad y su estilo, para elegir con quién sentarte.</p>
      <p>Mientras tanto, reserva y la barbería te asigna al barbero disponible. Si ya tienes uno de confianza, escríbelo en comentarios.</p>
      <a class="btn btn-gold btn-sm magnetic" href="#reservas" style="align-self:flex-start">Reservar sin preferencia</a>
    </div>
  </div>`;

/* ---------- Reseñas ---------- */
const R = C.reviews;
$("#gRating").textContent = R.googleRating.toFixed(1).replace(".", ",");
$("#gCount").textContent = R.googleCount;
$("#gNote").textContent = R.googleNote;
const star = '<svg><use href="#i-star"/></svg>';
$("#gStars").innerHTML = star.repeat(5);
const gCards = R.google.map(r => `
  <article class="rev reveal-up"><div class="stars" aria-label="${r.stars} de 5 estrellas">${star.repeat(r.stars)}</div>
  <blockquote>${esc(r.text)}</blockquote><footer><b>${esc(r.name)}</b>Reseña de Google</footer></article>`);
const sCards = R.site.map(r => `
  <article class="rev reveal-up"><blockquote>${esc(r.text)}</blockquote><footer><b>${esc(r.name)}</b>${esc(r.city)} · publicado en alonsobs.com</footer></article>`);
const slot = R.google.length ? "" : `<article class="rev rev-slot reveal-up"><p class="svc-cat">Reseñas de Google</p><p>Este espacio está listo para mostrar reseñas reales de Google, con nombre y estrellas, en cuanto se copien desde la ficha del negocio.</p><a class="btn btn-ghost btn-sm" href="${esc(L.mapsUrl)}" target="_blank" rel="noopener">Ver en Google ${arrow}</a></article>`;
$("#revGrid").innerHTML = gCards.join("") + sCards.join("") + slot;

/* ---------- Reservas por WhatsApp ---------- */
const form = $("#bookForm");
const fName = $("#f-name"), fSvc = $("#f-service"), fBarber = $("#f-barber"), fDate = $("#f-date"), fTime = $("#f-time"), fNotes = $("#f-notes");
const waBtn = $("#waBtn");

fSvc.innerHTML = `<option value="">Elige un servicio</option>` + C.services.map(s =>
  `<option value="${esc(s.id)}">${esc(s.name)} · ${s.price != null ? money(s.price) : "Precio por confirmar"}</option>`).join("");
fBarber.innerHTML = `<option value="">Sin preferencia</option>` + T.map((b, i) => `<option value="${i}">${esc(b.name)}</option>`).join("");
if (!T.length) { fBarber.disabled = true; fBarber.closest(".field").querySelector("label small").textContent = "(perfiles pendientes, se asigna en la barbería)"; }

const pad = n => String(n).padStart(2, "0");
const localISO = d => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
const parseISO = s => { const [y, m, d] = s.split("-").map(Number); return new Date(y, m - 1, d); };
const toMin = t => { const [h, m] = t.split(":").map(Number); return h * 60 + m; };
const fromMin = m => `${pad(Math.floor(m / 60))}:${pad(m % 60)}`;
const maxDate = new Date(); maxDate.setDate(maxDate.getDate() + 60);
fDate.min = localISO(new Date());
fDate.max = localISO(maxDate);

function slotsFor(dateStr) {
  const d = parseISO(dateStr);
  const h = C.hours.schedule[d.getDay()];
  if (!h) return [];
  const open = toMin(h[0]), last = toMin(h[1]) - C.hours.lastSlotBeforeClose;
  const now = new Date();
  const isToday = localISO(now) === dateStr;
  const earliest = now.getHours() * 60 + now.getMinutes() + C.hours.minLeadMinutes;
  const out = [];
  for (let m = open; m <= last; m += C.hours.slotMinutes) if (!isToday || m >= earliest) out.push(fromMin(m));
  return out;
}
function fillTimes() {
  const prev = fTime.value;
  if (!fDate.value) { fTime.innerHTML = `<option value="">Elige una fecha</option>`; fTime.disabled = true; return; }
  const s = slotsFor(fDate.value);
  fTime.disabled = !s.length;
  fTime.innerHTML = s.length
    ? `<option value="">Elige una hora</option>` + s.map(t => `<option${t === prev ? " selected" : ""}>${t}</option>`).join("")
    : `<option value="">Sin horas disponibles este día</option>`;
}

const prettyDate = s => { const d = parseISO(s); return d.toLocaleDateString("es-EC", { weekday: "long", day: "numeric", month: "long", year: "numeric" }); };

function check(field, show) {
  let msg = "";
  const v = field.value.trim();
  if (field === fName) { if (!v) msg = "Escribe tu nombre."; else if (v.length < 2) msg = "El nombre es muy corto."; }
  if (field === fSvc && !v) msg = "Elige el servicio que quieres.";
  if (field === fDate) {
    if (!v) msg = "Elige una fecha.";
    else if (v < fDate.min) msg = "Esa fecha ya pasó. Elige hoy o un día próximo.";
    else if (v > fDate.max) msg = "Puedes solicitar citas hasta 60 días adelante.";
    else if (!slotsFor(v).length) msg = "Ese día ya no quedan horas dentro del horario. Prueba con otra fecha.";
  }
  if (field === fTime) {
    if (!v) msg = fDate.value ? "Elige una hora." : "Primero elige una fecha.";
    else if (fDate.value && !slotsFor(fDate.value).includes(v)) msg = "Esa hora ya pasó. Elige otra.";
  }
  if (show) {
    const box = field.closest(".field");
    box.classList.toggle("invalid", !!msg);
    box.classList.toggle("valid", !msg);
    const err = $("#e-" + field.id.slice(2)); if (err) err.textContent = msg;
    field.setAttribute("aria-invalid", !!msg);
  }
  return !msg;
}
const required = [fName, fSvc, fDate, fTime];

function buildMessage() {
  const svc = C.services.find(s => s.id === fSvc.value);
  const barber = fBarber.value !== "" ? T[+fBarber.value]?.name : "Sin preferencia";
  return [
    `Hola, quisiera solicitar una cita en ${C.business.name}.`,
    `Nombre: ${fName.value.trim()}`,
    `Servicio: ${svc ? svc.name + (svc.price != null ? ` (${money(svc.price)})` : "") : ""}`,
    `Barbero: ${barber}`,
    `Fecha: ${fDate.value ? prettyDate(fDate.value) : ""}`,
    `Hora: ${fTime.value}`,
    `Comentarios: ${fNotes.value.trim() || "Ninguno"}`,
    `¿Me pueden confirmar disponibilidad?`
  ].join("\n");
}
// El href del botón siempre contiene una URL real de WhatsApp: con el formulario
// completo lleva el mensaje armado; si no, lleva el saludo general.
function syncHref() {
  const ok = required.every(f => check(f, false));
  waBtn.href = ok ? waLink(buildMessage()) : plainWa;
  waBtn.dataset.ready = ok;
  return ok;
}

fDate.addEventListener("change", () => { fillTimes(); check(fDate, true); if (fTime.value) check(fTime, true); syncHref(); });
required.forEach(f => {
  f.addEventListener("blur", () => { if (f.value || f.closest(".field").classList.contains("invalid")) check(f, true); });
  f.addEventListener(f.tagName === "SELECT" ? "change" : "input", () => { if (f.closest(".field").classList.contains("invalid") || f.tagName === "SELECT") check(f, true); syncHref(); });
});
[fBarber, fNotes].forEach(f => f.addEventListener("input", syncHref));
fBarber.addEventListener("change", syncHref);
form.addEventListener("submit", e => { e.preventDefault(); waBtn.click(); });

waBtn.addEventListener("click", e => {
  fillTimes();
  const results = required.map(f => check(f, true));
  if (results.includes(false)) {
    e.preventDefault();
    required[results.indexOf(false)].focus();
    toast("Revisa los campos marcados para preparar tu solicitud.");
    return;
  }
  // Navegación normal del enlace <a> hacia la URL real de wa.me (sin window.open).
  const url = waLink(buildMessage());
  waBtn.href = url;
  const direct = $("#waDirect"); direct.href = url; direct.textContent = "Abrir el enlace directo de WhatsApp";
  $("#waFallback").hidden = false;
  toast("Abriendo WhatsApp. Revisa el mensaje y pulsa Enviar.");
});

function selectService(id) {
  fSvc.value = id;
  const box = fSvc.closest(".field");
  check(fSvc, true); syncHref();
  box.classList.remove("picked"); void box.offsetWidth; box.classList.add("picked");
  let note = box.querySelector(".picked-note");
  if (!note) { note = document.createElement("p"); note.className = "picked-note"; box.appendChild(note); }
  const s = C.services.find(x => x.id === id);
  note.textContent = `✓ ${s.name} seleccionado`;
  form.classList.remove("flash"); void form.offsetWidth; form.classList.add("flash");
  $("#reservas").scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
  setTimeout(() => (fName.value ? fDate : fName).focus({ preventScroll: true }), reduce ? 0 : 900);
  toast(`${s.name} quedó seleccionado en tu reserva.`);
}
document.addEventListener("click", e => {
  const b = e.target.closest("[data-service]"); if (b) selectService(b.dataset.service);
  const t = e.target.closest("[data-barber]");
  if (t) { fBarber.value = t.dataset.barber; syncHref(); $("#reservas").scrollIntoView({ behavior: "smooth" }); }
});
syncHref();

let toastT;
function toast(msg) { const t = $("#toast"); t.textContent = msg; t.classList.add("show"); clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove("show"), 3200); }

/* ---------- Mapa (carga solo bajo demanda) ---------- */
const framed = window.self !== window.top;
if (L.embedMap && !framed) {
  const btn = $("#mapLoad"); btn.hidden = false;
  btn.addEventListener("click", () => {
    const f = document.createElement("iframe");
    f.src = `https://www.google.com/maps?q=${L.lat},${L.lng}&z=16&output=embed`;
    f.title = "Mapa de ubicación de " + C.business.name; f.loading = "lazy"; f.referrerPolicy = "no-referrer-when-downgrade";
    $("#mapCard").prepend(f); $(".map-art").remove(); btn.remove();
  });
}

/* ---------- Header, menú y navegación ---------- */
const hdr = $("#hdr"), burger = $("#burger"), menu = $("#menu");
const setMenu = open => {
  document.body.classList.toggle("menu-open", open);
  burger.setAttribute("aria-expanded", open);
  burger.setAttribute("aria-label", open ? "Cerrar menú" : "Abrir menú");
  menu.setAttribute("aria-hidden", !open);
  if (open) $(".menu-nav a").focus({ preventScroll: true });
};
burger.addEventListener("click", () => setMenu(!document.body.classList.contains("menu-open")));
$$(".menu a").forEach(a => a.addEventListener("click", () => setMenu(false)));

document.addEventListener("keydown", e => {
  if (!lb.hidden) {
    if (e.key === "Escape") lbClose();
    if (e.key === "ArrowRight") lbShow(lbIndex + 1);
    if (e.key === "ArrowLeft") lbShow(lbIndex - 1);
    if (e.key === "Tab") { const f = $$("button", lb); const i = f.indexOf(document.activeElement); if (e.shiftKey && i <= 0) { e.preventDefault(); f.at(-1).focus(); } else if (!e.shiftKey && i === f.length - 1) { e.preventDefault(); f[0].focus(); } }
  } else if (e.key === "Escape" && document.body.classList.contains("menu-open")) { setMenu(false); burger.focus(); }
});

const navLinks = $$(".nav a");
const secObs = new IntersectionObserver(entries => entries.forEach(en => {
  if (en.isIntersecting) navLinks.forEach(a => a.classList.toggle("active", a.getAttribute("href") === "#" + en.target.id));
}), { rootMargin: "-45% 0px -50% 0px" });
["historia", "servicios", "galeria", "equipo", "ubicacion", "reservas", "resenas"].forEach(id => { const s = document.getElementById(id); if (s) secObs.observe(s); });

/* ---------- Animaciones de entrada ---------- */
$$(".split").forEach(el => {
  let i = 0;
  el.innerHTML = el.textContent.trim().split(/\s+/).map(w => `<span class="w"><span style="--i:${i++}">${esc(w)}</span></span>`).join(" ");
});
const revObs = new IntersectionObserver(entries => entries.forEach(en => {
  if (en.isIntersecting) { en.target.classList.add("in"); revObs.unobserve(en.target); }
}), { rootMargin: "0px 0px -8% 0px", threshold: .08 });
$$(".reveal-up:not(.hero .reveal-up), .split, .gal-item").forEach((el, i) => {
  if (el.classList.contains("gal-item")) el.style.transitionDelay = (i % 4) * 70 + "ms";
  if (el.classList.contains("svc")) el.style.transitionDelay = (i % 3) * 70 + "ms";
  revObs.observe(el);
});
requestAnimationFrame(() => setTimeout(() => document.body.classList.add("loaded"), 80));

/* ---------- Cursor: luz, brillo en tarjetas, botones magnéticos ---------- */
if (finePointer && !reduce) {
  document.body.classList.add("has-pointer");
  const root = document.documentElement;
  addEventListener("pointermove", e => {
    root.style.setProperty("--mx", e.clientX + "px");
    root.style.setProperty("--my", e.clientY + "px");
    const card = e.target.closest?.(".svc");
    if (card) { const r = card.getBoundingClientRect(); card.style.setProperty("--gx", e.clientX - r.left + "px"); card.style.setProperty("--gy", e.clientY - r.top + "px"); }
    const btn = e.target.closest?.(".btn");
    if (btn) { const r = btn.getBoundingClientRect(); btn.style.setProperty("--hx", e.clientX - r.left + "px"); btn.style.setProperty("--hy", e.clientY - r.top + "px"); }
  }, { passive: true });
  $$(".magnetic").forEach(b => {
    b.addEventListener("pointermove", e => { const r = b.getBoundingClientRect(); b.style.setProperty("--bx", (e.clientX - r.left - r.width / 2) * .18 + "px"); b.style.setProperty("--by", (e.clientY - r.top - r.height / 2) * .3 + "px"); });
    b.addEventListener("pointerleave", () => { b.style.setProperty("--bx", "0px"); b.style.setProperty("--by", "0px"); });
  });
}

/* ---------- Escenas fijadas por scroll (fotos reales) ---------- */
const ritual = $("#ritual"), rimgs = $$(".rimg"), steps = $$(".rstep"), bar = $("#ritualBar");
let curStep = -1;
function draw() {
  const r = ritual.getBoundingClientRect();
  const p = Math.min(1, Math.max(0, -r.top / (r.height - innerHeight)));
  bar.style.width = p * 100 + "%";
  const si = Math.min(steps.length - 1, Math.floor(p * steps.length));
  if (si === curStep) return;
  curStep = si;
  steps.forEach((s, k) => s.classList.toggle("is-on", k === si));
  rimgs.forEach((im, k) => im.classList.toggle("is-on", k === si));
}

/* ---------- Scroll: header, parallax, ritual ---------- */
const para = $$("[data-parallax]");
let ticking = false;
function onScroll() {
  ticking = false;
  const y = scrollY;
  hdr.classList.toggle("scrolled", y > 40);
  if (!reduce) para.forEach(el => {
    const r = el.parentElement.getBoundingClientRect();
    if (r.bottom < -200 || r.top > innerHeight + 200) return;
    const off = (r.top + r.height / 2 - innerHeight / 2) * parseFloat(el.dataset.parallax);
    el.style.transform = `translate3d(0,${-off.toFixed(1)}px,0)`;
  });
  const rr = ritual.getBoundingClientRect();
  if (rr.top < innerHeight && rr.bottom > 0) draw();
}
addEventListener("scroll", () => { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }, { passive: true });
onScroll();

/* ---------- Atmósfera WebGL: polvo dorado y humo en el hero ---------- */
(function atmosphere() {
  const cv = $("#atmos");
  const gl = !reduce && cv.getContext("webgl", { alpha: true, premultipliedAlpha: false, antialias: false });
  if (!gl) { cv.remove(); return; }
  const N = innerWidth < 760 ? 140 : 320;
  const vs = `attribute vec4 a;uniform float t;uniform vec2 m;uniform float r;varying float v;
    void main(){float s=a.w;vec2 p=a.xy;p.y=mod(p.y+t*.018*s+1.,2.)-1.;p.x+=sin(t*.25*s+a.z*6.28)*.05;
    vec2 d=p-m;float k=exp(-dot(d,d)*18.);p+=normalize(d+1e-4)*k*.08;
    gl_Position=vec4(p,0.,1.);gl_PointSize=(1.5+a.z*4.5)*r*(1.+k*1.5);v=(.25+.75*a.z)*(.55+.45*sin(t*s+a.z*20.));}`;
  const fs = `precision mediump float;varying float v;void main(){vec2 c=gl_PointCoord-.5;float d=length(c);float a=smoothstep(.5,0.,d);gl_FragColor=vec4(1.,.82,.48,a*a*v*.85);}`;
  const sh = (type, src) => { const s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s); return s; };
  const pr = gl.createProgram(); gl.attachShader(pr, sh(gl.VERTEX_SHADER, vs)); gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, fs)); gl.linkProgram(pr);
  if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) { cv.remove(); return; }
  gl.useProgram(pr);
  const data = new Float32Array(N * 4);
  for (let i = 0; i < N; i++) data.set([Math.random() * 2 - 1, Math.random() * 2 - 1, Math.random(), .4 + Math.random()], i * 4);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, data, gl.STATIC_DRAW);
  const aL = gl.getAttribLocation(pr, "a"); gl.enableVertexAttribArray(aL); gl.vertexAttribPointer(aL, 4, gl.FLOAT, false, 0, 0);
  const uT = gl.getUniformLocation(pr, "t"), uM = gl.getUniformLocation(pr, "m"), uR = gl.getUniformLocation(pr, "r");
  gl.enable(gl.BLEND); gl.blendFunc(gl.SRC_ALPHA, gl.ONE);
  let mx = 9, my = 9, tmx = 9, tmy = 9, visible = true, raf;
  const resize = () => { const d = Math.min(devicePixelRatio || 1, 2); cv.width = cv.clientWidth * d; cv.height = cv.clientHeight * d; gl.viewport(0, 0, cv.width, cv.height); gl.uniform1f(uR, d); };
  resize(); addEventListener("resize", resize);
  $(".hero").addEventListener("pointermove", e => { const r = cv.getBoundingClientRect(); tmx = (e.clientX - r.left) / r.width * 2 - 1; tmy = -((e.clientY - r.top) / r.height * 2 - 1); });
  $(".hero").addEventListener("pointerleave", () => { tmx = tmy = 9; });
  const t0 = performance.now();
  const frame = now => {
    mx += (tmx - mx) * .08; my += (tmy - my) * .08;
    gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT);
    gl.uniform1f(uT, (now - t0) / 1000); gl.uniform2f(uM, mx, my);
    gl.drawArrays(gl.POINTS, 0, N);
    if (visible) raf = requestAnimationFrame(frame);
  };
  new IntersectionObserver(([en]) => { visible = en.isIntersecting; if (visible) { cancelAnimationFrame(raf); raf = requestAnimationFrame(frame); } }).observe(cv);
})();
}
