// Colour, design, text size, light/dark and language. The first of each is the default a new visitor sees.
const COLOURS = { mono: null, ocean: 205, blue: 262, violet: 300, green: 155, sunset: 45, rose: 10 };
const SITE = "NSI Lab", FULL = "Network and Security Infrastructure Lab";
const DESIGNS = ["minimal", "soft", "elegant"];
const SIZES = { small: .9, normal: 1, large: 1.15, xl: 1.3 };
const store = { get(k, ok) { try { const v = localStorage.getItem("ptl-" + k); return ok.includes(v) ? v : null; } catch { return null; } }, set(k, v) { try { localStorage.setItem("ptl-" + k, v); } catch { } } };
const pref = {
  colour: store.get("colour", Object.keys(COLOURS)) || "mono",
  design: store.get("design", DESIGNS) || "minimal",
  size: store.get("size", Object.keys(SIZES)) || "normal",
  mode: store.get("mode", ["light", "dark"]) || (matchMedia("(prefers-color-scheme:dark)").matches ? "dark" : "light"),
  lang: store.get("lang", Object.keys(TEXT)) || "en"
};
function applyPrefs() {
  const r = document.documentElement, h = COLOURS[pref.colour];
  r.dataset.design = pref.design; r.dataset.size = pref.size; r.style.colorScheme = pref.mode; r.lang = pref.lang;
  r.style.setProperty("--fz", SIZES[pref.size]); r.style.setProperty("--h", h ?? 0); r.style.setProperty("--k", h === null ? 0 : 1);
}
applyPrefs();
// Saved progress and scores, kept only in this browser.
const read = (k, d) => { try { return JSON.parse(localStorage.getItem("ptl-" + k)) || d; } catch { return d; } }, save = (k, v) => { try { localStorage.setItem("ptl-" + k, JSON.stringify(v)); } catch { } };
