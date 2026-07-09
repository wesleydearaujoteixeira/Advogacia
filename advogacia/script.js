// ============================================================
// Carrossel de artigos
// ============================================================
const track = document.querySelector(".carousel__track");

if (track) {
  const step = () => track.querySelector(".post").offsetWidth + 32;

  document
    .querySelector(".carousel__btn--prev")
    .addEventListener("click", () =>
      track.scrollBy({ left: -step(), behavior: "smooth" })
    );

  document
    .querySelector(".carousel__btn--next")
    .addEventListener("click", () =>
      track.scrollBy({ left: step(), behavior: "smooth" })
    );
}

// ============================================================
// Menu mobile: fecha ao clicar em um link de navegação
// ============================================================
const menuToggle = document.getElementById("menu-toggle");

document.querySelectorAll(".nav__link").forEach((link) => {
  link.addEventListener("click", () => {
    menuToggle.checked = false;
  });
});
