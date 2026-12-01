
/* =========================================
   ARANEA BELLA — INTERAÇÕES
   ========================================= */

document.addEventListener("DOMContentLoaded", () => {

  const scene = document.querySelector(".scene");

  // Entrada da composição
  requestAnimationFrame(() => {
    scene.classList.add("loaded");
  });

  // =========================================
  // PRIVACIDADE / LICENÇA
  // =========================================

  document.querySelectorAll("[data-open]").forEach(button => {
    button.addEventListener("click", () => {
      const id = button.dataset.open;
      const dialog = document.getElementById(id);

      if (dialog) dialog.showModal();
    });
  });

  document.querySelectorAll("[data-close]").forEach(button => {
    button.addEventListener("click", () => {
      button.closest("dialog")?.close();
    });
  });

  document.querySelectorAll("dialog").forEach(dialog => {
    dialog.addEventListener("click", event => {
      if (event.target === dialog) {
        dialog.close();
      }
    });
  });

  // =========================================
  // PROTEÇÃO VISUAL DE IMAGENS
  // =========================================

  document.querySelectorAll("img").forEach(image => {

    image.addEventListener("contextmenu", event => {
      event.preventDefault();
    });

    image.addEventListener("dragstart", event => {
      event.preventDefault();
    });

    image.draggable = false;

  });

});
