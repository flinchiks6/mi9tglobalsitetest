/* Lightweight on-demand gallery viewer.
   Thumbnails should use loading="lazy", decoding="async", fixed dimensions,
   and data-full for the original image. Full images are fetched only on click. */
(() => {
  const dialog = document.createElement('dialog');
  dialog.className = 'gallery-dialog';
  dialog.innerHTML = '<button class="gallery-close" type="button" aria-label="Close image">×</button><img alt=""><p class="gallery-caption"></p>';
  document.body.appendChild(dialog);
  const image = dialog.querySelector('img');
  const caption = dialog.querySelector('.gallery-caption');
  const close = () => { dialog.close(); image.removeAttribute('src'); };
  dialog.querySelector('.gallery-close').addEventListener('click', close);
  dialog.addEventListener('click', event => { if (event.target === dialog) close(); });
  document.addEventListener('keydown', event => { if (event.key === 'Escape' && dialog.open) close(); });
  document.addEventListener('click', event => {
    const thumb = event.target.closest('.gallery-image');
    if (!thumb) return;
    const full = thumb.dataset.full;
    if (!full) return;
    image.alt = thumb.alt || '';
    caption.textContent = thumb.dataset.caption || thumb.alt || '';
    image.src = full;
    if (typeof dialog.showModal === 'function') dialog.showModal();
  });
})();