// The first three events are also in the HTML for visitors without JavaScript.
(async () => {
  const preview = document.querySelector('.home-events .event-preview-grid');
  if (!preview) return;
  try {
    const response = await fetch('/events/');
    if (!response.ok) return;
    const doc = new DOMParser().parseFromString(await response.text(), 'text/html');
    const cards = [...doc.querySelectorAll('.event-list .event-card')].slice(0, 3);
    if (!cards.length) return;
    for (const card of cards) {
      const title = card.querySelector('h2');
      if (!title) continue;
      const heading = document.createElement('h3');
      heading.append(...title.childNodes);
      title.replaceWith(heading);
    }
    preview.replaceChildren(...cards);
  } catch {
    // Keep the static programme if the request fails.
  }
})();
