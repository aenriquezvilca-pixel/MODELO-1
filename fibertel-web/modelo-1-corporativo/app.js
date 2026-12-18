const { useState, useEffect, useRef } = React;
const h = React.createElement;
const WA = "51982581941";
const wa = (t) => `https://wa.me/${WA}?text=${encodeURIComponent(t)}`;
const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;

/* Datos reales de fibertel.com.pe (captura del cliente). Si cambian, se editan aquí. */
const DIST = [
  { id: "cayma", n: "Cayma", p: 89 },
  { id: "cc", n: "Cerro Colorado", p: 80 },
  { id: "jlb", n: "José Luis Bustamante y Rivero", p: 25 },
  { id: "yura", n: "Yura y Cono Norte", p: 60 },
  { id: "rs", n: "Parque Industrial de Río Seco", p: 70 },
];
const IMPL = [
  { id: "zam", n: "Arequipa – Zamacola", p: 60 },
  { id: "ped", n: "Arequipa – Pedregal", p: 40 },
  { id: "ssb", n: "Cusco – San Sebastián", p: 25 },
  { id: "ilo", n: "Moquegua – Ilo", p: 40 },
  { id: "esp", n: "Cusco – Espinar", p: 30 },
];
/* Carrusel a pantalla completa. Cada diapositiva usa videos/clip-N.mp4 si existe; si no, la animación en canvas.
   Opcional: img/slide-N.jpg como fondo. "hc" es el color de acento de cada escena (R,G,B). */
const SLIDES = [
  { t: "Internet dedicado para ", hl: "empresas", d: "Conexión estable y soporte técnico local para sedes, oficinas y entidades del Estado.", a: "Solicitar cotización", c1: "#050d24", c2: "#1f6feb", hc: "90,170,255" },
  { t: "Fibra óptica para tu ", hl: "hogar", d: "Streaming, teletrabajo y juegos en línea sin cortes, en Cayma, Cerro Colorado y alrededores.", a: "Consultar mi zona", c1: "#061a3d", c2: "#1f6feb", hc: "120,190,255" },
  { t: "Internet para ", hl: "eventos", d: "Conectividad temporal de alto rendimiento para eventos corporativos y transmisiones.", a: "Cotizar mi evento", c1: "#04163a", c2: "#2a7de1", hc: "140,205,255" },
  { t: "Enlaces de datos entre ", hl: "sedes", d: "Une tus oficinas con enlaces estables y monitoreados.", a: "Pedir un enlace", c1: "#051b45", c2: "#1976d2", hc: "110,200,255" },
];
const SERV = {
  Empresas: [["Internet dedicado", "Ancho de banda exclusivo para tu operación."], ["Enlaces de datos", "Conecta sedes con enlaces estables y seguros."], ["Soporte técnico", "Técnicos en Arequipa para incidencias y mantenimiento."]],
  Hogar: [["Fibra óptica", "Velocidad para streaming, clases virtuales y trabajo remoto."], ["Red inalámbrica", "Cobertura donde la fibra todavía no llega."], ["Gaming y streaming", "Conexión estable para jugar y ver sin interrupciones."]],
  Negocios: [["Internet empresarial", "Plan para tiendas, estudios y pymes."], ["Conectividad para eventos", "Internet temporal con instalación y retiro."], ["Seguridad y gestión de flotas", "Soluciones para proteger y controlar tu operación."]],
};
/* Textos tomados de fibertel.com.pe: confirmar con el cliente antes de publicar. */
const CASOS = [
  ["TRC Comercial", "Rodolfo Benites", "Jefe de Sucursal Sur", "Amo a Fibertel. Es fantástico por mil razones diferentes. Casi todo lo que hay aquí en la tienda requiere internet de una forma u otra, y eso es todo por Wi-Fi. Tienes que tenerlo y tiene que ser rápido."],
  ["ICC Perú", "Representante ICC Perú", "Jefe de TI", "Fibertel nos permitió mantener comunicación constante entre todas nuestras sedes sin interrupciones. El soporte técnico es rápido y siempre disponible cuando más lo necesitamos."],
  ["Familia Raptor", "Gerente General", "Director Comercial", "Desde que trabajamos con Fibertel, nuestra operación creció de forma sostenida. La estabilidad de la conexión fue clave para posicionarnos como líderes en nuestro sector."],
  ["Cámara de Comercio Arequipa", "", "Presidente", "Fibertel es nuestro aliado estratégico en cada evento y feria anual. Su conectividad garantizada nos permite ofrecer una experiencia impecable a todos nuestros participantes."],
];
/* Redes oficiales de Fibertel */
const SOCIAL = [["f", "Facebook", "https://www.facebook.com/fibertel.pe"], ["IG", "Instagram", "https://www.instagram.com/fibertel.networks/"], ["▶", "YouTube", "https://www.youtube.com/@fibertelnetworks1787"]];
const RESP = [
  ["⚙", "Instalación técnica", "Visita a tu local o domicilio con personal capacitado."],
  ["☎", "Soporte local", "Técnicos en Arequipa y atención por WhatsApp."],
  ["⌁", "Red propia", "Fibra óptica o red inalámbrica según tu zona."],
  ["✓", "Cotización clara", "Te confirmamos el plan antes de instalar."],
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
const Bar = ({ p, go }) => h("div", { className: "bar", role: "img", "aria-label": `Cobertura ${p}%` }, h("i", { style: { width: go ? p + "%" : 0, "--w": p + "%" } }));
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

/* Foto real con efecto al pasar el mouse. Si el archivo no existe, se oculta y se ve el fondo de color. */
function Photo({ src, alt, cls = "", lazy = true }) {
  return h("figure", { className: "zoom " + cls }, h("img", { src, alt, loading: lazy ? "lazy" : "eager", onError: (e) => { const p = e.target.closest(".ph") || e.target.parentNode; p.style.display = "none"; } }));
}

/* Logo vectorial: globo de puntos + Fibertel Networks. Toma el color del texto del enlace .logo (blanco sobre la foto, oscuro con el menú blanco). */
const LOGO_DOTS = (() => { const o = [], s = 7.2, R = 25; for (let r = -4; r <= 4; r++) for (let c = -4; c <= 4; c++) { const x = c * s + (r & 1 ? s / 2 : 0), y = r * s * 0.866, d = Math.hypot(x, y); if (d <= R) o.push([x + 28, y + 28, 2.75 - (d / R) * 1.05]); } return o; })();
/* Logo oficial de Fibertel Networks, vectorizado a partir del archivo del cliente (globo de 19 puntos + texto). Todo toma el color de .logo. */
const LOGO_PTS = [[18.32, 7.87], [12.83, 8.83], [23.87, 8.86], [9.59, 13], [15.74, 13.37], [20.99, 13.36], [27.12, 12.97], [7.88, 18.03], [13.05, 18.04], [18.3, 18], [23.67, 17.98], [28.95, 17.97], [9.53, 22.99], [15.77, 22.61], [20.99, 22.58], [27.15, 22.98], [12.84, 27.09], [23.85, 27.08], [18.32, 28.07]];
const LOGO_WORD = "M52.13 28.33C50.63 27.96 50.28 27.75 49.89 27.02C49.24 25.76 49.22 25.4 49.63 22.32C49.79 21.11 50 19.47 50.09 18.67C50.45 15.4 50.94 14.43 52.27 14.36C53.83 14.27 53.86 14.46 52.92 20.12C52.15 24.77 52.24 25.38 53.77 25.84C54.66 26.11 55.06 26.69 54.83 27.39C54.63 27.99 53.03 28.54 52.13 28.33ZM79.46 28.37C79.41 28.36 78.94 28.21 78.4 28.05C73.93 26.68 72.67 21.7 75.67 17.2C77.45 14.52 80.37 13.34 83.57 14C86.77 14.66 87.7 18.79 85.18 21.24C84.2 22.2 82.53 22.92 81.3 22.92C78.55 22.92 77.47 23.51 78.16 24.64C78.81 25.69 82.33 25.68 84.01 24.62C85.7 23.55 86.65 25.81 85.05 27.07C83.91 27.98 80.55 28.76 79.46 28.37ZM89.96 28.26C89.17 27.78 89.15 27.25 89.75 23.17C90.4 18.79 90.42 18.15 90 17.25C89.63 16.45 89.61 15.86 89.93 15.15C90.33 14.3 91.02 14.2 92.44 14.78C93.45 15.2 93.68 15.19 94.74 14.65C97 13.51 98.65 14.35 97.76 16.19C97.55 16.62 97.32 16.76 96.43 17C94.54 17.51 93.42 19.11 92.96 21.96C92.84 22.69 92.67 23.69 92.58 24.17C92.5 24.65 92.35 25.55 92.25 26.17C92.05 27.43 91.82 27.98 91.37 28.25C91.02 28.47 90.3 28.47 89.96 28.26ZM114.27 28.25C112.82 27.93 111.47 27.15 110.62 26.12C109.23 24.45 109.03 21.2 110.16 18.7C111.06 16.73 113.27 14.46 114.65 14.09C116.17 13.68 118.62 13.75 119.55 14.24C120.01 14.47 121.45 15.89 121.66 16.32C122.68 18.34 121.36 21.04 118.73 22.34C118.02 22.69 117.62 22.84 117.27 22.87C117.01 22.9 116.55 22.97 116.25 23.02C115.95 23.07 115.25 23.11 114.69 23.12C112.34 23.13 112.7 24.9 115.15 25.41C116.1 25.6 116.5 25.54 118.36 24.92C120.68 24.13 121 24.21 121 25.57C121 26.24 120 27.59 119.36 27.78C117.39 28.36 115.58 28.53 114.27 28.25ZM34.71 28.22C33.94 27.87 33.76 26.13 34.28 23.96C34.52 22.97 34.6 22.5 34.87 20.32C34.99 19.42 35.16 18.37 35.25 17.99C35.43 17.22 35.71 15.32 36.05 12.54C36.39 9.68 36.89 7.92 37.48 7.53C37.9 7.25 38.43 7.22 42.96 7.24C48.75 7.27 49.18 7.37 49.18 8.78C49.18 9.91 49.09 9.93 44.5 10C39.56 10.07 39.95 9.84 39.33 13C38.83 15.56 38.85 15.57 42.71 15.64C46.21 15.69 46.63 15.88 46.33 17.22C45.99 18.79 45.86 18.84 42.48 18.78C38.16 18.71 38.14 18.73 37.87 22.33C37.85 22.72 37.71 23.51 37.58 24.08C37.44 24.66 37.28 25.52 37.21 26C37.03 27.23 36.94 27.5 36.63 27.79C36.2 28.2 35.17 28.43 34.71 28.22ZM58.46 28.18C57.69 27.92 57.51 27.33 57.8 25.98C57.87 25.65 57.98 24.61 58.04 23.67C58.15 22.14 58.38 20.13 58.46 20C58.54 19.87 59.01 17.09 59.13 16.08C59.2 15.46 59.38 14.13 59.54 13.12C59.7 12.12 59.88 10.69 59.95 9.96C60.17 7.68 60.5 7.22 61.84 7.35C62.86 7.45 63.08 8.33 62.64 10.54C62.34 12.08 62.31 12.44 62.41 13.36C62.53 14.53 62.75 14.69 63.79 14.37C64.83 14.05 67.25 13.9 68.18 14.09C71.6 14.82 73.05 19.27 71.37 23.86C70.97 24.96 70.79 25.21 69.54 26.39C67.98 27.86 68.12 27.79 66.03 28.17C64.55 28.43 63.14 28.28 61.8 27.7C60.9 27.31 60.6 27.32 60.14 27.75C59.51 28.32 59.15 28.42 58.46 28.18ZM102.56 28.13C100.55 27.29 100.12 25.88 100.69 22C100.81 21.2 100.95 20.19 101 19.75C101.05 19.31 101.17 18.64 101.26 18.25C101.93 15.41 101.9 14.78 101.11 14.2C100.17 13.52 100.15 12.69 101.06 12.08C101.95 11.48 102.07 11.29 102.58 9.62C103.08 7.97 103.53 7.46 104.47 7.46C105.56 7.46 105.92 8.15 105.73 9.92C105.61 11.1 105.83 11.56 106.62 11.75C107.45 11.96 107.63 12.03 107.86 12.26C108.08 12.49 108.1 12.55 108.07 12.96C108 13.73 107.61 14.02 106.38 14.21C105.94 14.27 105.51 14.36 105.42 14.41C105.07 14.6 104.64 15.85 104.5 17.12C104.45 17.5 104.34 18.13 104.25 18.52C104.17 18.9 104.05 19.66 104 20.21C103.95 20.76 103.84 21.77 103.75 22.45C103.43 24.86 103.55 25.24 104.81 25.67C106.18 26.14 106.36 27.68 105.1 28.13C104.41 28.38 103.14 28.38 102.56 28.13ZM125.57 28.05C124.13 27.66 123.72 26.21 124.08 22.79C124.18 21.75 124.33 20.85 124.46 20.38C124.58 19.96 124.71 19.31 124.75 18.92C124.8 18.53 124.93 17.72 125.04 17.12C125.3 15.74 125.7 13.11 125.92 11.29C126.28 8.29 126.7 7.48 127.91 7.47C129.17 7.46 129.45 8.18 129.09 10.58C128.86 12.05 128.27 15.58 128.17 16.04C128.13 16.22 128.05 16.84 128 17.42C127.88 18.76 127.79 19.31 127.5 20.58C126.62 24.38 126.76 25.33 128.26 25.82C129.46 26.22 129.93 27.35 129.07 27.77C128.35 28.13 126.42 28.28 125.57 28.05ZM65.97 25.38C67.76 24.43 68.84 22.6 68.83 20.52C68.82 15.84 63.32 15.42 61.74 19.97C60.48 23.57 63.09 26.91 65.97 25.38ZM81.01 20.25C83.11 19.77 83.75 19.27 83.75 18.1C83.75 16.27 80.81 16.17 78.95 17.94C77.03 19.76 78.06 20.92 81.01 20.25ZM116.48 20.21C117.67 20.04 118.27 19.68 118.69 18.88C119.83 16.71 116.26 15.84 114.35 17.82C112.44 19.8 113.22 20.67 116.48 20.21ZM52.12 12.26C50.88 11.7 50.76 10.07 51.89 9.08C52.68 8.39 53.35 8.34 54.22 8.93C55.94 10.09 54.03 13.13 52.12 12.26Z";
function Logo() {
  return h("svg", { className: "lgo", viewBox: "4 4 128 33", role: "img", "aria-label": "Fibertel Networks" },
    LOGO_PTS.map(([x, y], i) => h("circle", { key: i, cx: x, cy: y, r: 1.9 })),
    h("path", { d: LOGO_WORD, fillRule: "evenodd" }),
    h("text", { x: 129.3, y: 34.2, textAnchor: "end", className: "lgn" }, "NETWORKS"));
}
function LogoV1() {
  return h("svg", { className: "lgo", viewBox: "0 0 200 56", role: "img", "aria-label": "Fibertel Networks" },
    h("g", { className: "lgd" }, LOGO_DOTS.map(([x, y, r], i) => h("circle", { key: i, cx: x.toFixed(1), cy: y.toFixed(1), r: r.toFixed(2) }))),
    h("text", { x: 71, y: 37, className: "lgt", transform: "skewX(-8)" }, "Fibertel"),
    h("text", { x: 196, y: 50, className: "lgn", textAnchor: "end" }, "NETWORKS"));
}

/* Iconos de la barra superior (trazo, heredan el color del texto) */
const ICONS = {
  building: [["rect", { x: 4, y: 2, width: 16, height: 20, rx: 2 }], ["path", { d: "M9 22v-4h6v4M8 6h.01M12 6h.01M16 6h.01M8 10h.01M12 10h.01M16 10h.01M8 14h.01M12 14h.01M16 14h.01" }]],
  home: [["path", { d: "M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" }], ["path", { d: "M9 22V12h6v10" }]],
  shop: [["rect", { x: 2, y: 7, width: 20, height: 14, rx: 2 }], ["path", { d: "M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" }]],
  phone: [["path", { d: "M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" }]],
  mail: [["rect", { x: 2, y: 4, width: 20, height: 16, rx: 2 }], ["path", { d: "m22 7-10 6L2 7" }]],
  wa: [["path", { d: "M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" }]],
  fb: [["path", { d: "M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" }]],
  ig: [["rect", { x: 2, y: 2, width: 20, height: 20, rx: 5 }], ["path", { d: "M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" }], ["path", { d: "M17.5 6.5h.01" }]],
  yt: [["path", { d: "M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z" }], ["path", { d: "M9.75 15.02 15.5 11.75 9.75 8.48z" }]],
};
const Ic = ({ n }) => h("svg", { className: "ic", viewBox: "0 0 24 24", "aria-hidden": true }, ICONS[n].map(([t, a], i) => h(t, { key: i, ...a })));
const TOPSEG = [["Empresas", "building"], ["Hogar", "home"], ["Negocios", "shop"]];
const TOPSOC = [["wa", "WhatsApp", wa("Hola, quiero información")], ["fb", "Facebook", "https://www.facebook.com/fibertel.pe"], ["ig", "Instagram", "https://www.instagram.com/fibertel.networks/"], ["yt", "YouTube", "https://www.youtube.com/@fibertelnetworks1787"]];
/* CONFIRMAR con el cliente: enlace real de la tienda. Mientras tanto abre WhatsApp. */
const TIENDA = wa("Hola, quiero ver los productos de la tienda");

function Header() {
  const [open, setOpen] = useState(false), [sc, setSc] = useState(false);
  useEffect(() => { const f = () => { setSc(scrollY > 40); document.documentElement.style.setProperty("--sp", scrollY / Math.max(1, document.documentElement.scrollHeight - innerHeight)); }; f(); addEventListener("scroll", f, { passive: true }); return () => removeEventListener("scroll", f); }, []);
  const tab = (k) => { window.dispatchEvent(new CustomEvent("tab", { detail: k })); location.hash = "servicios"; };
  const links = [["inicio", "Inicio"], ["/nosotros", "Nosotros"], ["servicios", "Servicios"], ["cobertura", "Cobertura"], ["casos", "Clientes"], ["contacto", "Contacto"]];
  return h("div", { className: "hd" + (sc || open ? " solid" : "") },
    h("div", { className: "top" }, h("div", { className: "wrap" },
      h("div", { className: "tseg", role: "group", "aria-label": "Tipo de cliente" }, TOPSEG.map(([k, i]) => h("button", { key: k, type: "button", onClick: () => tab(k) }, h(Ic, { n: i }), k))),
      h("div", { className: "tr" },
        h("a", { className: "tl", href: "tel:+51982581941" }, h(Ic, { n: "phone" }), "982 581 941"),
        h("a", { className: "tl tm", href: "mailto:info@fibertel.com.pe" }, h(Ic, { n: "mail" }), "info@fibertel.com.pe"),
        h("span", { className: "sep", "aria-hidden": true }),
        TOPSOC.map(([i, n, u]) => h("a", { key: n, className: "so", href: u, target: "_blank", rel: "noopener", "aria-label": n }, h(Ic, { n: i }))),
        h("span", { className: "sep", "aria-hidden": true }),
        h("a", { className: "tl", href: TIENDA, target: "_blank", rel: "noopener" }, "Tienda")))),
    h("header", null, h("div", { className: "wrap" },
      h("a", { className: "logo", href: "#inicio", "aria-label": "Fibertel Networks, inicio" }, h(Logo)),
      h("button", { className: "burger", "aria-expanded": open, onClick: () => setOpen(!open) }, "Menú"),
      h("nav", { className: open ? "open" : "", onClick: () => setOpen(false) },
        links.map(([id, n]) => id === "/nosotros" ? h("div", { key: id, className: "dd" }, h("a", { href: "#/nosotros" }, n + " ▾"), h("div", { className: "sub" }, h("a", { href: "#/nosotros" }, "Quiénes somos"), h("a", { href: "#/nosotros/equipo" }, "Nuestro equipo"))) : id === "servicios" ? h("div", { key: id, className: "dd" }, h("a", { href: "#servicios" }, n + " ▾"), h("div", { className: "sub" }, h("a", { href: "#servicios" }, "Todos los servicios"), h("a", { href: "#/servicios/internet-empresarial" }, "Internet empresarial"))) : h("a", { key: id, href: "#" + id }, n)),
        h("a", { className: "btn cta", href: wa("Hola, quiero contacto rápido") }, "Contacto rápido")))));
}

/* Escenas animadas en canvas (se ven mientras no haya video, o debajo del video mientras carga) */
const SCENES = ["red", "hogar", "evento", "enlaces"]; /* fondo animado de respaldo mientras no haya foto: la antena con ondas que llegan a las casas es la 2 */
const rgb = (C, a) => `rgba(${C},${a})`;
const dot = (x, px, py, r, c) => { x.fillStyle = c; x.beginPath(); x.arc(px, py, r, 0, 7); x.fill(); };
function ambient(x, W, H, t, C) {
  const g = x.createRadialGradient(W * (0.72 + 0.08 * Math.sin(t * 0.3)), H * 0.38, 0, W * 0.72, H * 0.38, W * 0.5);
  g.addColorStop(0, rgb(C, 0.3)); g.addColorStop(1, rgb(C, 0)); x.fillStyle = g; x.fillRect(0, 0, W, H);
  for (let i = 0; i < 9; i++) {
    const y = H * (0.12 + i * 0.085) + Math.sin(t * 0.6 + i) * 12, px = (((t * 0.08 + i * 0.137) % 1.25) - 0.15) * W;
    x.strokeStyle = rgb(C, 0.07); x.lineWidth = 1; x.beginPath(); x.moveTo(0, y); x.lineTo(W, y); x.stroke();
    const gr = x.createLinearGradient(px - 170, 0, px, 0); gr.addColorStop(0, rgb(C, 0)); gr.addColorStop(1, rgb(C, 0.6));
    x.strokeStyle = gr; x.lineWidth = 2; x.beginPath(); x.moveTo(px - 170, y); x.lineTo(px, y); x.stroke(); dot(x, px, y, 2.4, "#fff");
  }
}
const tower = (x, cx, ty, gy, k, C) => {
  x.strokeStyle = "#d8f1f5"; x.lineWidth = 2; x.beginPath(); x.moveTo(cx - 30 * k, gy); x.lineTo(cx, ty); x.lineTo(cx + 30 * k, gy);
  for (let y = ty + 44 * k; y < gy; y += 44 * k) { const w = ((y - ty) / (gy - ty)) * 30 * k; x.moveTo(cx - w, y); x.lineTo(cx + w, y); } x.stroke(); dot(x, cx, ty, 6, `rgb(${C})`);
};
const S = {
  red(x, W, H, t, P, C) {
    const L = Math.max(190, W * 0.13);
    P.forEach((p, i) => { p.x += Math.sin(t + i) * 0.3; p.y += Math.cos(t * 0.8 + i) * 0.3; });
    for (let i = 0; i < P.length; i++) for (let j = i + 1; j < P.length; j++) {
      const a = P[i], b = P[j], d = Math.hypot(a.x - b.x, a.y - b.y);
      if (d < L) { x.strokeStyle = rgb(C, 0.28 * (1 - d / L)); x.lineWidth = 1; x.beginPath(); x.moveTo(a.x, a.y); x.lineTo(b.x, b.y); x.stroke();
        if ((i + j) % 5 === 0) { const k = (t * 0.5 + i * 0.13) % 1; dot(x, a.x + (b.x - a.x) * k, a.y + (b.y - a.y) * k, 2.8, "#fff"); } }
    }
    P.forEach((p) => { dot(x, p.x, p.y, 7, rgb(C, 0.12)); dot(x, p.x, p.y, 2.6, rgb(C, 0.95)); });
  },
  hogar(x, W, H, t, P, C) {
    const k = Math.max(1, H / 760), tx = W * 0.74, ty = H * 0.28, gy = H * 0.86; x.lineWidth = 2;
    for (let n = 0; n < 4; n++) { const r = ((t * 60 + n * 80) % 320) * k; x.strokeStyle = rgb(C, 0.55 * (1 - r / (320 * k))); x.beginPath(); x.arc(tx, ty, r, Math.PI * 0.1, Math.PI * 0.9); x.stroke(); }
    tower(x, tx, ty, gy, k, C);
    const hw = 54 * k, step = hw * 1.3, n = Math.ceil((W * 0.66) / step);
    for (let i = 0; i < n; i++) { const hx = W * 0.34 + i * step, hh = (34 + ((i * 37) % 24)) * k;
      x.fillStyle = "#08202d"; x.fillRect(hx, gy - hh, hw, hh); x.beginPath(); x.moveTo(hx - 5, gy - hh); x.lineTo(hx + hw / 2, gy - hh - 26 * k); x.lineTo(hx + hw + 5, gy - hh); x.fill();
      x.fillStyle = rgb(C, 0.4 + 0.45 * Math.sin(t * 2 + i)); x.fillRect(hx + hw * 0.38, gy - hh + 10 * k, 13 * k, 13 * k); }
    x.fillStyle = "#050f19"; x.fillRect(0, gy, W, H - gy);
  },
  evento(x, W, H, t, P, C) {
    const cols = [C, "100,220,255"];
    for (let n = 0; n < 5; n++) { x.save(); x.translate(W * (0.12 + 0.19 * n), -10); x.rotate(Math.sin(t * 0.7 + n * 1.7) * 0.5);
      const g = x.createLinearGradient(0, 0, 0, H * 1.1); g.addColorStop(0, rgb(cols[n % 2], 0.4)); g.addColorStop(1, rgb(cols[n % 2], 0)); x.fillStyle = g;
      x.beginPath(); x.moveTo(-8, 0); x.lineTo(-130, H * 1.1); x.lineTo(130, H * 1.1); x.lineTo(8, 0); x.fill(); x.restore(); }
    P.forEach((p) => { x.fillStyle = `rgba(255,255,255,${0.3 + 0.55 * Math.abs(Math.sin(t * 3 + p.p * 9))})`; x.fillRect(p.x, H * 0.78 + (p.y / H) * H * 0.18, 3, 6); });
  },
  enlaces(x, W, H, t, P, C) {
    const k = Math.max(1, H / 760), gy = H * 0.86, B = [[0.44, 160], [0.62, 250], [0.8, 195]];
    B.forEach(([f, hh], i) => { hh *= k; const bx = W * f; x.fillStyle = "#08202d"; x.fillRect(bx - 38 * k, gy - hh, 76 * k, hh);
      for (let r = 0; r < hh / (26 * k) - 1; r++) for (let c = 0; c < 3; c++) { x.fillStyle = rgb(C, 0.15 + 0.4 * Math.abs(Math.sin(t + r * c + i))); x.fillRect(bx - 28 * k + c * 21 * k, gy - hh + 12 * k + r * 26 * k, 11 * k, 13 * k); } });
    for (let i = 0; i < 2; i++) { const a = [W * B[i][0], gy - B[i][1] * k], b = [W * B[i + 1][0], gy - B[i + 1][1] * k], m = [(a[0] + b[0]) / 2, Math.min(a[1], b[1]) - 80 * k];
      x.strokeStyle = rgb(C, 0.5); x.lineWidth = 2; x.beginPath(); x.moveTo(a[0], a[1]); x.quadraticCurveTo(m[0], m[1], b[0], b[1]); x.stroke();
      const q = (t * 0.45 + i * 0.5) % 1, u = 1 - q; dot(x, u * u * a[0] + 2 * u * q * m[0] + q * q * b[0], u * u * a[1] + 2 * u * q * m[1] + q * q * b[1], 5, "#fff"); }
    x.fillStyle = "#050f19"; x.fillRect(0, gy, W, H - gy);
  },
};
function Scene({ type, on, C }) {
  const cv = useRef(null);
  useEffect(() => {
    const c = cv.current, x = c.getContext("2d"); let raf, t = 0, W, H, P = [];
    const size = () => { const d = devicePixelRatio || 1; W = c.offsetWidth; H = c.offsetHeight; c.width = W * d; c.height = H * d; x.setTransform(d, 0, 0, d, 0, 0); P = Array.from({ length: Math.max(28, Math.round((W * H) / 30000)) }, () => ({ x: Math.random() * W, y: Math.random() * H, p: Math.random() })); };
    size(); addEventListener("resize", size);
    const draw = () => { t += 0.016; x.clearRect(0, 0, W, H); ambient(x, W, H, t, C); S[type](x, W, H, t, P, C); if (on && !reduce) raf = requestAnimationFrame(draw); };
    draw();
    return () => { cancelAnimationFrame(raf); removeEventListener("resize", size); };
  }, [type, on]);
  return h("canvas", { ref: cv, className: "scn", "aria-hidden": true });
}

function Hero() {
  const [i, setI] = useState(0), [play, setPlay] = useState(!reduce), [ok, setOk] = useState([]), [vk, setVk] = useState([]), ms = 7000, n = SLIDES.length;
  const mv = (e) => { if (reduce) return; const r = e.currentTarget.getBoundingClientRect(); e.currentTarget.style.setProperty("--mx", ((e.clientX - r.left) / r.width - 0.5) * 2); e.currentTarget.style.setProperty("--my", ((e.clientY - r.top) / r.height - 0.5) * 2); };
  useEffect(() => {
    if (!play) return;
    const t = setTimeout(() => setI((i + 1) % n), ms);
    return () => clearTimeout(t);
  }, [i, play]);
  const go = (k) => setI((k + n) % n);
  const vr = useRef([]);
  useEffect(() => { vr.current.forEach((v, k) => { if (!v) return; if (k === i && !reduce) { v.currentTime = 0; v.play().catch(() => {}); } else v.pause(); }); }, [i]);
  return h("section", { className: "hero", id: "inicio", "aria-roledescription": "carrusel", onMouseMove: mv },
    SLIDES.map((s, k) => h("div", { key: k, className: "sl s" + (k + 1) + (k === i ? " on" : "") + (ok[k] ? " hasph" : ""), "aria-hidden": k !== i, style: { "--c1": s.c1, "--c2": s.c2, "--hc": s.hc } },
      h("video", { className: "vid", ref: (el) => (vr.current[k] = el), src: `videos/clip-${k + 1}.mp4`, muted: true, loop: true, playsInline: true, preload: k === 0 ? "auto" : "metadata", "aria-hidden": true,
        onLoadedData: (e) => { e.target.classList.add("ok"); setVk((o) => { const c = [...o]; c[k] = true; return c; }); }, onError: (e) => (e.target.style.display = "none") }),
            h("div", { className: "wrap txt" },
        h("span", { className: "eb" }, "Fibertel Networks · Arequipa"),
        h("h1", null, ...fxWords(s.t, 0, true), h("span", { className: "hl" }, ...fxWords(s.hl, s.t.trim().split(/\s+/).length, false))), h("p", { className: "d" }, s.d),
        h("div", { className: "row" },
          h("a", { className: "btn cta", href: wa("Hola, quiero: " + s.a), tabIndex: k === i ? 0 : -1 }, s.a),
          h("a", { className: "btn line", href: "#servicios", tabIndex: k === i ? 0 : -1 }, "Ver servicios"))))),
    play && h("i", { className: "prog", key: i, style: { "--d": ms + "ms" } }),
    h("button", { className: "arr l", onClick: () => go(i - 1), "aria-label": "Anterior" }, "‹"),
    h("button", { className: "arr r", onClick: () => go(i + 1), "aria-label": "Siguiente" }, "›"),
    
    h("div", { className: "dots" },
      SLIDES.map((_, k) => h("button", { key: k, "aria-label": "Ir a la diapositiva " + (k + 1), "aria-current": k === i, onClick: () => setI(k) })),
      h("button", { className: "pz", onClick: () => setPlay(!play), "aria-label": play ? "Pausar" : "Reproducir" }, play ? "❚❚" : "▶")));
}

/* Video opcional dentro de una sección: si el archivo existe se ve y se reproduce solo cuando está en pantalla; si no existe, no pasa nada. */
function Vid({ src }) {
  const r = useRef(null);
  useEffect(() => {
    const v = r.current; if (!v || reduce) return;
    const io = new IntersectionObserver(([e]) => (e.isIntersecting ? v.play().catch(() => {}) : v.pause()), { threshold: 0.25 });
    io.observe(v); return () => io.disconnect();
  }, []);
  return h("video", { ref: r, className: "vid2", src, muted: true, loop: true, playsInline: true, preload: "metadata", "aria-hidden": true, onLoadedData: (e) => e.target.classList.add("ok"), onError: (e) => (e.target.style.display = "none") });
}

/* Soluciones: modelo con titular grande, pestañas, 4 tarjetas y foto. Textos de Empresas tomados de la web actual; Hogar y Negocios, CONFIRMAR con el cliente. */
const SOL = {
  Empresas: { img: 1, imgs: ["servicio-3", "servicio-2", "slide-4", "servicio-1"], alt: "Infraestructura de red para empresas", t: "Infraestructura de red para empresas que no pueden detenerse.", d: "Conectividad dedicada, interconexión de sedes y soluciones a medida para escalar tu operación con confianza.", more: "Ver más", link: "#/servicios/internet-empresarial", cards: [
    ["Conectividad", "Banda ancha para empresas", "Planes simétricos de alta capacidad con SLA garantizado para mantener tus operaciones activas las 24 horas."],
    ["Infraestructura", "Interconexión de sedes", "Enlaza tus oficinas, almacenes y puntos operativos en una red privada segura, estable y de bajo retardo."],
    ["Campo y obra", "Internet para proyectos", "Conectividad temporal o permanente para obras, campamentos mineros y zonas sin cobertura convencional."],
    ["Fibra óptica", "Implementación GPON", "Despliega redes de fibra óptica pasiva en tus instalaciones para un ancho de banda ilimitado y escalable."]] },
  Hogar: { img: 4, imgs: ["slide-2", "servicio-5", "servicio-6", "servicio-4"], alt: "Internet de fibra óptica para el hogar", t: "Internet para tu casa, sin cortes.", d: "Fibra óptica o red inalámbrica según tu zona, con instalación y soporte técnico local en Arequipa.", more: "Consultar", cards: [
    ["Fibra óptica", "Fibra óptica para el hogar", "Velocidad para streaming, clases virtuales y trabajo remoto."],
    ["Inalámbrico", "Red inalámbrica", "Cobertura donde la fibra todavía no llega."],
    ["Entretenimiento", "Gaming y streaming", "Conexión estable para jugar y ver sin interrupciones."],
    ["Instalación", "Instalación a domicilio", "Visita técnica a tu casa y soporte local cuando lo necesites."]] },
  Negocios: { img: 7, imgs: ["servicio-7", "slide-3", "servicio-9", "contacto"], alt: "Internet para negocios y eventos", t: "Internet para tu negocio, tu tienda o tu evento.", d: "Conectividad rápida para vender, cobrar y transmitir sin interrupciones.", more: "Consultar", cards: [
    ["Pymes", "Internet empresarial", "Plan para tiendas, estudios y pequeñas empresas."],
    ["Eventos", "Conectividad para eventos", "Internet temporal con instalación y retiro."],
    ["Seguridad", "Seguridad y gestión de flotas", "Soluciones para proteger y controlar tu operación."],
    ["Soporte", "Soporte técnico", "Técnicos en Arequipa para incidencias y mantenimiento."]] },
};
/* Soluciones (diseño 3): lista seleccionable a la izquierda y media grande con el detalle encima. */
function Services() {
  const [tab, setTab] = useState("Empresas"), [ix, setIx] = useState(0);
  useEffect(() => { const f = (e) => { setTab(e.detail); setIx(0); }; addEventListener("tab", f); return () => removeEventListener("tab", f); }, []);
  const s = SOL[tab], c = s.cards[ix], href = s.link || wa("Hola, quiero información sobre " + c[1]);
  return h("section", { id: "servicios", className: "sol sx" }, h("div", { className: "wrap" },
    h("div", { className: "sx-top" },
      h("h2", { className: "sol-h" }, "Encuentra soluciones adecuadas para ti."),
      h("div", { className: "sol-tabs", role: "tablist", "aria-label": "Tipo de cliente" }, Object.keys(SOL).map((k) => h("button", { key: k, role: "tab", "aria-selected": tab === k, onClick: () => { setTab(k); setIx(0); } }, k)))),
    h("div", { className: "sx-body", key: tab },
      h("div", { className: "sx-l" }, h("h3", null, s.t), h("p", { className: "lead" }, s.d),
        h("ul", { className: "sx-list" }, s.cards.map(([g, t], k) => h("li", { key: t }, h("button", { type: "button", "aria-pressed": ix === k, onClick: () => setIx(k) }, h("i", null, "0" + (k + 1)), h("span", null, t), h("em", null, g)))))),
      h("figure", { className: "sx-media" },
        h("img", { key: "i" + tab + ix, src: `img/${s.imgs[ix]}.jpg`, alt: c[1], onError: (e) => (e.target.style.display = "none") }),
        h("figcaption", { key: "c" + tab + ix }, h("span", { className: "tg" }, c[0]), h("h4", null, c[1]), h("p", null, c[2]), h("a", { className: "btn cta", href }, s.more + " →"))))));
}
function ServicesV2() {
  const [tab, setTab] = useState("Empresas");
  useEffect(() => { const f = (e) => setTab(e.detail); addEventListener("tab", f); return () => removeEventListener("tab", f); }, []);
  const s = SOL[tab];
  return h("section", { id: "servicios", className: "sol" }, h("div", { className: "wrap" },
    h("h2", { className: "sol-h" }, "Encuentra soluciones adecuadas para ti."),
    h("div", { className: "sol-tabs", role: "tablist", "aria-label": "Tipo de cliente" }, Object.keys(SOL).map((k) => h("button", { key: k, role: "tab", "aria-selected": tab === k, onClick: () => setTab(k) }, k))),
    h("div", { className: "sol-body", role: "tabpanel", key: tab },
      h("div", { className: "sol-txt" }, h("h3", null, s.t), h("p", { className: "lead" }, s.d),
        h("div", { className: "sol-grid" }, s.cards.map(([g, t, d], k) =>
          h("article", { key: t, style: { animationDelay: k * 80 + "ms" } }, h("span", { className: "tg" }, g), h("h4", null, t), h("p", null, d),
            h("a", { href: s.link || wa("Hola, quiero información sobre " + t) }, s.more + " ›"))))),
      h("figure", { className: "zoom sol-photo" }, h("img", { src: `img/servicio-${s.img}.jpg`, alt: s.alt, loading: "lazy", onError: (e) => (e.target.parentNode.style.display = "none") }), h(Vid, { src: `videos/solucion-${tab.toLowerCase()}.mp4` })))));
}
function ServicesV1() {
  const [tab, setTab] = useState("Empresas");
  useEffect(() => { const f = (e) => setTab(e.detail); addEventListener("tab", f); return () => removeEventListener("tab", f); }, []);
  return h("section", { id: "servicios" }, h("div", { className: "wrap" },
    h("span", { className: "kick" }, "Servicios"),
    h("h2", null, "Conectividad que te respalda"),
    h("p", { className: "lead" }, "Elige quién eres y mira qué podemos instalar."),
    h("div", { className: "tabs", role: "tablist" }, Object.keys(SERV).map((k) => h("button", { key: k, role: "tab", "aria-selected": tab === k, onClick: () => setTab(k) }, k))),
    h("div", { className: "grid", role: "tabpanel", key: tab }, SERV[tab].map(([t, d], k) =>
      h("article", { className: "card", key: t, style: { animationDelay: k * 90 + "ms" } }, h("figure", { className: "zoom cimg" }, h("img", { src: "img/" + "servicio-" + ({ Empresas: 1, Hogar: 4, Negocios: 7 }[tab] + k) + ".jpg", alt: t, loading: "lazy", onError: (e) => (e.target.parentNode.style.display = "none") })), h("h3", null, t), h("p", null, d))))));
}

/* Cobertura: barrio de Arequipa con el Misti, la antena y casas que se encienden según el % del distrito elegido */
/* Beneficios: textos tomados de fibertel.com.pe, confirmar con el cliente. */
const VENT = [
  ["Fácil de configurar", "Disfruta de una conectividad sencilla desde el primer momento, con instalación clara y asistencia técnica especializada."],
  ["Conectividad temporal y remota", "Lleva internet a eventos, obras, zonas rurales o puntos operativos donde necesitas conexión rápida y sin burocracia."],
  ["Línea dedicada a la oficina en casa", "Mantén tu productividad con una conexión estable, segura y pensada para trabajo remoto de alto rendimiento."],
  ["Respaldo y continuidad", "Reduce interrupciones con soluciones de respaldo para mantener tu operación siempre activa."],
];
/* Iconos de las tarjetas de beneficios (trazo): ajustes, ubicación, wifi y escudo */
const BICON = [
  ["M4 6h9M17 6h3M4 18h3M11 18h9", [15, 6, 2], [9, 18, 2]],
  ["M12 21s7-6.2 7-11a7 7 0 1 0-14 0c0 4.8 7 11 7 11z", [12, 10, 2.5]],
  ["M2 8.8a15 15 0 0 1 20 0M5 12.5a10 10 0 0 1 14 0M8.5 16a5 5 0 0 1 7 0", [12, 19.5, 0.6]],
  ["M12 3l8 3v6c0 4.5-3.2 8-8 9-4.8-1-8-4.5-8-9V6z M8.5 12l2.4 2.4 4.6-4.8"],
];
/* Beneficios (diseño 2): título fijo a la izquierda y 4 filas con número, icono y texto siempre visibles. */
/* Beneficios (diseño 6): 4 fotos reales con el texto encima, siempre visible. Sin iconos ni adornos. */
const VIMG = ["servicio-4", "servicio-9", "servicio-6", "servicio-1"];
function Ventajas() {
  return h("section", { id: "beneficios", className: "bp" }, h("div", { className: "wrap" },
    h("div", { className: "bp-hd" }, h("h2", null, "Beneficios")),
    h("div", { className: "bp-g" }, VENT.map(([t, d], k) => h("article", { key: t },
      h("img", { src: `img/${VIMG[k]}.jpg`, alt: "", loading: "lazy", onError: (e) => (e.target.style.display = "none") }),
      h("div", { className: "bp-t" }, h("span", { "aria-hidden": true }, "0" + (k + 1)), h("h3", null, t), h("p", null, d)))))));
}
function VentajasV5() {
  return h("section", { id: "beneficios", className: "bq" }, h("div", { className: "wrap bq-g" },
    h("div", { className: "bq-l" }, h("h2", null, "Beneficios"), h("p", null, "Soluciones diseñadas para adaptarse a cualquier escenario operativo con la mejor conectividad.")),
    h("ul", { className: "bq-r" }, VENT.map(([t, d], k) => h("li", { key: t },
      h("span", { className: "bq-i", "aria-hidden": true }, h("svg", { viewBox: "0 0 24 24" }, h("path", { d: BICON[k][0] }), BICON[k].slice(1).map(([cx, cy, r], j) => h("circle", { key: j, cx, cy, r })))),
      h("div", null, h("span", { className: "bq-n", "aria-hidden": true }, "0" + (k + 1)), h("h3", null, t), h("p", null, d)))))));
}
function VentajasV4() {
  return h("section", { id: "beneficios", className: "bw" }, h("div", { className: "wrap" },
    h("div", { className: "bw-hd" }, h("h2", null, "Beneficios"), h("p", null, "Soluciones diseñadas para adaptarse a cualquier escenario operativo con la mejor conectividad.")),
    h("ul", { className: "bw-g" }, VENT.map(([t, d], k) => h("li", { key: t },
      h("span", { className: "bw-n", "aria-hidden": true }, "0" + (k + 1)),
      h("span", { className: "bw-i", "aria-hidden": true }, h("svg", { viewBox: "0 0 24 24" }, h("path", { d: BICON[k][0] }), BICON[k].slice(1).map(([cx, cy, r], j) => h("circle", { key: j, cx, cy, r })))),
      h("h3", null, t), h("p", null, d))))));
}
function VentajasV3() {
  return h("section", { id: "beneficios", className: "bz" }, h("div", { className: "wrap" },
    h("div", { className: "bz-hd" }, h("h2", null, "Beneficios"), h("p", null, "Soluciones diseñadas para adaptarse a cualquier escenario operativo con la mejor conectividad.")),
    h("ul", { className: "bz-g" }, VENT.map(([t, d], k) => h("li", { key: t },
      h("div", { className: "bz-top" },
        h("span", { className: "bz-i", "aria-hidden": true }, h("svg", { viewBox: "0 0 24 24" }, h("path", { d: BICON[k][0] }), BICON[k].slice(1).map(([cx, cy, r], j) => h("circle", { key: j, cx, cy, r })))),
        h("span", { className: "bz-n", "aria-hidden": true }, "0" + (k + 1))),
      h("h3", null, t), h("p", null, d))))));
}
function VentajasV2() {
  return h("section", { id: "beneficios", className: "bx" }, h("div", { className: "wrap bx-g" },
    h("div", { className: "bx-l" }, h("h2", null, "Beneficios"), h("p", null, "Soluciones diseñadas para adaptarse a cualquier escenario operativo con la mejor conectividad.")),
    h("ol", { className: "bx-list" }, VENT.map(([t, d], k) => h("li", { key: t },
      h("span", { className: "bx-n", "aria-hidden": true }, "0" + (k + 1)),
      h("span", { className: "bx-i", "aria-hidden": true }, h("svg", { viewBox: "0 0 24 24" }, h("path", { d: BICON[k][0] }), BICON[k].slice(1).map(([cx, cy, r], j) => h("circle", { key: j, cx, cy, r })))),
      h("div", null, h("h3", null, t), h("p", null, d)))))));
}
function VentajasV1() {
  const [open, setOpen] = useState(-1);
  return h("section", { id: "beneficios", className: "bf" }, h("div", { className: "wrap" },
    h("div", { className: "bf-hd" }, h("h2", null, "Beneficios")),
    h("div", { className: "bf-g" }, VENT.map(([t, d], k) => h("button", { key: t, type: "button", className: "bf-c", "aria-expanded": open === k, onClick: () => setOpen(open === k ? -1 : k) },
      h("span", { className: "bf-n", "aria-hidden": true }, "0" + (k + 1)),
      h("span", { className: "bf-i", "aria-hidden": true }, h("svg", { viewBox: "0 0 24 24" }, h("path", { d: BICON[k][0] }), BICON[k].slice(1).map(([cx, cy, r], j) => h("circle", { key: j, cx, cy, r })))),
      h("h3", null, t), h("p", null, d),
      h("span", { className: "bf-p", "aria-hidden": true }, "+"))))));
}

/* Cobertura: titular + buscador a la izquierda y tarjeta con dos listas a la derecha (datos reales del cliente) */
/* Cobertura (diseño nuevo): tarjetas con anillo de avance por zona, en dos grupos */
function RingG({ p, go }) {
  const C = 2 * Math.PI * 34;
  return h("svg", { viewBox: "0 0 80 80", className: "rg2", "aria-hidden": true }, h("circle", { cx: 40, cy: 40, r: 34, className: "r0" }), h("circle", { cx: 40, cy: 40, r: 34, className: "r1" + (p < 50 ? " lo" : ""), style: { strokeDasharray: C, strokeDashoffset: go ? C * (1 - p / 100) : C } }));
}
/* Cobertura compacta: titular y buscador en una fila, y un solo panel con pestañas (Ya conectados / En camino) y círculos de avance */
function CxRing({ p, go, c }) {
  const L = 2 * Math.PI * 26;
  return h("svg", { className: "cxr", viewBox: "0 0 64 64", "aria-hidden": true },
    h("circle", { cx: 32, cy: 32, r: 26, className: "cxrb" }),
    h("circle", { cx: 32, cy: 32, r: 26, className: "cxrf cxc-" + c, strokeDasharray: L, strokeDashoffset: go ? L * (1 - p / 100) : L, transform: "rotate(-90 32 32)" }));
}
function Coverage() {
  const [ref, seen] = useInView(), [q, setQ] = useState(""), [tab, setTab] = useState("ok"), norm = (s) => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim();
  const nq = norm(q), on = nq.length > 1, hit = (n) => on && norm(n).includes(nq);
  const found = [...DIST.map((d) => ({ ...d, t: "ok" })), ...IMPL.map((d) => ({ ...d, t: "next" }))].filter((d) => hit(d.n));
  useEffect(() => { if (found.length && !found.some((d) => d.t === tab)) setTab(found[0].t); }, [q]);
  const list = tab === "ok" ? DIST : IMPL;
  return h("section", { className: "white cx", id: "cobertura", ref }, h("div", { className: "wrap" },
    h("div", { className: "cx-top" },
      h("div", { className: "cx-h" }, h("h2", null, "Tu zona, cada vez más conectada"), h("p", { className: "lead" }, "Atendemos a nivel nacional desde Lima, Arequipa, Cusco, Puno y Moquegua.")),
      h("div", { className: "cs cx-s" },
        h("label", { htmlFor: "cq" }, "Busca tu zona"),
        h("input", { id: "cq", type: "search", value: q, autoComplete: "off", placeholder: "Ej. Cayma, Yura, Ilo…", onChange: (e) => setQ(e.target.value) }),
        on && h("p", { className: "cm", role: "status" }, found.length ? found.map((d) => d.n + " " + d.p + "%").join(" · ") : ["No encontramos esa zona. ", h("a", { key: "a", href: wa("Hola, quiero saber si hay servicio en: " + q) }, "Consúltanos por WhatsApp")]))),
    h("div", { className: "cx-card" },
      h("div", { className: "cx-tabs", role: "tablist" }, [["ok", "Ya conectados en Arequipa", DIST.length], ["next", "En camino", IMPL.length]].map(([k, t, n]) => h("button", { key: k, type: "button", role: "tab", "aria-selected": tab === k, onClick: () => setTab(k) }, t, h("em", null, n)))),
      h("ul", { className: "cx-l", key: tab }, list.map((d) => h("li", { key: d.id, className: hit(d.n) ? "hit" : "" },
        h("div", { className: "cx-rw" }, h(CxRing, { p: d.p, go: seen, c: tab }), h("b", null, h(Count, { to: d.p, go: seen, suffix: "%" }))),
        h("span", null, d.n)))))));
}
function CoverageV2() {
  const [ref, seen] = useInView(), [q, setQ] = useState(""), norm = (s) => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim();
  const nq = norm(q), on = nq.length > 1, hit = (n) => on && norm(n).includes(nq), found = [...DIST, ...IMPL].filter((d) => hit(d.n));
  const card = (d) => h("div", { key: d.id, className: "zw" + (hit(d.n) ? " hit" : "") }, h("span", { className: "zn" }, d.n), h("div", { className: "zbar" }, h("i", { className: d.p < 50 ? "lo" : "", style: { width: seen ? d.p + "%" : 0 } })), h("b", { className: "zp" }, h(Count, { to: d.p, go: seen, suffix: "%" })), h("a", { href: wa("Hola, quiero saber si hay servicio en " + d.n) }, "Consultar"));
  const cardOld = (d) => h("article", { key: d.id, className: "zc" + (hit(d.n) ? " hit" : "") }, h("div", { className: "zr" }, h(RingG, { p: d.p, go: seen }), h("b", null, h(Count, { to: d.p, go: seen, suffix: "%" }))), h("h4", null, d.n), h("a", { href: wa("Hola, quiero saber si hay servicio en " + d.n) }, "Consultar →"));
  return h("section", { className: "cv2", id: "cobertura", ref }, h("div", { className: "wrap" },
    h("span", { className: "kick" }, "Mapa de servicio"),
    h("h2", null, "Tu zona, cada vez más conectada"),
    h("p", { className: "lead" }, "Mira qué tan avanzada está la red de Fibertel en tu distrito. Atendemos a nivel nacional desde nuestras sedes de Lima, Arequipa, Cusco, Puno y Moquegua."),
    h("div", { className: "cs" },
      h("label", { htmlFor: "cq" }, "Busca tu zona"),
      h("input", { id: "cq", type: "search", value: q, autoComplete: "off", placeholder: "Ej. Cayma, Yura, Ilo…", onChange: (e) => setQ(e.target.value) }),
      on && h("p", { className: "cm", role: "status" }, found.length ? found.map((d) => d.n + " " + d.p + "%").join(" · ") : ["No encontramos esa zona en nuestra lista. ", h("a", { key: "a", href: wa("Hola, quiero saber si hay servicio en: " + q) }, "Consúltanos por WhatsApp")])),
    h("div", { className: "zcols" }, h("div", null, h("h3", { className: "zt" }, "Ya conectados en Arequipa"), h("div", { className: "zl" }, DIST.map(card))),
    h("div", null, h("h3", { className: "zt" }, "En camino"), h("div", { className: "zl soon" }, IMPL.map(card)))), h("a", { className: "zcta", href: wa("Hola, quiero consultar la cobertura en mi zona") }, "Consultar mi zona por WhatsApp")));
}
function CoverageV2() {
  const [ref, seen] = useInView(), [q, setQ] = useState(""), norm = (s) => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim();
  const nq = norm(q), on = nq.length > 1, hit = (n) => on && norm(n).includes(nq), found = [...DIST, ...IMPL].filter((d) => hit(d.n));
  const list = (a) => h("ul", null, a.map((d) => h("li", { key: d.id, className: hit(d.n) ? "hit" : "" }, h("div", null, h("span", null, d.n), h(Count, { to: d.p, go: seen, suffix: "%" })), h(Bar, { p: d.p, go: seen }))));
  return h("section", { className: "white cv", id: "cobertura", ref }, h("div", { className: "wrap cv-g" },
    h("div", { className: "cv-t" },
      h("span", { className: "kick" }, "Cobertura Fibertel"),
      h("h2", null, "Nuestra red está creciendo. ", h("span", null, "Consulta la disponibilidad en tu zona.")),
      h("p", { className: "lead" }, "Fibertel puede prestar servicio a nivel nacional desde sus sedes en Lima, Arequipa, Cusco, Puno y Moquegua."),
      h("div", { className: "cs" },
        h("label", { htmlFor: "cq" }, "Busca tu zona"),
        h("input", { id: "cq", type: "search", value: q, autoComplete: "off", placeholder: "Ej. Cayma, Yura, Ilo…", onChange: (e) => setQ(e.target.value) }),
        on && h("p", { className: "cm", role: "status" }, found.length ? found.map((d) => d.n + " " + d.p + "%").join(" · ") : ["No encontramos esa zona en nuestra lista. ", h("a", { key: "a", href: wa("Hola, quiero saber si hay servicio en: " + q) }, "Consúltanos por WhatsApp")])),
      h("a", { className: "btn", href: wa("Hola, quiero consultar la cobertura en mi zona") }, "Consultar cobertura →")),
    h("div", { className: "cv-c" },
      h("div", null, h("h3", null, "Ciudad de Arequipa"), list(DIST)),
      h("div", null, h("h3", null, "Implementación"), list(IMPL)))));
}
function CoverageV1() {
  const [ref, seen] = useInView(), [sel, setSel] = useState(DIST[0]), [q, setQ] = useState(""), norm = (s) => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim();
  const N = 7, lit = Math.round((sel.p / 100) * N), CIR = 2 * Math.PI * 46;
  const roofs = ["#e4572e", "#f2a541", "#2e86ab", "#6a994e", "#e4572e", "#f2a541", "#2e86ab"];
  const hx = (i) => 140 + i * 48;
  const PIN = { cayma: [38, 73, "#29b6f6"], cc: [48, 67, "#3ddc97"], jlb: [73, 79, "#b388ff"], yura: [83, 70, "#ff9f43"] }, [px, py, pc] = PIN[sel.id];
  return h("section", { className: "white", id: "cobertura", ref }, h("div", { className: "wrap" },
    h("span", { className: "kick" }, "Cobertura"),
    h("h2", null, "Llegamos a tu barrio"),
    h("p", { className: "lead" }, "Escribe tu distrito o elígelo en la lista y mira cuánta cobertura tiene hoy. Si tu calle aún no aparece, escríbenos."),
    h("div", { className: "cs" },
      h("label", { htmlFor: "cq" }, "Escribe tu distrito"),
      h("input", { id: "cq", type: "search", value: q, autoComplete: "off", placeholder: "Ej. Cayma, Cerro Colorado, Yura…", onChange: (e) => { const v = e.target.value; setQ(v); const m = norm(v).length > 1 && DIST.find((d) => norm(d.n).includes(norm(v))); m && setSel(m); } }),
      norm(q).length > 1 && !DIST.some((d) => norm(d.n).includes(norm(q))) && h("p", { className: "cm", role: "status" }, "No encontramos ese distrito en nuestra lista. ", h("a", { href: wa("Hola, quiero saber si hay servicio en: " + q) }, "Consúltanos por WhatsApp"))),
    h("div", { className: "cov2" },
      h("div", { className: "scene" },
        h("figure", { className: "zoom covph" }, h("img", { src: "img/empresa.jpg", alt: "Barrio de Arequipa con la antena de Fibertel llevando señal a las casas", loading: "lazy", onError: (e) => (e.target.parentNode.style.display = "none") }), h("svg", { key: "b" + sel.id, className: "beam", viewBox: "0 0 100 100", preserveAspectRatio: "none", "aria-hidden": true }, h("line", { x1: 29, y1: 31, x2: px, y2: py, stroke: pc })), h("i", { key: "p" + sel.id, className: "pin", style: { left: px + "%", top: py + "%", "--pc": pc } })), false && h("svg", { viewBox: "0 0 480 280", role: "img", "aria-label": "Antena de Fibertel enviando señal a las casas con el volcán Misti al fondo" },
          h("defs", null, h("linearGradient", { id: "sky", x1: 0, y1: 0, x2: 0, y2: 1 }, h("stop", { offset: 0, stopColor: "#9fdcf2" }), h("stop", { offset: 1, stopColor: "#f6fcfd" }))),
          h("rect", { width: 480, height: 280, fill: "url(#sky)" }),
          h("circle", { cx: 430, cy: 44, r: 22, fill: "#ffd166" }),
          h("path", { d: "M150 205L262 78L290 62L318 78L430 205Z", fill: "#7f9bb0" }),
          h("path", { d: "M258 83L290 62L322 83L308 80L298 93L289 82L279 94L270 81Z", fill: "#fff" }),
          h("path", { d: "M0 208Q110 168 230 198T480 190V280H0Z", fill: "#dcc8a4" }),
          h("rect", { y: 222, width: 480, height: 58, fill: "#c9b08a" }),
          [0, 1, 2].map((k) => h("circle", { key: "w" + k, className: "wv w" + (k + 1), cx: 58, cy: 78, r: 14 })),
          h("path", { d: "M46 222L58 78L70 222M49 190H67M52 156H64M55 122H61", stroke: "#33495a", strokeWidth: 2.4, fill: "none" }),
          h("circle", { cx: 58, cy: 78, r: 6, fill: "#ffb703" }),
          Array.from({ length: N }, (_, i) => i < lit && h("path", { key: "s" + i, className: "sig p" + (i % 3 + 1), d: `M58 78 Q ${(58 + hx(i)) / 2} ${40 + i * 6} ${hx(i) + 17} 178` })),
          Array.from({ length: N }, (_, i) => h("g", { key: "c" + i, className: i < lit ? "hs on" : "hs" },
            h("rect", { x: hx(i), y: 192, width: 34, height: 30, fill: i < lit ? "#fff" : "#d3dbe0" }),
            h("path", { d: `M${hx(i) - 4} 192L${hx(i) + 17} 172L${hx(i) + 38} 192Z`, fill: i < lit ? roofs[i] : "#9aa9b3" }),
            h("rect", { x: hx(i) + 12, y: 200, width: 10, height: 10, rx: 1, fill: i < lit ? "#ffb703" : "#aab6bd" }),
            i < lit && h("circle", { cx: hx(i) + 17, cy: 172, r: 3.5, fill: "#00a9b9" })))),
        h("div", { className: "gauge", style: { "--pc": pc } },
          h("svg", { viewBox: "0 0 110 110", "aria-hidden": true }, h("circle", { cx: 55, cy: 55, r: 46, className: "rg0" }), h("circle", { cx: 55, cy: 55, r: 46, className: "rg1", style: { strokeDasharray: CIR, strokeDashoffset: CIR * (1 - sel.p / 100) } })),
          h("strong", null, sel.p + "%"),
          h("div", { className: "gt" }, h("h3", null, sel.n), h("p", null, "Cobertura actual en el distrito"),
            h("a", { className: "btn cta", href: wa("Hola, quiero saber si hay servicio en " + sel.n) }, "Consultar disponibilidad")))),
      h("div", { className: "dl", role: "group", "aria-label": "Elegir distrito" }, DIST.map((d) =>
        h("button", { key: d.id, className: "dc", "aria-pressed": sel.id === d.id, onClick: () => setSel(d) },
          h("div", null, h("span", null, d.n), h(Count, { to: d.p, go: seen, suffix: "%" })), h(Bar, { p: d.p, go: seen })))))));
}
function CoverageOld() {
  const [ref, seen] = useInView(), [sel, setSel] = useState(DIST[0]);
  return h("section", { className: "white", id: "cobertura", ref }, h("div", { className: "wrap" },
    h("h2", null, "Dónde llega nuestra red"),
    h("p", { className: "lead" }, "Elige tu distrito y mira cuánta cobertura tiene hoy. Si tu calle aún no aparece, escríbenos."),
    h("div", { className: "cov" },
      h("div", { className: "map" },
        h("svg", { viewBox: "0 0 400 350", role: "img", "aria-label": "Mapa de fibra desde la oficina de Cayma" },
          h("defs", null, h("radialGradient", { id: "gl" }, h("stop", { offset: "0", stopColor: "#5fe0ee", stopOpacity: ".55" }), h("stop", { offset: "1", stopColor: "#5fe0ee", stopOpacity: "0" }))),
          [1, 2, 3, 4].map((k) => h("ellipse", { key: "t" + k, className: "topo", cx: 200, cy: 190, rx: k * 55, ry: k * 45 })),
          DIST.map((d) => h("circle", { key: "g" + d.id, cx: d.x, cy: d.y, r: d.p * 0.55, fill: "url(#gl)", opacity: sel.id === d.id ? 1 : 0.45 })),
          h("circle", { className: "sonar", cx: 200, cy: 138, r: 14 }), h("circle", { className: "sonar s2", cx: 200, cy: 138, r: 14 }),
          [[258, 150], [295, 185], [142, 200], [168, 160]].map(([hx, hy], k) => h("g", { key: "hs" + k },
            h("path", { className: "fiber", d: `M200 138 L${hx} ${hy - 6}` }),
            h("path", { className: "pulse p" + (k % 3 + 1), d: `M200 138 L${hx} ${hy - 6}` }),
            h("path", { d: `M${hx - 8} ${hy + 7}V${hy}L${hx} ${hy - 7}L${hx + 8} ${hy}V${hy + 7}Z`, fill: "#0b1b29", stroke: "#5fe0ee", strokeWidth: 1.5 }),
            h("rect", { x: hx - 2, y: hy + 1, width: 4, height: 4, fill: "#5fe0ee" }))),
          h("path", { d: "M190 190L200 138L210 190M193 175H207M196 160H204", stroke: "#dff7fa", strokeWidth: 1.6, fill: "none" }), h("circle", { cx: 200, cy: 138, r: 4, fill: "#fff" }),
          DIST.slice(1).map((d, k) => { const p = `M200 190 Q ${(200 + d.x) / 2 + 20} ${(190 + d.y) / 2 - 25} ${d.x} ${d.y}`; return h("g", { key: d.id }, h("path", { className: "fiber", d: p }), h("path", { className: "pulse p" + (k + 1), d: p })); }),
          DIST.map((d) => h("g", { key: d.id, onClick: () => setSel(d), style: { cursor: "pointer" } },
            d.id === "cayma" && h("circle", { className: "hq", cx: d.x, cy: d.y, r: 16, opacity: 0.35 }),
            h("circle", { className: "node" + (sel.id === d.id ? " sel" : ""), cx: d.x, cy: d.y, r: d.id === "cayma" ? 11 : 8 }),
            h("text", { x: d.x, y: d.y + 28, textAnchor: "middle" }, d.n + " " + d.p + "%")))),
        h("div", { className: "chips", role: "group", "aria-label": "Elegir distrito" },
          DIST.map((d) => h("button", { key: d.id, className: "chip", "aria-pressed": sel.id === d.id, onClick: () => setSel(d) }, d.n))),
        h("p", { style: { marginTop: 12 } }, h("b", null, sel.n + ": " + sel.p + "% de cobertura"), " ",
          h("a", { href: wa("Hola, quiero saber si hay servicio en " + sel.n), style: { color: "#ffb703" } }, "Consultar disponibilidad"))),
      h("ul", { className: "bl" }, DIST.map((d) => h("li", { key: d.id }, h("div", null, h("span", null, d.n), h(Count, { to: d.p, go: seen, suffix: "%" })), h(Bar, { p: d.p, go: seen })))))));
}

function Mountains() {
  const r = "M0 250L120 225L240 245L400 215L560 250L720 235L900 255L1050 230L1200 250";
  return h("svg", { className: "mts", viewBox: "0 0 1200 300", preserveAspectRatio: "none", "aria-hidden": true },
    h("path", { d: "M0 300V200L140 160L260 115L340 95L430 140L520 190L640 150L760 105L870 85L970 125L1080 175L1200 145V300Z", fill: "#2a6475", opacity: ".45" }),
    h("path", { d: "M300 300L430 185L520 108L575 66L600 58L625 66L680 108L770 185L900 300Z", fill: "#1b4a5b", opacity: ".85" }),
    h("path", { d: r + "V300H0Z", fill: "#071622" }),
    h("path", { className: "fiber", d: r }), h("path", { className: "pulse", d: r }));
}

/* Te respaldamos: 4 tarjetas con foto, texto sobre la imagen y enlace */
function Respaldo2() {
  const C = [
    ["M3 11l9-8 9 8M5 10v10h14V10M10 20v-6h4v6", "Internet para tu casa", "Estudia, trabaja y disfruta sin cortes.", "Ver hogar", "#contacto"],
    ["M4 21V5l8-2v18M12 9h8v12M8 8h.01M8 12h.01M8 16h.01M16 13h.01M16 17h.01", "Enlaces para tu empresa", "Conexión estable para sedes y oficinas.", "Ver empresas", "#/servicios/internet-empresarial"],
    ["M4 6h16v14H4zM4 10h16M8 3v4M16 3v4", "Internet para eventos", "Conectividad temporal para ferias y transmisiones.", "Cotizar evento", wa("Hola, quiero cotizar internet para un evento")],
    ["M4 14v-2a8 8 0 0 1 16 0v2M4 14h3v5H5a1 1 0 0 1-1-1zM20 14h-3v5h2a1 1 0 0 0 1-1zM17 19c0 1.6-2 2-5 2", "Soporte técnico local", "Técnicos en Arequipa y atención por WhatsApp.", "Contactar", wa("Hola, necesito soporte técnico")],
  ];
  return h("section", { id: "respaldo", className: "rp" }, h("div", { className: "wrap" },
    h("div", { className: "rp-hd" }, h("h2", null, "Te respaldamos")),
    h("div", { className: "rs" }, C.map(([ico, t, d, btn, href]) => h("a", { key: t, className: "rs-c", href, ...(href.startsWith("http") ? { target: "_blank", rel: "noopener" } : {}) },
      h("span", { className: "rs-f", "aria-hidden": true }, h("svg", { viewBox: "0 0 24 24" }, h("path", { d: ico }))),
      h("h3", null, t), h("p", null, d), h("span", { className: "rs-l" }, btn, " →"))))));
}
function About() {
  const [ref, seen] = useInView();
  return h("section", { id: "empresa", className: "ab", ref }, h("div", { className: "wrap ab-g" },
    h("div", { className: "ab-l" },
      h("span", { className: "ab-k" }, "Quiénes somos"),
      h("h2", null, "Fibertel Networks, hecha en Arequipa"),
      h("p", { className: "ab-p" }, "Somos una empresa de telecomunicaciones con oficina en Cayma. Construimos redes de fibra óptica e infraestructura inalámbrica para hogares, empresas y entidades del Estado."),
      h("div", { className: "ab-s" },
        h("div", null, h("b", null, "Cayma"), h("span", null, "oficina principal en Arequipa")),
        h("div", null, h(Count, { to: 5, go: seen }), h("span", null, "zonas con cobertura en Arequipa")),
        h("div", null, h("b", null, "Lun–Sáb"), h("span", null, "atención en oficina y por WhatsApp")))),
    h("figure", { className: "ab-ph" }, h("img", { src: "img/empresa-fondo.jpg", alt: "Ciudad de Arequipa con el volcán Misti al fondo", loading: "lazy", onError: (e) => (e.target.style.display = "none") }), h(Vid, { src: "videos/empresa.mp4" }))));
}
function AboutV1() {
  const [ph, setPh] = useState(false);
  const [ref, seen] = useInView();
  return h("section", { id: "empresa", className: "about" + (ph ? " hasph" : ""), ref }, h("div", { className: "abg" }, h("img", { src: "img/empresa-fondo.jpg", alt: "", loading: "lazy", onLoad: () => setPh(true), onError: (e) => (e.target.style.display = "none") }), h(Vid, { src: "videos/empresa.mp4" })), Mountains(), h("div", { className: "wrap" },
    h("span", { className: "kick" }, "Quiénes somos"),
    h("h2", null, "Fibertel Networks, hecha en Arequipa"),
    h("p", { className: "lead" }, "Somos una empresa de telecomunicaciones con oficina en Cayma. Construimos redes de fibra óptica e infraestructura inalámbrica para hogares, empresas y entidades del Estado."),
    h("div", { className: "stats" },
      h("div", { className: "stat" }, h("b", null, "Cayma"), h("span", null, "oficina principal en Arequipa")),
      h("div", { className: "stat" }, h(Count, { to: 5, go: seen }), h("span", null, "zonas con cobertura en Arequipa")),
      h("div", { className: "stat" }, h("b", null, "Lun–Sáb"), h("span", null, "atención en oficina y por WhatsApp")))));
}

/* Historias de éxito (diseño compacto): una historia a la vez con foto, y pestañas con las 4 empresas */
function Casos() {
  const [i, setI] = useState(0), [c, n, r, q] = CASOS[i];
  return h("section", { className: "white cs2", id: "casos" }, h("div", { className: "wrap" },
    h("h2", null, "Historias de éxito"), h("p", { className: "lead" }, "Nuestros clientes hablan sobre cómo Fibertel impulsa sus negocios."),
    h("div", { className: "cs2-b", key: i },
      h(Photo, { src: `img/caso-${i + 1}.jpg`, alt: c, cls: "cs2-ph" }),
      h("blockquote", null, h("p", null, "“" + q + "”"), h("footer", null, h("b", null, n || r), n ? r + ", " + c : c))),
    h("div", { className: "cs2-t", role: "tablist", "aria-label": "Empresas" }, CASOS.map(([cc], k) =>
      h("button", { key: cc, type: "button", role: "tab", "aria-selected": i === k, onClick: () => setI(k) }, h("img", { src: `img/caso-${k + 1}.jpg`, alt: "", loading: "lazy", onError: (e) => (e.target.style.display = "none") }), h("span", null, cc))))));
}
function CasosV1() {
  const tr = useRef(null);
  const mv = (d) => tr.current.scrollBy({ left: d * 460, behavior: reduce ? "auto" : "smooth" });
  return h("section", { className: "white", id: "casos" }, h("div", { className: "wrap" },
    h("div", { className: "head" }, h("div", null, h("h2", null, "Historias de éxito"), h("p", { className: "lead" }, "Nuestros clientes hablan sobre cómo Fibertel impulsa sus negocios.")),
      h("div", { className: "ctl" }, h("button", { onClick: () => mv(-1), "aria-label": "Anterior" }, "‹"), h("button", { onClick: () => mv(1), "aria-label": "Siguiente" }, "›"))),
    h("div", { className: "track", ref: tr, tabIndex: 0, "aria-label": "Historias de clientes" }, CASOS.map(([c, n, r, q], k) =>
      h("article", { className: "case", key: c },
        h("div", { className: "ph" }, h(Photo, { src: `img/caso-${k + 1}.jpg`, alt: c }), h("b", null, "Caso 0" + (k + 1))),
        h("div", { className: "bd" }, h("div", { className: "lg" }, h("span", { "aria-hidden": true }, c.split(" ").map((w) => w[0]).slice(0, 2).join("")), h("img", { src: `img/logo-${k + 1}.png`, alt: "Logo de " + c, loading: "lazy", onError: (e) => (e.target.style.display = "none") }), h("em", null, c)), h("p", null, "“" + q + "”"), h("footer", null, h("b", null, n || r), n ? r + ", " + c : c)))))));
}

function Respaldo() {
  return h("section", { className: "rsp", id: "respaldo" }, h("div", { className: "wrap" },
    h("span", { className: "kick" }, "Te respaldamos"),
    h("h2", null, "Lo que incluye cada instalación"),
    h("p", { className: "lead" }, "Sin letra chica en lo básico."),
    h("div", { className: "rg" }, RESP.map(([i, t, d]) => h("article", { key: t }, h("b", { "aria-hidden": true }, i), h("h3", null, t), h("p", null, d)))),
    h("a", { className: "btn cta", href: wa("Hola, quiero cotizar una instalación") }, "Cotizar mi instalación")));
}

function Contact() {
  const [f, setF] = useState({ n: "", z: DIST[0].n, s: "Internet para mi hogar", m: "" });
  const on = (k) => (e) => setF({ ...f, [k]: e.target.value });
  const send = (e) => { e.preventDefault(); open(wa(`Hola, soy ${f.n}. Zona: ${f.z}. Servicio: ${f.s}. ${f.m}`), "_blank", "noopener"); };
  return h("section", { className: "contact", id: "contacto" }, h("div", { className: "wrap cg" },
    h("div", null, h("span", { className: "kick" }, "Contacto"), h("h2", null, "Cuéntanos qué necesitas"), h("p", { className: "lead" }, "Al enviar, se abre WhatsApp con tu mensaje listo."),
      h("ul", { className: "dat" },
        h("li", null, h("b", null, "Oficina"), "Jr. Coronel Víctor Maldonado 111, Of. 102, Cayma, Arequipa"),
        h("li", null, h("b", null, "Horario"), "Lun a vie 7:00 a 16:30 · Sáb 7:00 a 12:00"),
        h("li", null, h("b", null, "Teléfonos"), "982 581 941 (WhatsApp) · 950 311 359")), h(Photo, { src: "img/contacto.jpg", alt: "Atención al cliente de Fibertel", cls: "sup" })),
    h("form", { onSubmit: send },
      h("label", null, "¿Cómo te llamas?", h("input", { required: true, value: f.n, onChange: on("n"), autoComplete: "name", placeholder: "Ej. María Quispe" })),
      h("label", null, "Distrito", h("select", { value: f.z, onChange: on("z") }, DIST.map((d) => h("option", { key: d.id }, d.n)))),
      h("label", null, "Servicio", h("select", { value: f.s, onChange: on("s") }, ["Internet para mi hogar", "Internet dedicado para empresa", "Enlace de datos", "Conectividad para evento"].map((o) => h("option", { key: o }, o)))),
      h("label", { className: "full" }, "¿Algo más que quieras contarnos?", h("textarea", { rows: 3, value: f.m, onChange: on("m"), placeholder: "Ej. Vivo en Cayma, necesito internet para trabajar desde casa" })),
      h("button", { className: "btn cta full", type: "submit" }, "Enviar por WhatsApp"))));
}

/* Pie de página (diseño 2): azul muy oscuro con brillo a la izquierda, botones, 3 columnas y contacto con etiquetas. */
function Footer() {
  const nav = [["inicio", "Inicio"], ["servicios", "Servicios"], ["cobertura", "Cobertura"], ["casos", "Clientes"], ["contacto", "Contacto"]];
  const serv = ["Internet dedicado", "Internet empresarial", "Seguridad", "Internet satelital", "Gestión de flotas"];
  const soc = [["fb", "Facebook", SOCIAL[0][2]], ["ig", "Instagram", SOCIAL[1][2]], ["yt", "YouTube", SOCIAL[2][2]]];
  return h("footer", { className: "ft", id: "contacto" }, h("div", { className: "wrap" },
    h("div", { className: "ft-g" },
      h("div", { className: "ft-b" },
        h("a", { className: "logo", href: "#inicio", "aria-label": "Fibertel Networks, inicio" }, h(Logo)),
        h("p", null, "Llevamos internet de fibra óptica y enlaces inalámbricos a hogares, empresas y eventos en Arequipa, con técnicos locales que te acompañan en cada paso."),
        h("div", { className: "ft-btns" }, h("a", { className: "ft-w", href: wa("Hola, quiero información"), target: "_blank", rel: "noopener" }, "WhatsApp"), h("a", { className: "ft-c", href: "tel:+51982581941" }, "Contáctanos"))),
      h("div", null, h("h4", null, "Navegación"), h("ul", null, nav.map(([id, n]) => h("li", { key: id }, h("a", { href: "#" + id }, n))))),
      h("div", null, h("h4", null, "Servicios"), h("ul", null, serv.map((s) => h("li", { key: s }, h("a", { href: s === "Internet empresarial" ? "#/servicios/internet-empresarial" : "#servicios" }, s))))),
      h("div", null, h("h4", null, "Contacto"),
        h("dl", { className: "ft-d" },
          h("dt", null, "Teléfonos"), h("dd", null, h("a", { href: "tel:+51982581941" }, "982 581 941"), " · ", h("a", { href: "tel:+51950311359" }, "950 311 359")),
          h("dt", null, "Correo"), h("dd", null, h("a", { href: "mailto:info@fibertel.com.pe" }, "info@fibertel.com.pe")),
          h("dt", null, "Ubicación"), h("dd", null, "Cayma, Arequipa, Perú")),
        h("div", { className: "ft-s" }, soc.map(([i, n, u]) => h("a", { key: n, href: u, target: "_blank", rel: "noopener", "aria-label": n }, h(Ic, { n: i })))))),
    h("div", { className: "ft-bot" }, h("p", null, "© " + new Date().getFullYear() + " Fibertel Networks S.A.C. Todos los derechos reservados."), h("p", null, "Propuesta de rediseño · Modelo 1"))));
}
function FooterV1() {
  return h("footer", { className: "foot", id: "contacto" }, h("div", { className: "wrap" },
    h("div", { className: "fg" },
      h("div", null, h("a", { className: "logo", href: "#inicio", "aria-label": "Fibertel Networks, inicio" }, h(Logo)), h("p", null, "Soluciones de conectividad para empresas, eventos y proyectos que necesitan estabilidad, velocidad y soporte técnico confiable.")),
      h("div", null, h("h4", null, "Navegación"), h("ul", null, [["inicio", "Inicio"], ["servicios", "Servicios"], ["cobertura", "Cobertura"], ["casos", "Clientes"], ["contacto", "Contacto"]].map(([id, n]) => h("li", { key: id }, h("a", { href: "#" + id }, n))))),
      h("div", null, h("h4", null, "Servicios"), h("ul", null, ["Internet dedicado", "Internet empresarial", "Seguridad", "Internet satelital", "Gestión de flotas"].map((s) => h("li", { key: s }, s)))),
      h("div", null, h("h4", null, "Contacto"), h("ul", null, h("li", null, h("a", { href: "tel:+51982581941" }, "982 581 941")), h("li", null, h("a", { href: "tel:+51950311359" }, "950 311 359")), h("li", null, h("a", { href: "mailto:info@fibertel.com.pe" }, "info@fibertel.com.pe")), h("li", null, "Cayma, Arequipa, Perú"), h("li", { className: "soc" }, SOCIAL.map(([s, n, u]) => h("a", { key: n, href: u, target: "_blank", rel: "noopener", "aria-label": n }, s)))))),
    h("p", { className: "copy" }, "© " + new Date().getFullYear() + " Fibertel Networks S.A.C. Propuesta de rediseño, Modelo 1.")));
}

/* Solicitud rápida (debajo del carrusel): pestañas Empresas / Hogar / Negocios y formulario que abre WhatsApp con los datos */
const QL = {
  Empresas: { img: "servicio-2", eb: "Fibertel Empresas", t: "Redes y enlaces que no se detienen", s: "Internet dedicado, redes entre sedes y soporte técnico en Arequipa.", n: "Nombre de la empresa o responsable", b: "Solicitar para mi empresa" },
  Hogar: { img: "servicio-6", eb: "Fibertel Hogar", t: "Internet estable para toda tu familia", s: "Instalamos en tu casa y te acompañamos con soporte local.", n: "Tu nombre completo", b: "Solicitar para mi hogar" },
  Negocios: { img: "slide-1", eb: "Fibertel Negocios", t: "Tu negocio siempre conectado", s: "Internet confiable para cobrar, vender y atender sin interrupciones.", n: "Nombre del negocio o responsable", b: "Solicitar para mi negocio" },
};
/* Solicitud rápida (versión 2): etiquetas visibles, una foto por pestaña, botón centrado y nota debajo. */
const QL2 = {
  Empresas: { img: "slide-1", eb: "Fibertel Empresas", t: "Redes y enlaces que no se detienen", s: "Internet dedicado, redes entre sedes y soporte técnico en Arequipa.", nl: "Empresa o responsable", ph: "Ej. Constructora Misti S.A.C.", b: "Solicitar para mi empresa" },
  Hogar: { img: "servicio-6", eb: "Fibertel Hogar", t: "Internet estable para toda tu familia", s: "Instalamos en tu casa y te acompañamos con soporte local.", nl: "Tu nombre", ph: "Ej. María Quispe", b: "Solicitar para mi hogar" },
  Negocios: { img: "servicio-8", eb: "Fibertel Negocios", t: "Tu negocio siempre conectado", s: "Internet confiable para cobrar, vender y atender sin interrupciones.", nl: "Negocio o responsable", ph: "Ej. Bodega San José", b: "Solicitar para mi negocio" },
};
function QuickLead() {
  const [k, setK] = useState("Negocios"), [f, setF] = useState({ n: "", c: "", d: "", z: DIST[0].n });
  const q = QL2[k], on = (x) => (e) => setF({ ...f, [x]: e.target.value });
  const send = (e) => { e.preventDefault(); open(wa(`Hola, soy ${f.n}. Quiero Fibertel ${k}. Celular: ${f.c}. Dirección: ${f.d}, ${f.z}.`), "_blank", "noopener"); };
  const fld = (lb, el) => h("label", { className: "ql-f" }, h("span", null, lb), el);
  return h("section", { className: "ql", id: "solicitar", style: { "--bg": `url(img/${q.img}.jpg)` } }, h("div", { className: "ql-in" },
    h("span", { className: "ql-q" }, "¿Qué servicio necesitas?"),
    h("div", { className: "ql-tabs", role: "tablist", "aria-label": "Tipo de cliente" }, Object.keys(QL2).map((t) => h("button", { key: t, type: "button", role: "tab", "aria-selected": k === t, onClick: () => setK(t) }, t))),
    h("span", { className: "ql-eb" }, q.eb), h("h2", null, q.t), h("p", null, q.s),
    h("form", { onSubmit: send },
      fld(q.nl, h("input", { required: true, value: f.n, onChange: on("n"), autoComplete: "name", placeholder: q.ph })),
      fld("Celular", h("input", { required: true, type: "tel", inputMode: "tel", value: f.c, onChange: on("c"), autoComplete: "tel", placeholder: "Ej. 982 581 941" })),
      fld("Dirección del servicio", h("input", { required: true, value: f.d, onChange: on("d"), autoComplete: "street-address", placeholder: "Calle y número" })),
      fld("Distrito", h("select", { value: f.z, onChange: on("z") }, DIST.map((d) => h("option", { key: d.id }, d.n)))),
      h("button", { className: "btn cta", type: "submit" }, q.b),
      h("small", { className: "ql-note" }, "Al enviar se abre WhatsApp con tus datos listos."))));
}
function QuickLeadV1() {
  const [k, setK] = useState("Negocios"), [f, setF] = useState({ n: "", c: "", d: "", z: DIST[0].n });
  const q = QL[k], on = (x) => (e) => setF({ ...f, [x]: e.target.value });
  const send = (e) => { e.preventDefault(); open(wa(`Hola, soy ${f.n}. Quiero Fibertel ${k}. Celular: ${f.c}. Dirección: ${f.d}, ${f.z}.`), "_blank", "noopener"); };
  return h("section", { className: "ql", id: "solicitar", style: { "--bg": `url(img/${q.img}.jpg)` } }, h("div", { className: "ql-in" },
    h("div", { className: "ql-tabs", role: "tablist", "aria-label": "Tipo de cliente" }, Object.keys(QL).map((t) => h("button", { key: t, type: "button", role: "tab", "aria-selected": k === t, onClick: () => setK(t) }, t))),
    h("span", { className: "ql-eb" }, q.eb), h("h2", null, q.t), h("p", null, q.s),
    h("form", { onSubmit: send },
      h("input", { required: true, value: f.n, onChange: on("n"), autoComplete: "name", placeholder: q.n, "aria-label": q.n }),
      h("input", { required: true, type: "tel", inputMode: "tel", value: f.c, onChange: on("c"), autoComplete: "tel", placeholder: "Número de celular", "aria-label": "Número de celular" }),
      h("input", { required: true, value: f.d, onChange: on("d"), autoComplete: "street-address", placeholder: "Dirección donde necesitas el servicio", "aria-label": "Dirección" }),
      h("select", { value: f.z, onChange: on("z"), "aria-label": "Distrito" }, DIST.map((d) => h("option", { key: d.id }, d.n))),
      h("button", { className: "btn cta", type: "submit" }, q.b))));
}

function App() {
  useFX();
  const r = useHash();
  return h(React.Fragment, null, h(Header), h("main", null, r.startsWith("#/servicios/internet-empresarial") ? h(Empresarial) : r.startsWith("#/nosotros/equipo") ? h(Equipo) : r.startsWith("#/nosotros") ? h(Nosotros) : h(React.Fragment, null, h(Hero), h(QuickLead), h(Coverage), h(Services), h(Ventajas), h(Respaldo2), h(Casos))), h(Footer),
    h("div", { className: "fab" },
      h("a", { className: "c", href: "tel:+51982581941" }, "☎ ", h("span", null, h("small", null, "Llámanos al"), "982 581 941")),
      h("a", { className: "w", href: wa("Hola, quiero información de ventas") }, "✆ ", h("span", null, h("small", null, "WhatsApp"), "Ventas"))));
}
ReactDOM.createRoot(document.getElementById("root")).render(h(App));
