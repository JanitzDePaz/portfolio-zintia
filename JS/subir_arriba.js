document.addEventListener("DOMContentLoaded", () => {
  const btnSubir = document.querySelector(".btn-subir-arriba");
  if (!btnSubir) return;

  const umbralScroll = 300;
  let ticking = false;

  const actualizarVisibilidad = () => {
    const mostrar = window.scrollY > umbralScroll;
    btnSubir.classList.toggle("visible", mostrar);
    ticking = false;
  };

  window.addEventListener(
    "scroll",
    () => {
      if (!ticking) {
        window.requestAnimationFrame(actualizarVisibilidad);
        ticking = true;
      }
    },
    { passive: true }
  );

  btnSubir.addEventListener("click", () => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({
      top: 0,
      behavior: reduceMotion ? "auto" : "smooth",
    });
  });

  actualizarVisibilidad();
});