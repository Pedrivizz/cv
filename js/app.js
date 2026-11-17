import { availableLanguages, getSavedLanguage, getTranslations, saveLanguage } from './i18n.js';

const cv = document.getElementById('cv');
const pdfButton = document.getElementById('pdf');
const languageButtons = document.querySelectorAll('[data-lang]');

const GITHUB_ICON = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 .3a12 12 0 0 0-3.8 23.4c.6.1.8-.3.8-.6v-2c-3.3.7-4-1.6-4-1.6-.6-1.4-1.4-1.8-1.4-1.8-1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1 1.8 2.8 1.3 3.5 1 0-.8.4-1.3.7-1.6-2.7-.3-5.5-1.3-5.5-6 0-1.2.5-2.3 1.3-3.1-.2-.4-.6-1.6 0-3.2 0 0 1-.3 3.4 1.2a11.5 11.5 0 0 1 6 0C17.3 4.7 18.3 5 18.3 5c.7 1.6.2 2.9.1 3.2.8.8 1.3 1.9 1.3 3.2 0 4.6-2.8 5.6-5.5 5.9.5.4.9 1.1.9 2.2v3.3c0 .3.2.7.8.6A12 12 0 0 0 12 .3"/></svg>';

const ul = (items, cls = '') =>
  `<ul${cls ? ` class="${cls}"` : ''}>${items.map((item) => `<li>${item}</li>`).join('')}</ul>`;

const entry = (bold, italic, place, date, items) =>
  `<div class="row"><div><b>${bold}</b>, <i>${italic}</i></div><div class="meta"><span>${place}</span><span>${date}</span></div></div>${ul(items)}`;

function render(language) {
  const t = getTranslations(language);

  document.documentElement.lang = language;
  document.querySelector('.toolbar').setAttribute('aria-label', t.toolbarLabel);
  cv.innerHTML = `
    <header>
      <h1>Pedro Guia</h1>
      <p>${t.role}</p>
      <p><a href="mailto:pguia2807@gmail.com">pguia2807@gmail.com</a></p>
      <p class="icons">
        <a href="https://github.com/Pedrivizz" rel="noopener noreferrer">${GITHUB_ICON}GitHub</a>
      </p>
    </header>
    <hr>
    <h2>${t.summary}</h2>
    <div><b>${t.sumRole}</b>, <i>${t.sumStack}</i></div>${ul(t.sumItems)}
    <h2>${t.education}</h2>
    ${entry('Universidad Peruana de Ciencias Aplicadas (UPC)', t.degree, t.eduPlace, t.eduDate, t.eduItems)}
    <h2>${t.experience}</h2>
    ${entry('W.A.S.D', t.expRole, t.expPlace, t.expDate, t.expItems)}
    <h2>${t.projects}</h2>
    ${t.projects_list.map((p) => entry(p.name, p.role, p.place, p.date, p.items)).join('')}
    <h2>${t.skills}</h2>
    ${ul(t.skillRows.map(([key, value]) => `<b>${key}:</b> ${value}`), 'skills')}
    <h2>${t.events}</h2>${ul(t.eventItems)}
    <h2>${t.languages}</h2>${ul(t.langItems)}`;

  pdfButton.textContent = t.pdf;
  pdfButton.setAttribute('aria-label', t.pdf);
  document.title = `CV - Pedro Guia (${language.toUpperCase()})`;
  languageButtons.forEach((button) => {
    const isOn = button.dataset.lang === language;
    button.classList.toggle('on', isOn);
    button.setAttribute('aria-pressed', String(isOn));
  });
  saveLanguage(language);
}

languageButtons.forEach((button) => {
  button.addEventListener('click', () => {
    const language = button.dataset.lang;
    if (availableLanguages.includes(language)) render(language);
  });
});

pdfButton.addEventListener('click', () => window.print());

render(getSavedLanguage());
