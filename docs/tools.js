// Port finder, binary game and command practice. Uses helpers from app.js. Texts: TEXT in i18n.js, tasks below.
const say3 = o => o[pref.lang] || o.en;

/* ---------- port finder ---------- */
const PORTS = [
  ["20, 21", "TCP", "FTP", { en: "Sends files between computers. Not encrypted.", hi: "कंप्यूटरों के बीच फ़ाइल भेजता है। सुरक्षित (encrypted) नहीं है।", bn: "কম্পিউটারের মধ্যে ফাইল পাঠায়। এনক্রিপ্ট করা নয়।" }],
  ["22", "TCP", "SSH", { en: "Controls a device from far away, safely. Also used by SFTP.", hi: "दूर से डिवाइस को सुरक्षित चलाता है। SFTP भी यही लेता है।", bn: "দূর থেকে নিরাপদে ডিভাইস চালায়। SFTP-ও এটি ব্যবহার করে।" }],
  ["23", "TCP", "Telnet", { en: "Controls a device from far away, but not safely. Use SSH instead.", hi: "दूर से डिवाइस चलाता है, पर सुरक्षित नहीं। इसकी जगह SSH लें।", bn: "দূর থেকে ডিভাইস চালায়, কিন্তু নিরাপদ নয়। বদলে SSH ব্যবহার করুন।" }],
  ["25", "TCP", "SMTP", { en: "Carries email from one mail server to another.", hi: "एक मेल सर्वर से दूसरे तक ईमेल ले जाता है।", bn: "এক মেইল সার্ভার থেকে অন্যটিতে ইমেইল নেয়।" }],
  ["49", "TCP", "TACACS+", { en: "Checks who may log in to network devices.", hi: "जाँचता है कि नेटवर्क डिवाइस में कौन लॉग इन कर सकता है।", bn: "নেটওয়ার্ক ডিভাইসে কে লগ ইন করতে পারবে তা যাচাই করে।" }],
  ["53", "UDP, TCP", "DNS", { en: "Turns a website name into an IP address, like a phone book.", hi: "वेबसाइट के नाम को IP पते में बदलता है, जैसे फ़ोन बुक।", bn: "ওয়েবসাইটের নামকে IP ঠিকানায় বদলায়, ফোন বইয়ের মতো।" }],
  ["67, 68", "UDP", "DHCP", { en: "Gives each device an IP address by itself.", hi: "हर डिवाइस को अपने आप IP पता देता है।", bn: "প্রতিটি ডিভাইসকে নিজে থেকে IP ঠিকানা দেয়।" }],
  ["69", "UDP", "TFTP", { en: "A very simple way to copy files, often for router backups.", hi: "फ़ाइल कॉपी करने का बहुत सरल तरीक़ा, अक्सर राउटर के बैकअप के लिए।", bn: "ফাইল কপি করার খুব সহজ উপায়, প্রায়ই রাউটারের ব্যাকআপে লাগে।" }],
  ["80", "TCP", "HTTP", { en: "Opens web pages without encryption.", hi: "बिना encryption के वेब पेज खोलता है।", bn: "এনক্রিপশন ছাড়া ওয়েব পেজ খোলে।" }],
  ["88", "UDP, TCP", "Kerberos", { en: "Proves who you are in a Windows company network.", hi: "Windows वाले कंपनी नेटवर्क में आपकी पहचान साबित करता है।", bn: "Windows-এর অফিস নেটওয়ার্কে আপনার পরিচয় প্রমাণ করে।" }],
  ["110", "TCP", "POP3", { en: "Downloads your email to one device.", hi: "ईमेल को एक डिवाइस पर डाउनलोड करता है।", bn: "ইমেইল একটি ডিভাইসে ডাউনলোড করে।" }],
  ["123", "UDP", "NTP", { en: "Keeps all clocks at the same time.", hi: "सभी घड़ियों का समय एक जैसा रखता है।", bn: "সব ঘড়ির সময় এক রাখে।" }],
  ["143", "TCP", "IMAP", { en: "Reads email that stays on the server.", hi: "सर्वर पर रखी ईमेल पढ़ता है।", bn: "সার্ভারে থাকা ইমেইল পড়ে।" }],
  ["161, 162", "UDP", "SNMP", { en: "Watches the health of network devices. 162 is for alerts.", hi: "नेटवर्क डिवाइस की सेहत देखता है। 162 चेतावनी के लिए है।", bn: "নেটওয়ার্ক ডিভাইসের অবস্থা দেখে। 162 সতর্কবার্তার জন্য।" }],
  ["179", "TCP", "BGP", { en: "Joins the big networks that make up the internet.", hi: "उन बड़े नेटवर्कों को जोड़ता है जिनसे इंटरनेट बनता है।", bn: "যে বড় নেটওয়ার্কগুলো দিয়ে ইন্টারনেট তৈরি, সেগুলো জোড়ে।" }],
  ["389", "TCP, UDP", "LDAP", { en: "Looks up users and groups in a company directory.", hi: "कंपनी की सूची में यूज़र और समूह ढूँढता है।", bn: "অফিসের তালিকায় ব্যবহারকারী ও দল খোঁজে।" }],
  ["443", "TCP, UDP", "HTTPS", { en: "Opens web pages safely. The browser shows a lock.", hi: "वेब पेज सुरक्षित खोलता है। ब्राउज़र ताला दिखाता है।", bn: "নিরাপদে ওয়েব পেজ খোলে। ব্রাউজার তালা দেখায়।" }],
  ["445", "TCP", "SMB", { en: "Shares files and printers in Windows.", hi: "Windows में फ़ाइल और प्रिंटर साझा करता है।", bn: "Windows-এ ফাইল ও প্রিন্টার শেয়ার করে।" }],
  ["514", "UDP", "Syslog", { en: "Sends messages from devices to one log server.", hi: "डिवाइस के संदेश एक लॉग सर्वर पर भेजता है।", bn: "ডিভাইসের বার্তা একটি লগ সার্ভারে পাঠায়।" }],
  ["587", "TCP", "SMTP", { en: "Sends email from your mail app to the server.", hi: "आपके मेल ऐप से सर्वर तक ईमेल भेजता है।", bn: "আপনার মেইল অ্যাপ থেকে সার্ভারে ইমেইল পাঠায়।" }],
  ["636", "TCP", "LDAPS", { en: "LDAP with encryption.", hi: "encryption वाला LDAP।", bn: "এনক্রিপশন সহ LDAP।" }],
  ["989, 990", "TCP", "FTPS", { en: "FTP with encryption.", hi: "encryption वाला FTP।", bn: "এনক্রিপশন সহ FTP।" }],
  ["993", "TCP", "IMAPS", { en: "IMAP with encryption.", hi: "encryption वाला IMAP।", bn: "এনক্রিপশন সহ IMAP।" }],
  ["995", "TCP", "POP3S", { en: "POP3 with encryption.", hi: "encryption वाला POP3।", bn: "এনক্রিপশন সহ POP3।" }],
  ["1433", "TCP", "Microsoft SQL Server", { en: "Talks to a Microsoft database.", hi: "Microsoft के डेटाबेस से बात करता है।", bn: "Microsoft ডেটাবেসের সঙ্গে কথা বলে।" }],
  ["1812, 1813", "UDP", "RADIUS", { en: "Checks logins for Wi-Fi and VPN, and records them.", hi: "Wi-Fi और VPN के लॉग इन जाँचता और लिखता है।", bn: "Wi-Fi ও VPN-এর লগ ইন যাচাই করে ও লিখে রাখে।" }],
  ["3306", "TCP", "MySQL", { en: "Talks to a MySQL database.", hi: "MySQL डेटाबेस से बात करता है।", bn: "MySQL ডেটাবেসের সঙ্গে কথা বলে।" }],
  ["3389", "TCP, UDP", "RDP", { en: "Shows and controls a Windows desktop from far away.", hi: "दूर से Windows की स्क्रीन दिखाता और चलाता है।", bn: "দূর থেকে Windows-এর স্ক্রিন দেখায় ও চালায়।" }],
  ["5060, 5061", "UDP, TCP", "SIP", { en: "Starts and ends internet phone calls. 5061 is encrypted.", hi: "इंटरनेट फ़ोन कॉल शुरू और बंद करता है। 5061 encrypted है।", bn: "ইন্টারনেট ফোন কল শুরু ও শেষ করে। 5061 এনক্রিপ্ট করা।" }],
  ["5432", "TCP", "PostgreSQL", { en: "Talks to a PostgreSQL database.", hi: "PostgreSQL डेटाबेस से बात करता है।", bn: "PostgreSQL ডেটাবেসের সঙ্গে কথা বলে।" }],
  ["8080", "TCP", "HTTP", { en: "A common second port for web servers and tests.", hi: "वेब सर्वर और टेस्ट के लिए आम दूसरा पोर्ट।", bn: "ওয়েব সার্ভার ও পরীক্ষার জন্য প্রচলিত দ্বিতীয় পোর্ট।" }]
];
let portQ = "";
function pagePorts() {
  $("#mid").innerHTML = `<section class="page"><h1>${T.ports}</h1><p>${T.portsLead}</p><input type="search" id="pq" class="field" autocomplete="off" placeholder="${T.portsFind}" aria-label="${T.portsFind}" value="${esc(portQ)}"><div id="pOut" aria-live="polite"></div></section>`;
  const run = () => {
    portQ = $("#pq").value; const q = portQ.trim().toLowerCase(), n = /^\d+$/.test(q) ? +q : null;
    const nums = p => p[0].split(", "), exact = n === null ? [] : PORTS.filter(p => nums(p).includes(String(n)));
    const found = exact.length ? exact : PORTS.filter(p => !q || (n !== null ? nums(p).some(x => x.startsWith(q)) : `${p[2]} ${p[1]} ${say3(p[3])} ${p[3].en}`.toLowerCase().includes(q)));
    const about = n === null ? "" : n > 65535 ? T.portBad : `${exact.length ? "" : T.portNone(n) + " "}${n < 1024 ? T.portWell : n < 49152 ? T.portReg : T.portDyn}`;
    $("#pOut").innerHTML = `${about ? `<p>${about}</p>` : found.length ? "" : `<p>${T.portNo}</p>`}<dl class="words ports">${found.map(p => `<div><dt><b>${p[0]}</b><span>${p[2]}</span><small>${p[1]}</small></dt><dd>${esc(say3(p[3]))}</dd></div>`).join("")}</dl>`;
  };
  $("#pq").oninput = run; run();
}

/* ---------- binary game ---------- */
const BITS = [128, 64, 32, 16, 8, 4, 2, 1], ROUND = 60;
let bin = { way: "make", on: false, timed: false, n: 0, bits: 0, score: 0, end: 0, over: false }, binBest = read("binary", {}), binTimer = 0;
function binNew() { let n; do n = 1 + Math.floor(Math.random() * 255); while (n === bin.n); bin.n = n; bin.bits = 0; }
function pageBinary() {
  const g = bin, make = g.way === "make";
  const ways = [["make", T.binMake], ["read", T.binRead]].map(([k, t]) => `<button type="button" data-way="${k}" aria-pressed="${g.way === k}">${t}</button>`).join("");
  const cells = BITS.map((v, i) => { const on = (make ? g.bits : g.n) & v ? 1 : 0; return `<${make ? `button type="button" data-bit="${v}" aria-pressed="${!!on}" aria-label="${v}"` : "div"} class="bit${on ? " on" : ""}"><small>${v}</small><b>${on}</b></${make ? "button" : "div"}>`; }).join("");
  $("#mid").innerHTML = `<section class="page${g.on || g.over ? " still" : ""}" id="binary"><h1>${T.bin}</h1><p>${T.binLead}</p><div class="pick" role="group" aria-label="${T.bin}">${ways}</div>
    ${g.on ? `<div class="game"><div class="gtop"><span>${T.binScore}: <b id="gScore">${g.score}</b></span>${g.timed ? `<span><b id="gTime"></b></span>` : ""}</div>
      <p class="ask">${make ? T.binAskMake(`<b>${g.n}</b>`) : T.binAskRead}</p><div class="bitrow">${cells}</div>
      ${make ? `<p id="gSum">${T.binSum}: <b>0</b></p>` : `<input id="gIn" class="field" inputmode="numeric" maxlength="3" autocomplete="off" aria-label="${T.binType}" placeholder="${T.binType}">`}
      <p id="gSay" aria-live="polite"></p><div class="btns"><button type="button" id="gShow">${T.answer}</button><button type="button" id="gStop">${T.binStop}</button></div></div>`
    : `${g.over ? `<div class="game" aria-live="polite"><p class="score">${T.binDone(g.score)}</p><p>${T.best}: ${binBest[g.way] || 0}</p></div>` : `<div class="game"><p>${T.binHow}</p><p class="mono">45 = 32 + 8 + 4 + 1 = 00101101</p></div>`}
      <div class="btns"><button type="button" class="main" id="gRace">${g.over ? T.again : T.binRace}</button><button type="button" id="gFree">${T.binFree}</button></div>${!g.over && binBest[g.way] ? `<p>${T.best}: ${binBest[g.way]}</p>` : ""}`}</section>`;
  const start = timed => { Object.assign(g, { on: true, timed, score: 0, over: false, end: Date.now() + ROUND * 1000 }); binNew(); pageBinary(); };
  const stop = over => { clearInterval(binTimer); if (g.timed && g.score > (binBest[g.way] || 0)) { binBest[g.way] = g.score; save("binary", binBest); } Object.assign(g, { on: false, over }); pageBinary(); };
  const won = () => { g.score++; $("#gScore").textContent = g.score; $("#gSay").textContent = T.right; $(".bitrow").classList.add("good"); const n = g.n; setTimeout(() => { if (g.on && g.n === n && $("#binary")) { binNew(); pageBinary(); } }, 450); };
  $$("[data-way]").forEach(b => b.onclick = () => { clearInterval(binTimer); Object.assign(g, { way: b.dataset.way, on: false, over: false }); pageBinary(); $(`[data-way=${g.way}]`).focus(); });
  if (!g.on) { $("#gRace").onclick = () => start(true); $("#gFree").onclick = () => start(false); return; }
  let shown = false, ok = false;
  $("#gStop").onclick = () => stop(g.timed);
  $("#gShow").onclick = () => {
    if (ok) return; if (shown) { binNew(); return pageBinary(); }
    shown = true; $("#gSay").textContent = `${g.n} = ${BITS.filter(v => g.n & v).join(" + ")} = ${g.n.toString(2).padStart(8, "0")}`; $("#gShow").textContent = T.next;
  };
  $$("[data-bit]").forEach(b => b.onclick = () => {
    if (ok || shown) return; const v = +b.dataset.bit; g.bits ^= v; const on = !!(g.bits & v);
    b.classList.toggle("on", on); b.setAttribute("aria-pressed", on); $("b", b).textContent = +on; $("#gSum b").textContent = g.bits;
    if (g.bits === g.n) { ok = true; won(); }
  });
  if (make && g.bits) $("#gSum b").textContent = g.bits;
  if (!make) { $("#gIn").focus({ preventScroll: true }); $("#gIn").oninput = e => { if (!ok && !shown && +e.target.value === g.n) { ok = true; won(); } }; }
  clearInterval(binTimer);
  if (g.timed) {
    const tickle = () => {
      if (!$("#binary")) { clearInterval(binTimer); Object.assign(g, { on: false, over: false }); return; }   // the visitor left the page
      const left = Math.ceil((g.end - Date.now()) / 1000); if (left <= 0) return stop(true);
      $("#gTime").textContent = T.binLeft(left);
    };
    binTimer = setInterval(tickle, 250); tickle();
  }
}

/* ---------- command practice: a small copy of a Cisco switch or router ---------- */
// Command words can be shortened, as on a real device. <x> is something the learner types.
const CMDS = {
  user: ["enable", "exit", "show ip interface brief", "show vlan brief"],
  priv: ["configure terminal", "copy running-config startup-config", "disable", "enable", "exit", "show ip interface brief", "show running-config", "show vlan brief", "write", "write memory"],
  config: ["enable secret <text>", "end", "exit", "hostname <word>", "interface <port>", "line console <zero>", "no hostname", "no vlan <vlan>", "service password-encryption", "vlan <vlan>"],
  if: ["description <text>", "end", "exit", "ip address <ip> <mask>", "no ip address", "no shutdown", "shutdown", "switchport access vlan <vlan>", "switchport mode access", "switchport mode trunk"],
  vlan: ["end", "exit", "name <word>"],
  line: ["end", "exit", "login", "password <text>"]
};
const TAIL = { user: ">", priv: "#", config: "(config)#", if: "(config-if)#", vlan: "(config-vlan)#", line: "(config-line)#" };
const okMask = n => n !== null && n > 0 && (4294967296 - n & 4294967295 - n) === 0;
const PARAM = {
  "<word>": t => /^[A-Za-z][\w-]*$/.test(t), "<text>": () => true, "<zero>": t => t === "0", "<vlan>": t => /^\d+$/.test(t) && +t > 0 && +t < 4095,
  "<ip>": t => parseIp(t) !== null, "<mask>": t => okMask(parseIp(t)), "<port>": t => !!portName(t)
};
function portName(t) {
  const m = /^([a-z]+)\s*(\d+(?:\/\d+)?)$/i.exec(t), w = m && ["FastEthernet", "GigabitEthernet", "Vlan"].find(x => x.toLowerCase().startsWith(m[1].toLowerCase()));
  return w ? w + m[2] : null;
}
class Device {
  constructor(kind) {
    this.kind = kind; this.name = kind === "router" ? "Router" : "Switch"; this.mode = "user"; this.on = null; this.wait = null; this.saved = false; this.scramble = false; this.secret = ""; this.con = { password: "", login: false };
    this.ports = {}; this.vlans = kind === "switch" ? { 1: "default" } : {};
    const add = (n, up, link) => this.ports[n] = { up, link, ip: "", mask: "", text: "", mode: "", vlan: 1 };
    if (kind === "router") { add("GigabitEthernet0/0", false, true); add("GigabitEthernet0/1", false, false); }
    else { for (const i of [1, 2, 3, 4]) add(`FastEthernet0/${i}`, true, i < 3); add("Vlan1", false, true); }
  }
  get prompt() { return this.wait === "secret" ? "Password: " : this.wait === "copy" ? "Destination filename [startup-config]? " : this.name + TAIL[this.mode]; }
  allowed(mode) { return CMDS[mode].filter(c => this.kind === "switch" || !/vlan|switchport/.test(c)); }
  // Finds the command. Gives {cmd, args} or {bad: "no" | "short" | "two", at: position of the wrong word}.
  read(line, mode) {
    line = line.replace(/\b([fgv][a-z]*)\s+(\d+(?:\/\d+)?)\b/gi, (m, a, b, i) => /(^|\s)int[a-z]*\s+$/i.test(line.slice(0, i)) && portName(a + b) ? a + b + " ".repeat(m.length - a.length - b.length) : m);
    const words = [...line.matchAll(/\S+/g)]; let left = this.allowed(mode).map(c => ({ c, w: c.split(" "), args: [] }));
    for (let i = 0; i < words.length; i++) {
      const t = words[i][0], low = t.toLowerCase(), at = words[i].index;
      if (left.some(x => x.w[i] === "<text>")) { left = left.filter(x => x.w[i] === "<text>"); left[0].args.push(line.slice(at).trim()); return { cmd: left[0].c, args: left[0].args }; }
      const names = new Set(left.map(x => x.w[i]).filter(w => w && w[0] !== "<" && w.startsWith(low)));
      if (names.has(low)) { names.clear(); names.add(low); }
      if (names.size > 1) return { bad: "two", at };
      const next = names.size ? left.filter(x => names.has(x.w[i])) : left.filter(x => x.w[i]?.[0] === "<" && PARAM[x.w[i]](t)).map(x => ({ ...x, args: [...x.args, t] }));
      if (!next.length) return { bad: "no", at }; left = next;
    }
    const hit = left.find(x => x.w.length === words.length); return hit ? { cmd: hit.c, args: hit.args } : { bad: "short", at: 0 };
  }
  find(line) {   // inside a port, VLAN or line, the main settings commands work too
    const r = this.read(line, this.mode); if (r.bad !== "no" || !["if", "vlan", "line"].includes(this.mode)) return r;
    const q = this.read(line, "config"); return q.bad === "no" ? (q.at > r.at ? q : r) : { ...q, up: true };
  }
  run(line) {    // returns {out: text for the screen, cmd, bad}
    const w = this.wait; this.wait = null;
    if (w === "secret") { if (line !== this.secret) return { out: "% Bad secrets" }; this.mode = "priv"; return { out: "", cmd: "enable" }; }
    if (w === "copy") { this.saved = true; return { out: "Building configuration...\n[OK]", cmd: "copy running-config startup-config" }; }
    if (!line.trim()) return { out: "" };
    const doing = /^\s*do\s+/i.exec(line), inner = doing && !["user", "priv"].includes(this.mode), r = inner ? this.read(line.slice(doing[0].length), "priv") : this.find(line);
    if (r.bad === "two") return { out: `% Ambiguous command:  "${line.trim()}"`, bad: "two" };
    if (r.bad === "short") return { out: "% Incomplete command.", bad: "short" };
    if (r.bad) return { out: `${" ".repeat(this.prompt.length + r.at + (inner ? doing[0].length : 0))}^\n% Invalid input detected at '^' marker.`, bad: "no" };
    if (inner && !r.cmd.startsWith("show") && !/^(write|copy)/.test(r.cmd)) return { out: "% Invalid input detected at '^' marker.", bad: "no" };
    if (r.up) this.mode = "config";
    return { out: this.does(r.cmd, r.args) || "", cmd: r.cmd };
  }
  does(c, [a, b] = []) {
    const p = this.ports[this.on];
    switch (c) {
      case "enable": if (this.mode === "user" && this.secret) this.wait = "secret"; else this.mode = "priv"; return;
      case "disable": this.mode = "user"; return;
      case "configure terminal": this.mode = "config"; return "Enter configuration commands, one per line.  End with CNTL/Z.";
      case "end": this.mode = "priv"; return "%SYS-5-CONFIG_I: Configured from console by console";
      case "exit": { const from = this.mode; this.mode = { user: "user", priv: "user", config: "priv" }[from] || "config"; return from === "config" ? "%SYS-5-CONFIG_I: Configured from console by console" : ""; }
      case "hostname <word>": this.name = a; return;
      case "no hostname": this.name = this.kind === "router" ? "Router" : "Switch"; return;
      case "enable secret <text>": this.secret = a; return;
      case "service password-encryption": this.scramble = true; return;
      case "line console <zero>": this.mode = "line"; return;
      case "password <text>": this.con.password = a; return;
      case "login": this.con.login = true; return this.con.password ? "" : "% Login disabled on line 0, until 'password' is set";
      case "vlan <vlan>": this.vlans[+a] ||= "VLAN" + a.padStart(4, "0"); this.on = +a; this.mode = "vlan"; return;
      case "no vlan <vlan>": if (+a === 1) return "%Default VLAN 1 may not be deleted."; delete this.vlans[+a]; return;
      case "name <word>": this.vlans[this.on] = a; return;
      case "interface <port>": { const n = portName(a); if (!this.ports[n]) { this.mode = "config"; return "%Invalid interface type and number"; } this.on = n; this.mode = "if"; return; }
      case "description <text>": p.text = a; return;
      case "ip address <ip> <mask>": if (this.kind === "switch" && this.on !== "Vlan1") return "% Invalid input detected at '^' marker."; p.ip = a; p.mask = b; return;
      case "no ip address": p.ip = p.mask = ""; return;
      case "shutdown": if (!p.up) return; p.up = false; return `%LINK-5-CHANGED: Interface ${this.on}, changed state to administratively down`;
      case "no shutdown": if (p.up) return; p.up = true; return `%LINK-5-CHANGED: Interface ${this.on}, changed state to ${p.link ? "up" : "down"}` + (p.link ? `\n%LINEPROTO-5-UPDOWN: Line protocol on Interface ${this.on}, changed state to up` : "");
      case "switchport mode access": case "switchport mode trunk": p.mode = c.split(" ")[2]; return;
      case "switchport access vlan <vlan>": { p.vlan = +a; if (this.vlans[+a]) return; this.vlans[+a] = "VLAN" + a.padStart(4, "0"); return `% Access VLAN does not exist. Creating vlan ${+a}`; }
      case "write": case "write memory": this.saved = true; return "Building configuration...\n[OK]";
      case "copy running-config startup-config": this.wait = "copy"; return;
      case "show ip interface brief": return ["Interface".padEnd(23) + "IP-Address".padEnd(16) + "OK? Method Status                Protocol", ...Object.entries(this.ports).map(([n, x]) => n.padEnd(23) + (x.ip || "unassigned").padEnd(16) + "YES " + (x.ip ? "manual " : "unset  ") + (!x.up ? "administratively down " : x.link ? "up                    " : "down                  ") + (x.up && x.link ? "up" : "down"))].join("\n");
      case "show vlan brief": return ["VLAN Name                 Status    Ports", "---- -------------------- --------- -------------------------------", ...Object.entries(this.vlans).map(([v, n]) => v.padEnd(5) + n.padEnd(21) + "active    " + Object.entries(this.ports).filter(([k, x]) => k[0] === "F" && x.vlan === +v && x.mode !== "trunk").map(([k]) => k.replace("FastEthernet", "Fa")).join(", "))].join("\n");
      case "show running-config": return this.config();
    }
  }
  config() {
    const o = ["Building configuration...", "", "Current configuration:", "!"], bar = "!";
    if (this.scramble) o.push("service password-encryption"); o.push(`hostname ${this.name}`, bar);
    if (this.secret) o.push("enable secret 5 $1$mERr$" + scrambled(this.secret), bar);
    for (const [n, x] of Object.entries(this.ports)) {
      o.push(`interface ${n}`); if (x.text) o.push(` description ${x.text}`);
      if (x.vlan > 1) o.push(` switchport access vlan ${x.vlan}`); if (x.mode) o.push(` switchport mode ${x.mode}`);
      if (n[0] !== "F") o.push(x.ip ? ` ip address ${x.ip} ${x.mask}` : " no ip address"); if (!x.up) o.push(" shutdown"); o.push(bar);
    }
    o.push("line con 0"); if (this.con.password) o.push(this.scramble ? ` password 7 ${type7(this.con.password)}` : ` password ${this.con.password}`); if (this.con.login) o.push(" login");
    return [...o, bar, "end"].join("\n");
  }
  help(line) {   // the ? key
    const parts = line.trimStart().split(/\s+/), last = parts.pop().toLowerCase(), out = new Set();
    for (const m of ["if", "vlan", "line"].includes(this.mode) && !parts.length && !last ? [this.mode] : [this.mode, ...(["if", "vlan", "line"].includes(this.mode) ? ["config"] : [])]) for (const c of this.allowed(m)) {
      const w = c.split(" "); if (parts.every((p, i) => w[i] && (w[i][0] === "<" || w[i].startsWith(p.toLowerCase())))) { const x = w[parts.length]; if (x === undefined) out.add("<cr>"); else if (x.startsWith(last)) out.add(x); }
    }
    return [...out].sort();
  }
}
const scrambled = s => { let h = 7, o = ""; for (let i = 0; i < 22; i++) { h = (h * 31 + s.charCodeAt(i % s.length) + i) % 9973; o += "./0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz"[h % 64]; } return o; };   // looks like a hash, only for show
const type7 = s => "08" + [...s].map((c, i) => (c.charCodeAt(0) ^ "dsfd;kfoA,.iyewrkldJKDHSUBsgvca69834ncx".charCodeAt((8 + i) % 39)).toString(16).toUpperCase().padStart(2, "0")).join("");

// Each task: say = what to do, cmd = the command, note = shown when it is done, ok = is it done? (d = device, c = last command)
const CONF = { say: { en: "Go to settings mode. It takes two commands.", hi: "सेटिंग मोड में जाएँ। इसके लिए दो कमांड चाहिए।", bn: "সেটিং মোডে যান। দুটি কমান্ড লাগবে।" }, cmd: ["enable", "configure terminal"], note: { en: "The prompt now shows (config). Here you can change settings.", hi: "अब prompt में (config) दिखता है। यहाँ सेटिंग बदल सकते हैं।", bn: "এখন prompt-এ (config) দেখা যায়। এখানে সেটিং বদলানো যায়।" }, ok: d => d.mode === "config" };
const MISSIONS = [
  { kind: "switch", t: { en: "First commands", hi: "पहले कमांड", bn: "প্রথম কমান্ড" }, tasks: [
    { say: { en: "Get full control of the switch.", hi: "स्विच का पूरा नियंत्रण लें।", bn: "সুইচের পুরো নিয়ন্ত্রণ নিন।" }, cmd: ["enable"], note: { en: "The sign > means you can only look. The sign # means full control.", hi: "> का मतलब है सिर्फ़ देख सकते हैं। # का मतलब है पूरा नियंत्रण।", bn: "> মানে শুধু দেখা যায়। # মানে পুরো নিয়ন্ত্রণ।" }, ok: d => d.mode === "priv" },
    { say: { en: "Go to settings mode.", hi: "सेटिंग मोड में जाएँ।", bn: "সেটিং মোডে যান।" }, cmd: ["configure terminal"], note: CONF.note, ok: d => d.mode === "config" },
    { say: { en: "Name the switch SW1.", hi: "स्विच का नाम SW1 रखें।", bn: "সুইচের নাম SW1 দিন।" }, cmd: ["hostname SW1"], note: { en: "The new name shows at once, at the start of the line.", hi: "नया नाम तुरंत लाइन की शुरुआत में दिखता है।", bn: "নতুন নাম সঙ্গে সঙ্গে লাইনের শুরুতে দেখা যায়।" }, ok: d => d.name === "SW1" },
    { say: { en: "Leave settings mode.", hi: "सेटिंग मोड से बाहर आएँ।", bn: "সেটিং মোড থেকে বেরিয়ে আসুন।" }, cmd: ["end"], note: { en: "end goes straight back to #. exit goes back one step at a time.", hi: "end सीधे # पर लौटाता है। exit एक-एक कदम पीछे जाता है।", bn: "end সরাসরি #-এ ফেরায়। exit এক এক ধাপ পিছনে যায়।" }, ok: d => d.mode === "priv" },
    { say: { en: "Show all ports in a short list.", hi: "सभी पोर्ट की छोटी सूची देखें।", bn: "সব পোর্টের ছোট তালিকা দেখুন।" }, cmd: ["show ip interface brief"], note: { en: "up means the port works. down means nothing is connected.", hi: "up यानी पोर्ट चल रहा है। down यानी कुछ जुड़ा नहीं है।", bn: "up মানে পোর্ট চলছে। down মানে কিছু লাগানো নেই।" }, ok: (d, c) => c === "show ip interface brief" },
    { say: { en: "Save your settings. Press Enter when it asks for a file name.", hi: "सेटिंग सेव करें। फ़ाइल का नाम पूछे तो Enter दबाएँ।", bn: "সেটিং সেভ করুন। ফাইলের নাম চাইলে Enter চাপুন।" }, cmd: ["copy running-config startup-config"], note: { en: "Without saving, a restart removes your settings.", hi: "सेव न करें तो रीस्टार्ट होने पर सेटिंग मिट जाती है।", bn: "সেভ না করলে রিস্টার্টে সেটিং মুছে যায়।" }, ok: d => d.saved }] },
  { kind: "router", t: { en: "Give a router an IP", hi: "राउटर को IP दें", bn: "রাউটারকে IP দিন" }, tasks: [CONF,
    { say: { en: "Open the port GigabitEthernet0/0.", hi: "GigabitEthernet0/0 पोर्ट खोलें।", bn: "GigabitEthernet0/0 পোর্ট খুলুন।" }, cmd: ["interface gigabitEthernet0/0"], note: { en: "The prompt shows (config-if). You are now inside one port.", hi: "Prompt में (config-if) दिखता है। अब आप एक पोर्ट के अंदर हैं।", bn: "Prompt-এ (config-if) দেখা যায়। এখন আপনি একটি পোর্টের ভিতরে।" }, ok: d => d.mode === "if" && d.on === "GigabitEthernet0/0" },
    { say: { en: "Give it the address 192.168.1.1 with the mask 255.255.255.0.", hi: "इसे 192.168.1.1 पता और 255.255.255.0 mask दें।", bn: "এটিকে 192.168.1.1 ঠিকানা ও 255.255.255.0 mask দিন।" }, cmd: ["ip address 192.168.1.1 255.255.255.0"], note: { en: "This is the address your PCs will use as their gateway.", hi: "आपके PC इसी पते को gateway की तरह इस्तेमाल करेंगे।", bn: "আপনার PC-গুলো এই ঠিকানাকেই gateway হিসেবে ব্যবহার করবে।" }, ok: d => { const p = d.ports["GigabitEthernet0/0"]; return p.ip === "192.168.1.1" && p.mask === "255.255.255.0"; } },
    { say: { en: "Turn the port on.", hi: "पोर्ट चालू करें।", bn: "পোর্ট চালু করুন।" }, cmd: ["no shutdown"], note: { en: "Router ports are off at first. Forgetting this is a very common mistake.", hi: "राउटर के पोर्ट शुरू में बंद होते हैं। इसे भूलना बहुत आम ग़लती है।", bn: "রাউটারের পোর্ট শুরুতে বন্ধ থাকে। এটি ভুলে যাওয়া খুব সাধারণ ভুল।" }, ok: d => d.ports["GigabitEthernet0/0"].up },
    { say: { en: "Leave settings mode, then show all ports in a short list.", hi: "सेटिंग मोड से बाहर आएँ, फिर सभी पोर्ट की छोटी सूची देखें।", bn: "সেটিং মোড থেকে বেরিয়ে সব পোর্টের ছোট তালিকা দেখুন।" }, cmd: ["end", "show ip interface brief"], note: { en: "GigabitEthernet0/0 has the address and says up. It is ready.", hi: "GigabitEthernet0/0 में पता है और up लिखा है। यह तैयार है।", bn: "GigabitEthernet0/0-এ ঠিকানা আছে এবং up লেখা। এটি তৈরি।" }, ok: (d, c) => c === "show ip interface brief" }] },
  { kind: "switch", t: { en: "Make a VLAN", hi: "VLAN बनाएँ", bn: "VLAN বানান" }, tasks: [CONF,
    { say: { en: "Make VLAN 10.", hi: "VLAN 10 बनाएँ।", bn: "VLAN 10 বানান।" }, cmd: ["vlan 10"], note: { en: "A VLAN splits one switch into separate groups, like rooms in a house.", hi: "VLAN एक स्विच को अलग-अलग समूहों में बाँटता है, जैसे घर में कमरे।", bn: "VLAN একটি সুইচকে আলাদা দলে ভাগ করে, যেমন বাড়ির ঘর।" }, ok: d => !!d.vlans[10] },
    { say: { en: "Name it SALES.", hi: "इसका नाम SALES रखें।", bn: "এর নাম SALES দিন।" }, cmd: ["name SALES"], note: { en: "A name tells people what the VLAN is for.", hi: "नाम से पता चलता है कि VLAN किसके लिए है।", bn: "নাম দেখে বোঝা যায় VLAN-টি কীসের জন্য।" }, ok: d => d.vlans[10] === "SALES" },
    { say: { en: "Open the port FastEthernet0/1.", hi: "FastEthernet0/1 पोर्ट खोलें।", bn: "FastEthernet0/1 পোর্ট খুলুন।" }, cmd: ["interface fastEthernet0/1"], note: { en: "You can go from the VLAN straight to a port.", hi: "VLAN से सीधे पोर्ट पर जा सकते हैं।", bn: "VLAN থেকে সরাসরি পোর্টে যাওয়া যায়।" }, ok: d => d.mode === "if" && d.on === "FastEthernet0/1" },
    { say: { en: "Make it a port for one normal device (access mode).", hi: "इसे एक सामान्य डिवाइस वाला पोर्ट बनाएँ (access mode)।", bn: "এটিকে একটি সাধারণ ডিভাইসের পোর্ট করুন (access mode)।" }, cmd: ["switchport mode access"], note: { en: "Access is for a PC or printer. Trunk is for another switch.", hi: "Access PC या प्रिंटर के लिए है। Trunk दूसरे स्विच के लिए है।", bn: "Access হলো PC বা প্রিন্টারের জন্য। Trunk অন্য সুইচের জন্য।" }, ok: d => d.ports["FastEthernet0/1"].mode === "access" },
    { say: { en: "Put the port in VLAN 10.", hi: "पोर्ट को VLAN 10 में डालें।", bn: "পোর্টটিকে VLAN 10-এ রাখুন।" }, cmd: ["switchport access vlan 10"], note: { en: "The PC on this port now belongs to SALES.", hi: "इस पोर्ट का PC अब SALES में है।", bn: "এই পোর্টের PC এখন SALES-এর অংশ।" }, ok: d => d.ports["FastEthernet0/1"].vlan === 10 },
    { say: { en: "Leave settings mode, then show the VLANs in a short list.", hi: "सेटिंग मोड से बाहर आएँ, फिर VLAN की छोटी सूची देखें।", bn: "সেটিং মোড থেকে বেরিয়ে VLAN-এর ছোট তালিকা দেখুন।" }, cmd: ["end", "show vlan brief"], note: { en: "Fa0/1 is now in the SALES row.", hi: "Fa0/1 अब SALES वाली पंक्ति में है।", bn: "Fa0/1 এখন SALES সারিতে আছে।" }, ok: (d, c) => c === "show vlan brief" }] },
  { kind: "switch", t: { en: "Add passwords", hi: "पासवर्ड लगाएँ", bn: "পাসওয়ার্ড দিন" }, tasks: [CONF,
    { say: { en: "Protect full control with the practice password cisco123.", hi: "पूरे नियंत्रण पर अभ्यास वाला पासवर्ड cisco123 लगाएँ।", bn: "পুরো নিয়ন্ত্রণে অনুশীলনের পাসওয়ার্ড cisco123 দিন।" }, cmd: ["enable secret cisco123"], note: { en: "On a real device, use a long password that is hard to guess.", hi: "असली डिवाइस पर लंबा पासवर्ड रखें, जिसका अंदाज़ा लगाना मुश्किल हो।", bn: "আসল ডিভাইসে লম্বা পাসওয়ার্ড দিন, যা আন্দাজ করা কঠিন।" }, ok: d => d.secret === "cisco123" },
    { say: { en: "Open the settings of the console port (line 0).", hi: "Console पोर्ट (line 0) की सेटिंग खोलें।", bn: "Console পোর্টের (line 0) সেটিং খুলুন।" }, cmd: ["line console 0"], note: { en: "The console is the port you plug a cable into to control the switch.", hi: "Console वह पोर्ट है जिसमें केबल लगाकर स्विच चलाते हैं।", bn: "Console হলো সেই পোর্ট, যেখানে কেবল লাগিয়ে সুইচ চালানো হয়।" }, ok: d => d.mode === "line" },
    { say: { en: "Give it the password cisco123.", hi: "इसे cisco123 पासवर्ड दें।", bn: "এতে cisco123 পাসওয়ার্ড দিন।" }, cmd: ["password cisco123"], note: { en: "The password is set, but the switch does not ask for it yet.", hi: "पासवर्ड लग गया, पर स्विच अभी उसे पूछता नहीं है।", bn: "পাসওয়ার্ড দেওয়া হয়েছে, তবে সুইচ এখনও তা চায় না।" }, ok: d => d.con.password === "cisco123" },
    { say: { en: "Make the switch ask for the password.", hi: "स्विच से कहें कि वह पासवर्ड पूछे।", bn: "সুইচকে পাসওয়ার্ড চাইতে বলুন।" }, cmd: ["login"], note: { en: "password and login always go together.", hi: "password और login हमेशा साथ लगते हैं।", bn: "password আর login সব সময় একসঙ্গে লাগে।" }, ok: d => d.con.login && !!d.con.password },
    { say: { en: "Hide the passwords in the settings file.", hi: "सेटिंग फ़ाइल में पासवर्ड छिपाएँ।", bn: "সেটিং ফাইলে পাসওয়ার্ড লুকান।" }, cmd: ["service password-encryption"], note: { en: "This hiding is weak. It only stops someone from reading over your shoulder.", hi: "यह छिपाव कमज़ोर है। यह सिर्फ़ झाँककर पढ़ने वाले को रोकता है।", bn: "এই লুকানো দুর্বল। কেবল পাশ থেকে উঁকি দিয়ে পড়া আটকায়।" }, ok: d => d.scramble },
    { say: { en: "Leave settings mode, then show all settings.", hi: "सेटिंग मोड से बाहर आएँ, फिर सारी सेटिंग देखें।", bn: "সেটিং মোড থেকে বেরিয়ে সব সেটিং দেখুন।" }, cmd: ["end", "show running-config"], note: { en: "Look for the lines with secret and password. The real words are hidden.", hi: "secret और password वाली लाइनें देखें। असली शब्द छिपे हैं।", bn: "secret ও password লেখা লাইন দেখুন। আসল শব্দ লুকানো।" }, ok: (d, c) => c === "show running-config" }] }
];
let cliDone = read("cli", []), cli = null;
function cliStart(m) { cli = { m, at: 0, dev: new Device(MISSIONS[m].kind), log: "", past: [], back: 0, note: "", tip: "" }; }
function pageCommands() {
  if (!cli) cliStart(0);
  $("#mid").innerHTML = `<section class="page wide"><h1>${T.cli}</h1><p>${T.cliLead}</p><div class="pick" role="group" aria-label="${T.cli}">${MISSIONS.map((m, i) => `<button type="button" data-mission="${i}" aria-pressed="${i === cli.m}">${say3(m.t)}${cliDone.includes(i) ? " ✓" : ""}</button>`).join("")}</div>
    <div class="desk"><div class="task" id="task" aria-live="polite"></div>
    <div class="term-box" id="tBox"><pre id="tLog" role="log"></pre><form id="tForm"><label for="tIn" id="tPr"></label><input id="tIn" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" enterkeyhint="send" aria-label="${T.cliType}"></form></div></div>
    <p class="small">${T.cliKeys}</p><p class="small">${T.cliNote}</p></section>`;
  $$("[data-mission]").forEach(b => b.onclick = () => { cliStart(+b.dataset.mission); pageCommands(); if (!small()) $("#tIn").focus(); });
  $("#tForm").onsubmit = e => { e.preventDefault(); cliEnter(); };
  $("#tBox").onclick = () => { if (!String(getSelection())) $("#tIn").focus(); };
  const box = $("#tIn");
  box.oninput = () => { if (!box.value.endsWith("?")) return; const line = box.value.slice(0, -1), h = cli.dev.wait ? [] : cli.dev.help(line); cliPrint(`${cli.dev.prompt}${line}?\n${h.length ? h.map(x => "  " + x).join("\n") : "% Unrecognized command"}`); box.value = line; };
  box.onkeydown = e => {
    if (e.key === "Tab" && box.value.trim() && !e.shiftKey) { e.preventDefault(); const h = cli.dev.help(box.value).filter(x => x[0] !== "<"); if (h.length === 1 && /\S$/.test(box.value)) box.value = box.value.replace(/\S+$/, h[0]) + " "; }
    if (e.key === "ArrowUp" || e.key === "ArrowDown") { e.preventDefault(); const P = cli.past; cli.back = Math.max(0, Math.min(P.length, cli.back + (e.key === "ArrowUp" ? 1 : -1))); box.value = cli.back ? P[P.length - cli.back] : ""; }
  };
  cliTask(); cliPrint("");
}
function cliPrint(text) {
  if (text) cli.log = (cli.log + text + "\n").split("\n").slice(-160).join("\n");
  $("#tLog").textContent = cli.log; $("#tPr").textContent = cli.dev.prompt; $("#tLog").scrollTop = $("#tLog").scrollHeight; $("#tLog").hidden = !cli.log;
}
function cliTask(open) {
  const M = MISSIONS[cli.m], t = M.tasks[cli.at], more = MISSIONS[cli.m + 1];
  $("#task").innerHTML = `${cli.note ? `<p class="won"><b>${T.right}</b> ${esc(cli.note)}</p>` : ""}${t ? `<h2>${T.cliTask(cli.at + 1, M.tasks.length)}</h2><p>${esc(say3(t.say))}</p>${cli.tip ? `<p class="tip">${esc(cli.tip)}</p>` : ""}${open ? `<p class="mono">${t.cmd.map(esc).join("<br>")}</p>` : `<div class="btns"><button type="button" id="tShow">${T.cliShow}</button></div>`}`
    : `<h2>${T.cliEnd}</h2><div class="btns">${more ? `<button type="button" class="main" id="tMore">${T.next}: ${esc(say3(more.t))}</button>` : ""}<button type="button" id="tAgain">${T.again}</button></div>`}`;
  if ($("#tShow")) $("#tShow").onclick = () => { cliTask(true); if (!small()) $("#tIn").focus(); };
  if ($("#tMore")) $("#tMore").onclick = () => { cliStart(cli.m + 1); pageCommands(); };
  if ($("#tAgain")) $("#tAgain").onclick = () => { cliStart(cli.m); pageCommands(); };
}
function cliEnter() {
  const d = cli.dev, line = $("#tIn").value, hidden = d.wait === "secret", asked = d.prompt, r = d.run(line);
  $("#tIn").value = ""; if (line.trim() && !hidden) cli.past.push(line); cli.back = 0;
  cliPrint(asked + (hidden ? "" : line) + (r.out ? "\n" + r.out : ""));
  cli.tip = "";
  if (r.bad === "two") cli.tip = T.cliTwo; else if (r.bad === "short") cli.tip = T.cliShort;
  else if (r.bad) { const m = Object.keys(CMDS).find(m => m !== d.mode && !d.read(line, m).bad); cli.tip = m ? T.cliMode(d.name + TAIL[m]) : T.cliBad; }
  const t = MISSIONS[cli.m].tasks[cli.at];
  if (t && !r.bad && r.cmd && t.ok(d, r.cmd)) {
    cli.at++; cli.note = say3(t.note);
    if (cli.at === MISSIONS[cli.m].tasks.length && !cliDone.includes(cli.m)) { cliDone.push(cli.m); save("cli", cliDone); $(`[data-mission="${cli.m}"]`).textContent += " ✓"; }
  } else if (r.bad) cli.note = "";
  cliTask();
}
