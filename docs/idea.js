// "Understand first": short animated scenes shown before the Packet Tracer steps of a lab.
// A lab lists them in idea: [{ t: title, say: explanation, w: [words on the drawing], draw: [items] }].
// Items (drawing is 640 x 400, times in seconds, at = when it appears, end = when it goes away):
//   pc, house      { x, y, t }                 line, road  { x, y, x2, y2 }     draws itself
//   go             { x, y, x2, y2, icon }      travels; icon is letter, plane, box, arp or icmp
//   say, text      { x, y, t }                 ip          { x, y, net, host }
//   row            { y, t, no }                one line of a list with a tick, or a cross if no is true
//   win            { x, y, w, h, t, c, b }     a program window: title, one line inside, button
//   part           { x, y, w, h, t, key }      one piece of a bar; key colours its edge
//   phone          { x, y, t }                 wifi        { x, y }             waves
//   server, hub, sw, router, cloud, printer { x, y, t }    z on any item makes it smaller or bigger
// A Packet Tracer step can also use draw instead of img when no real screenshot is possible.
// t is a word on the drawing: a number points into w (so it can be translated), text is shown as it is.
const px = n => `style="font-size:calc(${n}px*min(var(--fz),1.2)*var(--p))"`;
const MOVER = {
  plane: '<path class="env" d="M30 0c0-3-5-5-9-5H9L-5-21h-7l6 16h-10l-6-7h-6l4 12-4 12h6l6-7h10l-6 16h7L9 5h12c4 0 9-2 9-5z"/>',
  box: '<rect class="env" x="-26" y="-21" width="52" height="42" rx="5"/><path class="flap" d="M-26-8H26M0-21V-8"/>'
};
const SHAPE = {
  pc: (o, t) => `<path class="std" d="M0 46v20M-28 68h56"/><rect class="scr" x="-66" y="-46" width="132" height="92" rx="14"/><text y="8" text-anchor="middle" font-weight="600" ${px(25)}>${t}</text>`,
  house: (o, t) => `<path class="scr" stroke-linejoin="round" d="M-52-8V58H52V-8M-70 4 0-58 70 4"/><path class="door" d="M-13 58V22h26v36z"/><text y="92" text-anchor="middle" font-weight="600" ${px(20)}>${t}</text>`,
  phone: (o, t) => `<rect class="scr" x="-34" y="-58" width="68" height="116" rx="14"/><path class="std" d="M-9 45H9"/><text y="86" text-anchor="middle" font-weight="600" ${px(20)}>${t}</text>`,
  wifi: () => `<path class="std" fill="none" d="M-14 0a20 20 0 0 1 28 0M-28-14a40 40 0 0 1 56 0M-42-28a60 60 0 0 1 84 0"/>`,
  part: (o, t) => `<rect class="scr${o.key ? " key" : ""}" x="${-o.w / 2}" y="${-o.h / 2}" width="${o.w}" height="${o.h}" rx="9"/><text y="7" text-anchor="middle" font-weight="600" ${px(o.f || 20)}>${t}</text>`,
  line: () => `<line class="ln draw" pathLength="1"/>`,
  road: () => `<line class="way draw" pathLength="1"/>`,
  server: (o, t) => `<rect class="scr" x="-46" y="-62" width="92" height="124" rx="12"/><path class="std" d="M-26-34H26M-26-8H26M-26 18H26"/><text y="94" text-anchor="middle" font-weight="600" ${px(20)}>${t}</text>`,
  hub: (o, t) => `<rect class="scr" x="-72" y="-34" width="144" height="68" rx="13"/><path class="port" d="M-44 21h88"/><text y="4" text-anchor="middle" font-weight="600" ${px(21)}>${t}</text>`,
  sw: (o, t) => `<rect class="scr key" x="-72" y="-34" width="144" height="68" rx="13"/><path class="port" d="M-44 21h88"/><text y="4" text-anchor="middle" font-weight="600" ${px(21)}>${t}</text>`,
  router: (o, t) => `<ellipse class="scr key" rx="78" ry="42"/><text y="7" text-anchor="middle" font-weight="600" ${px(21)}>${t}</text>`,
  cloud: (o, t) => `<path class="scr key" stroke-linejoin="round" d="M-66 38a27 27 0 0 1-12-51 36 36 0 0 1 50-26 44 44 0 0 1 75 9 35 35 0 0 1 22 68z"/><text y="12" text-anchor="middle" font-weight="600" ${px(20)}>${t}</text>`,
  printer: (o, t) => `<path class="scr" d="M-36-30v-26h72v26"/><rect class="scr" x="-66" y="-30" width="132" height="66" rx="13"/><path class="std" d="M-34 50h68"/><text y="10" text-anchor="middle" font-weight="600" ${px(19)}>${t}</text>`,
  win: (o, t) => `<rect class="scr" x="${-o.w / 2}" y="${-o.h / 2}" width="${o.w}" height="${o.h}" rx="14"/><path class="std thin" d="M${-o.w / 2} ${40 - o.h / 2}h${o.w}"/><text x="${18 - o.w / 2}" y="${27 - o.h / 2}" font-weight="600" ${px(17)}>${t}</text>${o.c ? `<text class="soft" text-anchor="middle" y="6" ${px(16)}>${esc(o.c)}</text>` : ""}${o.b ? `<rect class="btn-d" x="${o.w / 2 - 128}" y="${o.h / 2 - 58}" width="110" height="40" rx="9"/><text class="btn-t" x="${o.w / 2 - 73}" y="${o.h / 2 - 32}" text-anchor="middle" font-weight="600" ${px(17)}>${esc(o.b)}</text>` : ""}`,
  go: o => MOVER[o.icon] ? MOVER[o.icon] : o.icon === "letter" ? `<rect class="env" x="-27" y="-18" width="54" height="36" rx="5"/><path class="flap" d="M-25-15 0 5 25-15"/>`
    : `<rect class="${o.icon}" x="-36" y="-19" width="72" height="38" rx="19"/><text y="6" text-anchor="middle" font-weight="600" ${px(16)}>${o.icon.toUpperCase()}</text>`,
  say: (o, t) => `<g class="bub"><path/><rect rx="18"/><text y="6" text-anchor="middle" font-weight="500" ${px(19)}>${t}</text></g>`,
  text: (o, t) => `<text class="soft" text-anchor="middle" ${px(18)}>${t}</text>`,
  ip: o => `<text text-anchor="middle" font-weight="600" ${px(23)}><tspan class="street">${o.net}</tspan><tspan class="door-no">${o.host}</tspan></text>`,
  row: (o, t) => `<circle class="num${o.no ? " bad" : ""}" r="19"/><path class="ok" d="${o.no ? "M-6-6 6 6M6-6-6 6" : "M-8 0-2 6 8-6"}"/><text x="38" y="7" ${px(22)} font-weight="500">${t}</text>`
};
const inside01 = v => Math.max(0, Math.min(1, v)), ease = u => u * u * (3 - 2 * u);
const lasts = o => o.k === "go" ? 1.7 : o.k === "line" || o.k === "road" ? 1 : .5;

function drawIdea() {
  const s = st(step), svg = $("#idea");
  svg.setAttribute("aria-label", s.t);
  svg.innerHTML = s.draw.map(o => `<g opacity="0">${SHAPE[o.k](o, esc(typeof o.t === "number" ? s.w[o.t] : o.t ?? ""))}</g>`).join("");
  s.draw.forEach((o, i) => {   // size each speech bubble to its words and keep it on the drawing
    if (o.k !== "say") return;
    const g = svg.children[i], b = g.querySelector("text").getBBox(), w = b.width + 34, h = b.height + 18, left = Math.max(8, Math.min(632 - w, o.x - w / 2)) - o.x;
    g.querySelector("text").setAttribute("x", left + w / 2);
    for (const [k, v] of Object.entries({ x: left, y: b.y - 9, width: w, height: h })) g.querySelector("rect").setAttribute(k, v);
    g.querySelector(".bub path").setAttribute("d", `M-9 ${b.y + h - 11}h18l-9 13z`);
  });
}
function paintIdea(ms) {
  const t = ms / 1000, kids = $("#idea").children;
  raw(step).draw.forEach((o, i) => {
    const g = kids[i], u = inside01((t - o.at) / lasts(o)), v = ease(u), out = o.end ? inside01((t - o.end) / .35) : 0;
    if (o.k === "go") {
      g.setAttribute("opacity", Math.min(1, u * 8, (1 - u) * 8));
      g.setAttribute("transform", `translate(${o.x + (o.x2 - o.x) * v} ${o.y + (o.y2 - o.y) * v})${o.z ? ` scale(${o.z})` : ""}`);
    } else if (o.k === "line" || o.k === "road") {
      const l = g.firstChild; g.setAttribute("opacity", u ? 1 : 0);
      l.setAttribute("x1", o.x); l.setAttribute("y1", o.y); l.setAttribute("x2", o.x2); l.setAttribute("y2", o.y2); l.setAttribute("stroke-dashoffset", 1 - v);
    } else {
      g.setAttribute("opacity", v * (1 - out));
      g.setAttribute("transform", `translate(${o.x ?? 120} ${o.y + (1 - v) * 12})${o.z ? ` scale(${o.z})` : ""}`);
    }
  });
}
// A scene stays until its drawing has finished and there was time to read it.
function ideaTime(s) { return Math.max(...s.draw.map(o => o.at + lasts(o)), 1) * 1000 + 1800 + (s.say || [...s.do, s.why].join(" ")).split(/\s+/).length * 60; }
