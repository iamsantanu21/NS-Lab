// Quiz, glossary, subnet calculator, packet view, interview questions and printable sheet. Uses helpers from app.js.

/* ---------- glossary ---------- */
const TERMS = new Map(GLOSSARY.flatMap(g => g.m.map(w => [w.toLowerCase(), g])));
const TERM_RE = new RegExp(`(?<![A-Za-z0-9.-])(${[...TERMS.keys()].sort((a, b) => b.length - a.length).join("|")})(?![A-Za-z0-9])(?! Tracer| Configuration)`, "gi");
// Turns the first use of each known word into a button that explains it.
function gloss(text, used) {
  return esc(text).replace(TERM_RE, w => { const g = TERMS.get(w.toLowerCase()); if (used.has(g)) return w; used.add(g); return `<button type="button" class="term" data-term="${GLOSSARY.indexOf(g)}">${w}</button>`; });
}
function openTerm(i) {
  const g = GLOSSARY[i];
  $("#dMain").innerHTML = `<h2>${esc(g.m[0])}</h2><p>${esc(g[pref.lang])}</p><div class="btns"><button type="button" class="main" data-shut>${T.close}</button><a class="btn" href="#/glossary">${T.words}</a></div>`;
  $("#dMain").showModal();
}
function pageGlossary() {
  $("#mid").innerHTML = `<section class="page"><h1>${T.words}</h1><p>${T.wordsLead}</p><input type="search" id="wq" class="field" placeholder="${T.filter}" aria-label="${T.filter}"><dl class="words">${[...GLOSSARY].sort((a, b) => a.m[0].localeCompare(b.m[0])).map(g => `<div><dt>${esc(g.m[0])}</dt><dd>${esc(g[pref.lang])}</dd></div>`).join("")}</dl></section>`;
  $("#wq").oninput = e => { const q = e.target.value.trim().toLowerCase(); $$(".words div").forEach(d => d.hidden = !d.textContent.toLowerCase().includes(q)); };
}

/* ---------- subnet calculator ---------- */
const toIp = n => [24, 16, 8, 0].map(s => n >>> s & 255).join(".");
function parseIp(s) { const p = s.trim().split("."); return p.length === 4 && p.every(x => /^\d{1,3}$/.test(x) && +x < 256) ? p.reduce((a, x) => a * 256 + +x, 0) : null; }
function subnet(ip, bits) {
  const size = 2 ** (32 - bits), net = Math.floor(ip / size) * size, end = net + size - 1, tiny = bits > 30;
  const a = Math.floor(ip / 2 ** 24), b = Math.floor(ip / 65536) % 256;
  return { net, mask: 2 ** 32 - size, wild: size - 1, first: tiny ? net : net + 1, last: tiny ? end : end - 1, bcast: tiny ? null : end, hosts: tiny ? size : size - 2, priv: a === 10 || (a === 172 && b > 15 && b < 32) || (a === 192 && b === 168) };
}
let calcIp = "192.168.1.1", calcBits = 24;
function pageSubnet() {
  $("#mid").innerHTML = `<section class="page"><h1>${T.calc}</h1><p>${T.calcLead}</p><div class="calc"><label>IP<input id="cIp" class="field" inputmode="decimal" autocomplete="off" value="${esc(calcIp)}"></label><label>${T.maskL}<select id="cBits" class="field">${Array.from({ length: 32 }, (_, i) => i + 1).map(b => `<option value="${b}" ${b === calcBits ? "selected" : ""}>/${b} (${toIp(2 ** 32 - 2 ** (32 - b))})</option>`).join("")}</select></label></div><div id="cOut" aria-live="polite"></div></section>`;
  const run = () => {
    calcIp = $("#cIp").value; calcBits = +$("#cBits").value;
    const ip = parseIp(calcIp); $("#cIp").setAttribute("aria-invalid", ip === null);
    if (ip === null) { $("#cOut").innerHTML = `<p class="bad">${T.badIp}</p>`; return; }
    const r = subnet(ip, calcBits), bin = ip.toString(2).padStart(32, "0");
    const rows = [[T.net, `${toIp(r.net)}/${calcBits}`], [T.first, toIp(r.first)], [T.lastA, toIp(r.last)], [T.bcast, r.bcast === null ? T.noBc : toIp(r.bcast)], [T.hosts, r.hosts.toLocaleString("en")], [T.maskL, toIp(r.mask)], [T.wild, toIp(r.wild)], [T.scope, r.priv ? T.priv : T.pub]];
    $("#cOut").innerHTML = `<div class="bits" aria-hidden="true">${[0, 8, 16, 24].map(o => `<span>${[...bin.slice(o, o + 8)].map((c, i) => `<i class="${o + i < calcBits ? "n" : ""}">${c}</i>`).join("")}</span>`).join("")}</div><p>${T.bits}</p><dl class="facts">${rows.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join("")}</dl>`;
  };
  $("#cIp").oninput = $("#cBits").onchange = run; run();
}

/* ---------- interview questions ---------- */
const askHtml = L => tr(L, "ask").map(([q, a]) => `<details class="qa"><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join("");
async function pageInterview() {
  $("#mid").innerHTML = `<section class="page"><h1>${T.ask}</h1><p>${T.askLead}</p><div id="asks"></div></section>`;
  const at = location.hash;
  for (const n of Object.keys(READY)) {
    const L = await getLab(n).catch(() => null);
    if (location.hash !== at || !$("#asks")) return;
    if (L) $("#asks").insertAdjacentHTML("beforeend", `<h2><a href="#/${n}">${n}. ${esc(tr(L, "title"))}</a></h2>${askHtml(L)}`);
  }
}

/* ---------- look inside a message ---------- */
// Services the packet view knows: carried by TCP or UDP, and the port of the server.
const APPS = { TELNET: ["TCP", 23], SSH: ["TCP", 22], HTTP: ["TCP", 80], HTTPS: ["TCP", 443], FTP: ["TCP", 21], SMTP: ["TCP", 25], POP3: ["TCP", 110], DNS: ["UDP", 53], DHCP: ["UDP", 67], TFTP: ["UDP", 69], NTP: ["UDP", 123], SYSLOG: ["UDP", 514], SNMP: ["UDP", 161], NETFLOW: ["UDP", 9996], RIP: ["UDP", 520], BGP: ["TCP", 179], HSRP: ["UDP", 1985], RIPng: ["UDP", 521], RADIUS: ["UDP", 1645], CAPWAP: ["UDP", 5246], SCCP: ["TCP", 2000], H323: ["TCP", 1720], TCP: ["TCP", 1234], UDP: ["UDP", 5000] };
const OVER_IP = { EIGRP: 88, OSPF: 89, GRE: 47, IPv6: 41 };      // these go straight into IP, without a port: ends[2] is what the message says
// Without IP: PAP, CHAP and LCP travel in PPP, PPPoE and EAP (802.1X) in Ethernet. A hop that begins with "PPP", "HDLC" or "DLCI 102" is a serial cable: no MAC addresses there.
const IN_PPP = { LCP: "0xC021", PAP: "0xC023", CHAP: "0xC223" }, SERIAL = { PPP: "PPP", HDLC: "HDLC", DLCI: "Frame Relay" };
function openPacket(k) {
  playing = solo = false; button();
  // ends = who wrote the message and who it is for, when a hub or switch carries it part of the way
  // hop = [from MAC, to MAC or "all", TTL, from IP, to IP, VLAN label on a trunk] on this part of the way, when a router is in between
  const f = lab.steps[step].flow[k], [a, to, kind, , way, ends, hop] = f, b = [to].flat().join(", "), p = lab.nodes[ends?.[0] || a], q = lab.nodes[ends?.[1] || to], P = T.pk, arp = kind === "ARP", app = APPS[kind], bare = OVER_IP[kind], port = app?.[1], ask = way === "req", noIp = kind === "PPPoE" || kind === "EAP" || kind in IN_PPP, wan = SERIAL[(hop?.[0] || "").split(" ")[0]], oe = hop?.[5] === "PPPoE", hello = kind === "CDP" || kind === "LLDP", v6 = (hop?.[3] || p.ip || "").includes(":");
  const everyone = `FFFF.FFFF.FFFF (${P.all})`, row = ([x, y]) => !y ? "" : `<div><dt>${x}</dt><dd>${y}</dd></div>`, facts = r => `<dl class="facts">${r.map(row).join("")}</dl>`;
  const box = (t, note, r, inner = "") => `<section class="layer"><h3>${t}</h3>${note ? `<p>${note}</p>` : ""}${facts(r)}${inner}</section>`;
  const eth = wan ? [...(wan === "Frame Relay" ? [["DLCI", hop[0].slice(5)]] : []), [P.type, IN_PPP[kind] ? `${kind} (${IN_PPP[kind]})` : `IPv4 (${wan === "PPP" ? "0x0021" : "0x0800"})`]] : [[P.dm, arp && ask || hop?.[1] === "all" ? everyone : hop?.[1] || q.mac], [P.sm, hop?.[0] || p.mac], ...(hop?.[5] && !oe ? [[{ hi: "VLAN लेबल", bn: "VLAN লেবেল" }[pref.lang] || "VLAN label", `VLAN ${hop[5]} (802.1Q)`]] : []), [P.type, kind === "PPPoE" ? "PPPoE discovery (0x8863)" : kind === "EAP" ? "802.1X (0x888E)" : oe || noIp ? "PPPoE session (0x8864)" : hello ? "CDP (SNAP 0x2000)" : arp ? "ARP (0x0806)" : v6 ? "IPv6 (0x86DD)" : "IPv4 (0x0800)"]];
  // CDP goes straight into the Ethernet frame, without IP: ends = [who says hello, a neighbour, the port it leaves from]
  const W = { hi: ["डिवाइस का नाम", "भेजने वाला पोर्ट", "डिवाइस का IP पता", "याद रखने का समय", "180 सेकंड"], bn: ["ডিভাইসের নাম", "পাঠানোর পোর্ট", "ডিভাইসের IP ঠিকানা", "মনে রাখার সময়", "180 সেকেন্ড"] }[pref.lang] || ["Device name", "Port it leaves from", "IP address of the device", "Keep it for", "180 seconds"];
  const inner = noIp ? box(kind, "", [[P.data, ends[2]]]) : hello ? box(kind, "", [[W[0], ends[0]], [W[1], ends[2]], [W[2], p.ip], [W[3], W[4]]]) : arp ? box(P.arp, "", [[P.op, `${ask ? P.req : P.rep} (${ask ? 1 : 2})`], [P.sIp, p.ip], [P.sMac, p.mac], [P.tIp, q.ip], [P.tMac, ask ? `0000.0000.0000 (${P.unk})` : q.mac]])
    : box(P.ip, P.ipN, [[P.si, hop?.[3] || p.ip], [P.di, hop?.[4] || q.ip], [P.ttl, `${hop?.[2] || (/router|switch/.test(p.kind) ? 255 : ask && lab.ttl || 128)} (TTL)`], ...(kind === "IoT" ? [] : [[P.type, port ? (app[0] === "TCP" ? "TCP (6)" : "UDP (17)") : bare ? `${kind} (${bare})` : v6 ? "ICMPv6 (58)" : "ICMP (1)"]])], kind === "IoT" ? box(kind, "", [[P.data, ends[2]]]) : port ? box(kind, "", [[kind === "TELNET" || kind === "SSH" ? P.port : { hi: "पोर्ट", bn: "পোর্ট" }[pref.lang] || "Port", `${app[0]} ${port}`], [P.data, port === 22 ? P.enc : ends[2]]]) : bare ? box(kind, "", [[P.data, ends[2]]]) : box(P.icmp, "", [[P.op, ends?.[2] || `${ask ? P.req : P.rep} (type ${v6 ? ask ? 128 : 129 : ask ? 8 : 0})`]]));
  $("#dMain").innerHTML = `<h2>${a} → ${b}: ${esc(st(step).say?.[k] || f[3])}</h2><p>${T.insideLead}</p>${/^(RFID|SIGNAL)$/.test(kind) ? box(kind, "", [[P.data, ends[2]]]) : box(wan || P.eth, wan ? "" : P.ethN, eth, inner)}<div class="btns"><button type="button" class="main" data-shut>${T.close}</button></div>`;
  $("#dMain").showModal(); $("#dMain").scrollTop = 0;
}

/* ---------- quiz ---------- */
let quiz = null;
function openQuiz() { if (!lab) return; playing = solo = false; button(); quiz = { i: 0, ok: 0, pick: null }; drawQuiz(); $("#dMain").showModal(); }
function drawQuiz() {
  const Q = lab.test, all = tr(lab, "test"), d = $("#dMain");
  if (quiz.i >= Q.length) {
    if (quiz.ok > (scores[num] ?? -1)) { scores[num] = quiz.ok; save("quiz", scores); quizLabel(); }
    d.innerHTML = `<h2>${T.test}</h2><p class="score">${T.score(quiz.ok, Q.length)}</p><div class="pbar"><i style="width:${quiz.ok / Q.length * 100}%"></i></div>${quiz.ok === Q.length ? `<p>${T.perfect}</p>` : ""}<div class="btns">${nextButton()}<button type="button" id="qAgain">${T.again}</button><button type="button" data-shut>${T.close}</button></div>`;
  } else {
    const q = all[quiz.i], right = Q[quiz.i].a, p = quiz.pick;
    d.innerHTML = `<p>${T.check(quiz.i + 1, Q.length)}</p><h2>${esc(q.q)}</h2><div class="opts">${q.o.map((o, k) => `<button type="button" data-pick="${k}" ${p === null ? "" : "disabled"} class="${p === null ? "" : k === right ? "yes" : k === p ? "no" : ""}">${esc(o)}${p === null ? "" : k === right ? " ✓" : k === p ? " ✗" : ""}</button>`).join("")}</div>
      <div aria-live="polite">${p === null ? "" : `<div class="why"><b>${p === right ? T.right : T.wrong}</b> ${esc(q.w)}</div>`}</div><div class="btns">${p === null ? "" : `<button type="button" class="main" id="qNext">${T.next}</button>`}<button type="button" data-shut>${T.close}</button></div>`;
  }
  $("#qNext")?.focus();
}
function pick(k) { if (quiz.pick !== null) return; quiz.pick = k; if (k === lab.test[quiz.i].a) quiz.ok++; drawQuiz(); }
function quizLabel() { const e = $("#best"); if (e) e.textContent = num in scores ? `${T.best}: ${scores[num]}/${lab.test.length}` : ""; }

/* ---------- printable sheet ---------- */
function pageSheet(L, n) {
  const g = k => tr(L, k), S = g("steps"), D = `labs/${READY[n]}/`;
  document.title = `${n}. ${g("title")} | ${SITE}`;
  $("#mid").innerHTML = `<article class="page sheet"><div class="btns noprint"><button type="button" class="main" id="print">${T.print}</button><a class="btn" href="#/${n}">${T.backLab}</a></div>
    <h1>${n}. ${esc(g("title"))}</h1><p><b>${T.goal}:</b> ${esc(g("goal"))}</p><p><b>${T.example}:</b> ${esc(g("example"))}</p><p><b>${T.need}:</b> ${esc(g("need"))}</p>
    ${L.nodes ? `<h2>${T.addr}</h2><table><tr><th>${T.device}</th><th>IP</th></tr>${Object.entries(L.nodes).filter(x => x[1].ip).map(([k, v]) => `<tr><td>${k}</td><td>${v.ip}</td></tr>`).join("")}</table>` : ""}
    <h2>${T.steps}</h2>${L.steps.map((s, i) => { const [x, y, w, h] = s.hi || []; return `<section class="pstep">${s.draw ? "<div></div>" : `<div class="pimg"><img src="${D}${s.img}.webp" alt="" width="1366" height="728"><i style="left:${x / 13.66}%;top:${y / 7.28}%;width:${w / 13.66}%;height:${h / 7.28}%"></i></div>`}<div><h3>${i + 1}. ${esc(S[i].t)}</h3><ol>${S[i].do.map(d => `<li>${esc(d)}</li>`).join("")}</ol>${s.cmd ? `<p><code>${esc(s.cmd)}</code></p>` : ""}<p>${esc(S[i].why)}</p></div></section>`; }).join("")}
    <h2>${T.fix}</h2>${g("fix").map(f => `<p><b>${esc(f[0])}:</b> ${esc(f[1])}</p>`).join("")}
    <h2>${T.test}</h2><ol class="ptest">${g("test").map(q => `<li>${esc(q.q)}<br>${q.o.map((o, k) => `<span>${"ABCD"[k]}. ${esc(o)}</span>`).join("")}</li>`).join("")}</ol>
    <h2>${T.answers}</h2><p>${L.test.map((q, i) => `${i + 1}. ${"ABCD"[q.a]}`).join(", ")}</p><p class="by">${T.by} Santanu, iamsantanu21.github.io</p></article>`;
}
async function printSheet() { await Promise.all($$(".sheet img").map(i => i.decode().catch(() => { }))); print(); }

/* ---------- guide, opened with the Help button ---------- */
// Drawn again by chrome() when the language changes, so it stays open in the new language.
function drawHelp() {
  $("#dHelp").innerHTML = `<div class="glang"><div role="group" aria-label="${T.language}">${Object.entries(TEXT).map(([k, v]) => `<button type="button" lang="${k}" data-set="lang" data-val="${k}" aria-pressed="${pref.lang === k}">${v.name}</button>`).join("")}</div><button type="button" class="cross" data-shut title="${T.close}" aria-label="${T.close}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 5l14 14M19 5 5 19"/></svg></button></div>
    <div class="gbody"><h2 id="gHead">${T.gHead}</h2><ol class="guide">${T.guide.map(t => `<li><span>${t.replace("{zoom}", icon.zoom)}</span></li>`).join("")}</ol>
    <p class="dev">${T.dev('<a href="https://iamsantanu21.github.io/" target="_blank" rel="noopener">Santanu</a>')}</p>
    <details class="thanks"><summary>${T.voices}</summary><p lang="en">English and Hindi: <a href="https://huggingface.co/hexgrad/Kokoro-82M" target="_blank" rel="noopener">Kokoro-82M</a> by hexgrad, Apache 2.0. Bengali: <a href="https://huggingface.co/sulabhkatiyar/indic-tiny-tts-bengali" target="_blank" rel="noopener">Indic Tiny TTS</a> by Sulabh Katiyar, trained on the <a href="https://huggingface.co/datasets/ai4bharat/Rasa" target="_blank" rel="noopener">Rasa dataset</a> by AI4Bharat, both <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener">CC BY 4.0</a>. Pauses shortened.</p></details></div>`;
}
function openHelp() { if ($("dialog[open]")) return; playing = solo = false; if (lab) button(); voice.stop(); drawHelp(); $("#dHelp").showModal(); $("#dHelp").scrollTop = 0; }

/* ---------- zoom the picture ---------- */
const ZOOMS = [1, 1.5, 2, 3, 4];
let zoom = 1, drag = null;
// Zooms and keeps the point (fx, fy), given as fractions of the picture, in the middle.
function setZoom(z, fx, fy) {
  const B = $("#zBox"), I = $("#big");
  fx ??= (B.scrollLeft + B.clientWidth / 2) / I.offsetWidth; fy ??= (B.scrollTop + B.clientHeight / 2) / I.offsetHeight;
  zoom = z; $("#dImg").style.setProperty("--z", z); $("#dImg").classList.toggle("near", z > 1);
  B.scrollLeft = fx * I.offsetWidth - B.clientWidth / 2; B.scrollTop = fy * I.offsetHeight - B.clientHeight / 2;
  $("#zNow").textContent = z * 100 + "%"; $("#zOut").disabled = z === ZOOMS[0]; $("#zIn").disabled = z === ZOOMS.at(-1);
}
const zoomBy = d => setZoom(ZOOMS[Math.max(0, Math.min(ZOOMS.length - 1, ZOOMS.indexOf(zoom) + d))]);
function openZoom() {
  if (!lab || raw(step).draw || $("dialog[open]")) return;
  const [x, y, w, h] = lab.steps[step].hi;
  $("#big").src = $("#img").src; $("#big").alt = $("#img").alt; $("#dImg").showModal();
  setZoom(innerWidth <= 760 ? 3 : 1, (x + w / 2) / 1366, (y + h / 2) / 728);   // on a phone, start close to the marked spot
}
// Click to zoom in on a spot or back out. With a mouse, drag to move around; touch scrolls by itself.
function zoomClick(e) { if (drag?.moved) return; const r = $("#big").getBoundingClientRect(); setZoom(zoom > 1 ? 1 : 2, (e.clientX - r.left) / r.width, (e.clientY - r.top) / r.height); }
addEventListener("pointerdown", e => { drag = null; if (e.target.id === "big" && e.pointerType === "mouse") { e.preventDefault(); drag = { x: e.clientX, y: e.clientY, l: $("#zBox").scrollLeft, t: $("#zBox").scrollTop, on: true, moved: false }; } });
addEventListener("pointermove", e => { if (!drag?.on) return; const a = e.clientX - drag.x, b = e.clientY - drag.y; if (Math.hypot(a, b) > 5) drag.moved = true; $("#zBox").scrollLeft = drag.l - a; $("#zBox").scrollTop = drag.t - b; });
addEventListener("pointerup", () => { if (drag) drag.on = false; });
addEventListener("keydown", e => { if (!$("#dImg").open || e.ctrlKey || e.metaKey) return; if (e.key === "+" || e.key === "=") zoomBy(1); else if (e.key === "-") zoomBy(-1); });
