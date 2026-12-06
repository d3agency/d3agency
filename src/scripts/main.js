import { connectContactForm, quoteFormConfig } from './contact-form.js';

const contactOptions = document.querySelector('.contact-options');
if (contactOptions) {
  const questionForm = document.querySelector('#contact-form');
  const quoteForm = document.querySelector('#quote-form');

  connectContactForm(questionForm);
  connectContactForm(quoteForm, quoteFormConfig);

  const contactButtons = [...contactOptions.querySelectorAll('button')];
  for (const button of contactButtons) {
    button.addEventListener('click', () => {
      for (const option of contactButtons) {
        const active = option === button;
        option.setAttribute('aria-pressed', String(active));
        document.getElementById(option.getAttribute('aria-controls')).hidden = !active;
      }
    });
  }
  contactOptions.hidden = false;
}
