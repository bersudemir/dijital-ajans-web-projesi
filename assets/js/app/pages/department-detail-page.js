import { getDepartments } from '../core/department-data.js';
import { escapeHtml } from '../core/formatters.js';
import { departmentContent, departmentIcon } from './department-content.js';

const slug = new URLSearchParams(location.search).get('slug');
const department = getDepartments().find(item => item.id === slug);
const root = document.querySelector('[data-department-detail]');

if (!department) {
  root.innerHTML = `<section class="agency-section"><div class="container">
    <h1 class="h2 fw-bold">Birim bulunamadı</h1>
    <div class="alert alert-warning" role="alert">
      İstenen birim bulunamadı. <a href="birimler.html" class="alert-link">Tüm birimlere dön.</a>
    </div>
  </div></section>`;
} else {
  const title = escapeHtml(department.title);
  const details = departmentContent(department);
  document.title = department.title + ' | NovaSoft Ajans';
  root.innerHTML = `
    <section class="agency-page-header"><div class="container text-break">
      <nav aria-label="Sayfa yolu">
        <ol class="breadcrumb small">
          <li class="breadcrumb-item"><a href="index.html">Ana Sayfa</a></li>
          <li class="breadcrumb-item"><a href="birimler.html">Birimler</a></li>
          <li class="breadcrumb-item active" aria-current="page">${title}</li>
        </ol>
      </nav>
      ${departmentIcon(department.id)}
      <h1 class="display-5 fw-bold">${title}</h1>
      <p class="lead text-secondary agency-intro mb-0">${escapeHtml(department.description)}</p>
    </div></section>
    ${details.trim() ? `<section class="agency-section"><div class="container">
      <article class="agency-department card">
        <div class="card-body p-4 p-lg-5 text-break">
          <h2 class="h3 fw-bold mb-4">Birim Detayı</h2>
          ${details}
        </div>
      </article>
    </div></section>` : ''}`;
}
