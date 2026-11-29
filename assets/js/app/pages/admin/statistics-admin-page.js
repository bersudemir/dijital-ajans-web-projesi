import { escapeHtml } from '../../core/formatters.js';
import { metrics, completedProjects, serviceBreakdown, satisfaction, averageSatisfaction } from '../../core/statistics-data.js';
import { LocalStorageAdapter } from '../../core/local-storage-adapter.js';

const sections = [
  {
    title: 'Genel Göstergeler',
    rows: [
      { label: 'Tamamlanan proje (otomatik)', value: metrics.projects, readOnly: true },
      { label: 'Kurumsal müşteri', value: metrics.clients },
      { label: 'Deneyim (yıl)', value: metrics.experience },
      { label: 'Müşteri memnuniyeti (%) (otomatik)', value: Number(averageSatisfaction.toFixed(1)), max: 100, readOnly: true }
    ]
  },
  { title: 'Yıllık proje verileri', rows: completedProjects },
  { title: 'Hizmet dağılımı', rows: serviceBreakdown },
  { title: 'Müşteri memnuniyeti (%)', rows: satisfaction.map(item => ({ ...item, max: 100 })) }
];

const form = document.querySelector('[data-statistics]');
const status = document.querySelector('[data-status]');
form.querySelector('[data-statistics-fields]').innerHTML = sections.map(({ title, rows }, section) => `
  <section class="col-xl-6">
    <fieldset class="surface-card card shadow-sm h-100 p-3 p-md-4">
      <legend class="h5 float-none w-auto mb-3">${title}</legend>
      <div class="d-grid gap-3">
        ${rows.map(({ label, value, max, readOnly }, index) => `
          <div class="row g-2 align-items-center">
            <label class="col-sm-7 col-form-label" for="metric-${section}-${index}">${escapeHtml(label)}</label>
            <div class="col-sm-5">
              <input class="form-control" id="metric-${section}-${index}" type="number" required ${readOnly ? 'readonly' : ''}
                min="0" step="${readOnly ? 'any' : 1}" value="${value}" ${max ? `max="${max}"` : ''}>
            </div>
          </div>`).join('')}
      </div>
    </fieldset>
  </section>`).join('');

const input = (section, index) => Number(form.querySelector(`#metric-${section}-${index}`).value);
const total = values => values.reduce((sum, value) => sum + value, 0);
const updateDerived = () => {
  form.querySelector('#metric-0-0').value = total(completedProjects.map((_, index) => input(1, index)));
  const average = total(satisfaction.map((_, index) => input(3, index))) / satisfaction.length;
  form.querySelector('#metric-0-3').value = Number(average.toFixed(1));
};
form.addEventListener('submit', event => {
  event.preventDefault();
  const yearly = completedProjects.map((_, index) => input(1, index));
  const breakdown = serviceBreakdown.map((_, index) => input(2, index));
  const clients = input(0, 1);
  const experience = input(0, 2);
  const yearlyTotal = total(yearly);
  const breakdownTotal = total(breakdown);
  if (![clients, experience, ...yearly, ...breakdown, yearlyTotal, breakdownTotal].every(Number.isSafeInteger)) {
    status.textContent = 'Geçerli tam sayı değerleri girin.';
    return;
  }
  if (yearlyTotal !== breakdownTotal) {
    status.textContent = `Yıllık proje toplamı (${yearlyTotal}) ile hizmet dağılımı toplamı (${breakdownTotal}) eşit olmalıdır.`;
    return;
  }
  try {
    new LocalStorageAdapter().set('statistics', {
      clients, experience, completedProjects: yearly,
      serviceBreakdown: breakdown,
      satisfaction: satisfaction.map((_, index) => input(3, index))
    });
    updateDerived();
    for (const field of form.querySelectorAll('input')) field.defaultValue = field.value;
    status.textContent = 'İstatistikler kaydedildi.';
  } catch {
    status.textContent = 'İstatistikler kaydedilemedi. Tarayıcı depolama alanını kontrol edin.';
  }
});
form.addEventListener('input', () => { updateDerived(); status.textContent = ''; });
form.addEventListener('reset', () => setTimeout(() => { updateDerived(); status.textContent = ''; }, 0));
