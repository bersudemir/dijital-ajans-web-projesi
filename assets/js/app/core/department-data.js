import { LocalStorageAdapter } from './local-storage-adapter.js';
import { departmentSeed } from './seed-data.js';

const storage = new LocalStorageAdapter();

export function getDepartments(options) {
  const departments = storage.get('departments', departmentSeed, options);
  if (Array.isArray(departments)) return departments;
  if (options?.strict) throw new Error('Birim kayıtları okunamadı.');
  return departmentSeed;
}

export function saveDepartments(departments) {
  storage.set('departments', departments);
}

export function departmentDetailUrl(id) {
  return `birim-detay.html?slug=${encodeURIComponent(id)}`;
}
