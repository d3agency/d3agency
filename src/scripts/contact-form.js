const questionForm = {
  endpoint: 'https://d3crm.tech/api/v1/forms/contact-form-ce9edd40/submissions',
  formKey: 'd3f_rOWnwVkygDfm90VdufjWN6UeaKLLebrM',
  fieldIds: ['name', 'email', 'message'],
  submission: 'message',
};

export const quoteFormConfig = {
  endpoint: 'https://d3crm.tech/api/v1/forms/get-a-quote-2d8dfb18/submissions',
  formKey: 'd3f_n4DN3Od9cFyn5i_VFxhTmOqDEXcYbbVb',
  fieldIds: ['project_type', 'project_brief', 'budget_range', 'launch_timeline', 'name', 'email'],
  submission: 'quote request',
};

const requiredMessages = {
  name: 'Please enter your name.',
  email: 'Please enter your email address.',
  message: 'Please enter your question.',
  project_brief: 'Please tell us what you’d like to build.',
};

export function submissionContext(page, referrer) {
  const context = {};
  for (const [key, value] of [['landing_page', page.href], ['referrer', referrer]]) {
    try {
      const url = new URL(value);
      if (value.length <= 2048 && ['http:', 'https:'].includes(url.protocol) && !url.username && !url.password) context[key] = value;
    } catch { /* Omit empty or invalid context URLs. */ }
  }
  const params = new URLSearchParams(page.search);
  for (const key of ['utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content']) {
    const value = params.get(key);
    if (value) context[key] = value.slice(0, 200);
  }
  return context;
}

export function connectContactForm(form, { endpoint, formKey, fieldIds, submission } = questionForm) {
  const fields = fieldIds.map((id) => form.elements.namedItem(id));
  const honeypot = form.elements.namedItem('_gotcha');
  const button = form.querySelector('button[type="submit"]');
  const submitLabel = button.textContent;
  const status = form.querySelector('[role="status"]');
  let pending = false;

  function fieldError(field, message = '') {
    form.querySelector(`#${field.id}-error`).textContent = message;
    if (message) field.setAttribute('aria-invalid', 'true');
    else field.removeAttribute('aria-invalid');
  }

  function validate(field) {
    let message = '';
    if (!field.value.trim()) message = requiredMessages[field.name] ?? 'Please select an option.';
    else if (field.validity.typeMismatch) message = 'Please enter a valid email address.';
    else if (field.maxLength > 0 && field.value.length > field.maxLength) message = `Please use ${field.maxLength} characters or fewer.`;
    fieldError(field, message);
    return !message;
  }

  for (const field of fields) {
    field.addEventListener('blur', () => validate(field));
    // Leave values and selection entirely to the browser, including IME and undo.
    field.addEventListener('input', () => fieldError(field));
  }

  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    if (pending) return;
    status.textContent = '';
    status.dataset.state = '';
    const valid = fields.map(validate);
    if (valid.includes(false)) {
      status.textContent = 'Please check the highlighted fields.';
      status.dataset.state = 'error';
      fields[valid.indexOf(false)].focus();
      return;
    }

    const payload = Object.fromEntries(fields.map((field) => [field.name, field.value]));
    payload._gotcha = honeypot.value;
    payload._context = submissionContext(window.location, document.referrer);
    pending = true;
    button.disabled = true;
    button.textContent = 'Sending…';
    form.setAttribute('aria-busy', 'true');
    status.textContent = `Sending your ${submission}…`;
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 20000);
    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'X-Form-Key': formKey },
        body: JSON.stringify(payload),
        signal: controller.signal,
        credentials: 'omit',
      });
      if (response.status === 201 || response.status === 202) {
        const unchanged = [...fields, honeypot].every((field) => field.value === payload[field.name]);
        if (unchanged) form.reset();
        fields.forEach((field) => fieldError(field));
        status.dataset.state = 'success';
        status.textContent = unchanged ? `Thanks! We received your ${submission}.` : `Thanks! We received your ${submission}. Your newer edits are still here.`;
      } else if (response.status === 422) {
        const body = await response.json().catch(() => ({}));
        let firstInvalid;
        for (const field of fields) {
          const message = body?.fields?.[field.name];
          if (typeof message === 'string' && field.value === payload[field.name]) {
            fieldError(field, message);
            firstInvalid ??= field;
          }
        }
        status.dataset.state = 'error';
        status.textContent = firstInvalid ? 'Please check the highlighted fields and send again.' : `Your ${submission} couldn’t be accepted. Please check your details and try again, or email us below.`;
        if (!form.hidden) firstInvalid?.focus();
      } else {
        status.dataset.state = 'error';
        status.textContent = [401, 403, 404].includes(response.status)
          ? 'This form is temporarily unavailable. Please email us at contact@d3tech.agency.'
          : response.status === 429
            ? 'Too many attempts. Please wait a minute before trying again.'
            : `Your ${submission} couldn’t be sent. Please try again, or email us at contact@d3tech.agency.`;
      }
    } catch {
      status.dataset.state = 'error';
      status.textContent = controller.signal.aborted
        ? 'The request timed out. Delivery couldn’t be confirmed. Please email us at contact@d3tech.agency if needed.'
        : 'Connection lost. Delivery couldn’t be confirmed. Please check your connection or email us at contact@d3tech.agency.';
    } finally {
      clearTimeout(timeout);
      pending = false;
      button.disabled = false;
      button.textContent = submitLabel;
      form.removeAttribute('aria-busy');
    }
  });
  form.noValidate = true;
  button.disabled = false;
}
