import { departmentDetailUrl, getDepartments } from '../core/department-data.js';
import { escapeHtml } from '../core/formatters.js';
import { departmentContent, departmentIcon } from './department-content.js';

const departments = getDepartments();
const shortcuts = document.querySelector('[data-department-shortcuts]');
const list = document.querySelector('[data-department-list]');

shortcuts.innerHTML = departments.map(({ id, title }) => `
  <a class="btn btn-outline-primary text-break" href="#${encodeURIComponent(id)}">${escapeHtml(title)}</a>`).join('');
if (!departments.length) shortcuts.remove();

list.innerHTML = departments.map(department => `
  <article id="${escapeHtml(department.id)}" class="agency-department card mb-4">
    <div class="card-body p-4 p-lg-5">
      <div class="row g-4">
        <div class="col-lg-5 text-break">
          ${departmentIcon(department.id)}
          <h2 class="h2 fw-bold">${escapeHtml(department.title)}</h2>
          <p class="text-secondary mb-0">${escapeHtml(department.description)}</p>
          <a class="btn btn-outline-primary mt-3" href="${departmentDetailUrl(department.id)}"
            aria-label="${escapeHtml(department.title)} biriminin detayını incele">Detayı İncele</a>
        </div>
        <div class="col-lg-7 text-break">${departmentContent(department)}</div>
      </div>
    </div>
  </article>`).join('') || '<p class="text-secondary">Şu anda listelenen birim yok.</p>';

const hash = location.hash.slice(1);
const anchor = departments.find(({ id }) => encodeURIComponent(id) === hash);
if (anchor) document.getElementById(anchor.id)?.scrollIntoView();
