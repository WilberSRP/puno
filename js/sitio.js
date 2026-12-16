const NUMERO = "51987654321";
const SALUDO = "Hola, quiero información sobre Puno y el Lago Titicaca";

document.querySelectorAll("[data-whatsapp]").forEach((enlace) => {
  const texto = enlace.dataset.whatsapp || SALUDO;
  enlace.href = "https://wa.me/" + NUMERO + "?text=" + encodeURIComponent(texto);
});

const boton = document.querySelector(".menu-btn");
const nav = document.querySelector("nav");
if (boton && nav) {
  boton.addEventListener("click", () => {
    const abierto = nav.classList.toggle("abierto");
    boton.setAttribute("aria-expanded", abierto ? "true" : "false");
  });
}

const anio = document.querySelector("[data-anio]");
if (anio) anio.textContent = String(new Date().getFullYear());

const formulario = document.querySelector("#contacto");
if (formulario) {
  formulario.addEventListener("submit", (evento) => {
    evento.preventDefault();
    const datos = new FormData(formulario);
    const mensaje =
      "Hola, soy " + datos.get("nombre") +
      ". Quiero información sobre: " + datos.get("tema") +
      ". " + datos.get("mensaje");
    window.open(
      "https://wa.me/" + NUMERO + "?text=" + encodeURIComponent(mensaje),
      "_blank",
      "noopener"
    );
  });
}
