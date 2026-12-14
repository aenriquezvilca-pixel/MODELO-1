const { useState, useEffect, useRef } = React;
const h = React.createElement;
const WA = "51982581941";
const wa = (t) => `https://wa.me/${WA}?text=${encodeURIComponent(t)}`;
const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;

/* Cayma 89% y Cerro Colorado 80%: publicados en fibertel.com.pe.
   Yura y J. L. Bustamante y Rivero: valores de ejemplo, CONFIRMAR con el cliente. */
const DIST = [
  { id: "cayma", n: "Cayma", s: "Cayma", p: 89, x: 210, y: 125, r: 52 },
  { id: "cc", n: "Cerro Colorado", s: "Cerro Colorado", p: 80, x: 100, y: 175, r: 56 },
  { id: "jlb", n: "J. L. Bustamante y Rivero", s: "J.L. Bustamante", p: 75, x: 255, y: 225, r: 48 },
  { id: "yura", n: "Yura", s: "Yura", p: 60, x: 90, y: 70, r: 40 },
];

/* EJEMPLO: planes, velocidades y características. Reemplazar con la tarifa real del cliente. */
const SEGS = ["Hogar", "Negocios", "Empresas"];
const ROWS = [
  ["Velocidad de ejemplo", "v", (v) => v + " Mbps"],
  ["Dispositivos recomendados", "dev"],
  ["Ideal para", "uso"],
  ["Router Wi-Fi incluido", "wifi", (v) => (v ? "Sí" : "No")],
  ["IP fija", "ip", (v) => (v ? "Sí" : "No")],
  ["Soporte técnico", "sop"],
  ["Instalación", "inst"],
];
const PL = {
  Hogar: [
    { n: "Esencial", v: 50, dev: "hasta 4", uso: "Redes, navegar y clases", wifi: 1, ip: 0, sop: "Lun a sáb", inst: "Incluida" },
    { n: "Familiar", v: 100, dev: "hasta 8", uso: "Streaming y teletrabajo", wifi: 1, ip: 0, sop: "Lun a sáb", inst: "Incluida" },
    { n: "Gamer", v: 200, dev: "10 o más", uso: "Juegos, nube y videollamadas", wifi: 1, ip: 0, sop: "Prioritario", inst: "Incluida" },
  ],
  Negocios: [
    { n: "Negocio Inicial", v: 100, dev: "hasta 10", uso: "Tienda, caja y cobros", wifi: 1, ip: 0, sop: "Lun a sáb", inst: "Incluida" },
    { n: "Negocio Plus", v: 200, dev: "hasta 25", uso: "Pymes y oficinas pequeñas", wifi: 1, ip: 1, sop: "Prioritario", inst: "Incluida" },
    { n: "Negocio Pro", v: 400, dev: "25 o más", uso: "Eventos y transmisión", wifi: 1, ip: 1, sop: "Prioritario", inst: "Incluida" },
  ],
  Empresas: [
    { n: "Empresa Base", v: 200, dev: "hasta 50", uso: "Sede con operación diaria", wifi: 1, ip: 1, sop: "Prioritario", inst: "Incluida" },
    { n: "Empresa Avanzada", v: 500, dev: "hasta 150", uso: "Varias áreas y enlaces", wifi: 1, ip: 1, sop: "24/7", inst: "Incluida" },
    { n: "Corporativo", v: 1000, dev: "150 o más", uso: "Enlaces entre sedes", wifi: 0, ip: 1, sop: "24/7 con monitoreo", inst: "Incluida" },
  ],
};
const USOS = [["Básico", "Redes y navegar"], ["Normal", "Streaming y clases"], ["Intenso", "Juegos y videollamadas"]];
const rec = (dev, uso) => (uso === 2 || dev >= 10 ? 2 : uso === 0 && dev <= 4 ? 0 : 1);
const tech = (p) => (p >= 80 ? [["Fibra óptica", 0], ["Red inalámbrica", 0]] : [["Red inalámbrica", 0], ["Fibra óptica (en ampliación)", 1]]);

function useInView() {
  const ref = useRef(null), [seen, setSeen] = useState(false);
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => e.isIntersecting && (setSeen(true), io.disconnect()), { threshold: 0.1 });
    ref.current && io.observe(ref.current);
    return () => io.disconnect();
  }, []);
  return [ref, seen];
}
function Bar({ p, go = true }) {
  const [w, setW] = useState(0);
  useEffect(() => { if (!go) return; const t = setTimeout(() => setW(p), 60); return () => clearTimeout(t); }, [p, go]);
  return h("div", { className: "bar", role: "img", "aria-label": `Cobertura ${p}%` }, h("i", { style: { width: w + "%" } }));
}
function Count({ to, go = true, suffix = "" }) {
  const [v, setV] = useState(0);
  useEffect(() => {
    if (!go) return;
    if (reduce) return setV(to);
    let s, id; const f = (t) => { s = s || t; const k = Math.min((t - s) / 1000, 1); setV(Math.round(to * k)); k < 1 && (id = requestAnimationFrame(f)); };
    id = requestAnimationFrame(f);
    return () => cancelAnimationFrame(id);
  }, [go, to]);
  return h("b", null, v + suffix);
}

function Header() {
  const [open, setOpen] = useState(false);
  return h("header", null, h("div", { className: "wrap" },
    h("a", { className: "logo", href: "#inicio" }, "Fibertel ", h("span", null, "Networks")),
    h("button", { className: "burger", "aria-expanded": open, onClick: () => setOpen(!open) }, "Menú"),
    h("nav", { className: open ? "open" : "", onClick: () => setOpen(false) },
      [["inicio", "Inicio"], ["planes", "Comparar planes"], ["zona", "Verificar zona"], ["incluye", "Qué incluye"]].map(([id, n]) => h("a", { key: id, href: "#" + id }, n)),
      h("a", { className: "btn", href: wa("Hola, quiero cotizar un plan") }, "Cotizar"))));
}

function Wizard({ seg, setSeg, dev, setDev, uso, setUso }) {
  const p = PL[seg][rec(dev, uso)];
  return h("div", { className: "wiz" },
    h("h2", null, "Encuentra tu plan ideal"), h("p", { className: "sub" }, "Responde tres cosas y te recomendamos uno."),
    h("span", { className: "lab" }, "1. ¿Para quién es?"),
    h("div", { className: "opts" }, SEGS.map((k) => h("button", { key: k, "aria-pressed": seg === k, onClick: () => setSeg(k) }, k))),
    h("span", { className: "lab" }, "2. ¿Cuántos dispositivos se conectan?"),
    h("div", { className: "rng" }, h("input", { type: "range", min: 1, max: seg === "Empresas" ? 200 : 30, value: dev, onChange: (e) => setDev(+e.target.value), "aria-label": "Cantidad de dispositivos" }), h("output", null, dev)),
    h("span", { className: "lab" }, "3. ¿Qué uso le das?"),
    h("div", { className: "opts" }, USOS.map(([k, t], i) => h("button", { key: k, title: t, "aria-pressed": uso === i, onClick: () => setUso(i) }, k))),
    h("div", { className: "rec", key: p.n, "aria-live": "polite" },
      h("small", null, "Te recomendamos"), h("b", null, p.n), h("p", null, p.v + " Mbps de ejemplo · " + p.uso),
      h("div", { className: "r2" },
        h("a", { className: "btn dark", href: "#planes" }, "Ver comparador"),
        h("a", { className: "btn", href: wa(`Hola, quiero cotizar el plan ${p.n} (${seg}), ${dev} dispositivos`) }, "Cotizar"))));
}

function Hero(props) {
  return h("section", { className: "hero", id: "inicio" }, h("div", { className: "wrap" },
    h("div", null, h("span", { className: "eyebrow" }, "Planes y cobertura · Arequipa"),
      h("h1", null, "Compara, verifica tu zona y ", h("em", null, "contrata sin dudas.")),
      h("p", { className: "d" }, "Mira los planes lado a lado, revisa si la red llega a tu distrito y pide tu instalación por WhatsApp."),
      h("div", { className: "facts" },
        h("div", null, h("b", null, "4"), h("span", null, "distritos con cobertura")),
        h("div", null, h("b", null, new Date().getFullYear() - 2017 + " años"), h("span", null, "en Arequipa desde 2017")),
        h("div", null, h("b", null, "Lun–Sáb"), h("span", null, "atención local")))),
    h(Wizard, props)));
}

function Compare({ seg, setSeg, pick, setPick, best }) {
  const [diff, setDiff] = useState(false);
  const plans = PL[seg];
  const rows = ROWS.filter(([, k]) => !diff || new Set(plans.map((p) => p[k])).size > 1);
  const fmt = (r, p) => { const v = p[r[1]]; return r[2] ? r[2](v) : v; };
  const cell = (r, p, k) => {
    const t = fmt(r, p);
    return h("td", { key: p.n, className: pick === k ? "sel" : "" }, t === "Sí" ? h("span", { className: "yes" }, "✓ Sí") : t === "No" ? h("span", { className: "no" }, "— No") : t);
  };
  return h("section", { id: "planes" }, h("div", { className: "wrap" },
    h("h2", null, "Compara los planes lado a lado"), h("p", { className: "lead" }, "Elige el tipo de cliente, toca un plan para resaltarlo y pídelo por WhatsApp."),
    h("div", { className: "seg", role: "tablist", "aria-label": "Tipo de cliente" }, SEGS.map((k) => h("button", { key: k, role: "tab", "aria-selected": seg === k, onClick: () => setSeg(k) }, k))),
    h("div", { className: "tools" },
      h("label", { className: "chk" }, h("input", { type: "checkbox", checked: diff, onChange: (e) => setDiff(e.target.checked) }), "Mostrar solo las diferencias"),
      h("p", { className: "note" }, "Velocidades y características de ejemplo. Se reemplazan con la tarifa real del cliente.")),
    h("div", { className: "cmp", tabIndex: 0, role: "region", "aria-label": "Tabla comparativa de planes" },
      h("table", { key: seg },
        h("thead", null, h("tr", null, h("th", null, ""), plans.map((p, k) =>
          h("th", { key: p.n, className: pick === k ? "sel" : "", scope: "col" },
            h("button", { onClick: () => setPick(k), "aria-pressed": pick === k }, h("span", { className: "pn" }, p.n), h("br"), h("span", { className: "bdg" + (best === k ? "" : " e") }, "Para ti")))))),
        h("tbody", null, rows.map((r, i) => h("tr", { key: r[0], style: { animationDelay: i * 50 + "ms" } }, h("td", null, r[0]), plans.map((p, k) => cell(r, p, k))))),
        h("tfoot", null, h("tr", null, h("td", null, ""), plans.map((p, k) =>
          h("td", { key: p.n, className: pick === k ? "sel" : "" }, h("a", { className: "btn" + (pick === k ? "" : " dark"), href: wa(`Hola, quiero cotizar el plan ${p.n} (${seg})`) }, "Cotizar")))))))));
}

function Zone() {
  const [ref, seen] = useInView();
  const [id, setId] = useState("cayma"), [dir, setDir] = useState("");
  const d = DIST.find((x) => x.id === id);
  return h("section", { className: "zone", id: "zona", ref }, h("div", { className: "wrap" },
    h("h2", null, "¿Llega la red a tu distrito?"), h("p", { className: "lead" }, "Toca tu distrito en el mapa. Mientras más brillante, mayor cobertura. La antena está en nuestra oficina de Cayma."),
    h("div", { className: "zg" },
      h("div", { className: "mapbox" },
        h("svg", { viewBox: "0 0 400 300", role: "img", "aria-label": "Mapa de cobertura por distrito" },
          [60, 120, 180, 240].map((y) => h("line", { key: "h" + y, className: "grid-l", x1: 0, x2: 400, y1: y, y2: y })),
          [80, 160, 240, 320].map((x) => h("line", { key: "v" + x, className: "grid-l", x1: x, x2: x, y1: 0, y2: 300 })),
          h("g", { "aria-hidden": true }, [1, 2, 3].map((k) => h("circle", { key: k, className: "sig s" + k, cx: 210, cy: 34, r: 34 })),
            h("path", { className: "ant", d: "M210 70 V38 M200 70 L210 38 L220 70 M202 50 H218" }), h("circle", { cx: 210, cy: 34, r: 5, fill: "#2de2a6" })),
          DIST.map((x) => h("g", { key: x.id, className: "dz" + (x.id === id ? " on" : ""), role: "button", tabIndex: 0, "aria-pressed": x.id === id, "aria-label": `${x.n}: ${x.p}% de cobertura`,
            onClick: () => setId(x.id), onKeyDown: (e) => (e.key === "Enter" || e.key === " ") && (e.preventDefault(), setId(x.id)) },
            h("circle", { className: "b", cx: x.x, cy: x.y, r: x.r, fillOpacity: 0.25 + x.p / 160 }),
            h("text", { className: "nm", x: x.x, y: x.y - 8 }, x.s),
            h("text", { className: "pc", x: x.x, y: x.y + 14 }, x.p + "%")))),
        h("div", { className: "chips", role: "group", "aria-label": "Elegir distrito" }, DIST.map((x) => h("button", { key: x.id, "aria-pressed": x.id === id, onClick: () => setId(x.id) }, x.n)))),
      h("div", { className: "pnl", "aria-live": "polite" },
        h("h3", null, d.n), h("div", { className: "big" }, h(Count, { to: d.p, go: seen, suffix: "%" })),
        h(Bar, { p: d.p, go: seen, key: d.id }),
        h("ul", { className: "tech" }, tech(d.p).map(([t, soon]) => h("li", { key: t, className: soon ? "soon" : "" }, t))),
        h("input", { value: dir, onChange: (e) => setDir(e.target.value), placeholder: "Tu dirección o urbanización (opcional)", "aria-label": "Dirección" }),
        h("a", { className: "btn wa block", href: wa(`Hola, quiero internet en ${d.n}${dir ? ", dirección: " + dir : ""}. ¿Hay cobertura?`) }, "Confirmar mi dirección por WhatsApp")))));
}

function Includes() {
  return h("section", { id: "incluye" }, h("div", { className: "wrap" },
    h("h2", null, "Todos los planes incluyen"), h("p", { className: "lead" }, "Sin letra chica en lo básico."),
    h("div", { className: "inc" }, [["⚙", "Instalación", "Visita técnica a tu local o domicilio."], ["☎", "Soporte local", "Técnicos en Arequipa, atención por WhatsApp."], ["⌁", "Red propia", "Fibra óptica o red inalámbrica según tu zona."], ["✓", "Cotización clara", "Te confirmamos el plan por WhatsApp antes de instalar."]].map(([i, t, d]) =>
      h("div", { key: t }, h("b", { "aria-hidden": true }, i), h("h3", null, t), h("p", null, d))))));
}

function Footer() {
  return h("footer", { className: "foot" }, h("div", { className: "wrap fg" },
    h("div", null, h("a", { className: "logo", href: "#inicio" }, "Fibertel Networks"), h("p", null, "Telecomunicaciones en Arequipa desde 2017: fibra óptica, redes inalámbricas e internet dedicado.")),
    h("div", null, h("h4", null, "Secciones"), h("ul", null, [["planes", "Comparar planes"], ["zona", "Verificar zona"], ["incluye", "Qué incluye"]].map(([id, n]) => h("li", { key: id }, h("a", { href: "#" + id }, n))))),
    h("div", null, h("h4", null, "Contacto"), h("ul", null, h("li", null, "982 581 941 (WhatsApp)"), h("li", null, "950 311 359"), h("li", null, h("a", { href: "mailto:info@fibertel.com.pe" }, "info@fibertel.com.pe")), h("li", null, "Jr. Coronel Víctor Maldonado 111, Of. 102, Cayma"), h("li", null, "Lun a vie 7:00 a 16:30 · Sáb 7:00 a 12:00")))));
}

function App() {
  const [seg, setSegRaw] = useState("Hogar"), [dev, setDev] = useState(4), [uso, setUso] = useState(1);
  const best = rec(dev, uso), [pick, setPick] = useState(best);
  useEffect(() => setPick(best), [best, seg]);
  const setSeg = (k) => { setSegRaw(k); setDev(k === "Empresas" ? 40 : k === "Negocios" ? 10 : 4); };
  return h(React.Fragment, null, h(Header),
    h("main", null, h(Hero, { seg, setSeg, dev, setDev, uso, setUso }), h(Compare, { seg, setSeg, pick, setPick, best }), h(Zone), h(Includes)), h(Footer),
    h("div", { className: "fab" },
      h("a", { className: "c", href: "tel:+51982581941" }, "☎ ", h("span", null, h("small", null, "Llámanos al"), "982 581 941")),
      h("a", { className: "w", href: wa("Hola, quiero información de ventas") }, "✆ ", h("span", null, h("small", null, "WhatsApp"), "Ventas"))));
}
ReactDOM.createRoot(document.getElementById("root")).render(h(App));
