/* Página "Quiénes somos" del Modelo 1 (ruta #/nosotros).
   Textos tomados de fibertel.com.pe/nosotros/quienes-somos. CONFIRMAR con el cliente antes de publicar:
   - Año de fundación (aquí 2005) y cifras (ingresos 2019, empleados, nodos, ubicaciones).
   Usa wa, useState, useEffect, useInView (app.js) y fxWords (fx.js) en tiempo de ejecución. */
const nh = React.createElement;

/* Lee la ruta (#...) y hace scroll al entrar o salir de la página */
function useHash() {
  const [r, setR] = useState(location.hash);
  useEffect(() => { const f = () => setR(location.hash); addEventListener("hashchange", f); return () => removeEventListener("hashchange", f); }, []);
  useEffect(() => {
    if (r.startsWith("#/")) { scrollTo(0, 0); return; }
    if (r.length > 1) { const t = setTimeout(() => { const el = document.getElementById(r.slice(1)); el && el.scrollIntoView(); }, 80); return () => clearTimeout(t); }
  }, [r]);
  return r;
}

/* Número que sube hasta su valor (admite decimales, prefijo y sufijo) */
function Num({ to, go, pre = "", suf = "", dec = 0 }) {
  const [v, setV] = useState(0);
  useEffect(() => {
    if (!go) return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return setV(to);
    let s, id; const f = (t) => { s = s || t; const k = Math.min((t - s) / 1600, 1); setV(to * (1 - Math.pow(1 - k, 3))); k < 1 && (id = requestAnimationFrame(f)); };
    id = requestAnimationFrame(f);
    return () => cancelAnimationFrame(id);
  }, [go]);
  return nh("b", null, pre + v.toFixed(dec) + suf);
}

const PILARES = [
  ["01", "Valor añadido", "Diseñamos cada solución con análisis de infraestructura, tráfico de red y necesidades reales del cliente para entregar resultados medibles desde el primer día."],
  ["02", "Innovación", "Invertimos en investigación y desarrollo para ofrecer tecnología de última generación: fibra óptica, enlaces dedicados y plataformas cloud que escalan con tu negocio."],
  ["03", "Sentido de negocio", "Operamos con transparencia y compromiso comercial sólido junto a socios, proveedores y clientes, construyendo relaciones de largo plazo basadas en confianza."],
];

function Nosotros() {
  const [ref, seen] = useInView();
  useEffect(() => { document.title = "Quiénes somos | Fibertel Networks"; return () => { document.title = "Fibertel Networks | Internet por fibra óptica en Arequipa"; }; }, []);
  const Photo2 = (src, alt, cls) => nh("figure", { className: "zoom " + cls }, nh("img", { src, alt, loading: "lazy", onError: (e) => (e.target.parentNode.style.display = "none") }));
  return nh(React.Fragment, null,
    /* Portada */
    nh("section", { className: "nh", style: { "--hc": "90,200,255" } },
      nh("div", { className: "nh-bg" }, nh("img", { src: "img/empresa-fondo.jpg", alt: "", onError: (e) => (e.target.style.display = "none") })),
      nh("div", { className: "wrap nh-t" },
        nh("span", { className: "eb" }, "Fibertel Arequipa"),
        nh("h1", null, ...fxWords("Conectando el futuro", 0, true), nh("span", { className: "hl" }, ...fxWords("del Perú.", 3, false))),
        nh("p", { className: "d" }, "Nuestra red y cartera de servicios mejoran la vida de familias, negocios y comunidades en todo el territorio peruano."),
        nh("div", { className: "row" }, nh("a", { className: "btn cta", href: "#servicios" }, "Ver planes →"), nh("a", { className: "btn line", href: "#contacto" }, "Contáctanos →")))),
    /* Sobre nosotros */
    nh("section", { className: "nb", ref }, nh("div", { className: "wrap" },
      nh("div", { className: "g2" },
        nh("div", null, nh("span", { className: "kick" }, "Sobre nosotros"),
          nh("h2", null, "Fibertel es una compañía de tecnología de comunicación innovadora en Perú"),
          nh("p", null, "Con más de 30 ubicaciones, Fibertel busca ser líder en ofrecer soluciones innovadoras de comunicaciones y tecnología que permiten conectar a los clientes más remotos que viven, trabajan, aprenden y juegan."),
          nh("p", null, "Fundada en el 2005, la empresa opera la red de fibra e inalámbrica más confiable del Perú y la principal red para conectar proyectos y eventos a internet, ofreciendo soluciones integradas a empresas de todo el país."),
          nh("p", null, "Con marcas como Mistilabs, Auditel y Educlook, el grupo de compañías ayuda a los consumidores a mantenerse comunicados y realizar operaciones."),
          nh("div", { className: "brands" }, ["Mistilabs", "Auditel", "Educlook"].map((b) => nh("span", { key: b }, b)))),
        Photo2("img/empresa.jpg", "Barrio de Arequipa con la antena de Fibertel", "nbf")),
      nh("p", { className: "kick k2" }, "Datos sobre nuestra empresa"),
      nh("div", { className: "ns" },
        nh("div", { className: "nstat" }, nh(Num, { to: 90.5, go: seen, pre: "$ ", suf: "M", dec: 1 }), nh("span", null, "Ingresos anuales en 2019")),
        nh("div", { className: "nstat" }, nh(Num, { to: 100, go: seen, pre: "+ " }), nh("span", null, "Empleados en ubicaciones locales")),
        nh("div", { className: "nstat" }, nh(Num, { to: 1, go: seen, pre: "+ ", suf: "K" }), nh("span", null, "Nodos de infraestructura"))))),
    /* Pilares */
    nh("section", { className: "np" }, nh("div", { className: "wrap" },
      nh("span", { className: "kick" }, "Lo que nos define"), nh("h2", null, "Nuestros pilares estratégicos"),
      nh("p", { className: "lead" }, "Cada servicio que entregamos está respaldado por principios sólidos que garantizan calidad, confianza y crecimiento."),
      nh("div", { className: "pil" }, PILARES.map(([n, t, d]) => nh("article", { className: "pc", key: n }, nh("i", { "aria-hidden": true }, n), nh("h3", null, t), nh("p", null, d)))))),
    /* Cobertura */
    nh("section", { className: "ncov" }, nh("div", { className: "wrap g2" },
      nh("div", null, nh("span", { className: "kick" }, "Cobertura"),
        nh("h2", null, "Conectamos miles de personas en zonas remotas del Perú"),
        nh("p", { className: "lead" }, "La tecnología de radio 5 GHz nos permite desplegar internet en áreas de alta densidad, zonas rurales, proyectos especiales y operaciones críticas donde la conectividad es esencial."),
        nh("p", { className: "lead" }, "Trabajamos con aliados tecnológicos para alcanzar hitos importantes tanto en laboratorio como en el mundo real: donde más importa.")),
      nh("div", { className: "radc" }, nh("svg", { className: "rad", viewBox: "0 0 400 400", role: "img", "aria-label": "Señal de radio 5 GHz llegando a varios puntos" },
        [[60, 120], [320, 90], [345, 265], [90, 305], [200, 358], [150, 40]].map(([x, y], i) => nh("g", { key: i }, nh("line", { className: "rl", x1: 200, y1: 200, x2: x, y2: y }), nh("circle", { className: "rd", cx: x, cy: y, r: 8, style: { animationDelay: i * 0.4 + "s" } }))),
        [0, 1, 2, 3].map((i) => nh("circle", { key: "w" + i, className: "rw", cx: 200, cy: 200, r: 150, style: { animationDelay: i * 0.9 + "s" } })),
        nh("circle", { cx: 200, cy: 200, r: 58, fill: "#071a2b", stroke: "#5fe0ee", strokeWidth: 3 }),
        nh("text", { className: "rt", x: 200, y: 210, textAnchor: "middle" }, "5 GHz"))))),
    /* Compromiso */
    nh("section", { className: "nco" }, nh("div", { className: "wrap" },
      nh("span", { className: "kick" }, "Compromiso"),
      nh("h2", null, "Nos comprometemos con un mundo más conectado."),
      nh("p", null, "Reducimos brechas digitales llevando conectividad a zonas donde otros no llegan. Apostamos por tecnología, educación y soluciones que mejoran la vida de las personas, incluyendo escuelas sin fondos y comunidades en emergencia."))),
    /* Misión y visión */
    nh("section", { className: "nmv" }, nh("div", { className: "wrap" },
      nh("span", { className: "kick" }, "Nuestro propósito"), nh("h2", null, "Misión y visión"),
      nh("div", { className: "mv" },
        nh("article", { className: "mvc" }, nh("span", { className: "ic", "aria-hidden": true }, "M"), nh("h3", null, "La misión de Fibertel"),
          nh("p", null, "Brindar el mejor acceso al mundo digital haciendo posible la inserción de nuestros clientes en la era digital a través de nuestra red de última generación."),
          nh("ul", null, ["Facilitar el acceso a internet en zonas emergentes.", "Mejorar la calidad de vida de nuestros clientes.", "Tecnología robusta y escalable en el tiempo."].map((x) => nh("li", { key: x }, x)))),
        nh("article", { className: "mvc" }, nh("span", { className: "ic", "aria-hidden": true }, "V"), nh("h3", null, "La visión de Fibertel"),
          nh("p", null, "Infundir a las nuevas generaciones el uso de la tecnología y el software para mejorar la vida de las personas y seres vivos del mundo."),
          nh("ul", null, ["Ser fuente de inspiración para crear tecnología.", "Mejorar el mundo con conectividad y software."].map((x) => nh("li", { key: x }, x))))))),
    /* Cierre */
    nh("section", { className: "ncta" }, nh("div", { className: "wrap" },
      nh("h2", null, "¿Quieres conocernos mejor?"), nh("p", null, "Escríbenos y te contamos cómo podemos conectar tu hogar, tu negocio o tu proyecto."),
      nh("div", { className: "row", style: { justifyContent: "center" } }, nh("a", { className: "btn cta", href: wa("Hola, quiero conocer más de Fibertel") }, "Escribir por WhatsApp"), nh("a", { className: "btn line", href: "#servicios" }, "Ver servicios")))));
}
