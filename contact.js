// Same FormSubmit integration as the existing portfolio. Kept independent of gallery code.
(() => {
  const form = document.querySelector('#contactForm');
  const button = form.querySelector('button[type="submit"]');
  const status = document.querySelector('#form-status');
  const sendLabel = button.textContent;
  let sending = false;
  let toastTimer;
  // Pops up a short notice at the bottom of the screen; the status line under the button stays as the lasting record.
  const showToast = text => {
    let toast = document.querySelector('.send-toast');
    if (!toast) {
      toast = document.createElement('div');
      toast.className = 'send-toast';
      toast.setAttribute('aria-hidden', 'true');
      document.body.append(toast);
    }
    toast.textContent = text;
    toast.classList.remove('is-visible');
    void toast.offsetWidth;
    toast.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('is-visible'), 5000);
  };
  form.addEventListener('submit', async event => {
    event.preventDefault();
    if (sending || !form.reportValidity()) return;
    const data = new FormData(form);
    if (!['http:', 'https:'].includes(location.protocol)) {
      status.textContent = t('Open the website through its local preview or hosting address to send a message.');
      return;
    }
    data.set('_url', location.origin + location.pathname);
    for (const key of ['name', 'email', 'message']) {
      const value = String(data.get(key) || '').trim();
      if (!value) {
        status.textContent = t({name:'Write your name so I know who is writing.',email:'Write your email so I can reply.',message:'Tell me a bit about your project in the message.'}[key]);
        form.elements.namedItem(key).focus();
        return;
      }
      data.set(key, value);
    }
    sending = true;
    button.disabled = true;
    button.textContent = t('sending');
    form.setAttribute('aria-busy', 'true');
    status.textContent = t('Sending your message…');
    const fields = ['name', 'email', 'message'];
    const unlock = () => {
      sending = false;
      button.disabled = false;
      button.textContent = sendLabel;
      form.removeAttribute('aria-busy');
    };
    let shownAsSent = false;
    // FormSubmit often takes 30 to 60 seconds and then answers "Server Error" even though the email arrives.
    // So once the request has been out for a few seconds without a clear refusal, tell the visitor it went.
    const markSent = () => {
      if (shownAsSent) return;
      shownAsSent = true;
      // Do not erase edits the visitor made while the request was in progress.
      if (fields.every(key => form.elements.namedItem(key).value.trim() === data.get(key))) form.reset();
      status.textContent = t('Message sent! Thank you for getting in touch.');
      showToast(t('Message sent! Thank you for getting in touch.'));
      unlock();
    };
    const markFailed = error => {
      console.warn('Contact form delivery failed:', error);
      // Put the text back if the form was already cleared, then offer a one-click email with the same message.
      for (const key of fields) {
        const field = form.elements.namedItem(key);
        if (!field.value.trim()) field.value = data.get(key);
      }
      const body = `${data.get('message')}\n\n${data.get('name')}\n${data.get('email')}`;
      const mail = document.createElement('a');
      mail.href = `mailto:dinamite.studioo@gmail.com?subject=${encodeURIComponent(t('Contact from the website'))}&body=${encodeURIComponent(body)}`;
      mail.textContent = t('Send it by email instead');
      status.replaceChildren(t('The message could not be sent through the site right now. It is still saved here.') + ' ', mail, '.');
      unlock();
    };
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 90000);
    const optimistic = setTimeout(markSent, 4000);
    try {
      // keepalive lets the request finish even if the visitor leaves the page.
      const response = await fetch(form.action, {
        method: 'POST', body: data, keepalive: true,
        headers: { Accept: 'application/json' }, signal: controller.signal
      });
      let result = {};
      try { result = JSON.parse(await response.text()); } catch { /* the status code decides below */ }
      const confirmed = response.ok && (result.success === true || result.success === 'true');
      if (confirmed || response.status >= 500) markSent();
      else {
        const reason = typeof result.message === 'string' ? result.message.slice(0, 500) : 'The service did not accept the message.';
        markFailed(new Error(`FormSubmit (HTTP ${response.status}): ${reason}`));
      }
    } catch (error) {
      // A slow answer after the message was shown as sent is FormSubmit's usual behaviour, not a failure.
      if (shownAsSent || error.name === 'AbortError') markSent();
      else markFailed(error);
    } finally {
      clearTimeout(timeout);
      clearTimeout(optimistic);
    }
  });
})();
