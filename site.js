/* ===== SITE SETTINGS: edit your name, bio, links and section descriptions here ===== */
const SITE = {
  name: "Tanya Thomas",
  role: "Researcher | Writer | Podcast Producer",
  bio: "Here's a quick summary of research reports I've contributed to, multimedia communication products I've produced, and some long-form reportage from my journalism career. My favourite subjects include clean energy, public policy, and economic inclusion.",
  intro: "Click on a section to see the work",
  repo: "aynatog/MyPortfolio",   // used to show the "Last updated" date automatically
  links: [
    {label: "LinkedIn", icon: "linkedin", url: "https://www.linkedin.com/in/tanya-thomas-62773192/"},
    {label: "X", icon: "x", url: "https://x.com/tanyakondody"},
    {label: "Email", icon: "email", url: "mailto:223vvm98c@mozmail.com"}
  ],
  tag: {label: "UChicago - Journalist in Residence", url: "https://www.chicagobooth.edu/research/stigler/education/journalists-in-residence-program/jir-testimonials"}
};
const SECTIONS = [
  {id: "research", title: "Research", blurb: "Reports, whitepapers and expert interviews on energy finance, women’s advancement in banking and inflation in developing economies."},
  {id: "journalism", title: "Journalism", blurb: "Reporting and long-form analysis on clean energy, infrastructure, public policy and corporate finance, for Mint, The Hindu BusinessLine, Moneycontrol, CarbonCopy and others."},
  {id: "multimedia", title: "Multimedia", blurb: "Podcasts and video produced with IFC on women in green infrastructure, electric mobility and inclusive insurance."}
];
/* ===== end of settings ===== */

const app = document.getElementById("app"), page = app.dataset.page;
function esc(s){const d = document.createElement("div"); d.textContent = s; return d.innerHTML}
const yr = d => (d || "").slice(0, 4);
const order = (a, b) => (a.pin || 99) - (b.pin || 99) || b.date.localeCompare(a.date);
const inSection = id => pieces.filter(p => p.section === id).sort(order);
function span(items){
  const ys = items.map(p => yr(p.date)).filter(Boolean).sort();
  if (!ys.length) return "";
  const a = ys[0], b = ys[ys.length - 1];
  return a === b ? a : a + "–" + b;
}
const here = SECTIONS.find(s => s.id === page);

/* Logos: Bootstrap Icons (MIT licence), drawn in your theme colour. */
const ICONS = {
  linkedin: '<path d="M0 1.146C0 .513.526 0 1.175 0h13.65C15.474 0 16 .513 16 1.146v13.708c0 .633-.526 1.146-1.175 1.146H1.175C.526 16 0 15.487 0 14.854zm4.943 12.248V6.169H2.542v7.225zm-1.2-8.212c.837 0 1.358-.554 1.358-1.248-.015-.709-.52-1.248-1.342-1.248S2.4 3.226 2.4 3.934c0 .694.521 1.248 1.327 1.248zm4.908 8.212V9.359c0-.216.016-.432.08-.586.173-.431.568-.878 1.232-.878.869 0 1.216.662 1.216 1.634v3.865h2.401V9.25c0-2.22-1.184-3.252-2.764-3.252-1.274 0-1.845.7-2.165 1.193v.025h-.016l.016-.025V6.169h-2.4c.03.678 0 7.225 0 7.225z"/>',
  research: '<path d="M10 13.5a.5.5 0 0 0 .5.5h1a.5.5 0 0 0 .5-.5v-6a.5.5 0 0 0-.5-.5h-1a.5.5 0 0 0-.5.5zm-2.5.5a.5.5 0 0 1-.5-.5v-4a.5.5 0 0 1 .5-.5h1a.5.5 0 0 1 .5.5v4a.5.5 0 0 1-.5.5zm-3 0a.5.5 0 0 1-.5-.5v-2a.5.5 0 0 1 .5-.5h1a.5.5 0 0 1 .5.5v2a.5.5 0 0 1-.5.5z"/>  <path d="M14 14V4.5L9.5 0H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2M9.5 3A1.5 1.5 0 0 0 11 4.5h2V14a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V2a1 1 0 0 1 1-1h5.5z"/>',
  journalism: '<path d="M0 2.5A1.5 1.5 0 0 1 1.5 1h11A1.5 1.5 0 0 1 14 2.5v10.528c0 .3-.05.654-.238.972h.738a.5.5 0 0 0 .5-.5v-9a.5.5 0 0 1 1 0v9a1.5 1.5 0 0 1-1.5 1.5H1.497A1.497 1.497 0 0 1 0 13.5zM12 14c.37 0 .654-.211.853-.441.092-.106.147-.279.147-.531V2.5a.5.5 0 0 0-.5-.5h-11a.5.5 0 0 0-.5.5v11c0 .278.223.5.497.5z"/>  <path d="M2 3h10v2H2zm0 3h4v3H2zm0 4h4v1H2zm0 2h4v1H2zm5-6h2v1H7zm3 0h2v1h-2zM7 8h2v1H7zm3 0h2v1h-2zm-3 2h2v1H7zm3 0h2v1h-2zm-3 2h2v1H7zm3 0h2v1h-2z"/>',
  multimedia: '<path d="M3.5 6.5A.5.5 0 0 1 4 7v1a4 4 0 0 0 8 0V7a.5.5 0 0 1 1 0v1a5 5 0 0 1-4.5 4.975V15h3a.5.5 0 0 1 0 1h-7a.5.5 0 0 1 0-1h3v-2.025A5 5 0 0 1 3 8V7a.5.5 0 0 1 .5-.5"/>  <path d="M10 8a2 2 0 1 1-4 0V3a2 2 0 1 1 4 0zM8 0a3 3 0 0 0-3 3v5a3 3 0 0 0 6 0V3a3 3 0 0 0-3-3"/>',
  email: '<path d="M0 4a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H2a2 2 0 0 1-2-2zm2-1a1 1 0 0 0-1 1v.217l7 4.2 7-4.2V4a1 1 0 0 0-1-1zm13 2.383-4.708 2.825L15 11.105zm-.034 6.876-5.64-3.471L8 9.583l-1.326-.795-5.64 3.47A1 1 0 0 0 2 13h12a1 1 0 0 0 .966-.741M1 11.105l4.708-2.897L1 5.383z"/>',
  x: '<path d="M12.6.75h2.454l-5.36 6.142L16 15.25h-4.937l-3.867-5.07-4.425 5.07H.316l5.733-6.57L0 .75h5.063l3.495 4.633L12.601.75Zm-.86 13.028h1.36L4.323 2.145H2.865z"/>'
};
function icon(name, size = 18){
  return `<svg viewBox="0 0 16 16" width="${size}" height="${size}" fill="currentColor" aria-hidden="true" focusable="false">${ICONS[name]}</svg>`;
}
function sidebar(){
  return `<aside class="side"><img class="avatar" src="images/profile.jpg" alt="${esc(SITE.name)}">
    <div class="txt"><p class="name">${esc(SITE.name)}</p><p class="role">${esc(SITE.role)}</p><p class="bio">${esc(SITE.bio)}</p>
    <ul class="links">${SITE.links.map(l => `<li><a href="${esc(l.url)}" aria-label="${esc(l.label)}" title="${esc(l.label)}">${icon(l.icon)}</a></li>`).join("")}</ul>
    <a class="tag" href="${esc(SITE.tag.url)}" target="_blank" rel="noopener">${esc(SITE.tag.label)}</a></div></aside>`;
}
function tile(s){
  const items = inSection(s.id), sp = span(items);
  return `<a class="tile" href="${s.id}.html"><span class="ico" data-icon="${s.id}">${icon(s.id, 26)}</span>
    <span class="tbody"><h2>${esc(s.title)}</h2><p>${esc(s.blurb)}</p>
    <p class="meta">${items.length} ${items.length === 1 ? "piece" : "pieces"}${sp ? " · " + sp : ""}</p></span></a>`;
}
function home(){
  return `<h1 class="home-title">My Portfolio</h1><p class="lede">${esc(SITE.intro)}</p>
    <div class="tiles">${SECTIONS.map(tile).join("")}</div>`;
}
function section(){
  const items = inSection(page), next = SECTIONS[(SECTIONS.indexOf(here) + 1) % SECTIONS.length];
  return `<p class="crumbs"><a href="index.html">Overview</a> / ${esc(here.title)}</p><h1>${esc(here.title)}</h1>
    <p class="lede">${esc(here.blurb)}</p><p class="count">${items.length} ${items.length === 1 ? "piece" : "pieces"}</p>
    <div class="cols" id="cols"></div>
    <nav class="pager" aria-label="Next section"><a href="${next.id}.html">${esc(next.title)} →</a></nav>`;
}

app.innerHTML = `<a class="skip" href="#main">Skip to content</a>
  <div class="page">${sidebar()}<main id="main">${here ? section() : home()}</main></div>
  <footer class="foot"><p>© ${esc(SITE.name)} · Design inspired by <a href="https://academicpages.github.io/">AcademicPages</a> and <a href="https://mmistakes.github.io/minimal-mistakes/">Minimal Mistakes</a></p><p id="updated"></p>
    <p class="credit" id="credit" hidden>Section icons by <a href="https://www.magnific.com/author/nawicon/icons">nawicon</a>, <a href="https://www.flaticon.com/authors/magnific">Magnific</a> and <a href="https://www.flaticon.com/authors/uniconlabs">Uniconlabs</a> from <a href="https://www.flaticon.com/">Flaticon</a></p></footer>`;

/* Section icons: if you add images/icon-research.png, icon-journalism.png or icon-multimedia.png they replace the built-in line icons */
document.querySelectorAll(".ico[data-icon]").forEach(el => {
  const img = new Image(); img.alt = "";
  img.onload = () => { el.replaceChildren(img); el.classList.add("pic"); document.getElementById("credit").hidden = false; };
  img.src = "images/icon-" + el.dataset.icon + ".png";
});

/* "Last updated" - taken from your latest change on GitHub, so it updates by itself */
function stamp(d){
  const el = document.getElementById("updated");
  if (el && !isNaN(d)) el.textContent = "Last updated: " + d.toLocaleDateString("en-GB", {day: "numeric", month: "long", year: "numeric"});
}
stamp(new Date(document.lastModified));
if (SITE.repo) fetch("https://api.github.com/repos/" + SITE.repo + "/commits?per_page=1")
  .then(r => r.ok ? r.json() : Promise.reject())
  .then(c => stamp(new Date(c[0].commit.committer.date)))
  .catch(() => {});

function card(p){
  const a = document.createElement("a");
  a.className = "card"; a.href = p.url; a.target = "_blank"; a.rel = "noopener";
  const pic = p.pic ? `<div class="thumb" style="aspect-ratio:${p.ratio || "4/3"}"><img src="images/${esc(p.id)}.jpg" alt="" loading="lazy"></div>` : "";
  a.innerHTML = pic + `<div class="in"><span class="view">View ↗</span><p class="client">${esc(p.client)}</p>
    <h2>${esc(p.title)}</h2>${p.blurb ? `<p class="blurb">${esc(p.blurb)}</p>` : ""}${p.date ? `<p class="date">${esc(yr(p.date))}</p>` : ""}</div>`;
  const img = a.querySelector("img");
  if (img) img.addEventListener("error", () => { img.parentNode.innerHTML = '<div class="ph">' + esc(p.client) + '</div>' });
  return a;
}

const colsEl = document.getElementById("cols");
let list = [], timer;
function layout(){
  const w = colsEl.clientWidth, n = w >= 760 ? 3 : w >= 480 ? 2 : 1;
  const cols = Array.from({length: n}, () => { const c = document.createElement("div"); c.className = "col"; return c });
  colsEl.replaceChildren(...cols);
  list.forEach(c => { cols.reduce((s, x) => x.offsetHeight < s.offsetHeight ? x : s).appendChild(c) });
}
function relayout(){clearTimeout(timer); timer = setTimeout(layout, 60)}
if (colsEl){
  list = inSection(page).map(card);
  layout();
  window.addEventListener("resize", relayout);
  window.addEventListener("load", relayout);
}
