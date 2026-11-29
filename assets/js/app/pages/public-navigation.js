import { app } from '../core/bootstrap-app.js';
import { departmentDetailUrl, getDepartments } from '../core/department-data.js';

const slug = new URLSearchParams(location.search).get('slug');

function appendMenuItems(menu, entries, currentSlug) {
  if (!entries.length) return;
  const divider = document.createElement('li');
  divider.innerHTML = '<hr class="dropdown-divider">';
  menu.append(divider);

  for (const entry of entries) {
    const item = document.createElement('li');
    const link = document.createElement('a');
    link.className = 'dropdown-item text-wrap';
    link.href = entry.href;
    link.textContent = entry.title;
    if (entry.slug === currentSlug) {
      link.classList.add('active');
      link.setAttribute('aria-current', 'page');
    }
    item.append(link);
    menu.append(item);
  }
}

const serviceMenu = document.querySelector('[data-service-menu]');
if (serviceMenu) {
  appendMenuItems(serviceMenu, app.services.listPublicServices().map(service => ({
    slug: service.slug,
    title: service.title,
    href: 'hizmet-detay.html?slug=' + encodeURIComponent(service.slug)
  })), location.pathname.endsWith('/hizmet-detay.html') ? slug : null);
}

const departmentMenu = document.querySelector('[data-department-menu]');
if (departmentMenu) {
  departmentMenu.querySelectorAll('li:not(:first-child)').forEach(item => item.remove());
  appendMenuItems(departmentMenu, getDepartments().map(department => ({
    slug: department.id,
    title: department.title,
    href: departmentDetailUrl(department.id)
  })), location.pathname.endsWith('/birim-detay.html') ? slug : null);
}
