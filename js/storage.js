// localStorage wrapper that falls back to memory when storage is blocked.

const memoryStorage = {};

export const safeStorage = {
  getItem(key) {
    try {
      return window.localStorage.getItem(key);
    } catch (e) {
      return Object.prototype.hasOwnProperty.call(memoryStorage, key) ? memoryStorage[key] : null;
    }
  },
  setItem(key, val) {
    memoryStorage[key] = val;
    try {
      window.localStorage.setItem(key, val);
    } catch (e) {
      // Fallback already stored in memoryStorage
    }
  },
  removeItem(key) {
    delete memoryStorage[key];
    try {
      window.localStorage.removeItem(key);
    } catch (e) {
      // Ignore restricted storage errors
    }
  },
};
