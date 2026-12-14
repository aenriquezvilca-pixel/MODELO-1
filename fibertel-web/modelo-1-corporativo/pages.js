/* Vistas internas del Modelo 1 (rutas con #/...). Usa h, wa, useState y useEffect definidos en app.js.
   Planes, beneficios y preguntas de "Red", y los textos de Seguridad, Voz e Internet empresarial vienen de fibertel.com.pe.
   Las páginas con tbc:true tienen texto de ejemplo: CONFIRMAR con el cliente antes de publicar. */
const NAV = [
  ["Inicio", "#inicio"],
  ["Nosotros", null, [["Quiénes somos", "#/nosotros/quienes-somos"], ["Nuestro equipo", "#/nosotros/equipo"]]],
  ["Servicios", null, [["Internet empresarial", "#/servicios/internet-empresarial"], ["Red", "#/servicios/red"], ["Seguridad", "#/servicios/seguridad"], ["Voz y colaboración", "#/servicios/voz-colaboracion"], ["Centros de contacto y CX", "#/servicios/centros-contacto-cx"], ["Internet de las cosas", "#/servicios/internet-cosas"], ["Gestión de flotas", "#/servicios/gestion-flotas"], ["Internet satelital", "#/servicios/satelite"]]],
  ["Soluciones", null, [["Empresa", "#/soluciones/empresa"], ["Sector público", "#/soluciones/sector-publico"]]],
  ["Recursos", null, [["¿Por qué Fibertel?", "#/recursos/por-que-fibertel"], ["Blog de Fibertel", "#/recursos/blog"], ["Centro de conocimiento", "#/recursos/centro-conocimiento"], ["Soporte para empresas", "#/recursos/soporte"]]],
  ["Contacto", "#contacto"],
];
const PAGES = {
  "nosotros/quienes-somos": { eb: "Nosotros", t: "Quiénes somos", d: "Empresa de telecomunicaciones con oficina en Arequipa. Construimos redes de fibra óptica e infraestructura inalámbrica para hogares, empresas y entidades del Estado.", img: "empresa-fondo", tbc: true,
    items: [["Misión", "Llevar conectividad estable y soporte técnico cercano a cada cliente."], ["Cobertura", "Cayma, Cerro Colorado, J. L. Bustamante y Rivero y Yura."], ["Atención", "Oficina y WhatsApp para ventas y soporte."]] },
  "nosotros/equipo": { eb: "Nosotros", t: "Nuestro equipo", d: "Técnicos, ingenieros y asesores comerciales que acompañan cada instalación.", img: "servicio-3", tbc: true,
    items: [["Soporte técnico", "Atención de incidencias y mantenimiento en Arequipa."], ["Ingeniería de redes", "Diseño de enlaces, VPN y redes corporativas."], ["Ventas", "Asesoría para elegir el servicio adecuado."]] },
  "servicios/internet-empresarial": { eb: "Servicios", t: "Internet empresarial dedicado", d: "Fibra dedicada como enlace de acceso para cada sede. Velocidades simétricas de hasta 2 Gbps con IP fija, sin compartir con otros clientes.", img: "servicio-1", cta: "Cotizar internet empresarial",
    items: [["Ancho de banda exclusivo", "Enlace dedicado para tu operación."], ["IP fija", "Para servidores, cámaras y accesos remotos."], ["Velocidad simétrica", "Hasta 2 Gbps de subida y bajada."]] },
  "servicios/red": { eb: "Servicios", t: "Redes corporativas MPLS y SD-WAN", d: "Una red privada que conecta todas tus sedes, con QoS garantizado y gestión centralizada desde un panel unificado.", img: "servicio-2", cta: "Diseñar mi red corporativa",
    plans: [["VPN Site-to-Site", "Desde S/199/mes", "Túnel IPSec/SSL entre 2 sedes. Cifrado AES-256 e instalación gratuita."], ["MPLS Multi-sede", "Desde S/599/mes", "Red privada MPLS para 3 a 10 sedes. QoS para voz, video y datos."], ["SD-WAN Regional", "Desde S/1,299/mes", "SD-WAN para 10 a 30 sedes. Panel unificado y failover automático."], ["SD-WAN Nacional", "Plan a medida", "Más de 30 sedes en todo el Perú. NOC 24/7 y SLA premium."]],
    items: [["MPLS seguro", "Red privada aislada del internet público."], ["SD-WAN inteligente", "Elige el mejor enlace para cada aplicación en tiempo real."], ["QoS garantizado", "Prioridad para voz VoIP y videoconferencias."], ["Gestión centralizada", "Panel para monitorear todas tus sedes."]],
    faq: [["¿Cuál es la diferencia entre MPLS y SD-WAN?", "MPLS usa infraestructura dedicada del operador, con latencia muy baja y QoS garantizado. SD-WAN combina varios tipos de conexión y elige el mejor camino para cada aplicación."], ["¿Puedo mantener mi internet actual?", "Sí. VPN y SD-WAN se montan sobre el internet que ya tienes en cada sede, sin cortar el servicio."], ["¿Cuánto tarda la implementación?", "Una VPN entre 2 sedes toma de 5 a 7 días hábiles. Las redes MPLS y SD-WAN se planifican según el número de sedes."]] },
  "servicios/seguridad": { eb: "Servicios", t: "Firewall corporativo gestionado", d: "Firewall UTM de próxima generación administrado por nuestro equipo.", img: "servicio-3", cta: "Cotizar seguridad",
    items: [["Segmentación de red", "Reglas para separar áreas y equipos."], ["Control de aplicaciones", "Decide qué se puede usar en tu red."], ["VPN de acceso remoto", "Para trabajar desde fuera de la oficina."], ["Reportes mensuales", "Informe de amenazas detectadas."]] },
  "servicios/voz-colaboracion": { eb: "Servicios", t: "Voz IP y colaboración", d: "Centralita PBX en la nube integrada en tu red corporativa.", img: "contacto", cta: "Cotizar voz IP",
    items: [["Llamadas gratis entre sedes", "Comunicación interna sin costo."], ["Extensiones virtuales", "Un número por persona, donde esté."], ["Videollamadas HD", "Reuniones con tu equipo."], ["Grabación de llamadas", "Respaldo de tus conversaciones."]] },
  "servicios/centros-contacto-cx": { eb: "Servicios", t: "Centros de contacto y CX", d: "Soluciones para atender mejor a tus clientes por teléfono y mensajería.", img: "contacto", tbc: true, items: [["Atención al cliente", "Herramientas para tu equipo de soporte."], ["Integración con tu red", "Conectividad estable para tus agentes."]] },
  "servicios/internet-cosas": { eb: "Servicios", t: "Internet de las cosas", d: "Conecta sensores, equipos y dispositivos a tu operación.", img: "servicio-1", tbc: true, items: [["Monitoreo remoto", "Datos de tus equipos en un solo lugar."], ["Conectividad dedicada", "Enlaces pensados para dispositivos."]] },
  "servicios/gestion-flotas": { eb: "Servicios", t: "Gestión de flotas", d: "Soluciones para proteger y controlar tu operación en ruta.", img: "servicio-9", tbc: true, cta: "Cotizar gestión de flotas", items: [["Ubicación de unidades", "Seguimiento de tus vehículos en un mapa."], ["Control de operación", "Información para tomar decisiones."]] },
  "servicios/satelite": { eb: "Servicios", t: "Internet satelital", d: "Conectividad para zonas donde la fibra todavía no llega.", img: "servicio-5", tbc: true, cta: "Cotizar internet satelital", items: [["Cobertura remota", "Para campamentos, obras y zonas alejadas."], ["Instalación a medida", "Evaluamos tu ubicación."]] },
  "soluciones/empresa": { eb: "Soluciones", t: "Soluciones para empresas", d: "Internet, redes, seguridad y voz para empresas de todos los tamaños.", img: "slide-1", tbc: true, items: [["Internet dedicado", "Enlace estable para tu operación."], ["Redes entre sedes", "VPN, MPLS y SD-WAN."], ["Soporte técnico", "Técnicos en Arequipa."]] },
  "soluciones/sector-publico": { eb: "Soluciones", t: "Sector público", d: "Conectividad y soporte para entidades del Estado.", img: "caso-4", tbc: true, items: [["Enlaces entre sedes", "Comunicación constante entre oficinas."], ["Soporte local", "Atención técnica en Arequipa."]] },
  "recursos/por-que-fibertel": { eb: "Recursos", t: "¿Por qué Fibertel?", d: "Soporte técnico local, redes estables y atención directa por WhatsApp.", img: "slide-4", tbc: true, items: [["Soporte local", "Técnicos en Arequipa."], ["Cobertura en crecimiento", "Cayma, Cerro Colorado y alrededores."], ["Atención directa", "WhatsApp y teléfono."]] },
  "recursos/blog": { eb: "Recursos", t: "Blog de Fibertel", d: "Novedades, consejos y noticias de conectividad. Próximamente.", img: "caso-2", tbc: true },
  "recursos/centro-conocimiento": { eb: "Recursos", t: "Centro de conocimiento", d: "Respuestas a las preguntas más comunes.", img: "servicio-3", tbc: true,
    faq: [["¿Cómo sé si hay servicio en mi calle?", "Elige tu distrito en la sección de cobertura o escríbenos por WhatsApp."], ["¿Instalan en toda Arequipa?", "Hoy cubrimos Cayma, Cerro Colorado, J. L. Bustamante y Rivero y Yura."]] },
  "recursos/soporte": { eb: "Recursos", t: "Soporte para empresas", d: "Atención técnica para incidencias y mantenimiento.", img: "contacto", tbc: true, cta: "Pedir soporte", items: [["Incidencias", "Reporta una falla por WhatsApp."], ["Mantenimiento", "Revisiones programadas de tu enlace."]] },
};
function NavItems() {
  return NAV.map(([n, href, sub]) => sub
    ? h("div", { key: n, className: "dd" }, h("a", { href: "#", onClick: (e) => e.preventDefault() }, n + " ▾"), h("div", { className: "sub" }, sub.map(([t, u]) => h("a", { key: u, href: u }, t))))
    : h("a", { key: n, href }, n));
}
function Page({ p }) {
  const msg = p.cta || "Solicitar información";
  return h(React.Fragment, null,
    h("section", { className: "ph-hero", style: { "--bg": `url(img/${p.img}.jpg)` } }, h("div", { className: "wrap" },
      h("span", { className: "eb" }, p.eb), h("h1", null, p.t), h("p", { className: "d" }, p.d),
      h("div", { className: "row" }, h("a", { className: "btn cta", href: wa("Hola, quiero: " + msg + " (" + p.t + ")") }, msg), h("a", { className: "btn line", href: "#inicio" }, "← Volver al inicio")))),
    p.plans && h("section", { className: "pg" }, h("div", { className: "wrap" }, h("h2", null, "Elige la arquitectura ideal"),
      h("div", { className: "grid" }, p.plans.map(([t, pr, d]) => h("article", { className: "card pl", key: t }, h("h3", null, t), h("b", null, pr), h("p", null, d), h("a", { className: "btn", href: wa("Hola, quiero cotizar: " + t) }, "Solicitar diseño")))))),
    p.items && h("section", { className: "pg alt" }, h("div", { className: "wrap" }, h("h2", null, "Qué incluye"),
      h("div", { className: "grid" }, p.items.map(([t, d]) => h("article", { className: "card pl", key: t }, h("h3", null, t), h("p", null, d)))))),
    p.faq && h("section", { className: "pg" }, h("div", { className: "wrap" }, h("h2", null, "Preguntas frecuentes"),
      p.faq.map(([q, a]) => h("details", { className: "fq", key: q }, h("summary", null, q), h("p", null, a))))),
    h("section", { className: "pg band" }, h("div", { className: "wrap" }, h("h2", null, "¿Hablamos?"), h("p", null, "Cuéntanos qué necesitas y te respondemos por WhatsApp."),
      h("a", { className: "btn cta", href: wa("Hola, quiero información de " + p.t) }, "Escribir por WhatsApp"),
      p.tbc && h("small", null, "Contenido de ejemplo, por confirmar con Fibertel."))));
}
function Main() {
  const [r, setR] = useState(location.hash);
  useEffect(() => { const f = () => setR(location.hash); addEventListener("hashchange", f); return () => removeEventListener("hashchange", f); }, []);
  const page = r.startsWith("#/") ? PAGES[r.slice(2)] : null;
  useEffect(() => {
    if (page || r.startsWith("#/") || r.length < 2) { scrollTo(0, 0); return; }
    const t = setTimeout(() => { const el = document.getElementById(r.slice(1)); el && el.scrollIntoView(); }, 60);
    return () => clearTimeout(t);
  }, [r]);
  return h("main", null, page ? h(Page, { p: page }) : h(React.Fragment, null, h(Hero), h(Services), h(Coverage), h(About), h(Casos), h(Contact)));
}
