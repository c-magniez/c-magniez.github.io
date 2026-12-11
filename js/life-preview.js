document.querySelectorAll('.life-group').forEach(group => {
  const preview = group.querySelector('.life-preview img');
  const links = group.querySelectorAll('.life-links a');

  links.forEach(link => {
    const updatePreview = () => {
      // Update active link
      links.forEach(item => item.classList.remove('is-active'));
      link.classList.add('is-active');

      // Update preview image
      const newImage = link.dataset.preview;

      if (newImage && preview.src !== new URL(newImage, document.baseURI).href) {
        preview.style.opacity = '0';

        setTimeout(() => {
          preview.onload = () => {
            preview.style.opacity = '1';
          };

          preview.onerror = () => {
            preview.style.opacity = '1';
          };

          preview.src = newImage;
        }, 150);
      }
    };

    link.addEventListener('mouseenter', updatePreview);
    link.addEventListener('focus', updatePreview);
  });
});