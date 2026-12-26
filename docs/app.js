const $ = (s, r = document) => r.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const calm = matchMedia("(prefers-reduced-motion:reduce)").matches, small = () => innerWidth <= 1000;
const shell = $("#shell"), LIST = CATALOG.flatMap(([g, l]) => l.map(t => ({ g, t }))).map((x, i) => ({ ...x, n: i + 1 }));
const BEAT = 2300, SPEEDS = [0.5, 1, 1.5, 2];
let T = TEXT[pref.lang], lab = null, num = 0, dir = "", step = 0, playing = false, solo = false, clock = 0, prev = 0, speed = 1, openGroup = CATALOG[0][0];
let done = new Set();
done = new Set(read("done", [])); let scores = read("quiz", {}), last = read("last", null), page = "";
const tr = (o, k) => (pref.lang !== "en" && o[pref.lang]?.[k]) || o[k];       // translated text, or English
const title = x => NAMES[x.n]?.[pref.lang] || x.t;
const doneIn = g => LIST.filter(x => x.g === g && done.has(x.n)).length;
const icon = { voice: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9.500v5h3.500L12 18.500v-13L7.500 9.500zM15.500 9a4.200 4.200 0 0 1 0 6M18 6.500a7.800 7.800 0 0 1 0 11"/></svg>', hush: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9.500v5h3.500L12 18.500v-13L7.500 9.500zM16 9.500l5 5M21 9.500l-5 5"/></svg>', idea: '<svg class="bulb" viewBox="0 0 24 24" aria-hidden="true"><path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.500 10.900c.6.5.9 1 .9 1.600h5.200c0-.6.3-1.100.9-1.600A6 6 0 0 0 12 3z"/></svg>', zoom: '<svg class="lens" viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 5 5M10.5 7.500v6M7.500 10.500h6"/></svg>', play: '<svg viewBox="0 0 24 24"><path d="M7 4v16l13-8z"/></svg>', pause: '<svg viewBox="0 0 24 24"><path d="M7 5v14M17 5v14" stroke-width="5"/></svg>', back: '<svg viewBox="0 0 24 24"><path d="M18 5v14L8 12zM5 5v14"/></svg>', next: '<svg viewBox="0 0 24 24"><path d="M6 5v14l10-7zM19 5v14"/></svg>', reset: '<svg viewBox="0 0 24 24" style="fill:none;stroke-width:2.4"><path d="M4 12a8 8 0 1 0 3-6.200M4 4v5h5"/></svg>' };

/* ---------- top bar ---------- */
function chrome() {
  T = TEXT[pref.lang];
  $$("[data-i]").forEach(e => e.textContent = T[e.dataset.i]);
  $$("[data-tip]").forEach(e => { e.title = T[e.dataset.tip]; e.setAttribute("aria-label", T[e.dataset.tip]); });
  $$("[data-label]").forEach(e => e.setAttribute("aria-label", T[e.dataset.label]));
  $("#q").placeholder = T.search; $("#q").setAttribute("aria-label", T.search); $("#find").setAttribute("aria-label", T.search);
  $("#langNow").textContent = T.name;
  $$("[data-mode]").forEach(b => b.setAttribute("aria-pressed", b.dataset.mode === pref.mode));
  const opt = (k, v, inner) => `<button type="button" data-set="${k}" data-val="${v}" aria-pressed="${pref[k] === v}">${inner}</button>`;
  $("#designPop").innerHTML = `<h3>${T.colour}</h3><div class="row">${Object.entries(COLOURS).map(([c, h]) => opt("colour", c, `<span class="dot" style="background:${h === null ? "var(--ink)" : `oklch(.6 .14 ${h})`}"></span>${T.cn[c]}`)).join("")}</div><h3>${T.style}</h3><div class="row three">${DESIGNS.map(d => opt("design", d, T.dn[d])).join("")}</div><h3>${T.size}</h3><div class="row sizes">${Object.entries(SIZES).map(([k, z]) => opt("size", k, `<span style="font-size:${Math.round(17 * z * z)}px" title="${T.sz[k]}" aria-label="${T.sz[k]}">A</span>`)).join("")}</div>`;
  $("#langPop").innerHTML = Object.entries(TEXT).map(([k, v]) => opt("lang", k, v.name)).join("");
  $("#dKeys").innerHTML = `<h2>${T.keys}</h2><dl>${Object.entries(T.k).map(([k, v]) => `<dt><kbd>${k}</kbd></dt><dd>${v}</dd>`).join("")}</dl><button type="button" data-shut>${T.close}</button>`;
  if ($("#dHelp").open) drawHelp();
  views();
}
function views() {
  $("#vList").setAttribute("aria-pressed", small() ? shell.classList.contains("open") : !/nolist|focus/.test(shell.className));
  $("#vFocus").setAttribute("aria-pressed", shell.classList.contains("focus")); $("#vFocus").disabled = !lab;
  $("#vFull").setAttribute("aria-pressed", !!document.fullscreenElement);
}
function setPref(k, v) {
  pref[k] = v; store.set(k, v); applyPrefs(); chrome();
  if (k === "lang") { if (lab) { frame(); show(false); clock = 0; voice.say(); } else route(); } else redraw();
}

/* ---------- left list ---------- */
const TOOL = { commands: "cli", binary: "bin", subnet: "calc", ports: "ports", glossary: "words" }, TOOLS = Object.keys(TOOL);   // page: its name in TEXT
function row(x, tail = "") {
  return READY[x.n] ? `<a class="lab${x.n === num ? " here" : ""}" href="#/${x.n}"><b>${x.n}</b>${esc(title(x))}${tail}${done.has(x.n) ? "<i>✓</i>" : ""}</a>` : `<span class="lab" title="${T.soon}"><b>${x.n}</b>${esc(x.t)}${tail}</span>`;
}
function list() {
  const top = $("#list").scrollTop;
  $("#list").innerHTML = `<div class="labs tl">${TOOLS.map(k => [k, T[TOOL[k]]]).map(([h, t]) => `<a class="lab${page === h ? " here" : ""}" href="#/${h}">${t}</a>`).join("")}</div>` + CATALOG.map(([g]) => { const l = LIST.filter(x => x.g === g);
    return `<details data-g="${esc(g)}" ${g === openGroup ? "open" : ""}><summary>${esc(T.sec[g] || g)}<span>${l.filter(x => READY[x.n]).length}/${l.length}</span></summary><div class="labs">${l.map(x => row(x) + (lab && x.n === num ? `<ol class="steps">${ideas() ? `<li><button type="button" data-go="${-ideas()}"><i>${icon.idea}</i>${T.idea}</button></li>` : ""}${lab.steps.map((s, i) => `<li><button type="button" data-go="${i}"><i>${i + 1}</i>${esc(st(i).t)}</button></li>`).join("")}</ol>` : "")).join("")}</div></details>`; }).join("") + `<div class="labs"><a class="lab${page === "interview" ? " here" : ""}" href="#/interview">${T.ask}</a></div>`;
  $("#list").scrollTop = top;
}

/* ---------- pages ---------- */
// Steps 0, 1, 2... are Packet Tracer steps. Steps below 0 are the "understand first" scenes in lab.idea.
const ideas = () => lab.idea?.length || 0, raw = i => i < 0 ? lab.idea[ideas() + i] : lab.steps[i];
const st = i => i < 0 ? { ...raw(i), ...tr(lab, "idea")[ideas() + i] } : { ...lab.steps[i], ...(tr(lab, "steps")[i]) };
const loaded = {};
function getLab(n) {   // loads labs/NN/lab.js once
  return loaded[n] ??= new Promise((ok, no) => { const el = document.createElement("script"); el.src = `labs/${READY[n]}/lab.js`; el.onload = () => ok(window.LAB); el.onerror = () => { loaded[n] = null; no(); }; document.head.append(el); });
}
function leave(name) {
  voice.stop(); lab = null; num = 0; page = name; playing = solo = false; document.title = SITE;
  shell.classList.add("home"); shell.classList.remove("focus", "lab-on", "open"); $("#side").innerHTML = "";
}
function home() {
  const n = Object.keys(READY).length, go = last && READY[last[0]];
  document.title = `${SITE} | ${FULL}`;
  $("#mid").innerHTML = `<div class="intro"><section class="hero"><p class="tag">${T.h1}</p><h1 lang="en">${FULL}</h1><p>${T.lead}</p><div class="btns"><a class="btn main" href="#/${go ? last.slice(0, 2).join("/") : 1}">${go ? T.cont : T.start}</a>${go ? `<p>${last[0]}. ${esc(title(LIST[last[0] - 1]))}, ${T.step(last[1], last[2])}</p>` : `<p>${T.free}</p>`}</div></section><div class="art" aria-hidden="true">${art()}</div></div>
    <section class="prog"><div><h2>${T.prog}</h2><p>${T.doneOf(done.size, LIST.length)}. ${T.ready(n, LIST.length)}.</p></div><div class="pbar"><i style="width:${done.size / LIST.length * 100}%"></i></div>
    <div class="cards">${CATALOG.map(([g, l]) => `<button type="button" data-group="${esc(g)}"><b>${esc(T.sec[g] || g)}</b><span>${T.doneOf(doneIn(g), l.length)}</span><div class="pbar"><i style="width:${doneIn(g) / l.length * 100}%"></i></div></button>`).join("")}</div></section>
    <section class="hero tls"><h2>${T.tools}</h2><div class="btns">${TOOLS.map(k => `<a class="btn" href="#/${k}">${T[TOOL[k]]}</a>`).join("")}<a class="btn" href="#/interview">${T.ask}</a></div></section>`;
}
// The network on the home page: a PC, switch, router, server and phone with messages moving between them.
function art() {
  const lines = ["M110 330C110 240 150 220 215 220", "M110 110C110 190 150 220 215 220", "M215 220H345", "M345 220C420 220 450 180 450 110", "M345 220C420 220 450 260 450 330"];
  const tiles = [[110, 110, '<rect x="-15" y="-13" width="30" height="20" rx="3"/><path d="M-7 14H7M0 7v7"/>'], [110, 330, '<rect x="-9" y="-16" width="18" height="32" rx="4"/><path d="M-2 11h4"/>'], [215, 220, '<path d="M-14-5H12L6-11M14 5h-26l6 6"/>'], [345, 220, '<circle r="15"/><path d="M-7 0H7M0-7V7M-4-4l-3 4 3 4M4-4l3 4-3 4"/>'], [450, 110, '<rect x="-14" y="-15" width="28" height="13" rx="3"/><rect x="-14" y="2" width="28" height="13" rx="3"/><path d="M-8-8.500h.01M-8 8.500h.01"/>'], [450, 330, '<path d="M0-16l14 5v10c0 9-6 14-14 17-8-3-14-8-14-17v-10z"/><path d="M-5 0l4 4 7-8"/>']];
  const trips = [["M110 330C110 240 150 220 215 220H345C420 220 450 180 450 110", "p1", 0], ["M450 110C450 180 420 220 345 220H215C150 220 110 190 110 110", "p2", 1.700], ["M110 110C110 190 150 220 215 220H345C420 220 450 260 450 330", "p1", 3.300]];
  return `<svg viewBox="40 50 480 340">${lines.map(d => `<path class="ln" d="${d}"/>`).join("")}${trips.map(([d, c, t]) => `<circle r="7" class="pk ${c}" style="offset-path:path('${d}');--d:${t}s"/>`).join("")}${tiles.map(([x, y, g]) => `<g transform="translate(${x} ${y})"><rect class="tile" x="-36" y="-36" width="72" height="72" rx="20"/><g>${g}</g></g>`).join("")}</svg>`;
}
// The finish screen covers the picture in the centre after the last step.
let over = false;
function drawFinish() {
  const f = $("#finish"), ready = !!READY[num + 1];
  f.hidden = !over; $(".view").classList.toggle("over", over);
  f.innerHTML = over ? `<svg class="tick" viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="22"/><path d="m15 25 6 6 12-13"/></svg><h2>${T.finish}</h2>${nextButton()}<button type="button" data-quiz>${T.take}</button>` : "";
  $("#next").innerHTML = over && !ready ? `<span>${T.test}</span>` : `<span>${over && innerWidth > 560 ? T.nextLab : T.next}</span>${icon.next}`; $("#next").classList.toggle("glow", over);
}
function finish(on) {
  over = on; if (on) { playing = solo = false; voice.stop(); button(); }
  drawFinish();
  if (on && small()) $(".view").scrollIntoView({ block: "center", behavior: calm ? "auto" : "smooth" });
}
function forward() { if (step < lab.steps.length - 1) go(step + 1); else if (!over) finish(true); else READY[num + 1] ? nextLab() : openQuiz(); }
function backward() { over ? finish(false) : go(step - 1); }
// The lab after this one: a button that opens it and starts playing, or its name if it is not ready yet.
let auto = false;
function nextLab() { if (!READY[num + 1]) return; auto = true; location.hash = `#/${num + 1}`; }
function nextButton() {
  const x = LIST[num]; if (!x) return "";
  return READY[x.n] ? `<button type="button" class="main" data-next>${T.nextLab}: ${esc(title(x))}${icon.next}</button>` : `<p class="soon">${T.nextLab}: ${esc(title(x))} (${T.soon})</p>`;
}
let visit = 0;
function openLab(n, s) {
  if (lab && num === n && s !== "sheet") { step = null; return go(s); }
  const me = visit;      // only a newer page change cancels the loading, not the next step of the lab that still plays
  getLab(n).then(L => { if (visit !== me) return; openGroup = LIST[n - 1].g;
    if (s === "sheet") { leave("sheet"); pageSheet(L, n); list(); return views(); }
    lab = L; num = n; page = ""; dir = `labs/${READY[n]}/`; step = null; playing = over = false; frame(); go(s);
    if (auto) { auto = solo = false; playing = true; button(); } }, () => { auto = false; leave(""); $("#mid").innerHTML = `<p class="hero">${T.bad}</p>`; });
}
function frame() {
  shell.classList.remove("home", "open"); shell.classList.add("lab-on"); shell.classList.toggle("nonet", !lab.nodes);
  const L = k => tr(lab, k);
  document.title = `${L("title")} | ${SITE}`;
  $("#mid").innerHTML = `<div class="hd"><h2>${num}. ${esc(L("title"))}</h2><span id="count"></span>${lab.audio ? `<button type="button" id="listen" title="${T.listenTip}"></button>` : ""}</div>
    <div class="view"><div class="shot"><div class="lay" id="lay"><img id="img" alt="" width="1366" height="728"><div class="hi" id="hi"></div><svg class="cur" id="cur" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 2v18l5-5 3 7 3-1.500-3-6.500h7z"/></svg></div><button type="button" id="zoom" title="${T.zoom}" aria-label="${T.zoom}">${icon.zoom}</button></div>
    <div id="finish" aria-live="polite" hidden></div><div class="idea"><svg id="idea" viewBox="0 0 640 400" role="img"></svg></div>
    <div class="net"><svg id="svg" viewBox="0 58 700 164" role="img" aria-label="Network drawing"></svg></div></div>
    <div class="player"><button type="button" id="reset" title="${T.reset}" aria-label="${T.reset}">${icon.reset}</button><button type="button" id="back" class="lbl">${icon.back}<span class="xs">${T.back}</span></button><button type="button" id="play" class="main"></button><button type="button" id="next" class="lbl"><span>${T.next}</span>${icon.next}</button>
    <div class="segs" aria-hidden="true">${(lab.idea || []).map((s, i) => `<button type="button" tabindex="-1" class="pre" data-go="${i - ideas()}" title="${esc(st(i - ideas()).t)}"><span><i></i></span></button>`).join("")}${lab.steps.map((s, i) => `<button type="button" tabindex="-1" data-go="${i}" title="${i + 1}. ${esc(st(i).t)}"><span><i></i></span></button>`).join("")}</div><button type="button" id="speed" title="${T.speed}"></button></div>`;
  $("#side").innerHTML = `<div id="text" aria-live="polite"></div><div class="more">
    <details open><summary>${T.goal}</summary><div><p>${esc(L("goal"))}</p><p><b>${T.example}:</b> ${esc(L("example"))}</p><p><b>${T.need}:</b> ${esc(L("need"))}</p></div></details>
    <details><summary>${T.fix}</summary><div>${L("fix").map(f => `<p><b>${esc(f[0])}:</b> ${esc(f[1])}</p>`).join("")}</div></details>
    <details><summary>${T.quiz}</summary><div><p>${esc(L("quiz")[0])}</p><details><summary>${T.answer}</summary><p>${esc(L("quiz")[1])}</p></details></div></details></div>
    <div class="acts"><button type="button" id="quiz" class="main">${T.take}</button><p id="best"></p>${lab.file ? `<a class="btn" href="${dir + lab.file}" download>${T.file}</a>` : ""}<a class="btn" href="#/${num}/sheet">${T.sheet}</a></div>
    <div class="more"><details><summary>${T.ask}</summary><div><p>${T.askLead}</p>${askHtml(lab)}</div></details></div>`;
  quizLabel(); voice.draw();
  list(); views();
}

/* ---------- steps ---------- */
function go(i) {
  i = Math.max(-ideas(), Math.min(lab.steps.length - 1, i === "idea" ? -ideas() : i || 0));
  if (i === step) { if (over) { finish(false); clock = 0; voice.say(); } return; }
  over = false;
  step = i; clock = 0; solo = !playing && !calm && (!!raw(i).draw || !!lab.steps[i].flow);
  if (i < 0) { history.replaceState(null, "", `#/${num}/idea`); show(true); return voice.say(); }
  history.replaceState(null, "", `#/${num}/${i + 1}`); last = [num, i + 1, lab.steps.length]; save("last", last);
  if (i === lab.steps.length - 1 && !done.has(num)) { done.add(num); save("done", [...done]); list(); }
  show(true); voice.say();
}
function show(follow) {
  const s = st(step), end = step === lab.steps.length - 1, used = new Set();
  $$(".steps button").forEach(b => { const k = +b.dataset.go; b.classList.toggle("done", k < step && step >= 0); (k < 0 ? step < 0 : k === step) ? b.setAttribute("aria-current", "step") : b.removeAttribute("aria-current"); });
  const cur = $(".steps [aria-current]"), box = $("#list");
  if (follow && cur && !small()) { const a = cur.getBoundingClientRect(), b = box.getBoundingClientRect(); if (a.top < b.top + 50 || a.bottom > b.bottom - 50) box.scrollTop += a.top - b.top - b.height / 2; }
  $(".view").classList.toggle("think", !!s.draw); $("#text").classList.toggle("in", follow);
  $("#back").disabled = step === -ideas(); drawFinish(); $("#speed").textContent = speed + "×";
  if (step < 0) {
    $("#count").textContent = `${step + ideas() + 1} / ${ideas()}`;
    $("#text").innerHTML = `<p class="kick">${T.idea}</p><h2>${esc(s.t)}</h2><p class="tell">${gloss(s.say, used)}</p><button type="button" class="start${step === -1 ? " main" : ""}" data-go="0">${T.build}</button>`;
    drawIdea(); button(); return paint();
  }
  $("#count").textContent = T.step(step + 1, lab.steps.length);
  if (!s.draw) picture(s);
  $("#text").innerHTML = `${s.draw ? `<p class="kick">${T.drawn}</p>` : ""}<h2>${step + 1}. ${esc(s.t)}</h2><ol class="do">${s.do.map(d => `<li><span>${gloss(d, used)}</span></li>`).join("")}</ol>
    ${s.cmd ? `<div class="cmd"><code>${esc(s.cmd)}</code><button type="button" id="copy">${T.copy}</button></div>` : ""}
    ${s.link ? `<a class="btn start" href="${s.link}" target="_blank" rel="noopener">${T.page}</a>` : ""}
    <div class="why"><h3>${T.why}</h3><p>${gloss(s.why, used)}</p></div>
    ${s.flow ? `<div><h3>${T.talk}</h3><ol class="talk">${s.flow.map((f, k) => `<li><span><b>${f[0]}:</b> ${esc(s.say?.[k] || f[3])}</span><button type="button" data-pkt="${k}">${T.inside}</button></li>`).join("")}</ol></div>` : ""}`;
  s.draw ? drawIdea() : lab.nodes && scene(s); button(); paint();
}
function picture(s) {
  const [x, y, w, h] = s.hi;
  const src = `${dir}${s.img}.webp`, was = $("#img").getAttribute("src");
  if (was && was !== src && !calm) { $("#lay").style.backgroundImage = `url("${was}")`; $("#img").animate([{ opacity: 0 }, { opacity: 1 }], { duration: 500, easing: "ease" }); }
  $("#img").src = src; $("#img").alt = s.t;
  const phone = innerWidth <= 760, z = phone ? Math.max(1, Math.min(2.4, 1230 / w)) : 1, at = (c, f) => Math.min(0, Math.max(100 - 100 * z, 50 - c / f * 100 * z));
  $("#hi").style.cssText = `border-width:${phone ? 1.2 : 2}px;left:${x / 13.66}%;top:${y / 7.28}%;width:${w / 13.66}%;height:${h / 7.28}%`;
  $("#cur").style.cssText = `left:${(x + Math.min(w * .8, w - 8)) / 13.66}%;top:${(y + h * .75) / 7.28}%;${phone ? "scale:.55;transform-origin:0 0" : ""}`;
  $("#lay").style.transform = z > 1 ? `translate(${at(x + w / 2, 1366)}%,${at(y + h / 2, 728)}%) scale(${z})` : "";
}
function button() { $("#play").innerHTML = playing ? icon.pause + T.pause : icon.play + T.play; }
function toggle() {
  if (!lab) return;
  if (over || !playing && step === lab.steps.length - 1 && clock >= length(step)) { playing = true; go("idea"); } else playing = !playing;
  solo = false; if (playing && step < 0 && clock >= length(step)) return go(step + 1);
  if (playing && clock >= length(step)) clock = 0;
  if (voice.on && lab.audio) {   // Play and Pause also start and hold the voice, from the same place
    if (!playing) voice.stop();
    else if (voice.failed || voice.el.ended || !voice.el.currentTime) { clock = 0; voice.say(); }
    else { clock = Math.max(clock, voice.el.currentTime * 1000); voice.go(); }
  }
  button();
}
// How long a step stays on screen while playing: long enough to read it.
function length(i) { return Math.max(readTime(i), i === step ? voice.time() : 0); }
function readTime(i) { const s = st(i); if (s.draw) return ideaTime(s); const words = [...s.do, s.why].join(" ").split(/\s+/).length; return Math.max((s.flow?.length || 0) * BEAT + 1200, Math.min(14000, 3000 + words * 230)); }

/* ---------- drawing ---------- */
// lab.z makes the devices smaller when there are many. A node can have kind: hub, switch, router, cloud, modem, wlc, lwap (access point), tower, laptop, printer, server, thing (a smart thing) or mcu (a small computer board) (a PC if none).
// A link with a third word, such as "con" for the console cable, is on show only when s.show has that word.
// A cable is drawn when both its ends are on show. s.cut lists broken cables, s.wait cables that a switch keeps closed.
// For two cables between the same devices, a fourth word moves the line up or down, such as -11 and 11. In s.cut and s.wait it is the third word.
const NODE = {
  pc: '<path class="std" d="M0 24v12M-18 36h36"/><rect class="scr" x="-44" y="-36" width="88" height="60" rx="11"/>',
  laptop: '<rect class="scr" x="-44" y="-36" width="88" height="60" rx="9"/><path class="std" d="M-56 34H56"/>',
  printer: '<path class="scr" d="M-26-24v-18h52v18"/><rect class="scr" x="-48" y="-24" width="96" height="48" rx="10"/><path class="std" d="M-26 34h52"/>',
  ipphone: '<rect class="scr" x="-50" y="-34" width="100" height="70" rx="10"/><path class="std" d="M-38 -45H38M-16 25H16"/>',
  phone: '<rect class="scr" x="-34" y="-40" width="68" height="80" rx="12"/><path class="std" d="M-8 31H8"/>',
  tablet: '<rect class="scr" x="-54" y="-36" width="108" height="72" rx="12"/><path class="std" d="M44-7V7"/>',
  server: '<rect class="scr" x="-44" y="-40" width="88" height="76" rx="9"/><path class="std" d="M-28 22h56"/>',
  hub: '<rect class="scr" x="-60" y="-26" width="120" height="50" rx="10"/><path class="port" d="M-36 13h72"/>',
  switch: '<rect class="scr key" x="-60" y="-26" width="120" height="50" rx="10"/><path class="port" d="M-36 13h72"/>',
  router: '<ellipse class="scr key" cx="0" cy="-2" rx="58" ry="29"/>',
  cloud: '<path class="scr key" stroke-linejoin="round" d="M-44 25a18 18 0 0 1-8-34 24 24 0 0 1 33-17 29 29 0 0 1 50 6 23 23 0 0 1 15 45z"/>',
  modem: '<rect class="scr" x="-52" y="-22" width="104" height="42" rx="10"/><path class="port" d="M-30 11h36"/>',
  wlc: '<rect class="scr key" x="-56" y="-24" width="112" height="46" rx="8"/><path class="std" d="M-42 13H-14"/>',
  lwap: '<path class="std" d="M-34-22V-40M34-22V-40"/><rect class="scr" x="-52" y="-22" width="104" height="42" rx="12"/>',
  tower: '<path class="std" fill="none" d="M0-22V-34M-10-39a14 14 0 0 1 20 0M-19-48a27 27 0 0 1 38 0"/><rect class="scr key" x="-54" y="-22" width="108" height="42" rx="12"/>',
  thing: '<rect class="scr" x="-52" y="-26" width="104" height="50" rx="25"/>',
  mcu: '<path class="std" d="M-36-26v-11M-12-26v-11M12-26v-11M36-26v-11M-36 24v11M-12 24v11M12 24v11M36 24v11"/><rect class="scr key" x="-54" y="-26" width="108" height="50" rx="7"/>'
};
const pair = (l, a, b, dy) => !!l?.some(x => x.includes(a) && x.includes(b) && (x[2] ?? dy) === dy), fs = n => `style="font-size:calc(${n}px*min(var(--fz),1.2))"`;
function scene(s) {
  const on = k => s.show.includes(k), z = lab.z || 1; let o = "";
  for (const [a, b, con, dy = 0] of lab.links) if (on(con || "link") && on(a) && on(b)) {
    const [p, q] = [a, b].map(n => ({ x: lab.nodes[n].x, y: lab.nodes[n].y + dy })), d = Math.hypot(q.x - p.x, q.y - p.y), r = Math.min(62 * z, d * .37), ux = (q.x - p.x) / d * r, uy = (q.y - p.y) / d * r, cut = pair(s.cut, a, b, dy), w = pair(s.wait, a, b, dy) ? " wait" : "";
    if (/^(con|air)/.test(con)) { o += `<line class="ln ${con.replace(/\d/, "")}" x1="${p.x}" y1="${p.y}" x2="${q.x}" y2="${q.y}"/>`; continue; }
    o += `<line class="ln${cut ? " cut" : ""}" x1="${p.x}" y1="${p.y}" x2="${q.x}" y2="${q.y}"/>` + (cut ? `<path class="gone" d="M${(p.x + q.x) / 2 - 8} ${(p.y + q.y) / 2 - 8}l16 16m0-16l-16 16"/>`
      : `<circle class="dt" cx="${p.x + ux}" cy="${p.y + uy}" r="${6 * Math.max(z, .8)}"/><circle class="dt${w}" cx="${q.x - ux}" cy="${q.y - uy}" r="${6 * Math.max(z, .8)}"/>`); }
  for (const [k, p] of Object.entries(lab.nodes)) if (on(k)) { const box = /hub|switch|router|cloud|modem|wlc|lwap|tower|thing|mcu/.test(p.kind);
    o += `<g transform="translate(${p.x} ${p.y - (box ? 0 : 20 * z)})"><g transform="scale(${z})">${NODE[p.kind || "pc"]}</g><text y="${box ? 1 : 1 * z}" text-anchor="middle" ${fs(z < 1 ? 15 : 19)} font-weight="600">${k}</text>${on(k + ".ip") ? `<text class="ip" y="${z < 1 ? 36 * z + 17 : 64}" text-anchor="middle" ${fs(z < 1 ? 15 : 18)}>${p.now?.[step] || p.ip}</text>` : ""}</g>`; }
  if (!s.show.length) o += `<text x="350" y="120" text-anchor="middle" ${fs(19)} class="ip">${esc(T.appear)}</text>`;
  $("#svg").innerHTML = o + `<g id="pk"></g><text id="say" x="350" y="${z < 1 ? 76 : 84}" text-anchor="middle" ${fs(z < 1 ? 17 : 20)} font-weight="500"></text>`;
}
function paint() {
  const s = raw(step), frac = Math.min(1, clock / length(step));
  $$(".segs i").forEach((e, n) => { const k = n - ideas(); e.style.width = (k < step ? 100 : k > step ? 0 : playing || clock ? frac * 100 : 0) + "%"; });
  if (s.draw) return paintIdea(calm && !playing ? length(step) : clock);
  if (!s.flow) return;
  const i = Math.floor(clock / BEAT), f = (playing || solo || clock) ? s.flow[i] : null;
  $$(".talk li").forEach((e, k) => e.classList.toggle("now", !!f && k === i));
  if (!f) { $("#pk").innerHTML = ""; $("#say").textContent = ""; return; }
  // f[1] can be a list: the same message goes to several devices at once. f[7] moves the message up or down, onto one of two cables.
  const p = lab.nodes[f[0]], z = lab.z ? .8 : 1, u = calm ? 1 : Math.min(1, clock % BEAT / (BEAT * .8)), v = u * u * (3 - 2 * u);
  $("#say").textContent = `${f[0]}: ${st(step).say?.[i] || f[3]}`;
  $("#pk").dataset.k = i; $("#pk").innerHTML = [f[1]].flat().map(n => lab.nodes[n]).map(q => `<g class="hot" transform="translate(${p.x + (q.x - p.x) * v} ${p.y + (q.y - p.y) * v + (f[7] || 0)}) scale(${z})"><rect class="${f[2].toLowerCase()}" x="-31" y="-17" width="62" height="34" rx="17"/><text y="5.500" text-anchor="middle" style="font-size:calc(15px*min(var(--fz),1.2))" font-weight="600">${f[2]}</text></g>`).join("");
}
requestAnimationFrame(function tick(t) {
  const dt = Math.min(100, t - prev); prev = t; voice.hold(!!$("dialog[open]"));
  if (lab && step !== null && (playing || solo) && !$("dialog[open]")) {
    clock += dt * speed;
    if (solo && raw(step).draw) { if (clock >= length(step)) { solo = false; clock = length(step); } }
    else if (solo && clock >= lab.steps[step].flow.length * BEAT) { solo = false; clock = 0; }
    if (playing && clock >= length(step) && !voice.busy()) step < lab.steps.length - 1 ? go(step + 1) : finish(true);
    paint();
  }
  requestAnimationFrame(tick);
});

/* ---------- search ---------- */
function hits() {
  const q = $("#q").value.trim().toLowerCase();
  const found = LIST.filter(x => !q || `${x.n} ${x.t} ${title(x)} ${x.g} ${T.sec[x.g] || ""}`.toLowerCase().includes(q));
  $("#hits").innerHTML = found.slice(0, 40).map(x => `<li>${row(x, `<small>${READY[x.n] ? esc(T.sec[x.g] || x.g) : T.soon}</small>`)}</li>`).join("") || `<li class="note">${T.none}</li>`;
}
function find() { if ($("dialog[open]")) return; $("#q").value = ""; hits(); $("#dFind").showModal(); }

/* ---------- events ---------- */
const act = {
  list() { if (small()) { shell.classList.toggle("open"); scrollTo(0, 0); } else { if (shell.classList.contains("focus")) shell.classList.remove("focus", "nolist"); else shell.classList.toggle("nolist"); } views(); },
  focus() { if (lab) shell.classList.toggle("focus"); views(); },
  full() { document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen?.().catch(() => { }); },
  keys() { $("#dKeys").showModal(); },
  mode() { setPref("mode", pref.mode === "dark" ? "light" : "dark"); },
  reset() { if (!lab) return; playing = solo = false; step = null; go("idea"); }
};
addEventListener("pointerdown", e => { if (e.target.closest(".hot")) { e.preventDefault(); openPacket(+$("#pk").dataset.k); } });
addEventListener("click", e => {
  const b = e.target.closest("button,a"), d = b?.dataset || {};
  $$(".menu[open]").forEach(m => { if (!m.contains(e.target)) m.open = false; });
  if (e.target.nodeName === "DIALOG" || "shut" in d) return e.target.closest("dialog").close();
  if (e.target.id === "img") return openZoom();
  if (e.target.id === "big") return zoomClick(e);
  if (!b) return;
  if (b.closest("#hits")) { $("#dFind").close(); return; }
  if (d.go) go(+d.go);
  else if ("next" in d) nextLab();
  else if ("quiz" in d) openQuiz();
  else if (d.term) openTerm(+d.term);
  else if (d.pkt) openPacket(+d.pkt);
  else if (d.pick) pick(+d.pick);
  else if (d.set) { setPref(d.set, d.val); if (d.set === "lang") { $("#lang").open = false; if ($("#dHelp").open) $(`#dHelp [data-val=${d.val}]`).focus(); } else $(`[data-set=${d.set}][data-val=${d.val}]`).focus(); }
  else if (d.mode) { setPref("mode", d.mode); $("[data-mode][aria-pressed=false]").focus(); }
  else if (d.group) { openGroup = d.group; if (small()) shell.classList.add("open"); shell.classList.remove("nolist"); list(); views(); $(`[data-g="${d.group}"]`).scrollIntoView({ block: "start" }); if (small()) scrollBy(0, -130); }
  else if (b.id === "copy") navigator.clipboard.writeText(lab.steps[step].cmd).then(() => b.textContent = T.copied, () => { });
  else ({ find, vList: act.list, vFocus: act.focus, vFull: act.full, vKeys: act.keys, vHelp: openHelp, zoom: openZoom, zIn: () => zoomBy(1), zOut: () => zoomBy(-1), play: toggle, reset: act.reset, back: backward, next: forward, quiz: openQuiz, qNext: () => { quiz.i++; quiz.pick = null; drawQuiz(); }, qAgain: () => { quiz = { i: 0, ok: 0, pick: null }; drawQuiz(); }, print: printSheet, speed: () => { speed = SPEEDS[(SPEEDS.indexOf(speed) + 1) % SPEEDS.length]; b.textContent = speed + "×"; voice.el.playbackRate = voice.el.defaultPlaybackRate = speed; }, listen: () => voice.set(!voice.on) })[b.id]?.();
});
$("#list").addEventListener("toggle", e => { const g = e.target.dataset.g; if (!g) return; if (e.target.open) { openGroup = g; $$("#list details[open]").forEach(o => { if (o !== e.target) o.open = false; }); } else if (openGroup === g) openGroup = ""; }, true);
$("#q").addEventListener("input", hits);
$("#q").addEventListener("keydown", e => { if (e.key === "Enter") { const a = $("#hits a"); if (a) a.click(); } });
addEventListener("keydown", e => {
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") { e.preventDefault(); return find(); }
  if (e.key === "Escape") $$(".menu[open]").forEach(m => m.open = false);
  if (e.ctrlKey || e.metaKey || e.altKey || $("dialog[open]") || e.target.matches("input,select")) return;
  if (e.key === " ") { if (e.target.closest("button,a,summary")) return; e.preventDefault(); return toggle(); }
  const k = { ArrowRight: () => lab && forward(), ArrowLeft: () => lab && backward(), r: act.reset, l: act.list, m: act.focus, f: act.full, t: act.mode, h: openHelp, z: openZoom, v: () => lab?.audio && voice.set(!voice.on), "?": act.keys }[e.key.length === 1 ? e.key.toLowerCase() : e.key];
  if (k) { e.preventDefault(); k(); }
});
addEventListener("fullscreenchange", views);
let was = small(); addEventListener("resize", () => { if (was !== small()) { was = small(); shell.classList.remove("open"); } views(); if (lab && step !== null) { const c = clock; show(false); clock = c; } });
// New letters change the size of the words, so the speech bubbles are measured again.
function redraw() { if (lab && step !== null && raw(step).draw) { drawIdea(); paint(); } }
document.fonts?.addEventListener("loadingdone", redraw);
const PAGES = { glossary: pageGlossary, subnet: pageSubnet, ports: pagePorts, binary: pageBinary, commands: pageCommands, interview: pageInterview };
function route(e) {
  visit++;
  const [, n, s] = location.hash.split("/");
  $$("dialog[open]").forEach(d => { if (e || d.id !== "dHelp") d.close(); });   // a language change keeps the guide open
  if (READY[n]) openLab(+n, s === "sheet" ? s : +s ? s - 1 : "idea");
  else { leave(PAGES[n] ? n : ""); (PAGES[n] || home)(); list(); views(); }
  $("#mid").scrollTop = 0; if (small()) scrollTo(0, 0);
}
addEventListener("hashchange", route);
chrome(); route();
