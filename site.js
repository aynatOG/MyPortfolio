/* ===== SITE SETTINGS: edit your name, bio, links and section descriptions here ===== */
const SITE = {
  name: "Tanya Thomas",
  role: "Researcher | Writer | Podcast Producer",
  bio: "Here's a quick summary of research reports I've contributed to, multimedia communication products I've produced, and some long-form reportage from my journalism career. My favourite subjects include clean energy, public policy, and economic inclusion.",
  intro: "Select a section to see the work.",
  links: [
    {label: "LinkedIn", url: "https://www.linkedin.com/in/tanya-thomas-62773192/"},
    {label: "Twitter", url: "https://twitter.com/tanyakondody"}
  ]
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

function masthead(){
  const link = (href, label, on) => `<a href="${href}"${on ? ' aria-current="page"' : ""}>${esc(label)}</a>`;
  return `<header class="mast"><a class="brand" href="index.html">${esc(SITE.name)}</a>
    <nav aria-label="Main">${link("index.html", "Overview", !here)}${SECTIONS.map(s => link(s.id + ".html", s.title, s.id === page)).join("")}</nav></header>`;
}
function sidebar(){
  return `<aside class="side"><img class="avatar" src="images/profile.jpg" alt="${esc(SITE.name)}">
    <div class="txt"><p class="name">${esc(SITE.name)}</p><p class="role">${esc(SITE.role)}</p><p class="bio">${esc(SITE.bio)}</p>
    <ul class="links">${SITE.links.map(l => `<li><a href="${esc(l.url)}">${esc(l.label)}</a></li>`).join("")}</ul></div></aside>`;
}
function tile(s, i){
  const items = inSection(s.id), sp = span(items);
  return `<a class="tile" href="${s.id}.html"><span class="num">0${i + 1}</span><h2>${esc(s.title)}</h2><p>${esc(s.blurb)}</p>
    <p class="meta">${items.length} ${items.length === 1 ? "piece" : "pieces"}${sp ? " · " + sp : ""}</p><span class="go">View ${esc(s.title.toLowerCase())} →</span></a>`;
}
function home(){
  return `<p class="kicker">Portfolio</p><h1>Research, journalism and multimedia</h1><p class="lede">${esc(SITE.intro)}</p>
    <div class="tiles">${SECTIONS.map(tile).join("")}</div>`;
}
function section(){
  const items = inSection(page), next = SECTIONS[(SECTIONS.indexOf(here) + 1) % SECTIONS.length];
  return `<p class="crumbs"><a href="index.html">Overview</a> / ${esc(here.title)}</p><h1>${esc(here.title)}</h1>
    <p class="lede">${esc(here.blurb)}</p><p class="count">${items.length} ${items.length === 1 ? "piece" : "pieces"}</p>
    <div class="cols" id="cols"></div>
    <nav class="pager" aria-label="Sections"><a href="index.html">← Overview</a><a href="${next.id}.html">${esc(next.title)} →</a></nav>`;
}

app.innerHTML = `<a class="skip" href="#main">Skip to content</a>${masthead()}
  <div class="page">${sidebar()}<main id="main">${here ? section() : home()}</main></div>
  <footer class="foot">© ${esc(SITE.name)}</footer>`;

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
