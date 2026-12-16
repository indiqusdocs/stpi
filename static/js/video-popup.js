
document.addEventListener('click', function (event) {
  const link = event.target.closest('a[href]');

  if (!link || !/\.mp4(?:$|[?#])/i.test(link.href)) {
    return;
  }

  event.preventDefault();

  // Remove any existing popup
  document.getElementById('video-popup')?.remove();

  // Create popup
  const dialog = document.createElement('dialog');
  dialog.id = 'video-popup';

  // Create close button
  const closeButton = document.createElement('button');
  closeButton.textContent = '✕ Close';
  closeButton.className = 'video-close';

  // Create video player
  const video = document.createElement('video');
  video.controls = true;
  video.preload = 'metadata';
  video.style.width = '100%';

  const source = document.createElement('source');
  source.src = link.href;
  source.type = 'video/mp4';

  video.appendChild(source);
  dialog.appendChild(closeButton);
  dialog.appendChild(video);

  document.body.appendChild(dialog);

  // Close popup
  function closePopup() {
    video.pause();
    video.removeAttribute('src');
    source.removeAttribute('src');
    video.load();
    dialog.close();
    dialog.remove();
  }

  closeButton.addEventListener('click', closePopup);

  // Close when clicking outside
  dialog.addEventListener('click', function (event) {
    if (event.target === dialog) {
      closePopup();
    }
  });

  // Close when pressing Escape
  dialog.addEventListener('cancel', function () {
    video.pause();
    dialog.remove();
  });

  dialog.showModal();
});
