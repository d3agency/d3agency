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

if ('IntersectionObserver' in window) {
  // Hiding happens only once this script runs, so crawlers and no-JS visitors see all content.
  document.documentElement.classList.add('js-reveal');
  const seen = new Map();
  const observer = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      entry.target.classList.add('is-visible');
      observer.unobserve(entry.target);
    }
  }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
  for (const element of document.querySelectorAll('[data-reveal]')) {
    const index = seen.get(element.parentElement) ?? 0;
    seen.set(element.parentElement, index + 1);
    element.style.setProperty('--reveal-delay', `${index * 40}ms`);
    observer.observe(element);
  }
}
