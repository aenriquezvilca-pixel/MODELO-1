/* Página "Nuestro equipo" del Modelo 1 (ruta #/nosotros/equipo).
   Textos tomados de fibertel.com.pe/nosotros/equipo. CONFIRMAR con el cliente: año 2005, +100 colaboradores, +30 ubicaciones, soporte 24/7.
   Usa nh y Num (nosotros.js), fxWords (fx.js) y wa (app.js) en tiempo de ejecución. */
const AREAS = [
  ["01", "Ingeniería de Red", "Desplegamos y mantenemos nuestra infraestructura de fibra óptica y radio 5 GHz para garantizar conectividad estable en cada rincón del Perú.", "servicio-1"],
  ["02", "Soporte Técnico", "Nuestro equipo de soporte opera las 24 horas del día, los 7 días de la semana, para resolver incidencias y asegurar la satisfacción de cada cliente.", "servicio-3"],
  ["03", "Ventas & Atención", "Asesores especializados que acompañan a hogares, negocios y empresas en la elección del plan ideal, desde la primera consulta hasta la instalación.", "caso-3"],
];

function Equipo() {
  const [ref, seen] = useInView();
  useEffect(() => { document.title = "Nuestro equipo | Fibertel Networks"; return () => { document.title = "Fibertel Networks | Internet por fibra óptica en Arequipa"; }; }, []);
  return nh(React.Fragment, null,
    /* Portada */
    nh("section", { className: "nh eq", style: { "--hc": "90,200,255" } },
      nh("div", { className: "nh-bg" }, nh("img", { src: "img/caso-2.jpg", alt: "", onError: (e) => (e.target.style.display = "none") })),
      nh("div", { className: "wrap nh-t" },
        nh("span", { className: "eb" }, "Fibertel Arequipa · Perú"),
        nh("h1", null, ...fxWords("Las personas detrás de", 0, true), nh("span", { className: "hl" }, ...fxWords("la red.", 4, false))),
        nh("p", { className: "d" }, "Más de 100 profesionales comprometidos con llevar conectividad de calidad a cada hogar, negocio y empresa del Perú."),
        nh("div", { className: "row" }, nh("a", { className: "btn line", href: "#contacto" }, "Contáctanos")))),
    /* Un equipo unido */
    nh("section", { className: "nb", ref }, nh("div", { className: "wrap" },
      nh("div", { className: "g2" },
        nh("div", null, nh("span", { className: "kick" }, "Nuestro equipo"),
          nh("h2", null, "Un equipo unido por la pasión por conectar."),
          nh("p", null, "En Fibertel, cada persona que forma parte del equipo comparte una misma misión: llevar internet de calidad a quienes más lo necesitan. Desde ingenieros en campo hasta asesores de ventas, todos trabajamos con el mismo propósito."),
          nh("p", null, "Fundada en el 2005, nuestra empresa ha crecido gracias al talento de más de 100 colaboradores distribuidos en más de 30 ubicaciones a lo largo del Perú, operando 24/7 para mantener la red más confiable del país.")),
        nh("figure", { className: "zoom nbf" }, nh("img", { src: "img/contacto.jpg", alt: "Equipo de atención de Fibertel", loading: "lazy", onError: (e) => (e.target.parentNode.style.display = "none") }))),
      nh("p", { className: "kick k2" }, "En números"),
      nh("div", { className: "ns" },
        nh("div", { className: "nstat" }, nh(Num, { to: 100, go: seen, pre: "+" }), nh("span", null, "Colaboradores activos")),
        nh("div", { className: "nstat" }, nh(Num, { to: 30, go: seen, pre: "+" }), nh("span", null, "Ubicaciones en el Perú")),
        nh("div", { className: "nstat" }, nh("b", null, "24/7"), nh("span", null, "Soporte continuo"))))),
    /* Áreas */
    nh("section", { className: "nar" }, nh("div", { className: "wrap" },
      nh("span", { className: "kick" }, "Cómo trabajamos"), nh("h2", null, "Nuestras áreas"),
      nh("p", { className: "lead" }, "Cada área opera con autonomía y coordinación para entregar un servicio integral, ágil y de alta calidad."),
      nh("div", { className: "grid" }, AREAS.map(([n, t, d, img]) => nh("article", { className: "card", key: n },
        nh("figure", { className: "zoom cimg" }, nh("img", { src: "img/" + img + ".jpg", alt: t, loading: "lazy", onError: (e) => (e.target.parentNode.style.display = "none") })),
        nh("span", { className: "an" }, n), nh("h3", null, t), nh("p", null, d)))))),
    /* Cierre */
    nh("section", { className: "nco" }, nh("div", { className: "wrap" },
      nh("span", { className: "kick" }, "Fibertel Networks Arequipa"),
      nh("h2", null, "No solo tendemos cable. Construimos el futuro digital de Arequipa y del Perú."),
      nh("p", null, "Cada torre instalada, cada hogar conectado y cada empresa que crece gracias a nuestra red es prueba de que un equipo comprometido puede transformar una región entera."),
      nh("div", { className: "row", style: { justifyContent: "center", marginTop: 32 } }, nh("a", { className: "btn cta", href: wa("Hola, quiero conocer al equipo de Fibertel") }, "Escribir por WhatsApp"), nh("a", { className: "btn line", href: "#/nosotros" }, "Quiénes somos")))));
}
