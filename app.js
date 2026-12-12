const { useState, useEffect } = React;
const h = React.createElement;

const WHATSAPP = "51982581941";
const EMAIL = "info@fibertel.com.pe";

// Porcentajes tomados de la web actual (fibertel.com.pe): confirmar con el cliente.
const HUB = { x: 290, y: 150 };
const ZONAS = [
  { id: "cayma", nombre: "Cayma", cov: 89, x: 290, y: 150, nota: "Aquí está la oficina de Fibertel. Cobertura casi completa." },
  { id: "cerro", nombre: "Cerro Colorado", cov: 80, x: 130, y: 250, nota: "Cobertura alta, con nuevas zonas en ampliación." },
  { id: "yura", nombre: "Yura y Cono Norte", cov: 60, x: 150, y: 70, nota: "Cobertura en crecimiento hacia el cono norte." },
  { id: "jlbyr", nombre: "José Luis Bustamante y Rivero", cov: 25, x: 360, y: 300, nota: "Zona en implementación. Consulta si tu local ya puede conectarse." },
];

const SERVICIOS = [
  { id: "emp", nombre: "Internet empresarial", texto: "Conexión estable por fibra óptica o radio para operaciones que no pueden detenerse.", puntos: ["Velocidad simétrica", "Ideal para sistemas, POS, cámaras y nube", "Soporte técnico en Arequipa"] },
  { id: "sedes", nombre: "Interconexión de sedes", texto: "Une oficinas, almacenes y puntos operativos en una red privada.", puntos: ["Radios en torres o fibra óptica", "Voz, datos y video entre sedes", "Red privada de bajo retardo"] },
  { id: "fibra", nombre: "Fibra óptica GPON", texto: "Despliegue de fibra pasiva para empresas, edificios y locales.", puntos: ["Ancho de banda escalable", "Infraestructura propia o del cliente", "Instalación y mantenimiento"] },
  { id: "eventos", nombre: "Internet para eventos", texto: "Conectividad temporal para ferias, eventos corporativos y transmisiones.", puntos: ["Instalación por días", "Pensado para muchos usuarios a la vez", "Respaldo durante el evento"] },
  { id: "proy", nombre: "Internet para proyectos", texto: "Conexión para obras, campamentos y zonas sin cobertura convencional.", puntos: ["Radio enlace o satelital", "Temporal o permanente", "Puntos remotos de Arequipa y el sur"] },
];

function useReducedMotion() {
  const [r, setR] = useState(false);
  useEffect(() => { setR(window.matchMedia("(prefers-reduced-motion: reduce)").matches); }, []);
  return r;
}

function Header() {
  return h("header", { className: "top" }, h("div", { className: "wrap" },
    h("a", { className: "logo", href: "#inicio" }, "Fibertel ", h("b", null, "Networks")),
    h("nav", { className: "nav", "aria-label": "Principal" },
      h("a", { href: "#inicio" }, "Cobertura"),
      h("a", { href: "#servicios" }, "Servicios"),
      h("a", { href: "#empresa" }, "Empresa"),
      h("a", { className: "btn", href: "#contacto" }, "Cotizar"))));
}

function CoverageMap() {
  const [sel, setSel] = useState("cayma");
  const reduced = useReducedMotion();
  const zona = ZONAS.find(z => z.id === sel);
  const otras = ZONAS.filter(z => z.id !== "cayma");
  const path = z => `M${HUB.x},${HUB.y} Q${(HUB.x + z.x) / 2 + 30},${(HUB.y + z.y) / 2 - 30} ${z.x},${z.y}`;

  return h("div", { className: "map" },
    h("svg", { viewBox: "0 0 480 360", role: "img", "aria-label": "Mapa esquemático de cobertura de Fibertel en Arequipa" },
      [60, 120, 180, 240, 300].map(y => h("line", { key: "h" + y, className: "grid-bg", x1: 0, x2: 480, y1: y, y2: y })),
      [80, 160, 240, 320, 400].map(x => h("line", { key: "v" + x, className: "grid-bg", x1: x, x2: x, y1: 0, y2: 360 })),
      otras.map(z => h("path", { key: z.id, id: "f-" + z.id, className: "fiber" + (sel === z.id ? " on" : ""), d: path(z) })),
      !reduced && otras.map((z, i) => h("circle", { key: "p" + z.id, className: "pulse", r: 4 },
        h("animateMotion", { dur: (3 + i * 0.8) + "s", repeatCount: "indefinite" }, h("mpath", { href: "#f-" + z.id })))),
      ZONAS.map(z => h("g", {
        key: z.id, className: "node" + (z.id === "cayma" ? " hub" : "") + (sel === z.id ? " on" : ""),
        tabIndex: 0, role: "button", "aria-label": z.nombre + ", cobertura " + z.cov + "%",
        onClick: () => setSel(z.id),
        onKeyDown: e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); setSel(z.id); } }
      },
        h("circle", { cx: z.x, cy: z.y, r: z.id === "cayma" ? 13 : 10 }),
        h("text", { x: z.x + 18, y: z.y + 5 }, z.nombre.length > 18 ? "J. L. Bustamante y R." : z.nombre)))),
    h("div", { className: "readout", "aria-live": "polite" },
      h("h3", null, zona.nombre + " — " + zona.cov + "% de cobertura"),
      h("div", { className: "bar" }, h("i", { style: { width: zona.cov + "%" } })),
      h("p", null, zona.nota)));
}

function Hero() {
  return h("section", { className: "hero", id: "inicio" }, h("div", { className: "wrap" },
    h("div", { className: "intro" },
      h("h1", null, "Internet dedicado que no se detiene en Arequipa"),
      h("p", { className: "lead" }, "Fibra óptica y radio enlace para empresas, sedes, eventos y obras. Elige tu distrito en el mapa y mira cómo está la cobertura."),
      h("div", { className: "cta" },
        h("a", { className: "btn", href: "#contacto" }, "Solicitar cotización"),
        h("a", { className: "btn ghost", href: "#servicios" }, "Ver servicios"))),
    h(CoverageMap)));
}

function Servicios() {
  const [id, setId] = useState(SERVICIOS[0].id);
  const s = SERVICIOS.find(x => x.id === id);
  return h("section", { className: "block", id: "servicios" }, h("div", { className: "wrap" },
    h("h2", null, "Servicios para operaciones que dependen de internet"),
    h("div", { className: "services" },
      h("ul", { className: "svc-list", role: "tablist", "aria-label": "Servicios" },
        SERVICIOS.map(x => h("li", { key: x.id }, h("button", {
          role: "tab", "aria-selected": x.id === id, onClick: () => setId(x.id)
        }, x.nombre)))),
      h("div", { className: "svc-detail", role: "tabpanel" },
        h("h3", null, s.nombre),
        h("p", null, s.texto),
        h("ul", null, s.puntos.map(p => h("li", { key: p }, p))),
        h("a", { className: "btn", href: "#contacto" }, "Cotizar " + s.nombre.toLowerCase())))));
}

function Empresa() {
  return h("section", { className: "block", id: "empresa" }, h("div", { className: "wrap" },
    h("h2", null, "Una empresa arequipeña de telecomunicaciones"),
    h("div", { className: "facts" },
      h("div", null, h("strong", null, "Desde 2017"), h("span", null, "Activa como Sociedad Anónima Cerrada, con oficina en Cayma.")),
      h("div", null, h("strong", null, "Fibra y radio"), h("span", null, "Dos tecnologías para llegar donde el cliente lo necesita.")),
      h("div", null, h("strong", null, "4 zonas de cobertura"), h("span", null, "Cayma, Cerro Colorado, Yura y José Luis Bustamante y Rivero.")))));
}

function Contacto() {
  const [f, setF] = useState({ nombre: "", telefono: "", servicio: SERVICIOS[0].nombre, mensaje: "" });
  const set = k => e => setF({ ...f, [k]: e.target.value });
  const enviar = e => {
    e.preventDefault();
    const txt = `Hola, soy ${f.nombre} (${f.telefono}). Quiero cotizar: ${f.servicio}. ${f.mensaje}`;
    window.open(`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(txt)}`, "_blank", "noopener");
  };
  return h("section", { className: "block", id: "contacto" }, h("div", { className: "wrap contact" },
    h("div", null,
      h("h2", null, "Cuéntanos qué necesita tu empresa"),
      h("ul", { className: "data" },
        h("li", null, h("b", null, "Teléfono y WhatsApp"), "982 581 941"),
        h("li", null, h("b", null, "Correo"), h("a", { href: "mailto:" + EMAIL }, EMAIL)),
        h("li", null, h("b", null, "Oficina"), "Jr. Coronel Víctor Maldonado 111, Cayma, Arequipa"))),
    h("form", { onSubmit: enviar },
      h("label", null, "Nombre o empresa", h("input", { required: true, value: f.nombre, onChange: set("nombre") })),
      h("label", null, "Celular", h("input", { required: true, type: "tel", value: f.telefono, onChange: set("telefono") })),
      h("label", null, "Servicio", h("select", { value: f.servicio, onChange: set("servicio") }, SERVICIOS.map(s => h("option", { key: s.id }, s.nombre)))),
      h("label", null, "Detalles (velocidad, usuarios, sedes)", h("textarea", { rows: 3, value: f.mensaje, onChange: set("mensaje") })),
      h("button", { className: "btn", type: "submit" }, "Enviar por WhatsApp"))));
}

function App() {
  return h(React.Fragment, null,
    h(Header), h("main", null, h(Hero), h(Servicios), h(Empresa), h(Contacto)),
    h("footer", null, h("div", { className: "wrap" }, "© 2026 Fibertel Networks S.A.C. · Arequipa, Perú · Propuesta de diseño, Modelo 1")));
}

ReactDOM.createRoot(document.getElementById("root")).render(h(App));
