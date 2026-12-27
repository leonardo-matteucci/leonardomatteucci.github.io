const form = document.getElementById('contact-form');
const statusLine = document.getElementById('form-status');
const send = form.querySelector('button[type="submit"]');

form.addEventListener('submit', async event => {
  event.preventDefault();
  if (send.disabled) return;
  send.disabled = true;
  statusLine.textContent = 'Sending…';
  try {
    const response = await fetch(form.action, {
      method: form.method,
      body: new FormData(form),
      headers: { Accept: 'application/json' }
    });
    if (response.ok) {
      form.reset();
      statusLine.textContent = 'Message sent.';
    } else {
      const result = await response.json().catch(() => ({}));
      statusLine.textContent = result.errors?.map(error => error.message).join(' ')
        || 'Unable to send. Please try again or email me directly.';
    }
  } catch {
    statusLine.textContent = 'Unable to connect. Please try again or email me directly.';
  } finally {
    send.disabled = false;
  }
});

form.addEventListener('input', () => {
  if (!send.disabled) statusLine.textContent = '';
});
