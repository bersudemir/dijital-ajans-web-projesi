import { LocalStorageAdapter } from './local-storage-adapter.js';
import { pageContentSeed } from './seed-data.js';

const storage = new LocalStorageAdapter();
const saved = storage.get('pageContent', {}) ?? {};

export const pageContent = Object.fromEntries(Object.entries(pageContentSeed).map(([key, fallback]) => {
  const value = saved[key];
  return [key, typeof value === 'string' && (value.trim() || key === 'github') ? value : fallback];
}));

export function savePageContent(values) {
  const existing = storage.get('pageContent', {}, { strict: true });
  storage.set('pageContent', { ...existing, ...values });
}

export function parseLabeledLines(value) {
  return value.split(/\r?\n/).map(line => {
    const separator = line.indexOf('|');
    return separator === -1 ? [] : [line.slice(0, separator).trim(), line.slice(separator + 1).trim()];
  });
}
