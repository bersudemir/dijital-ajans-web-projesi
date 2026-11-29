import { AppConfig } from './app-config.js';

export class LocalStorageAdapter {
  constructor(prefix = AppConfig.storagePrefix) {
    this.prefix = prefix;
  }

  #key(name) {
    return `${this.prefix}:${name}`;
  }

  get(name, fallback = null, { strict = false } = {}) {
    try {
      const raw = localStorage.getItem(this.#key(name));
      return raw === null ? fallback : JSON.parse(raw);
    } catch (error) {
      if (strict) throw new Error('Kayıtlar okunamadı. Tarayıcı depolama alanını kontrol edin.', { cause: error });
      return fallback;
    }
  }

  set(name, value) {
    try {
      localStorage.setItem(this.#key(name), JSON.stringify(value));
    } catch (error) {
      throw new Error('Kayıtlar yazılamadı. Tarayıcı depolama alanını kontrol edin.', { cause: error });
    }
  }

  has(name) {
    return localStorage.getItem(this.#key(name)) !== null;
  }
}
