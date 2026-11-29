export class BaseRepository {
  #initialRows = [];

  constructor(storage, collectionName, ModelClass) {
    if (!storage) throw new Error('storage bağımlılığı zorunludur.');
    if (!collectionName) throw new Error('collectionName zorunludur.');
    if (!ModelClass) throw new Error('ModelClass zorunludur.');

    this.storage = storage;
    this.collectionName = collectionName;
    this.ModelClass = ModelClass;
  }

  getAll(options) {
    let rows = this.storage.get(this.collectionName, this.#initialRows, options);
    if (!Array.isArray(rows)) {
      if (options?.strict) throw new Error('Kayıtlar okunamadı. Tarayıcı depolama alanını kontrol edin.');
      rows = this.#initialRows;
    }
    return rows.map(row => new this.ModelClass(row));
  }

  getById(id) {
    return this.getAll().find(item => String(item.id) === String(id)) ?? null;
  }

  save(entity) {
    const rows = this.getAll({ strict: true });
    const index = rows.findIndex(item => String(item.id) === String(entity.id));

    if (index >= 0) rows[index] = entity;
    else rows.push(entity);

    this.storage.set(this.collectionName, rows);
    return entity;
  }

  delete(id) {
    const rows = this.getAll({ strict: true });
    const next = rows.filter(item => String(item.id) !== String(id));
    if (next.length === rows.length) return false;
    this.storage.set(this.collectionName, next);
    return true;
  }

  seed(items) {
    this.#initialRows = items;
    try {
      if (!this.storage.has(this.collectionName)) this.storage.set(this.collectionName, items);
    } catch {
      // Depolama kapalı veya doluysa ziyaretçi sayfaları başlangıç verileriyle açılır.
    }
  }
}
