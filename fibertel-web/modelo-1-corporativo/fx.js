/* Efectos extra del Modelo 1: titular palabra por palabra, cinta en movimiento, aparición al hacer scroll e inclinación 3D */
const fxh = React.createElement;

/* Divide un texto en palabras que entran una por una (solo se animan en la diapositiva activa) */
function fxWords(text, start, trail) {
  const w = text.trim().split(/\s+/), out = [];
  w.forEach((x, i) => { out.push(fxh("span", { key: start + "-" + i, className: "wd", style: { "--i": start + i } }, x)); if (trail || i < w.length - 1) out.push(" "); });
  return out;
}

/* Cinta con los servicios que se desplaza sola. Se pausa al pasar el mouse */
function Marquee() {
  const items = ["Fibra óptica", "Internet dedicado", "Enlaces de datos", "Internet para eventos", "Soporte técnico local", "Gestión de flotas", "Seguridad"];
  const all = items.concat(items);
  return fxh("div", { className: "mq", "aria-hidden": true }, fxh("div", null, all.concat(all).map((t, i) => fxh("span", { key: i }, t))));
}

/* Tarjetas de cristal que flotan sobre el carrusel */
function HeroChips() {
  return fxh("div", { className: "fl", "aria-hidden": true },
    fxh("div", null, fxh(Count, { to: 89, go: true, suffix: "%" }), fxh("span", null, "de cobertura en Cayma")),
    fxh("div", null, fxh("b", null, "Lun–Sáb"), fxh("span", null, "soporte local en Arequipa")));
}

function useFX() {
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const sel = ".kick,section h2,.lead,.stat,.case,.dc,.scene,.dat li,.sup,.contact form,.ctl";
    const io = new IntersectionObserver((es) => es.forEach((en) => {
      if (!en.isIntersecting) return;
      const el = en.target; el.classList.add("in"); io.unobserve(el);
      setTimeout(() => { el.classList.remove("rv", "in"); el.style.removeProperty("--d"); }, 1400);
    }), { threshold: 0.12, rootMargin: "0px 0px -6% 0px" });
    const scan = () => document.querySelectorAll(sel).forEach((el) => {
      if (el.dataset.rv || el.closest(".hero")) return;
      el.dataset.rv = 1; el.classList.add("rv");
      el.style.setProperty("--d", ([...el.parentNode.children].indexOf(el) % 5) * 90 + "ms"); io.observe(el);
    });
    scan();
    const mo = new MutationObserver(scan); mo.observe(document.getElementById("root"), { childList: true, subtree: true });
    let last = null;
    const off = () => { last && last.classList.remove("tilt"); last = null; };
    const mv = (e) => {
      const t = e.target.closest && e.target.closest(".case,.stat,.card");
      if (last && last !== t) off();
      if (!t) return;
      const r = t.getBoundingClientRect(), px = (e.clientX - r.left) / r.width - 0.5, py = (e.clientY - r.top) / r.height - 0.5;
      t.style.setProperty("--rx", (-py * 7).toFixed(2) + "deg"); t.style.setProperty("--ry", (px * 9).toFixed(2) + "deg"); t.classList.add("tilt"); last = t;
    };
    document.addEventListener("mousemove", mv, { passive: true }); document.addEventListener("mouseleave", off);
    return () => { io.disconnect(); mo.disconnect(); document.removeEventListener("mousemove", mv); document.removeEventListener("mouseleave", off); };
  }, []);
}
