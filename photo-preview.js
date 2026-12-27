const portraits = [...document.querySelectorAll('.portraits a')];
const viewer = document.querySelector('.portrait-viewer');

// Without dialog support the portraits still link to the original files.
if (viewer?.showModal) {
  const image = viewer.querySelector('.viewer-image');
  const download = viewer.querySelector('a');
  let current = 0;

  function showPortrait(index) {
    current = (index + portraits.length) % portraits.length;
    const portrait = portraits[current];
    const photo = portrait.querySelector('img');
    image.replaceChildren(photo.cloneNode());
    download.download = `Leonardo Matteucci - ${photo.alt}.jpg`;
    download.href = portrait.href;
  }

  portraits.forEach((portrait, index) => {
    portrait.addEventListener('click', event => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      showPortrait(index);
      viewer.showModal();
    });
  });
  viewer.querySelectorAll('[data-step]').forEach(button => {
    button.addEventListener('click', () => showPortrait(current + Number(button.dataset.step)));
  });
  viewer.addEventListener('keydown', event => {
    if (event.key === 'ArrowLeft') showPortrait(current - 1);
    if (event.key === 'ArrowRight') showPortrait(current + 1);
  });
  viewer.querySelector('.viewer-close').addEventListener('click', () => viewer.close());
  viewer.addEventListener('click', event => {
    if (event.target === viewer || event.target === image) viewer.close();
  });
}
