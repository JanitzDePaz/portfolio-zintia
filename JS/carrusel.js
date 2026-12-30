document.addEventListener("DOMContentLoaded", () => {
  const botonesCarrusel = document.querySelectorAll(".btn-carrusel");

  botonesCarrusel.forEach((boton) => {
    boton.addEventListener("click", () => {
      const direccion = parseInt(boton.getAttribute("data-direccion"), 10);
      const contenedorCarrusel = boton.closest(".carrusel-botones");
      const track = contenedorCarrusel?.querySelector(".carrusel-track");
      const imagenes = track?.querySelectorAll("img");

      if (!track || !imagenes || imagenes.length === 0) return;

      const gap = parseFloat(getComputedStyle(track).gap) || 15;
      const paso = imagenes[0].clientWidth + gap;
      const indiceActual = Math.round(track.scrollLeft / paso);
      const ultimoIndice = imagenes.length - 1;

      let siguienteIndice = indiceActual + direccion;

      if (siguienteIndice > ultimoIndice) {
        siguienteIndice = 0;
      } else if (siguienteIndice < 0) {
        siguienteIndice = ultimoIndice;
      }

      track.scrollTo({
        left: siguienteIndice * paso,
        behavior: "smooth"
      });
    });
  });
});