/*
  PARA AGREGAR TUS RECUERDOS:
  1. Copia las fotos dentro de la carpeta "fotos".
  2. Copia los videos dentro de la carpeta "videos".
  3. Agrega cada archivo en la lista de abajo respetando el nombre y la extensión.
  Ejemplo de foto:
  { tipo: "foto", archivo: "fotos/primer-encuentro.jpg", texto: "Nuestro primer encuentro" }
  Ejemplo de video:
  { tipo: "video", archivo: "videos/nuestro-viaje.mp4", texto: "Un viaje para recordar" }
*/
const recuerdos = [
  // Reemplaza estos ejemplos por los nombres de tus archivos:
  // { tipo: "foto", archivo: "fotos/foto-01.jpg", texto: "Cuando todo comenzó" },
  // { tipo: "foto", archivo: "fotos/foto-02.jpg", texto: "Nuestro primer paseo" },
  // { tipo: "video", archivo: "videos/video-01.mp4", texto: "Un recuerdo especial" },
];

const gallery = document.getElementById("gallery");
const emptyState = document.getElementById("empty-state");
const tabs = document.querySelectorAll(".tab");
const lightbox = document.getElementById("lightbox");
const lightboxContent = document.getElementById("lightbox-content");
const lightboxCaption = document.getElementById("lightbox-caption");
let filtro = "fotos";
let visibles = [];

function renderGallery() {
  visibles = recuerdos.map((item, index) => ({ ...item, originalIndex: index }))
    .filter(item => filtro === "todos" || (filtro === "fotos" ? item.tipo === "foto" : item.tipo === "video"));
  gallery.innerHTML = "";
  emptyState.style.display = visibles.length ? "none" : "block";

  visibles.forEach((item, index) => {
    const button = document.createElement("button");
    button.className = "gallery-item";
    button.type = "button";
    button.setAttribute("aria-label", item.texto || "Abrir recuerdo");

    if (item.tipo === "video") {
      const poster = item.portada || "fotos/portada.jpg";
      button.innerHTML = `<img src="${poster}" alt=""><span class="play">▶</span><div class="caption"></div>`;
    } else {
      button.innerHTML = `<img loading="lazy" src="${item.archivo}" alt=""><div class="caption"></div>`;
    }
    button.querySelector(".caption").textContent = item.texto || "Un recuerdo especial";
    button.addEventListener("click", () => openLightbox(index));
    gallery.appendChild(button);
  });
}

function openLightbox(index) {
  const item = visibles[index];
  lightboxContent.innerHTML = "";
  let media;
  if (item.tipo === "video") {
    media = document.createElement("video");
    media.src = item.archivo;
    media.controls = true;
    media.autoplay = true;
    media.playsInline = true;
  } else {
    media = document.createElement("img");
    media.src = item.archivo;
    media.alt = item.texto || "Fotografía";
  }
  lightboxContent.appendChild(media);
  lightboxCaption.textContent = item.texto || "";
  lightbox.classList.add("open");
  lightbox.setAttribute("aria-hidden", "false");
}
function closeLightbox() {
  const video = lightboxContent.querySelector("video");
  if (video) video.pause();
  lightbox.classList.remove("open");
  lightbox.setAttribute("aria-hidden", "true");
  lightboxContent.innerHTML = "";
}
tabs.forEach(tab => tab.addEventListener("click", () => {
  tabs.forEach(t => t.classList.remove("active"));
  tab.classList.add("active");
  filtro = tab.dataset.filter;
  renderGallery();
}));
document.querySelector(".close-lightbox").addEventListener("click", closeLightbox);
lightbox.addEventListener("click", e => { if (e.target === lightbox) closeLightbox(); });
document.querySelector(".lightbox-prev").addEventListener("click", () => {
  const current = visibles.findIndex(item => lightboxCaption.textContent === (item.texto || ""));
  openLightbox((current - 1 + visibles.length) % visibles.length);
});
document.querySelector(".lightbox-next").addEventListener("click", () => {
  const current = visibles.findIndex(item => lightboxCaption.textContent === (item.texto || ""));
  openLightbox((current + 1) % visibles.length);
});
document.addEventListener("keydown", e => { if (e.key === "Escape") closeLightbox(); });
renderGallery();
