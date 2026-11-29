import { pageContent, parseLabeledLines, savePageContent } from '../../core/page-content.js';

const form = document.querySelector('[data-content-form]');
const status = document.querySelector('[data-content-status]');
const lastSaved = { ...pageContent };

for (const field of form.elements) {
  if (Object.hasOwn(pageContent, field.name)) field.value = pageContent[field.name];
}
form.querySelector('[type="submit"]').disabled = false;

form.addEventListener('submit', event => {
  event.preventDefault();
  const values = Object.fromEntries(Array.from(new FormData(form), ([key, value]) => [key, value.trim()]));
  if (Array.from(form.querySelectorAll('[required]')).some(field => !values[field.name])) {
    status.textContent = 'Zorunlu metin alanlarını doldurun.';
    return;
  }
  const aboutValues = parseLabeledLines(values['about-values'].split(/\r?\n/).filter(line => line.trim()).join('\n'));
  if (aboutValues.some(([title, description]) => !title || !description)) {
    status.textContent = 'Hakkımızda değerlerinde her satıra “Değer adı | Açıklama” yazın.';
    return;
  }
  const changes = Object.entries(values).filter(([key, value]) => lastSaved[key] !== value);
  if (!changes.length) {
    status.textContent = 'Kaydedilecek değişiklik yok.';
    return;
  }
  try {
    const updates = Object.fromEntries(changes);
    savePageContent(updates);
    Object.assign(lastSaved, updates);
    status.textContent = 'Sayfa içerikleri kaydedildi.';
  } catch {
    status.textContent = 'İçerikler kaydedilemedi. Tarayıcı depolama alanını kontrol edin.';
  }
});
form.addEventListener('input', () => { status.textContent = ''; });
