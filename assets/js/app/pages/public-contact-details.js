import { siteContact } from '../core/site-contact.js';
import { pageContent, parseLabeledLines } from '../core/page-content.js';

for (const element of document.querySelectorAll('[data-page-content]')) {
  element.textContent = pageContent[element.dataset.pageContent];
}
const footerDescription = document.querySelector('footer .col-lg-5 p');
if (footerDescription) footerDescription.textContent = pageContent['footer-description'];

for (const container of document.querySelectorAll('[data-page-paragraphs]')) {
  const paragraphs = container.querySelectorAll('p');
  const parts = pageContent[container.dataset.pageParagraphs].split(/\n\s*\n/).map(part => part.trim()).filter(Boolean);
  parts.forEach((part, index) => {
    const paragraph = paragraphs[index] ?? document.createElement('p');
    paragraph.textContent = part;
    if (!paragraphs[index]) {
      paragraph.className = 'text-secondary mb-3';
      container.append(paragraph);
    }
  });
  paragraphs.forEach((paragraph, index) => { paragraph.hidden = index >= parts.length; });
}

for (const list of document.querySelectorAll('[data-page-list]')) {
  const lines = pageContent[list.dataset.pageList].split(/\r?\n/).map(line => line.trim()).filter(Boolean);
  list.replaceChildren(...lines.map(line => {
    const item = document.createElement('li');
    item.textContent = line;
    return item;
  }));
}

for (const list of document.querySelectorAll('[data-page-labeled-list]')) {
  const values = parseLabeledLines(pageContent[list.dataset.pageLabeledList]).filter(([title, text]) => title && text);
  if (!values.length) continue;
  list.replaceChildren(...values.map(([title, text]) => {
    const item = document.createElement('li');
    const label = document.createElement('strong');
    label.textContent = title + ':';
    item.append(label, ' ' + text);
    return item;
  }));
}

const valueCards = document.querySelectorAll('[data-page-value-cards] article');
if (valueCards.length) {
  parseLabeledLines(pageContent.values).forEach(([title, description], index) => {
    if (!valueCards[index] || !title || !description) return;
    valueCards[index].querySelector('h3').textContent = title;
    valueCards[index].querySelector('p').textContent = description;
  });
}

for (const element of document.querySelectorAll('[data-contact-field]')) {
  const field = element.dataset.contactField;
  const value = siteContact[field].trim();
  if (!value) continue;

  element.textContent = value;
  if (field === 'phone') element.href = `tel:${value.replace(/[^\d+]/g, '')}`;
  if (field === 'email') element.href = `mailto:${value}`;
}

for (const element of document.querySelectorAll('[data-social-profile]')) {
  const { label, url } = siteContact.social[element.dataset.socialProfile];
  element.textContent = label;
  if (/^https:\/\//i.test(url)) {
    element.href = url;
    element.removeAttribute('aria-disabled');
  }
  else {
    element.removeAttribute('href');
    element.setAttribute('aria-disabled', 'true');
  }
}

const map = document.querySelector('[data-contact-map]');
if (map && siteContact.address.trim()) {
  const url = new URL('https://www.google.com/maps');
  url.searchParams.set('q', siteContact.address.trim());
  url.searchParams.set('output', 'embed');
  map.src = url.href;
  map.hidden = false;
  document.querySelector('[data-contact-map-note]').hidden = true;
}
