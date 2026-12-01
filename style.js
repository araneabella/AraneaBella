
'use strict';

(() => {
  const stage = document.querySelector('.stage');
  if (!stage) return;

  // Entrada da composição
  requestAnimationFrame(() => {
    stage.classList.add('is-ready');
  });

  // Privacidade e licença
  document.querySelectorAll('[data-dialog]').forEach((trigger) => {
    trigger.addEventListener('click', () => {
      const dialog = document.getElementById(trigger.dataset.dialog);
      if (dialog && typeof dialog.showModal === 'function') {
        dialog.showModal();
      }
    });
  });

  document.querySelectorAll('.legal-dialog').forEach((dialog) => {
    const close = dialog.querySelector('.dialog-close');

    close?.addEventListener('click', () => dialog.close());

    dialog.addEventListener('click', (event) => {
      if (event.target === dialog) dialog.close();
    });

    dialog.addEventListener('keydown', (event) => {
      if (event.key === 'Escape') dialog.close();
    });
  });

  // Restrições de interação visual
  document.addEventListener('contextmenu', (event) => {
    if (event.target.closest('.stage')) {
      event.preventDefault();
    }
  });

  document.addEventListener('dragstart', (event) => {
    if (event.target instanceof HTMLImageElement) {
      event.preventDefault();
    }
  });

  document.querySelectorAll('.stage img').forEach((image) => {
    image.setAttribute('draggable', 'false');

    image.addEventListener('click', (event) => {
      event.preventDefault();
    });
  });

})();
