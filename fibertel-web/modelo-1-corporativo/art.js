/* Ilustraciones con personas dibujadas en código (SVG). No usan archivos de imagen.
   Cuando exista videos/clip-N.mp4, el video reemplaza la ilustración del carrusel. */
const e = React.createElement;
const Rc = (a) => e("rect", a), Ci = (a) => e("circle", a), Pa = (d, a) => e("path", { d, ...a });
const SKIN = ["#f1c9a5", "#d9a074", "#b9784a", "#8a5634"];
const ARTS = ["red", "hogar", "evento", "enlaces"];
const CASEBG = ["linear-gradient(135deg,#0a2e4a,#00747f)", "linear-gradient(135deg,#102a52,#2b8fd6)", "linear-gradient(135deg,#2a1b4d,#a63e9a)", "linear-gradient(135deg,#0a3a36,#0fb98d)"];

/* Persona: (x, y) son los pies; s es la escala. Opciones: skin, shirt, pants, hair, long, helmet, vest, headset, tab, wave, phone, bob */
function Pe(k, x, y, s, o = {}) {
  const skin = o.skin || SKIN[1], shirt = o.shirt || "#2b8fd6", pants = o.pants || "#16263a", hair = o.hair || "#2a1a12", up = o.wave || o.phone;
  const arm = (sx, raise) => {
    const g = [Rc({ key: "a", x: sx, y: -99, width: 10, height: 48, rx: 5, fill: shirt }), Ci({ key: "h", cx: sx + 5, cy: -50, r: 5.5, fill: skin })];
    if (raise && o.phone) g.push(Rc({ key: "p", x: sx - 1, y: -63, width: 9, height: 15, rx: 2, fill: "#5fe0ee" }));
    return raise ? e("g", { transform: `rotate(${sx > 0 ? -150 : 150} ${sx + 5} -94)` }, g) : e("g", null, g);
  };
  const body = [
    o.long && Rc({ key: "lh", x: -17, y: -138, width: 34, height: 44, rx: 15, fill: hair }),
    Rc({ key: "l1", x: -13, y: -52, width: 11, height: 52, rx: 4, fill: pants }), Rc({ key: "l2", x: 2, y: -52, width: 11, height: 52, rx: 4, fill: pants }),
    e("ellipse", { key: "s1", cx: -8, cy: 0, rx: 10, ry: 4, fill: "#0b1520" }), e("ellipse", { key: "s2", cx: 8, cy: 0, rx: 10, ry: 4, fill: "#0b1520" }),
    Rc({ key: "t", x: -17, y: -102, width: 34, height: 54, rx: 12, fill: shirt }),
    o.vest && e("g", { key: "v" }, Rc({ x: -17, y: -102, width: 34, height: 54, rx: 12, fill: "#ff9f1c" }), Rc({ x: -17, y: -80, width: 34, height: 5, fill: "#fff7d6" }), Rc({ x: -17, y: -66, width: 34, height: 5, fill: "#fff7d6" })),
    e("g", { key: "al" }, arm(-27, false)), e("g", { key: "ar" }, arm(17, up)),
    o.tab && e("g", { key: "tb" }, Rc({ x: -15, y: -94, width: 30, height: 22, rx: 3, fill: "#0a1a28" }), Rc({ x: -12, y: -91, width: 24, height: 16, rx: 2, fill: "#5fe0ee", opacity: 0.9 })),
    Rc({ key: "n", x: -5, y: -108, width: 10, height: 10, fill: skin }), Ci({ key: "hd", cx: 0, cy: -122, r: 15, fill: skin }),
    o.helmet
      ? e("g", { key: "hm" }, Pa("M-17 -126A17 15 0 0 1 17 -126Z", { fill: "#ffc21a" }), Rc({ x: -20, y: -127, width: 40, height: 4, rx: 2, fill: "#e0a100" }))
      : Pa("M-15.5 -124C-15 -140 15 -140 15.5 -124C8 -132 -8 -132 -15.5 -124Z", { key: "hr", fill: hair }),
    Ci({ key: "e1", cx: -5, cy: -121, r: 1.7, fill: "#1a1a1a" }), Ci({ key: "e2", cx: 5, cy: -121, r: 1.7, fill: "#1a1a1a" }),
    Pa("M-5 -114Q0 -110 5 -114", { key: "m", stroke: "#7a3b2a", strokeWidth: 1.6, fill: "none", strokeLinecap: "round" }),
    o.headset && e("g", { key: "hs" }, Pa("M-17 -122A17 17 0 0 1 17 -122", { stroke: "#10202e", strokeWidth: 3, fill: "none" }), Rc({ x: -20, y: -124, width: 6, height: 14, rx: 3, fill: "#10202e" }), Pa("M-17 -112Q-14 -100 -2 -102", { stroke: "#10202e", strokeWidth: 2, fill: "none" })),
  ];
  return e("g", { key: k, transform: `translate(${x} ${y}) scale(${s})` }, o.bob ? e("g", { className: "bob", style: { animationDelay: o.bob + "s" } }, body) : body);
}
const win = (key, x, y, w, h2, on, fl) => Rc({ key, x, y, width: w, height: h2, rx: 2, fill: on ? "rgba(255,211,107,.92)" : "rgba(95,224,238,.25)", className: fl ? "win" : undefined, style: fl ? { animationDelay: (fl % 5) * 0.6 + "s" } : undefined });
const ground = () => Rc({ x: 0, y: 560, width: 800, height: 40, fill: "rgba(70,220,235,.14)" });
const pk = (d, id) => e("circle", { r: 5, fill: "#fff" }, e("animateMotion", { dur: "3.2s", repeatCount: "indefinite", path: d }));

const ART = {
  red: () => e(React.Fragment, null, ground(),
    [0, 1, 2, 3].map((i) => { const x = 300 + i * 82; return e("g", { key: i }, Rc({ x, y: 250, width: 66, height: 310, rx: 6, fill: "#0a2238", stroke: "rgba(95,224,238,.55)" }),
      Array.from({ length: 8 }, (_, r) => e("g", { key: r }, Rc({ x: x + 8, y: 266 + r * 34, width: 50, height: 22, rx: 3, fill: "#10314d" }),
        Ci({ className: "led", cx: x + 16, cy: 277 + r * 34, r: 3.2, fill: (r + i) % 3 ? "#5fe0ee" : "#6dffb0", style: { animationDelay: ((r * 3 + i * 5) % 9) / 6 + "s" } }),
        Rc({ x: x + 28, y: 274 + r * 34, width: 24, height: 3, rx: 1.5, fill: "rgba(95,224,238,.35)" })))); }),
    Pa("M230 590C380 548 540 612 760 572", { className: "fiber", style: { strokeWidth: 3 } }), Pa("M230 590C380 548 540 612 760 572", { className: "pulse" }),
    Pe("a", 200, 560, 1.9, { shirt: "#0fa3b5", long: true, tab: true, hair: "#2a1a12", pants: "#16263a" }),
    Pe("b", 700, 560, 1.9, { shirt: "#e8eef3", skin: SKIN[2], hair: "#111", wave: true, pants: "#243b55" })),
  hogar: () => e(React.Fragment, null, ground(),
    Pa("M535 560L560 130L585 560", { stroke: "#d8f1f5", strokeWidth: 2, fill: "none" }),
    Array.from({ length: 7 }, (_, i) => { const y = 200 + i * 55, w = 25 * (y - 130) / 430; return Pa(`M${560 - w} ${y}L${560 + w} ${y}M${560 - w} ${y}L${560 + w} ${y + 55}`, { key: i, stroke: "#d8f1f5", strokeWidth: 1.5, fill: "none" }); }),
    Ci({ cx: 560, cy: 130, r: 6, fill: "#5fe0ee" }), [0, 1, 2].map((i) => Ci({ key: i, className: "wv", cx: 560, cy: 130, r: 120, style: { animationDelay: i + "s" } })),
    Rc({ x: 120, y: 340, width: 300, height: 220, fill: "#0c2a42" }), Pa("M100 345L270 230L440 345Z", { fill: "#14405f" }),
    win("w1", 160, 390, 64, 60, true, 1), win("w2", 316, 390, 64, 60, true, 3), Rc({ x: 244, y: 450, width: 44, height: 110, rx: 4, fill: "#071a2b" }),
    Pa("M236 205Q270 175 304 205M248 220Q270 202 292 220", { stroke: "#5fe0ee", strokeWidth: 5, fill: "none", strokeLinecap: "round" }), Ci({ cx: 270, cy: 236, r: 5, fill: "#5fe0ee" }),
    Pa("M560 140Q430 120 305 215", { className: "fiber" }), Pa("M560 140Q430 120 305 215", { className: "pulse" }),
    Pe("m", 330, 560, 1.6, { shirt: "#e85d75", long: true, hair: "#3b2416", wave: true, skin: SKIN[0] }),
    Pe("k", 392, 560, 1.0, { shirt: "#ffb703", hair: "#1a1210", skin: SKIN[1] }),
    Pe("d", 455, 560, 1.7, { shirt: "#2b8fd6", skin: SKIN[2], hair: "#111", phone: true })),
  evento: () => e(React.Fragment, null,
    e("defs", null,
      e("linearGradient", { id: "bmA", x1: 0, y1: 0, x2: 0, y2: 1 }, e("stop", { offset: 0, stopColor: "#ff82cd", stopOpacity: 0.55 }), e("stop", { offset: 1, stopColor: "#ff82cd", stopOpacity: 0 })),
      e("linearGradient", { id: "bmB", x1: 0, y1: 0, x2: 0, y2: 1 }, e("stop", { offset: 0, stopColor: "#5fe0ee", stopOpacity: 0.55 }), e("stop", { offset: 1, stopColor: "#5fe0ee", stopOpacity: 0 }))),
    [150, 275, 400, 525, 650].map((x, i) => Pa(`M${x} 140L${x - 85} 470L${x + 85} 470Z`, { key: i, className: "beam", fill: `url(#${i % 2 ? "bmB" : "bmA"})`, style: { animationDelay: i * 0.5 + "s" } })),
    Rc({ x: 100, y: 120, width: 600, height: 16, rx: 4, fill: "#2b1d5a" }), [150, 275, 400, 525, 650].map((x, i) => Ci({ key: i, cx: x, cy: 144, r: 8, fill: i % 2 ? "#5fe0ee" : "#ff82cd" })),
    Rc({ x: 260, y: 190, width: 280, height: 160, rx: 10, fill: "#0b0f2a", stroke: "#5fe0ee", strokeWidth: 2 }),
    Ci({ className: "led", cx: 292, cy: 214, r: 6, fill: "#ff4d4d" }), e("text", { x: 306, y: 219, fill: "#fff", fontSize: 14, fontWeight: 800, fontFamily: "Manrope,sans-serif" }, "EN VIVO"),
    Pa("M385 250L385 310L435 280Z", { fill: "#5fe0ee" }),
    Rc({ x: 90, y: 470, width: 620, height: 90, fill: "#1a1040" }), Rc({ x: 90, y: 470, width: 620, height: 6, fill: "#ff82cd" }),
    Pe("p", 400, 470, 1.3, { shirt: "#f4f4f8", wave: true, skin: SKIN[1], hair: "#222", pants: "#2b1d5a" }),
    [[60, "#2b8fd6", 1, 0], [170, "#ffb703", 0, 0.2], [280, "#e85d75", 2, 0.4], [390, "#0fa3b5", 1, 0.1], [500, "#8a63d2", 0, 0.5], [610, "#ff82cd", 3, 0.3], [725, "#2b8fd6", 2, 0.6]].map(([x, c, sk, d], i) =>
      Pe("c" + i, x, 610, 1.25, { shirt: c, skin: SKIN[sk], phone: i % 2 === 0, bob: d, hair: "#1a1210", long: i % 3 === 1 }))),
  enlaces: () => e(React.Fragment, null, ground(),
    Rc({ x: 70, y: 250, width: 200, height: 310, fill: "#0c2a42" }),
    Array.from({ length: 9 }, (_, r) => [0, 1, 2, 3].map((c) => win("l" + r + c, 90 + c * 42, 268 + r * 32, 26, 18, (r * 3 + c * 5) % 4 === 0, (r + c) % 3 === 0 ? r + c : 0))),
    Rc({ x: 500, y: 170, width: 220, height: 390, fill: "#0c2a42" }),
    Array.from({ length: 11 }, (_, r) => [0, 1, 2, 3].map((c) => win("r" + r + c, 520 + c * 47, 190 + r * 33, 28, 18, (r * 2 + c * 7) % 5 === 0, (r + c) % 3 === 1 ? r + c : 0))),
    Rc({ x: 168, y: 222, width: 4, height: 28, fill: "#d8f1f5" }), Pa("M148 212Q170 242 192 212Z", { fill: "#d8f1f5" }),
    Pa("M608 170L612 96L616 170M600 130H624", { stroke: "#d8f1f5", strokeWidth: 2, fill: "none" }), Ci({ cx: 612, cy: 94, r: 5, fill: "#5fe0ee" }),
    Pa("M170 212Q390 10 612 96", { className: "fiber", style: { strokeWidth: 3 } }), Pa("M170 212Q390 10 612 96", { className: "pulse" }), pk("M170 212Q390 10 612 96"),
    Pe("t", 340, 560, 1.9, { helmet: true, vest: true, tab: true, skin: SKIN[2], pants: "#16263a" }),
    Pe("w", 435, 560, 1.9, { shirt: "#e8eef3", long: true, wave: true, skin: SKIN[0], hair: "#3b2416", pants: "#243b55" })),
};
const Art = ({ t }) => e("svg", { className: "art", viewBox: "0 0 800 600", preserveAspectRatio: "xMaxYMax meet", "aria-hidden": true }, ART[t]());

/* Imágenes de las tarjetas "Historias de éxito" */
const BX = ["#ffb703", "#5fe0ee", "#e85d75", "#8a63d2"];
const CASE = [
  () => e(React.Fragment, null, Rc({ x: 20, y: 40, width: 175, height: 175, rx: 6, fill: "rgba(255,255,255,.1)" }),
    [0, 1, 2].map((r) => e("g", { key: r }, Rc({ x: 20, y: 88 + r * 50, width: 175, height: 4, fill: "rgba(255,255,255,.4)" }), [0, 1, 2, 3, 4, 5].map((c) => Rc({ key: c, x: 28 + c * 27, y: 64 + r * 50, width: 21, height: 24, rx: 2, fill: BX[(r + c) % 4] })))),
    Pe("c", 320, 205, 0.95, { shirt: "#ffb703", hair: "#1a1210", skin: SKIN[1] }), Rc({ x: 250, y: 150, width: 140, height: 70, rx: 6, fill: "#0a2238" }), Rc({ x: 268, y: 126, width: 44, height: 28, rx: 3, fill: "#5fe0ee" }),
    Pe("u", 222, 232, 0.9, { shirt: "#e85d75", long: true, phone: true, skin: SKIN[0], hair: "#3b2416" })),
  () => e(React.Fragment, null, [70, 200, 330].map((cx, i) => e("g", { key: i },
    Pe("p", cx, 205, 0.9, { shirt: ["#2b8fd6", "#0fa3b5", "#e8eef3"][i], skin: SKIN[i + 1 > 3 ? 0 : i], long: i === 1, hair: "#2a1a12", wave: i === 2 }),
    Rc({ x: cx - 48, y: 160, width: 96, height: 56, rx: 5, fill: "#0a2238" }), Rc({ x: cx - 25, y: 126, width: 50, height: 32, rx: 3, fill: "#0a1a28", stroke: "#5fe0ee" }), Rc({ x: cx - 20, y: 131, width: 40, height: 22, rx: 2, fill: "#5fe0ee", opacity: 0.35 })))),
  () => e(React.Fragment, null, Rc({ x: 0, y: 200, width: 400, height: 40, fill: "rgba(0,0,0,.25)" }),
    Pa("M45 192V152Q45 138 60 138H150L175 112H235Q250 112 257 126L277 150H335Q350 150 350 164V192Z", { fill: "#e8590c" }), Pa("M184 119H232L247 146H172Z", { fill: "#bfe9f2" }),
    Ci({ cx: 108, cy: 194, r: 25, fill: "#0b1520" }), Ci({ cx: 108, cy: 194, r: 10, fill: "#8aa5b4" }), Ci({ cx: 290, cy: 194, r: 25, fill: "#0b1520" }), Ci({ cx: 290, cy: 194, r: 10, fill: "#8aa5b4" }),
    Pe("p", 378, 222, 0.9, { shirt: "#f4f4f8", wave: true, skin: SKIN[2], hair: "#111", pants: "#243b55" })),
  () => e(React.Fragment, null, Pa("M120 0L50 200H190Z", { fill: "rgba(255,130,205,.25)" }), Pa("M290 0L210 200H350Z", { fill: "rgba(95,224,238,.25)" }),
    Pe("s", 200, 206, 1, { shirt: "#0fa3b5", wave: true, skin: SKIN[1], hair: "#222" }), Rc({ x: 168, y: 150, width: 64, height: 70, rx: 4, fill: "#0a2238" }),
    Array.from({ length: 10 }, (_, i) => e("g", { key: i }, Ci({ cx: 20 + i * 40, cy: 240, r: 17, fill: "#0a1a2a" }), i % 3 === 0 && Rc({ x: 14 + i * 40, y: 206, width: 11, height: 18, rx: 2, fill: "#5fe0ee" })))),
];
const CaseArt = ({ t }) => e("svg", { className: "cart", viewBox: "0 0 400 240", preserveAspectRatio: "xMidYMax slice", "aria-hidden": true }, CASE[t]());

/* Ilustración para la sección de contacto */
const SupportArt = () => e("svg", { className: "sup", viewBox: "0 0 400 260", "aria-hidden": true },
  Rc({ x: 0, y: 0, width: 400, height: 260, rx: 20, fill: "rgba(255,255,255,.06)" }),
  Pe("a", 140, 200, 1.4, { headset: true, long: true, shirt: "#0fa3b5", hair: "#2a1a12", skin: SKIN[1] }),
  Rc({ x: 30, y: 196, width: 340, height: 12, rx: 4, fill: "#0a2238" }), Rc({ x: 232, y: 112, width: 110, height: 76, rx: 6, fill: "#0a1a28", stroke: "#5fe0ee" }),
  Rc({ x: 242, y: 124, width: 90, height: 6, rx: 3, fill: "rgba(95,224,238,.6)" }), Rc({ x: 242, y: 138, width: 70, height: 6, rx: 3, fill: "rgba(95,224,238,.35)" }), Rc({ x: 242, y: 152, width: 80, height: 6, rx: 3, fill: "rgba(95,224,238,.35)" }),
  Rc({ x: 228, y: 22, width: 150, height: 40, rx: 14, fill: "#00a9b9" }), e("text", { x: 242, y: 47, fill: "#fff", fontSize: 13, fontWeight: 800, fontFamily: "Manrope,sans-serif" }, "¿En qué te ayudo?"),
  Rc({ x: 200, y: 74, width: 150, height: 34, rx: 14, fill: "#fff" }), e("text", { x: 214, y: 96, fill: "#071a2b", fontSize: 13, fontWeight: 700, fontFamily: "Manrope,sans-serif" }, "Quiero internet"));
