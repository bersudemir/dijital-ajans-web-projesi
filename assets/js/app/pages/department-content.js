import { escapeHtml } from '../core/formatters.js';

const icons = {
  yazilim: '<path d="m8 7-5 5 5 5m8-10 5 5-5 5m-2-12-4 14"/>',
  tasarim: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 9h18m-12 0v11"/>',
  pazarlama: '<path d="M4 4v16h16M8 15l4-4 3 2 5-6m-4 0h4v4"/>'
};

export function departmentIcon(id) {
  if (!Object.hasOwn(icons, id)) return '';
  return `<span class="agency-step agency-process-icon mb-3" aria-hidden="true">
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75"
      stroke-linecap="round" stroke-linejoin="round">${icons[id]}</svg></span>`;
}

export function departmentContent({ tasks, skills }) {
  const taskList = (tasks ?? '').split(/\r?\n/).map(task => task.trim()).filter(Boolean);
  return `
    ${taskList.length ? `<h3 class="h5 fw-bold">Görev alanları</h3>
      <ul class="agency-list">${taskList.map(task => `<li>${escapeHtml(task)}</li>`).join('')}</ul>` : ''}
    ${skills ? `<h3 class="h5 fw-bold${taskList.length ? ' mt-4' : ''}">İlgili uzmanlıklar</h3>
      <p class="text-secondary mb-0">${escapeHtml(skills)}</p>` : ''}`;
}
