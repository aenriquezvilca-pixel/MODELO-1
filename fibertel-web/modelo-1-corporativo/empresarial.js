/* Página "Internet empresarial" del Modelo 1 (ruta #/servicios/internet-empresarial).
   Textos, planes y precios tomados de fibertel.com.pe/empresas/servicios/internet-empresarial. CONFIRMAR con el cliente antes de publicar:
   - La web dice "hasta 2000 Gbps" en la portada, pero el plan 1000 dice "hasta 2 Gbps". Aquí se usa 2 Gbps.
   - "Más de 500 empresas en Arequipa", 99.9% de disponibilidad, atención en 15 minutos, precios (incluyen IGV).
   - Horario de ventas: la web dice Lun a Vie 8:00 a 18:00; la página principal del Modelo 1 dice 7:00 a 16:30.
   - Las RESPUESTAS de las preguntas frecuentes son BORRADOR: la web solo trae las preguntas. Se redactaron con los datos de los planes y beneficios.
   Usa nh (nosotros.js), fxWords (fx.js), wa y useInView (app.js) en tiempo de ejecución. */
const NAVDD = {
  "/nosotros": [["Quiénes somos", "#/nosotros"], ["Nuestro equipo", "#/nosotros/equipo"]],
  servicios: [["Todos los servicios", "#servicios"], ["Internet empresarial", "#/servicios/internet-empresarial"]],
};

const PLANES = [
  ["Empresarial 100", 129, "100 Mbps simétricos. IP fija, instalación gratuita y soporte prioritario.", "Ideal para pequeñas empresas de hasta 15 usuarios. Soporta sistemas en la nube, facturación electrónica SUNAT, videoconferencias y cámaras IP sin interrupciones.", "Ver plan"],
  ["Empresarial 300", 249, "300 Mbps simétricos. IP fija, VPN corporativa y SLA de 4 horas.", "Para empresas de 15 a 50 usuarios. Soporta ERP, CRM, plataformas cloud, videoconferencias HD simultáneas y conexión VPN entre sedes con estabilidad garantizada.", "Ver plan"],
  ["Empresarial 600", 449, "600 Mbps simétricos. Múltiples IPs, SLA 2h y gestión de red incluida.", "Para medianas empresas de 50 a 150 usuarios. Enlace dedicado con QoS garantizado, múltiples IPs públicas para servidores, firewall gestionado y monitoreo proactivo 24/7.", "Ver plan"],
  ["Empresarial 1000", null, "Hasta 2 Gbps simétricos. Enlace dedicado, SLA premium 1h y NOC 24/7.", "Para grandes empresas y corporaciones. Fibra dedicada punto a punto, múltiples IPs públicas, data center hosting, respaldo satelital y soporte técnico con resolución garantizada en 1 hora.", "Hablar con un asesor"],
];
const BENEF = [
  ["Velocidad simétrica", "Subida y bajada a la misma velocidad contratada, garantizada por contrato.", "No hay throttling ni reducción de velocidad en horas pico. Ideal para subir archivos pesados, hacer backups y videoconferencias simultáneas."],
  ["IP fija incluida", "IP pública fija incluida en todos los planes empresariales.", "Sin costo adicional. Imprescindible para acceso remoto a servidores, cámaras de seguridad, VPN site-to-site y sistemas de monitoreo a distancia."],
  ["SLA garantizado", "99.9% de disponibilidad garantizado por contrato.", "Con penalidades a tu favor si no se cumple. SLA de atención técnica desde 15 minutos (remoto) hasta 2 horas (presencial) según el plan contratado."],
  ["Soporte prioritario", "Atención directa y soporte técnico especializado.", "Técnico asignado exclusivamente a tu empresa. Línea directa sin cola de espera, diagnóstico remoto inmediato y visita técnica presencial en Arequipa en menos de 2 horas. Sin bots, sin esperas."],
];
const MAS = [
  ["VPN Corporativa entre sedes", "Interconecta todas tus sucursales en una red privada segura con cifrado AES-256. Acceso a recursos compartidos, servidores y sistemas ERP desde cualquier sede como si estuvieras en la oficina central."],
  ["Seguridad perimetral gestionada", "Firewall UTM, antivirus de red, filtrado web y protección DDoS administrados por nuestro equipo. Reportes mensuales de ciberamenazas bloqueadas y alertas en tiempo real ante incidentes."],
  ["Enlace de respaldo satelital", "Failover automático satelital para garantizar cero tiempo de inactividad. Si el enlace principal falla, tu empresa sigue operando al instante. Ideal para sectores críticos como retail, banca y salud."],
];
/* BORRADOR: respuestas redactadas con datos de esta misma página. Confirmar con Fibertel. */
const FAQS = [
  ["¿Cuál es la diferencia entre un plan residencial y uno empresarial?", "El plan empresarial está pensado para operar un negocio: incluye velocidad simétrica garantizada por contrato, IP fija sin costo adicional, 99.9% de disponibilidad (SLA) y soporte técnico prioritario con técnico asignado."],
  ["¿Qué velocidad de internet necesita mi empresa?", "Como guía: Empresarial 100 para hasta 15 usuarios, Empresarial 300 para 15 a 50 usuarios y Empresarial 600 para 50 a 150 usuarios. Para grandes empresas y corporaciones armamos un plan a medida de hasta 2 Gbps. Si dudas, un asesor te ayuda a elegir."],
  ["¿Qué incluye exactamente el SLA de internet empresarial?", "Incluye 99.9% de disponibilidad garantizada en el contrato, con penalidades a tu favor si no se cumple, y atención técnica desde 15 minutos (remoto) hasta 2 horas (presencial), según el plan contratado."],
  ["¿La velocidad contratada está garantizada o puede variar?", "Está garantizada por contrato y es simétrica: subida y bajada a la misma velocidad. No hay throttling ni reducción de velocidad en horas pico."],
  ["¿Puedo tener varias IPs públicas fijas para mis servidores?", "Todos los planes incluyen una IP pública fija. Los planes Empresarial 600 y Empresarial 1000 incluyen múltiples IPs públicas."],
  ["¿Tienen cobertura en todos los distritos de Arequipa?", "Estamos ampliando la red distrito por distrito. Revisa la sección de cobertura o escríbenos tu dirección y te confirmamos la disponibilidad en menos de 24 horas."],
  ["¿Qué pasa si me quedo sin internet durante el horario laboral?", "Reporta el corte a soporte prioritario: línea directa sin cola de espera, diagnóstico remoto inmediato y visita técnica presencial en Arequipa en menos de 2 horas. Con el enlace de respaldo satelital, tu empresa sigue operando al instante."],
  ["¿Puedo ampliar la velocidad de mi plan sin cambiar el contrato?", "Escríbenos a ventas empresariales y evaluamos la mejor forma de ampliar tu plan."],
];

/* Texto que sube hasta su valor (para los precios) */
function Cnt({ to, go }) {
  const [v, setV] = useState(0);
  useEffect(() => {
    if (!go) return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return setV(to);
    let s, id; const f = (t) => { s = s || t; const k = Math.min((t - s) / 1300, 1); setV(Math.round(to * (1 - Math.pow(1 - k, 3)))); k < 1 && (id = requestAnimationFrame(f)); };
    id = requestAnimationFrame(f);
    return () => cancelAnimationFrame(id);
  }, [go]);
  return String(v);
}
const svg = (...p) => nh("svg", { viewBox: "0 0 24 24", width: 30, height: 30, fill: "none", stroke: "currentColor", strokeWidth: 1.8, strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": true }, ...p);
const ICONOS = [
  () => svg(nh("path", { d: "M3 12h4l3-8 4 16 3-8h4" })),
  () => svg(nh("circle", { cx: 12, cy: 12, r: 9 }), nh("path", { d: "M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18" })),
  () => svg(nh("path", { d: "M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z" }), nh("path", { d: "M8.5 12l2.5 2.5 5-5" })),
  () => svg(nh("circle", { cx: 9, cy: 8, r: 3 }), nh("path", { d: "M3 20c0-3.5 2.7-6 6-6s6 2.5 6 6M16 5a3 3 0 010 6M18 14c2 .7 3 2.5 3 6" })),
];

function Beneficio({ i, t, s, x }) {
  const [open, setOpen] = useState(false);
  return nh("article", { className: "bn" + (open ? " open" : ""), tabIndex: 0, role: "button", "aria-expanded": open, onClick: () => setOpen(!open), onKeyDown: (e) => (e.key === "Enter" || e.key === " ") && (e.preventDefault(), setOpen(!open)) },
    nh("span", { className: "ico" }, ICONOS[i]()), nh("h3", null, t), nh("p", null, s), nh("p", { className: "lg" }, x), nh("span", { className: "more" }, open ? "Ver menos −" : "Ver más +"));
}

function Empresarial() {
  const [ref, seen] = useInView();
  useEffect(() => { document.title = "Internet empresarial dedicado | Fibertel Networks"; return () => { document.title = "Fibertel Networks | Internet por fibra óptica en Arequipa"; }; }, []);
  const to = (id) => (e) => { e.preventDefault(); const el = document.getElementById(id); el && el.scrollIntoView({ behavior: "smooth" }); };
  return nh(React.Fragment, null,
    /* Portada */
    nh("section", { className: "nh ie", style: { "--hc": "90,200,255" } },
      nh("div", { className: "nh-bg" }, nh("img", { src: "img/slide-1.jpg", alt: "", onError: (e) => (e.target.style.display = "none") })),
      nh("div", { className: "wrap nh-t" },
        nh("span", { className: "eb" }, "Internet para empresas"),
        nh("h1", null, ...fxWords("Fibra dedicada para empresas que", 0, true), nh("span", { className: "hl" }, ...fxWords("no pueden parar", 5, false))),
        nh("p", { className: "d" }, "Internet dedicado con velocidad simétrica de hasta ", nh("b", null, "2 Gbps"), ", IP fija incluida y soporte técnico en ", nh("b", { className: "hb" }, "menos de 15 minutos"), ". ", nh("b", null, "99.9% de disponibilidad"), " garantizada por contrato. Más de 500 empresas en Arequipa ya confían en Fibertel."),
        nh("p", { className: "pr" }, "Planes desde ", nh("strong", null, "S/129"), "/mes ", nh("span", null, "inc. IGV · velocidad simétrica garantizada")),
        nh("div", { className: "row" }, nh("a", { className: "btn cta", href: "#planes", onClick: to("ie-planes") }, "⚡ Ver planes y precios"), nh("a", { className: "btn line", href: wa("Hola, quiero solicitar una asesoría de internet empresarial") }, "Solicitar asesoría")))),
    /* Planes */
    nh("section", { className: "npl", id: "ie-planes", ref }, nh("div", { className: "wrap" },
      nh("div", { className: "ctr" }, nh("span", { className: "kick" }, "Nuestros planes"), nh("h2", null, "Elige el plan ideal para tu empresa"),
        nh("p", { className: "lead" }, "Fibra óptica 100% FTTH con velocidad simétrica garantizada, IP fija incluida y soporte técnico con SLA certificado.")),
      nh("div", { className: "plans" }, PLANES.map(([n, pr, spec, d, btn], i) => nh("article", { className: "pln" + (i === 2 ? " ft" : ""), key: n },
        nh("h3", null, n),
        nh("div", { className: "pbox" }, nh("strong", null, pr ? ["Desde S/", nh(Cnt, { key: "c", to: pr, go: seen }), "/mes"] : "Plan a medida"), nh("small", null, spec)),
        nh("p", null, d),
        nh("a", { className: "btn", href: wa("Hola, quiero cotizar el plan " + n) }, btn)))),
      nh("p", { className: "fine" }, "Precios incluyen IGV. Instalación gratuita en el plan Empresarial 100."))),
    /* Beneficios */
    nh("section", { className: "nbn" }, nh("div", { className: "wrap" },
      nh("div", { className: "ctr" }, nh("span", { className: "kick" }, "Beneficios"), nh("h2", null, "¿Por qué elegir Fibertel Empresarial?"), nh("p", { className: "lead" }, "Pasa el mouse o toca cada tarjeta para ver el detalle.")),
      nh("div", { className: "bns" }, BENEF.map(([t, s, x], i) => nh(Beneficio, { key: t, i, t, s, x }))))),
    /* Más servicios */
    nh("section", { className: "nms" }, nh("div", { className: "wrap" },
      nh("span", { className: "kick" }, "Más servicios"), nh("h2", null, "Potencia tu conectividad empresarial"),
      nh("p", { className: "lead" }, "Complementa tu internet con servicios que protegen, optimizan y amplían tu infraestructura de red."),
      nh("div", { className: "mss" }, MAS.map(([t, d]) => nh("article", { className: "msv", key: t }, nh("h3", null, t), nh("p", null, d), nh("a", { href: wa("Hola, quiero información de: " + t) }, "Ver solución →")))))),
    /* Preguntas */
    nh("section", { className: "nfq" }, nh("div", { className: "wrap fqw" },
      nh("span", { className: "kick" }, "Soporte"), nh("h2", null, "Preguntas frecuentes"),
      FAQS.map(([q, a]) => nh("details", { className: "fq", key: q }, nh("summary", null, q), nh("p", null, a))))),
    /* Contacto */
    nh("section", { className: "ncn" }, nh("div", { className: "wrap" },
      nh("span", { className: "kick" }, "Contáctanos"), nh("h2", null, "Conectemos"),
      nh("p", { className: "lead" }, "Elige el canal que prefieras. Nuestro equipo comercial y técnico está listo para atenderte."),
      nh("div", { className: "chs" },
        nh("a", { className: "chn", href: "#cobertura" }, nh("i", { className: "ci" }, "◎"), nh("h3", null, "¿Listo para contratar?"), nh("b", null, "Verificar cobertura →"), nh("span", null, "Ingresa tu dirección y te confirmamos disponibilidad en menos de 24 horas.")),
        nh("a", { className: "chn", href: "tel:+51982581941" }, nh("i", { className: "ci" }, "☎"), nh("h3", null, "Llama a ventas empresariales"), nh("b", null, "982-581-941"), nh("span", null, "Lun – Vie: 8:00 a 18:00. Atención directa sin menú automatizado.")),
        nh("a", { className: "chn", href: wa("Hola, quiero información de internet empresarial") }, nh("i", { className: "ci" }, "✆"), nh("h3", null, "Escríbenos por WhatsApp"), nh("b", null, "Iniciar chat →"), nh("span", null, "Respuesta en menos de 5 minutos. Envía tu dirección y recibe diagnóstico de cobertura.")),
        nh("a", { className: "chn", href: wa("Hola, quiero agendar una reunión con un ejecutivo de cuentas") }, nh("i", { className: "ci" }, "◷"), nh("h3", null, "Solicita una asesoría"), nh("b", null, "Agendar reunión →"), nh("span", null, "Un ejecutivo de cuentas diseña la solución ideal para tu empresa."))))));
}
