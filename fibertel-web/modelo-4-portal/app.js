const { useState, useEffect, useRef } = React;
const h = React.createElement;
const WA = "51982581941";
const wa = (t) => `https://wa.me/${WA}?text=${encodeURIComponent(t)}`;
const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;

/* PORTAL DE DEMOSTRACIÓN: no hay servidor ni cuentas reales. Los datos de plan, facturas y estado de red son de EJEMPLO.
   Los tickets se guardan solo en este navegador (localStorage). Para producción se conecta al sistema de facturación y de tickets de Fibertel.
   Cayma 89% y Cerro Colorado 80% vienen de fibertel.com.pe; los otros valores son de ejemplo. */
const DIST = [
  { id: "cayma", n: "Cayma", st: 0, seed: 3 },
  { id: "cc", n: "Cerro Colorado", st: 0, seed: 5 },
  { id: "jlb", n: "J. L. Bustamante y Rivero", st: 0, seed: 8 },
  { id: "yura", n: "Yura", st: 1, seed: 11 },
];
const ST = [["Operativa", ""], ["Mantenimiento programado", "w"]];
const PLAN = { n: "Familiar (ejemplo)", mbps: 100, monto: "89.90" };
const NAV = [["resumen", "Resumen", "◧"], ["soporte", "Soporte", "✎"], ["facturas", "Facturas", "▤"], ["red", "Estado de red", "◉"], ["ayuda", "Ayuda", "?"]];
const TIPOS = ["Sin internet", "Internet lento", "Cortes intermitentes", "Problema con el Wi-Fi", "Cambio de plan o domicilio", "Consulta de facturación", "Otro"];
const PASOS = ["Recibido", "En revisión", "Técnico asignado", "Resuelto"];
const LUCES = [
  ["Todas las luces encendidas y fijas", "El equipo está bien. Apaga el router 30 segundos y vuelve a encenderlo. Luego haz la prueba de velocidad cerca del router. Si sigue lento, crea un ticket."],
  ["La luz de fibra parpadea en rojo", "Puede haber un corte o un cable doblado. Revisa que el cable de fibra no esté doblado ni desconectado, pero no lo manipules más de la cuenta. Crea un ticket para que revisemos la línea."],
  ["No enciende ninguna luz", "Revisa el cable de energía y prueba otro tomacorriente. Si el equipo sigue apagado, crea un ticket."],
  ["Hay luces pero no puedo navegar", "Reinicia el router y prueba con otro dispositivo. Si pasa en todos, crea un ticket."],
];
const FAQ = [
  ["¿Cuánto demora una visita técnica?", "Depende de tu zona y de la carga del día. Al crear el ticket te confirmamos una fecha por WhatsApp."],
  ["¿Cómo pago mi recibo?", "Envíanos tu comprobante por WhatsApp desde la sección Facturas y lo registramos."],
  ["¿Puedo cambiar de plan o de domicilio?", "Sí. Crea un ticket con el tipo \"Cambio de plan o domicilio\" y te contactamos."],
  ["¿Cuál es el horario de atención?", "Lunes a viernes de 7:00 a 16:30 y sábados de 7:00 a 12:00."],
];

const load = () => { try { return JSON.parse(localStorage.getItem("fibertel-demo-tickets")) || []; } catch (e) { return []; } };
const save = (t) => { try { localStorage.setItem("fibertel-demo-tickets", JSON.stringify(t)); } catch (e) {} };
const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);

function Login({ onIn }) {
  const [n, setN] = useState(""), [d, setD] = useState(DIST[0].id);
  return h("div", { className: "login" },
    h("div", { className: "brand" },
      h("a", { className: "logo", href: "#" }, "Fibertel ", h("span", null, "Networks")),
      h("h1", null, "Tu internet, bajo control."),
      h("p", null, "Reporta una falla, revisa tus facturas y mira el estado de la red sin hacer llamadas."),
      h("ul", { className: "pts" }, ["Soporte con seguimiento por pasos", "Prueba de velocidad en tu panel", "Estado de la red por distrito"].map((t) => h("li", { key: t }, t)))),
    h("div", { className: "lg" },
      h("form", { onSubmit: (e) => { e.preventDefault(); onIn({ name: n.trim() || "Cliente de demostración", dist: DIST.find((x) => x.id === d) }); } },
        h("h2", null, "Ingresa a tu portal"),
        h("p", { className: "mut" }, "Esto es una demostración: no necesitas clave ni código de cliente."),
        h("label", null, "Tu nombre", h("input", { value: n, onChange: (e) => setN(e.target.value), placeholder: "Ej. María Quispe", autoComplete: "name" })),
        h("label", null, "Tu distrito", h("select", { value: d, onChange: (e) => setD(e.target.value) }, DIST.map((x) => h("option", { key: x.id, value: x.id }, x.n)))),
        h("button", { className: "btn", type: "submit" }, "Entrar a la demostración"),
        h("a", { className: "mut", href: wa("Hola, necesito ayuda con mi servicio") }, "¿Aún no eres cliente? Escríbenos por WhatsApp"))));
}

function SpeedTest() {
  const [ph, setPh] = useState("idle"), [v, setV] = useState(0), [res, setRes] = useState(null), raf = useRef();
  const run = (target, done) => {
    const t0 = performance.now(), dur = reduce ? 10 : 2200;
    const f = (t) => { const k = Math.min((t - t0) / dur, 1); setV(target * (1 - Math.pow(1 - k, 3))); k < 1 ? (raf.current = requestAnimationFrame(f)) : done(); };
    raf.current = requestAnimationFrame(f);
  };
  const start = () => {
    setRes(null); setPh("down"); setV(0);
    const d = Math.round(PLAN.mbps * (0.88 + Math.random() * 0.1)), u = Math.round(PLAN.mbps * (0.4 + Math.random() * 0.1));
    run(d, () => { setPh("up"); run(u, () => { setRes({ d, u, p: Math.round(8 + Math.random() * 10) }); setPh("done"); }); });
  };
  useEffect(() => () => cancelAnimationFrame(raf.current), []);
  const k = Math.min(v / (PLAN.mbps * 1.1), 1), busy = ph === "down" || ph === "up";
  return h("div", { className: "card" }, h("h2", null, "Prueba de velocidad"),
    h("svg", { className: "gauge", viewBox: "0 0 220 130", role: "img", "aria-label": `Velocidad: ${Math.round(v)} Mbps` },
      h("path", { className: "tr", d: "M20 110 A90 90 0 0 1 200 110" }),
      h("path", { className: "fg", d: "M20 110 A90 90 0 0 1 200 110", style: { strokeDashoffset: 283 * (1 - k) } }),
      h("text", { x: 110, y: 96, fontSize: 38, fontWeight: 800, fill: "#10303a" }, Math.round(v)),
      h("text", { x: 110, y: 118, fontSize: 12, fill: "#52696f" }, busy ? (ph === "down" ? "Mbps · bajada" : "Mbps · subida") : "Mbps")),
    res ? h("div", { className: "sres" }, h("div", null, h("b", null, res.d), "Bajada Mbps"), h("div", null, h("b", null, res.u), "Subida Mbps"), h("div", null, h("b", null, res.p + " ms"), "Latencia"), h("div", null, h("b", null, PLAN.mbps), "Tu plan Mbps")) : h("p", { className: "mut", style: { textAlign: "center", margin: "6px 0 12px" } }, "Resultado simulado para la demostración."),
    h("button", { className: "btn", style: { width: "100%" }, onClick: start, disabled: busy }, busy ? "Midiendo…" : res ? "Medir de nuevo" : "Iniciar prueba"));
}

function Resumen({ user, go }) {
  const next = new Date(); next.setMonth(next.getMonth() + 1, 5);
  const s = ST[user.dist.st];
  return h("div", { className: "view" },
    h("div", { className: "grid" },
      h("div", { className: "card plan" }, h("small", null, "Tu plan"), h("div", { className: "v" }, PLAN.mbps, h("span", null, " Mbps")), h("b", null, PLAN.n),
        h("div", { className: "kv" }, h("div", null, h("small", null, "Estado"), h("b", null, "Activo")), h("div", null, h("small", null, "Próximo pago"), h("b", null, next.toLocaleDateString("es-PE", { day: "numeric", month: "long" }))),
          h("div", null, h("small", null, "Distrito"), h("b", null, user.dist.n)), h("div", null, h("small", null, "Monto de ejemplo"), h("b", null, "S/ " + PLAN.monto)))),
      h(SpeedTest),
      h("div", { className: "card" }, h("h2", null, "¿Qué necesitas?"),
        h("div", { className: "qa" },
          h("button", { className: "btn co", onClick: () => go("soporte") }, "Reportar una falla"),
          h("button", { className: "btn line", onClick: () => go("facturas") }, "Ver mis facturas"),
          h("button", { className: "btn line", onClick: () => go("ayuda") }, "Diagnosticar mi router"),
          h("a", { className: "btn wa", href: wa("Hola, necesito ayuda con mi servicio en " + user.dist.n) }, "Hablar por WhatsApp")),
        h("p", { className: "mut", style: { marginTop: 14 } }, "Red de tu zona: ", h("span", { className: "pill " + s[1] }, s[0])))));
}

function Soporte({ tickets, setTickets, pre, user }) {
  const [f, setF] = useState({ t: pre || TIPOS[0], u: "Normal", d: "" });
  useEffect(() => { pre && setF((x) => ({ ...x, t: pre })); }, [pre]);
  const submit = (e) => {
    e.preventDefault();
    const t = { id: "FT-" + (1000 + Math.floor(Math.random() * 9000)), t: f.t, u: f.u, d: f.d.trim(), fecha: new Date().toLocaleString("es-PE", { dateStyle: "short", timeStyle: "short" }), paso: 0 };
    const all = [t, ...tickets]; setTickets(all); save(all); setF({ ...f, d: "" });
  };
  const adv = (id) => { const all = tickets.map((x) => (x.id === id && x.paso < 3 ? { ...x, paso: x.paso + 1 } : x)); setTickets(all); save(all); };
  const del = (id) => { const all = tickets.filter((x) => x.id !== id); setTickets(all); save(all); };
  return h("div", { className: "view grid" },
    h("form", { className: "card tform", onSubmit: submit }, h("h2", null, "Nuevo ticket de soporte"),
      h("div", { className: "two" },
        h("label", null, "¿Qué pasa?", h("select", { value: f.t, onChange: (e) => setF({ ...f, t: e.target.value }) }, TIPOS.map((x) => h("option", { key: x }, x)))),
        h("label", null, "Urgencia", h("select", { value: f.u, onChange: (e) => setF({ ...f, u: e.target.value }) }, ["Normal", "Alta (no tengo servicio)"].map((x) => h("option", { key: x }, x))))),
      h("label", null, "Cuéntanos más", h("textarea", { rows: 4, required: true, value: f.d, onChange: (e) => setF({ ...f, d: e.target.value }), placeholder: "Ej. Desde ayer la luz roja del router parpadea." })),
      h("button", { className: "btn", type: "submit" }, "Crear ticket")),
    h("div", null, h("h2", { style: { marginBottom: 14 } }, "Mis tickets"),
      !tickets.length && h("div", { className: "card empty" }, "Aún no tienes tickets. Crea el primero a la izquierda."),
      tickets.map((t) => h("article", { className: "tk", key: t.id },
        h("header", null, h("span", null, h("span", { className: "id" }, t.id), " · ", t.t), h("span", { className: "pill " + (t.paso === 3 ? "" : t.u[0] === "A" ? "r" : "w") }, t.paso === 3 ? "Resuelto" : PASOS[t.paso])),
        h("p", null, t.fecha + " · " + t.d),
        h("ol", { className: "steps" }, PASOS.map((p, i) => h("li", { key: p, className: i <= t.paso ? "done" : "" }, p))),
        h("div", { className: "row" },
          t.paso < 3 && h("button", { className: "btn line sm", onClick: () => adv(t.id) }, "Simular avance"),
          h("a", { className: "btn wa sm", href: wa(`Hola, consulto por mi ticket ${t.id} (${t.t}) en ${user.dist.n}`) }, "Consultar por WhatsApp"),
          h("button", { className: "btn line sm", onClick: () => del(t.id) }, "Eliminar"))))));
}

function Facturas({ user }) {
  const rows = [0, 1, 2, 3].map((i) => { const d = new Date(); d.setMonth(d.getMonth() - i, 1); const v = new Date(d); v.setMonth(v.getMonth() + 1, 5); return { m: cap(d.toLocaleDateString("es-PE", { month: "long", year: "numeric" })), v: v.toLocaleDateString("es-PE", { day: "numeric", month: "short" }), pend: i === 0 }; });
  return h("div", { className: "view card" }, h("h2", null, "Mis facturas"), h("p", { className: "note" }, "Montos y fechas de ejemplo. En la versión real se conectan al sistema de facturación."),
    h("div", { className: "tw" }, h("table", null, h("thead", null, h("tr", null, ["Periodo", "Vence", "Monto", "Estado", ""].map((t) => h("th", { key: t }, t)))),
      h("tbody", null, rows.map((r) => h("tr", { key: r.m }, h("td", null, r.m), h("td", null, r.v), h("td", null, "S/ " + PLAN.monto), h("td", null, h("span", { className: "pill " + (r.pend ? "w" : "") }, r.pend ? "Pendiente" : "Pagado")),
        h("td", null, r.pend ? h("a", { className: "btn wa sm", href: wa(`Hola, envío mi comprobante de pago de ${r.m}. Cliente: ${user.name}`) }, "Enviar comprobante") : null)))))));
}

function Red({ user }) {
  const bars = (s, st) => Array.from({ length: 30 }, (_, i) => { const n = (i * 7 + s * 13) % 31; return st && i > 25 ? "w" : n === 0 ? "r" : n % 11 === 0 ? "w" : ""; });
  return h("div", { className: "view card" }, h("h2", null, "Estado de la red por distrito"), h("p", { className: "note" }, "Disponibilidad de los últimos 30 días: datos de ejemplo para la demostración."),
    DIST.map((d) => h("div", { className: "dr", key: d.id },
      h("div", null, h("b", null, d.n), d.id === user.dist.id && h("span", { className: "mut" }, " (tu zona)")),
      h("div", { className: "up", "aria-hidden": true }, bars(d.seed, d.st).map((c, i) => h("i", { key: i, className: c }))),
      h("span", { className: "pill " + ST[d.st][1] }, ST[d.st][0]))),
    h("p", { className: "mut", style: { marginTop: 14 } }, "Verde: sin incidencias · Naranja: mantenimiento · Rojo: caída"));
}

function Ayuda({ go }) {
  const [i, setI] = useState(null);
  return h("div", { className: "view grid" },
    h("div", { className: "card" }, h("h2", null, "Diagnóstico rápido"), h("p", { className: "mut", style: { marginBottom: 14 } }, "¿Qué ves en tu router? Los nombres de las luces cambian según el modelo."),
      h("div", { className: "opts" }, LUCES.map(([t], k) => h("button", { key: t, "aria-pressed": i === k, onClick: () => setI(k) }, t))),
      i !== null && h("div", { className: "ans", key: i, "aria-live": "polite" }, h("p", null, LUCES[i][1]), h("p", { style: { marginTop: 12 } }, h("button", { className: "btn co sm", onClick: () => go("soporte", i === 1 ? TIPOS[2] : TIPOS[0]) }, "Crear ticket")))),
    h("div", { className: "card" }, h("h2", null, "Preguntas frecuentes"), FAQ.map(([q, a]) => h("details", { key: q }, h("summary", null, q), h("p", null, a)))));
}

function Portal({ user, out }) {
  const [view, setView] = useState("resumen"), [pre, setPre] = useState(null), [tickets, setTickets] = useState(load);
  const go = (v, t) => { setView(v); t && setPre(t); scrollTo(0, 0); };
  const cur = NAV.find((x) => x[0] === view);
  return h("div", { className: "app" },
    h("aside", { className: "side" }, h("a", { className: "logo", href: "#" }, "Fibertel ", h("span", null, "Networks")),
      h("nav", { style: { display: "contents" }, "aria-label": "Portal" }, NAV.map(([id, n, ic]) => h("button", { key: id, className: "n", "aria-current": view === id ? "page" : undefined, onClick: () => go(id) }, h("span", { className: "ic", "aria-hidden": true }, ic), n))),
      h("div", { className: "out" }, h("p", null, user.name), h("button", { onClick: out }, "Salir"))),
    h("main", { className: "main" },
      h("div", { className: "top" }, h("div", null, h("h1", null, view === "resumen" ? "Hola, " + user.name.split(" ")[0] : cur[1]), h("p", { className: "mut" }, user.dist.n + " · Cliente de demostración"))),
      view === "resumen" && h(Resumen, { user, go }), view === "soporte" && h(Soporte, { tickets, setTickets, pre, user }),
      view === "facturas" && h(Facturas, { user }), view === "red" && h(Red, { user }), view === "ayuda" && h(Ayuda, { go })));
}

function App() {
  const [user, setUser] = useState(null);
  return h(React.Fragment, null, h("div", { className: "demo" }, "Demostración: datos de ejemplo, sin conexión a sistemas reales"),
    user ? h(Portal, { user, out: () => setUser(null) }) : h(Login, { onIn: setUser }),
    h("div", { className: "fab" },
      h("a", { className: "c", href: "tel:+51982581941" }, "☎ ", h("span", null, h("small", null, "Llámanos al"), "982 581 941")),
      h("a", { className: "w", href: wa("Hola, necesito soporte") }, "✆ ", h("span", null, h("small", null, "WhatsApp"), "Soporte"))));
}
ReactDOM.createRoot(document.getElementById("root")).render(h(App));
