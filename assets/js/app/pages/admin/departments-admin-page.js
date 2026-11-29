import { mountEditor } from './record-editor.js';
import { getDepartments, saveDepartments } from '../../core/department-data.js';
import { createSlug } from '../../core/formatters.js';

mountEditor({
  noun: 'Birim',
  columnCount: 2,
  list: getDepartments,
  columns: () => [],
  populate(fields, item) {
    if (!item) return;
    for (const name of ['title', 'description', 'tasks', 'skills']) fields.namedItem(name).value = item[name];
  },
  submit(fields, id) {
    const title = fields.title.value.trim();
    const description = fields.description.value.trim();
    if (!title || !description) throw new Error('Birim adı ve açıklaması zorunludur.');

    const departments = getDepartments({ strict: true });
    if (id && !departments.some(item => item.id === id)) throw new Error('Bu birim artık mevcut değil.');
    const base = createSlug(title);
    if (!base) throw new Error('Birim adında harf veya rakam kullanın.');
    let nextId = id || base;
    if (!id) {
      let number = 2;
      while (departments.some(item => item.id === nextId)) nextId = base + '-' + number++;
    }
    const item = { id: nextId, title, description, tasks: fields.tasks.value.trim(), skills: fields.skills.value.trim() };
    saveDepartments(id ? departments.map(row => row.id === id ? item : row) : [...departments, item]);
    return id ? 'Birim güncellendi.' : 'Birim eklendi.';
  },
  remove(id) {
    const departments = getDepartments({ strict: true });
    const next = departments.filter(item => item.id !== id);
    if (next.length === departments.length) return false;
    saveDepartments(next);
    return true;
  }
});
