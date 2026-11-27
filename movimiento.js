// LE CODE ONE · movimiento (27-nov). Animaciones suaves para el tema oscuro:
// las tarjetas aparecen subiendo al entrar en pantalla, los números cuentan solos,
// las barras crecen y la línea de la ruta se dibuja. Respeta "reducir movimiento" del sistema.
(function () {
  if (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const SEL = '.card,.bienvenida,.avance,aside,article,.listo,.cli,.gb,.blq,.leer,.mom,.obj > div,.luz,.kpi,.paso,.pasos,.col,.foto,.fila:not(.h),.paso2,.g-plan > div,.g-con > div,.g-mod > div,.cierre,.dolor,.subir,.dia,.hora';
  const visto = new WeakSet();
  const io = 'IntersectionObserver' in window ? new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return; io.unobserve(e.target); mostrar(e.target);
  }), { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }) : null;

  function mostrar(el) {
    el.classList.add('mv-in');
    el.querySelectorAll('.kpi b,.g-perd .v,.avance .v b,.ruta .n').forEach(contar);
    el.querySelectorAll('.g-perd .b,.ruta .bar').forEach(b => b.classList.add('mv-crece'));
    el.querySelectorAll('svg polyline').forEach(dibujar);
  }
  function contar(n) {
    if (n.dataset.mvc) return; n.dataset.mvc = 1;
    const t = n.textContent, m = t.match(/[\d.,]+/); if (!m) return;
    const fin = parseFloat(m[0].replace(/\./g, '').replace(',', '.')); if (!isFinite(fin) || fin === 0) return;
    const conPuntos = /\d\.\d{3}/.test(m[0]), t0 = performance.now(), dur = 900;
    const paso = ahora => { const p = Math.min(1, (ahora - t0) / dur), v = Math.round(fin * (1 - Math.pow(1 - p, 3)));
      n.textContent = t.replace(m[0], conPuntos ? v.toLocaleString('es-CO') : String(v)); if (p < 1) requestAnimationFrame(paso); else n.textContent = t; };
    requestAnimationFrame(paso);
  }
  function dibujar(pl) {
    if (pl.dataset.mvd) return; pl.dataset.mvd = 1;
    let L = 0; try { L = pl.getTotalLength(); } catch (e) { return; }
    pl.style.strokeDasharray = L; pl.style.strokeDashoffset = L; pl.getBoundingClientRect();
    pl.style.transition = 'stroke-dashoffset 1.2s cubic-bezier(.2,.7,.2,1)'; pl.style.strokeDashoffset = 0;
  }
  function preparar(raiz) {
    (raiz.matches && raiz.matches(SEL) ? [raiz] : []).concat([...(raiz.querySelectorAll ? raiz.querySelectorAll(SEL) : [])]).forEach((el, i) => {
      if (visto.has(el)) return; visto.add(el);
      el.classList.add('mv'); el.style.setProperty('--mv-d', Math.min(i, 8) * 45 + 'ms');
      if (io) io.observe(el); else mostrar(el);
    });
  }
  new MutationObserver(ms => ms.forEach(m => m.addedNodes.forEach(n => { if (n.nodeType === 1) preparar(n); })))
    .observe(document.documentElement, { childList: true, subtree: true });
  document.addEventListener('DOMContentLoaded', () => preparar(document.body));
})();
