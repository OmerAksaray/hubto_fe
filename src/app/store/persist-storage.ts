import type { Storage } from "redux-persist";

const createNoopStorage = (): Storage => ({
  getItem: (key: string) => {
    void key;
    return Promise.resolve<string | null>(null);
  },
  setItem: (key: string, value: string) => {
    void key;
    return Promise.resolve(value);
  },
  removeItem: (key: string) => {
    void key;
    return Promise.resolve();
  },
});

const safeLocalStorage = (): globalThis.Storage | null => {
  if (typeof window === "undefined") {
    return null;
  }

  try {
    const storage = window.localStorage;
    const probeKey = "__persist_probe__";
    storage.setItem(probeKey, "1");
    storage.removeItem(probeKey);
    return storage;
  } catch {
    return null;
  }
};

export const persistStorage: Storage = (() => {
  const storage = safeLocalStorage();
  if (!storage) {
    return createNoopStorage();
  }

  return {
    getItem: (key: string) => Promise.resolve(storage.getItem(key)),
    setItem: (key: string, value: string) => {
      storage.setItem(key, value);
      return Promise.resolve(value);
    },
    removeItem: (key: string) => {
      storage.removeItem(key);
      return Promise.resolve();
    },
  };
})();
