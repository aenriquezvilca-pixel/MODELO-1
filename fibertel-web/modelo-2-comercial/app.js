const { useState, useEffect, useRef } = React;
const h = React.createElement;
const WA = "51982581941";
const wa = (t) => `https://wa.me/${WA}?text=${encodeURIComponent(t)}`;
const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;

/* Cayma 89% y Cerro Colorado 80%: publicados en fibertel.com.pe.
   Yura y J. L. Bustamante y Rivero: valores de ejemplo, CONFIRMAR con el cliente. */
const DIST = [
  { id: "cayma", n: "Cayma", p: 89 },
  { id: "cc", n: "Cerro Colorado", p: 80 },
  { id: "jlb", n: "J. L. Bustamante y Rivero", p: 75 },
  { id: "yura", n: "Yura", p: 60 },
];
const FEAT = ["Instalación a domicilio", "Soporte técnico en Arequipa", "Fibra óptica o red inalámbrica según tu zona"];
/* EJEMPLO: nombres y descripciones de planes. Reemplazar con los planes y precios reales del cliente. */
const SEG = {
  Hogar: { t: "Internet en casa que no se corta en lo mejor", d: "Fibra óptica para ver, jugar y trabajar sin esperar a que cargue.", chips: ["Streaming", "Clases virtuales", "Videojuegos"],
    plans: [["Esencial", "Para navegar, usar redes sociales y tomar clases."], ["Familiar", "Para varios dispositivos y streaming a la vez.", 1], ["Gamer", "Para jugar en línea y teletrabajar."]] },
  Empresas: { t: "Internet dedicado para empresas que no pueden parar", d: "Ancho de banda exclusivo, enlaces entre sedes y soporte técnico local.", chips: ["Internet dedicado", "Enlaces de datos", "Soporte técnico"],
    plans: [["Internet dedicado", "Ancho de banda exclusivo para tu operación."], ["Enlace entre sedes", "Une oficinas con enlaces estables y monitoreados.", 1], ["Soporte y monitoreo", "Técnicos locales para incidencias y mantenimiento."]] },
  Negocios: { t: "Internet para tu negocio, tu tienda o tu evento", d: "Conectividad rápida para vender, cobrar y transmitir sin cortes.", chips: ["Pymes", "Eventos", "Tiendas"],
    plans: [["Internet empresarial", "Plan para tiendas, estudios y pymes."], ["Conectividad para eventos", "Internet temporal con instalación y retiro.", 1], ["Seguridad y flotas", "Protege y controla tu operación."]] },
};
const FAQ = [
  ["¿En qué distritos tienen cobertura?", "Hoy llegamos a Cayma, Cerro Colorado, José Luis Bustamante y Rivero y Yura. Verifica tu zona arriba y te confirmamos tu calle por WhatsApp."],
  ["¿Cómo pido el servicio?", "Escríbenos por WhatsApp al 982 581 941 con tu distrito y dirección. Te cotizamos y coordinamos la instalación."],
  ["¿Atienden a empresas y entidades del Estado?", "Sí. Ofrecemos internet dedicado, enlaces de datos, conectividad temporal para eventos y soporte técnico."],
  ["¿Cuál es el horario de atención?", "De lunes a viernes de 7:00 a 16:30 y los sábados de 7:00 a 12:00."],
];

function useInView() {
  const ref = useRef(null), [seen, setSeen] = useState(false);
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => e.isIntersecting && (setSeen(true), io.disconnect()), { threshold: 0.15 });
    ref.current && io.observe(ref.current);
    return () => io.disconnect();
  }, []);
  return [ref, seen];
}
function Bar({ p, go = true }) {
  const [w, setW] = useState(0);
  useEffect(() => { if (!go) return; const t = setTimeout(() => setW(p), 60); return () => clearTimeout(t); }, [p, go]);
  return h("div", { className: "bar", role: "img", "aria-label": `Cobertura ${p}%` }, h("i", { style: { width: w + "%", "--w": p + "%" } }));
}
function Count({ to, go, suffix = "" }) {
  const [v, setV] = useState(0);
  useEffect(() => {
    if (!go) return;
    if (reduce) return setV(to);
    let s; const f = (t) => { s = s || t; const k = Math.min((t - s) / 1200, 1); setV(Math.round(to * k)); k < 1 && requestAnimationFrame(f); };
    requestAnimationFrame(f);
  }, [go]);
  return h("b", null, v + suffix);
}

function Ticker() {
  const items = ["Cobertura en Cayma, Cerro Colorado, J. L. Bustamante y Rivero y Yura", "Pide tu internet por WhatsApp: 982 581 941", "Lun a vie 7:00 a 16:30, sáb 7:00 a 12:00", "Internet dedicado, fibra óptica y conectividad para eventos"];
  return h("div", { className: "tick", "aria-hidden": true }, h("div", null, [...items, ...items].map((t, k) => h("span", { key: k }, t))));
}

function Header({ seg, setSeg }) {
  return h("header", null, h("div", { className: "wrap" },
    h("a", { className: "logo", href: "#inicio" }, "Fibertel ", h("span", null, "Networks")),
    h("div", { className: "seg", role: "tablist", "aria-label": "Tipo de cliente" }, Object.keys(SEG).map((k) =>
      h("button", { key: k, role: "tab", "aria-selected": seg === k, onClick: () => setSeg(k) }, k))),
    h("nav", null, [["planes", "Planes"], ["cobertura", "Cobertura"], ["pasos", "Cómo contratar"], ["historias", "Clientes"], ["preguntas", "Preguntas"]].map(([id, n]) => h("a", { key: id, href: "#" + id }, n)))));
}

function Checker({ seg, stop }) {
  const [d, setD] = useState(DIST[0].id), [u, setU] = useState(seg === "Hogar" ? "Hogar" : seg === "Empresas" ? "Empresa" : "Negocio"), [r, setR] = useState(null);
  const dd = DIST.find((x) => x.id === d);
  const msg = (p) => (p >= 80 ? "Tu zona tiene muy buena cobertura." : p >= 70 ? "Tu zona tiene cobertura." : "Estamos ampliando la red en tu zona.");
  return h("div", { className: "chk", onFocus: stop }, h("b", null, "¿Hay internet Fibertel en tu zona?"),
    h("div", { className: "r" },
      h("label", null, "Distrito", h("select", { value: d, onChange: (e) => { setD(e.target.value); setR(null); } }, DIST.map((x) => h("option", { key: x.id, value: x.id }, x.n)))),
      h("label", null, "Tipo de servicio", h("select", { value: u, onChange: (e) => setU(e.target.value) }, ["Hogar", "Negocio", "Empresa", "Evento"].map((o) => h("option", { key: o }, o))))),
    h("button", { className: "btn", onClick: () => setR(dd) }, "Verificar cobertura"),
    r && h("div", { className: "res", "aria-live": "polite" }, h("b", null, r.n + ": " + r.p + "% de cobertura. "), msg(r.p), h(Bar, { p: r.p }),
      h("p", { style: { marginTop: 8 } }, h("a", { href: wa(`Hola, quiero internet para ${u.toLowerCase()} en ${r.n}`) }, "Pedir mi instalación por WhatsApp"))));
}

function Hero({ seg, auto, setAuto, stop }) {
  const s = SEG[seg];
  return h("section", { className: "hero", id: "inicio" }, h("div", { className: "wrap" },
    h("div", { className: "in", key: seg }, h("h1", null, s.t), h("p", { className: "d" }, s.d), h(Checker, { seg, stop, key: seg })),
    h("div", { className: "orb", "aria-hidden": true, key: "o" + seg },
      h("div", { className: "core" }, "Fibertel", h("br"), "Networks"),
      h("div", { className: "ring" }, s.chips.map((c, k) => h("div", { className: "slot", key: c, style: { "--a": k * 120 + "deg" } }, h("span", { className: "chip" }, c)))))), h("div", { className: "hctl" }, auto && h("i", { className: "hprog", key: seg }), h("button", { className: "hp", "aria-label": auto ? "Pausar rotación" : "Reanudar rotación", onClick: () => setAuto(!auto) }, auto ? "❚❚" : "▶")));
}

function Plans({ seg }) {
  return h("section", { id: "planes" }, h("div", { className: "wrap" },
    h("h2", null, "Elige lo que necesitas"), h("p", { className: "lead" }, "Todos incluyen instalación y soporte. Te cotizamos por WhatsApp según tu zona."),
    h("div", { className: "grid", key: seg }, SEG[seg].plans.map(([n, d, pop], k) =>
      h("article", { className: "plan" + (pop ? " pop" : ""), key: n, style: { animationDelay: k * 100 + "ms" } },
        pop && h("span", { className: "tag" }, "Recomendado"), h("h3", null, n), h("p", null, d),
        h("ul", null, FEAT.map((f) => h("li", { key: f }, f))),
        h("a", { className: "btn" + (pop ? "" : " blue"), href: wa(`Hola, quiero cotizar el plan ${n} (${seg})`) }, "Cotizar este plan"))))));
}

function Steps() {
  return h("section", { className: "steps", id: "pasos" }, h("div", { className: "wrap" },
    h("h2", null, "Contratar es simple"), h("p", { className: "lead" }, "Tres pasos y quedas conectado."),
    h("div", { className: "st" },
      [["Verifica tu zona", "Elige tu distrito arriba y mira cuánta cobertura tiene."], ["Pide tu plan", "Escríbenos por WhatsApp con tu dirección y te cotizamos."], ["Coordina la instalación", "Agendamos la visita técnica y te dejamos conectado."]].map(([t, d]) =>
        h("div", { key: t }, h("h3", null, t), h("p", null, d))))));
}

function Coverage() {
  const [ref, seen] = useInView();
  return h("section", { id: "cobertura", ref }, h("div", { className: "wrap cov" },
    h("div", null, h("h2", null, "Una red hecha en Arequipa"), h("p", { className: "lead" }, "Tenemos oficina en Cayma y llevamos la red a cuatro distritos. Si tu calle aún no aparece, escríbenos."),
      h("div", { className: "big" }, h(Count, { to: new Date().getFullYear() - 2017, go: seen, suffix: " años" }), h("span", null, "conectando hogares, empresas y entidades del Estado desde 2017"))),
    h("ul", null, DIST.map((x) => h("li", { key: x.id }, h("div", null, h("span", null, x.n), h(Count, { to: x.p, go: seen, suffix: "%" })), h(Bar, { p: x.p, go: seen }))))));
}

function Faq() {
  return h("section", { id: "preguntas" }, h("div", { className: "wrap faq" }, h("h2", null, "Preguntas frecuentes"), h("div", { style: { marginTop: 24 } },
    FAQ.map(([q, a]) => h("details", { key: q }, h("summary", null, q), h("p", null, a))))));
}

/* Beneficios: ideas tomadas de fibertel.com.pe, confirmar con el cliente. */
const BEN = [
  ["Instalación clara", "Te conectamos con asistencia técnica especializada desde el primer día."],
  ["Internet donde lo necesitas", "Eventos, obras y zonas alejadas, con conexión rápida y sin burocracia."],
  ["Pensado para trabajar", "Conexión estable y segura para teletrabajo y oficinas."],
  ["Respaldo y continuidad", "Soluciones de respaldo para reducir interrupciones en tu operación."],
];
function Benefits() {
  return h("section", { id: "beneficios", className: "ben" }, h("div", { className: "wrap" },
    h("h2", null, "¿Por qué elegir Fibertel?"), h("p", { className: "lead" }, "Lo que obtienes desde el primer día."),
    h("div", { className: "bn" }, BEN.map(([t, d], k) => h("article", { key: t }, h("span", null, "0" + (k + 1)), h("h3", null, t), h("p", null, d))))));
}

/* Testimonios de la web actual (fibertel.com.pe): reemplazar por los reales del cliente. */
const HIST = [
  ["TRC Comercial", "Rodolfo Benites", "Jefe de Sucursal Sur", "Casi todo en la tienda requiere internet, y tiene que ser rápido."],
  ["ICC Perú", "Representante de ICC Perú", "Jefe de TI", "Nos permitió mantener comunicación constante entre todas nuestras sedes."],
  ["Familia Raptor", "Gerente General", "Director Comercial", "La estabilidad de la conexión fue clave para nuestro crecimiento."],
  ["Cámara de Comercio Arequipa", "Presidente", "Cámara de Comercio", "Fibertel es nuestro aliado estratégico en cada evento y feria anual."],
];
function Stories() {
  const tr = useRef(null);
  const mv = (d) => tr.current.scrollBy({ left: d * 320, behavior: reduce ? "auto" : "smooth" });
  return h("section", { id: "historias" }, h("div", { className: "wrap" },
    h("div", { className: "sh" }, h("div", null, h("h2", null, "Historias de éxito"), h("p", { className: "lead" }, "Empresas que ya trabajan con Fibertel.")),
      h("div", { className: "sc" }, h("button", { onClick: () => mv(-1), "aria-label": "Anterior" }, "‹"), h("button", { onClick: () => mv(1), "aria-label": "Siguiente" }, "›"))),
    h("div", { className: "stk", ref: tr, tabIndex: 0, "aria-label": "Historias de clientes" }, HIST.map(([c, n, r, q]) =>
      h("article", { key: c }, h("div", { className: "av", "aria-hidden": true }, c.split(" ").map((w) => w[0]).slice(0, 2).join("")),
        h("p", null, "“" + q + "”"), h("footer", null, h("b", null, c), h("span", null, n + ", " + r)))))));
}

function Footer() {
  return h("footer", { className: "foot" }, h("div", { className: "wrap" },
    h("div", { className: "cta", style: { borderRadius: 20, marginBottom: 40 } }, h("h2", null, "¿Listo para conectarte?"), h("p", null, "Cuéntanos tu distrito y qué necesitas. Te respondemos por WhatsApp."),
      h("a", { className: "btn", href: wa("Hola, quiero contratar internet") }, "Escribir por WhatsApp")),
    h("div", { className: "fg" },
      h("div", null, h("a", { className: "logo", href: "#inicio" }, "Fibertel ", h("span", null, "Networks")), h("p", null, "Telecomunicaciones en Arequipa desde 2017: fibra óptica, redes inalámbricas e internet dedicado.")),
      h("div", null, h("h4", null, "Servicios"), h("ul", null, ["Internet dedicado", "Internet empresarial", "Fibra óptica para el hogar", "Conectividad para eventos"].map((s) => h("li", { key: s }, s)))),
      h("div", null, h("h4", null, "Contacto"), h("ul", null, h("li", null, "982 581 941 (WhatsApp)"), h("li", null, "950 311 359"), h("li", null, h("a", { href: "mailto:info@fibertel.com.pe" }, "info@fibertel.com.pe")), h("li", null, "Jr. Coronel Víctor Maldonado 111, Of. 102, Cayma"))))));
}

function App() {
  const [seg, setSeg] = useState("Hogar"), [auto, setAuto] = useState(!reduce), pick = (k) => { setAuto(false); setSeg(k); }, stop = () => setAuto(false);
  useEffect(() => { if (!auto) return; const ks = Object.keys(SEG), t = setTimeout(() => setSeg((k) => ks[(ks.indexOf(k) + 1) % ks.length]), 8000); return () => clearTimeout(t); }, [seg, auto]);
  return h(React.Fragment, null, h(Ticker), h(Header, { seg, setSeg: pick }),
    h("main", null, h(Hero, { seg, auto, setAuto, stop }), h(Plans, { seg }), h(Benefits), h(Steps), h(Coverage), h(Stories), h(Faq)), h(Footer),
    h("div", { className: "fab" },
      h("a", { className: "c", href: "tel:+51982581941" }, "☎ ", h("span", null, h("small", null, "Llámanos al"), "982 581 941")),
      h("a", { className: "w", href: wa("Hola, quiero información de ventas") }, "✆ ", h("span", null, h("small", null, "WhatsApp"), "Ventas"))));
}
ReactDOM.createRoot(document.getElementById("root")).render(h(App));
