/* Accessible portfolio screenshot viewer and small interaction refinements. */
(() => {
  'use strict';
  const links = [...document.querySelectorAll('.shot-open')];
  if (links.length) {
  const dialog = document.createElement('dialog');
  dialog.className = 'portfolio-lightbox';
  dialog.setAttribute('aria-label', 'Application screenshot viewer');
  dialog.innerHTML = `
    <div class="lightbox-toolbar">
      <p class="lightbox-caption" aria-live="polite"></p>
      <button type="button" class="lightbox-close" aria-label="Close image viewer">Close <span aria-hidden="true">×</span></button>
    </div>
    <button type="button" class="lightbox-prev" aria-label="Previous screenshot">‹</button>
    <img class="lightbox-image" alt="">
    <button type="button" class="lightbox-next" aria-label="Next screenshot">›</button>`;
  document.body.append(dialog);

  const image = dialog.querySelector('.lightbox-image');
  const caption = dialog.querySelector('.lightbox-caption');
  const close = dialog.querySelector('.lightbox-close');
  const prev = dialog.querySelector('.lightbox-prev');
  const next = dialog.querySelector('.lightbox-next');
  let active = 0;
  let returnFocus = null;

  function show(index) {
    active = (index + links.length) % links.length;
    const source = links[active].querySelector('img');
    image.src = source.currentSrc || source.src;
    image.alt = source.alt || 'Application screenshot';
    caption.textContent = links[active].closest('figure')?.querySelector('figcaption')?.textContent || source.alt;
    prev.hidden = links.length < 2;
    next.hidden = links.length < 2;
  }
  function open(index, trigger) {
    returnFocus = trigger;
    show(index);
    if (!dialog.open) dialog.showModal();
    close.focus();
  }
  links.forEach((link, index) => {
    link.addEventListener('click', event => {
      if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      open(index, link);
    });
  });
  close.addEventListener('click', () => dialog.close());
  prev.addEventListener('click', () => show(active - 1));
  next.addEventListener('click', () => show(active + 1));
  dialog.addEventListener('click', event => { if (event.target === dialog) dialog.close(); });
  dialog.addEventListener('close', () => { image.removeAttribute('src'); returnFocus?.focus(); });
  dialog.addEventListener('keydown', event => {
    if (event.key === 'ArrowLeft' && links.length > 1) { event.preventDefault(); show(active - 1); }
    if (event.key === 'ArrowRight' && links.length > 1) { event.preventDefault(); show(active + 1); }
  });
  } // Screenshot viewer is only created on pages with screenshot links.

  document.querySelectorAll('[data-copy-email]').forEach(button => {
    button.addEventListener('click', async () => {
      const email = button.getAttribute('data-copy-email');
      const status = button.parentElement.querySelector('.copy-status') || button.nextElementSibling;
      try {
        if (!navigator.clipboard?.writeText) throw new Error('Clipboard unavailable');
        await navigator.clipboard.writeText(email);
        if (status) status.textContent = 'Email copied';
        button.textContent = 'Copied';
      } catch {
        if (status) status.textContent = `Select and copy: ${email}`;
      }
    });
  });
})();
